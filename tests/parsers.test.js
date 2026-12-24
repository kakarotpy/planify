/* Parser unit tests — run with: node --test tests/ */
"use strict";
const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const P = require("../assets/app.js");
const sample = (name) => fs.readFileSync(path.join(__dirname, "..", "samples", name), "utf8");

test("XML: elements, attributes, text, stats", () => {
  const root = P.parseXML(sample("catalog.xml"));
  assert.equal(root.tag, "catalog");
  assert.equal(root.attrs.store, "Northwind Outfitters");
  const s = P.xmlStats(root);
  assert.equal(s.elements, 18); // catalog + 4*(product+name+price+stock) + shipping
  assert.equal(s.attributes, 2 + 4 * 2 + 2);
  assert.equal(s.depth, 3);
  const value = P.xmlToValue(root);
  assert.equal(value["@currency"], "USD");
  assert.equal(value.product.length, 4);
  assert.equal(value.product[0].name, "Atlas Backpack");
  assert.equal(value.product[0]["@id"], "1");
});

test("XML: repeated-element table, entities, CDATA, self-closing", () => {
  const root = P.parseXML(sample("catalog.xml"));
  const table = P.xmlRepeatedTable(root);
  assert.equal(table.tag, "product");
  assert.deepEqual(table.headers, ["@id", "@category", "name", "price", "stock"]);
  assert.equal(table.records.length, 4);
  assert.equal(table.records[1].name, "Trail Shoes");

  const tricky = P.parseXML(
    `<?xml version="1.0"?><!-- c --><a x="1 &amp; 2"><b><![CDATA[<not>markup</not>]]></b><c/></a>`);
  assert.equal(tricky.attrs.x, "1 & 2");
  assert.equal(tricky.children[0].text, "<not>markup</not>");
  assert.equal(tricky.children[1].tag, "c");
  assert.throws(() => P.parseXML("just text, no tags"));
});

test("YAML: nested maps, lists of maps, flow, scalars, comments", () => {
  const v = P.parseYAML(sample("config.yaml"));
  assert.equal(v.app.name, "Northwind Outfitters");
  assert.equal(v.app.debug, false);
  assert.equal(v.server.port, 8080);
  assert.equal(v.database.pool.max, 20);
  assert.equal(v.features.length, 3);
  assert.equal(v.features[0].name, "express-shipping");
  assert.equal(v.features[1].enabled, false);
  assert.deepEqual(v.regions, ["NA", "EU", "MENA"]);
  assert.equal(v.limits.free_shipping_over, 75);

  const extra = P.parseYAML([
    "title: 'It''s fine'   # trailing comment",
    'quoted: "a: b"',
    "nothing: ~",
    "ratio: 1.5",
    "inline: {a: 1, b: [2, 3]}",
    "tags:",
    "- one",
    "- two",
    "notes: |",
    "  first line",
    "  second line",
  ].join("\n"));
  assert.equal(extra.title, "It's fine");
  assert.equal(extra.quoted, "a: b");
  assert.equal(extra.nothing, null);
  assert.equal(extra.ratio, 1.5);
  assert.deepEqual(extra.inline, {a: 1, b: [2, 3]});
  assert.deepEqual(extra.tags, ["one", "two"]);
  assert.equal(extra.notes, "first line\nsecond line");
});

test("Markdown: headings, pipe tables, links, images, code blocks", () => {
  const doc = P.parseMarkdown(sample("meeting-notes.md"));
  assert.equal(doc.headings[0].text, "Product Launch — Meeting Notes");
  assert.ok(doc.headings.length >= 5);
  assert.equal(doc.tables.length, 1);
  assert.deepEqual(doc.tables[0].headers, ["Task", "Owner", "Due", "Status"]);
  assert.equal(doc.tables[0].records.length, 4);
  assert.equal(doc.tables[0].records[0].Owner, "Sara");

  const rich = P.parseMarkdown(
    "# T\n\nSee [docs](https://example.com) and ![logo](logo.png).\n\n```js\ncode();\n```\n\n| a \\| b | c |\n|---|---|\n| 1 | 2 |\n");
  assert.equal(rich.links.length, 1);
  assert.equal(rich.images.length, 1);
  assert.equal(rich.codeBlocks, 1);
  assert.equal(rich.tables[0].headers[0], "a | b");
});

test("HTML: title, outline, tables, link/image stats", () => {
  const doc = P.parseHTML(sample("page.html"));
  assert.equal(doc.title, "Northwind Outfitters — Winter Sale");
  assert.deepEqual(doc.headings.map(h => h.text), ["Winter Sale", "Featured deals", "Shipping"]);
  assert.equal(doc.tables.length, 1);
  assert.deepEqual(doc.tables[0].headers, ["Product", "Was", "Now"]);
  assert.equal(doc.tables[0].records.length, 3);
  assert.equal(doc.links.length, 2);
  assert.equal(doc.images.length, 1);
  assert.equal(doc.images[0].alt, "Winter sale banner");
});

test("Log: timestamp/level/message, counts, errors and warnings", () => {
  const log = P.parseLog(sample("app.log"));
  assert.equal(log.entries.length, 14);
  assert.equal(log.errors, 2);
  assert.equal(log.warnings, 3);
  assert.equal(log.counts.INFO, 7);
  assert.equal(log.entries[0].time, "2026-12-24 08:00:01");
  assert.equal(log.entries[0].level, "INFO");
  assert.match(log.entries[7].message, /payment gateway timeout/);

  const bracketed = P.parseLog(
    "[2026-12-24T09:00:00Z] [ERROR] boom\n2026-12-24 09:01:00 WARNING careful\nplain line");
  assert.equal(bracketed.entries[0].level, "ERROR");
  assert.equal(bracketed.entries[1].level, "WARN");
  assert.equal(bracketed.errors, 1);
});

test("INI: sections, keys, secret masking", () => {
  const ini = P.parseINI(sample("settings.ini"));
  assert.deepEqual(ini.sections, ["app", "server", "database", "mail"]);
  assert.equal(ini.entries.length, 12);
  assert.equal(ini.masked, 2);
  assert.equal(P.maskValue("password", "hunter2"), "••••••••");
  assert.equal(P.maskValue("api_key", "abc"), "••••••••");
  assert.equal(P.maskValue("auth_token", "abc"), "••••••••");
  assert.equal(P.maskValue("host", "localhost"), "localhost");
  assert.ok(P.isSecretKey("client_secret"));
  assert.ok(!P.isSecretKey("monkey")); // contains "key" but not as api/private key

  const env = P.parseINI("export PORT=8080\n# comment\nNAME=planify\n");
  assert.equal(env.entries.length, 2);
  assert.equal(env.entries[0].key, "PORT");
});

test("PDF analysis: headings and table-ish lines from extracted text", () => {
  const a = P.pdfAnalyze([
    "Quarterly Sales Report\nHighlights\nProduct   Units   Revenue\n" +
    "Atlas Backpack   412   36668\nTrail Shoes   638   82302\nDesk Lamp   289   13005",
    "Regional Notes\nOutlook\nFree shipping stays available.",
  ]);
  assert.equal(a.pageCount, 2);
  assert.ok(a.words > 20);
  assert.ok(a.headings.some(h => h.text === "Quarterly Sales Report"));
  assert.ok(a.table);
  assert.deepEqual(a.table.headers, ["Product", "Units", "Revenue"]);
  assert.equal(a.table.records.length, 3);
});

test("detectFormat: extensions and content sniffing", () => {
  assert.equal(P.detectFormat("a.xml", ""), "xml");
  assert.equal(P.detectFormat("a.yml", ""), "yaml");
  assert.equal(P.detectFormat("a.md", ""), "markdown");
  assert.equal(P.detectFormat("a.htm", ""), "html");
  assert.equal(P.detectFormat("a.log", ""), "log");
  assert.equal(P.detectFormat("a.env", ""), "ini");
  assert.equal(P.detectFormat("a.pdf", ""), "pdf");
  assert.equal(P.detectFormat("a.csv", ""), "csv");

  assert.equal(P.detectFormat("paste.txt", sample("catalog.xml")), "xml");
  assert.equal(P.detectFormat("paste.txt", sample("config.yaml")), "yaml");
  assert.equal(P.detectFormat("paste.txt", sample("page.html")), "html");
  assert.equal(P.detectFormat("paste.txt", sample("app.log")), "log");
  assert.equal(P.detectFormat("paste.txt", sample("settings.ini")), "ini");
  assert.equal(P.detectFormat("paste.txt", sample("meeting-notes.md")), "markdown");
  assert.equal(P.detectFormat("paste.txt", '{"a":1}'), "json");
  assert.equal(P.detectFormat("paste.txt", "CREATE TABLE t (id INT);"), "sql");
  assert.equal(P.detectFormat("paste.txt", "a,b\n1,2"), "csv");
  assert.equal(P.detectFormat("paste.txt", "just some words\nmore words here"), "text");
});

test("compatibility matrix", () => {
  assert.deepEqual(P.compatibleOutputs("csv"), ["table", "chart", "summary"]);
  assert.deepEqual(P.compatibleOutputs("xlsx"), ["table", "chart", "summary"]);
  assert.deepEqual(P.compatibleOutputs("sql"), ["diagram", "table", "summary"]);
  for (const f of ["json", "xml", "yaml"])
    assert.deepEqual(P.compatibleOutputs(f), ["diagram", "table", "summary"]);
  for (const f of ["markdown", "html", "pdf"])
    assert.deepEqual(P.compatibleOutputs(f), ["outline", "table", "summary"]);
  assert.deepEqual(P.compatibleOutputs("log"), ["table", "chart", "summary"]);
  assert.deepEqual(P.compatibleOutputs("ini"), ["table", "summary"]);
  assert.deepEqual(P.compatibleOutputs("text"), ["outline", "summary"]);
  assert.deepEqual(P.compatibleOutputs("auto"),
    ["diagram", "table", "chart", "outline", "summary"]);
  // every chooser format is covered
  for (const f of P.FORMATS) assert.ok(P.COMPAT[f], f);
});

test("JSON: tolerant parsing (BOM, NDJSON, comments, trailing commas)", () => {
  assert.deepEqual(P.parseJSONValue('{"a":1}'), {a: 1});
  assert.deepEqual(P.parseJSONValue('\ufeff{"a":[1,2]}'), {a: [1, 2]});
  assert.deepEqual(P.parseJSONValue('{"a":1}\n{"a":2}\n{"a":3}'),
    [{a: 1}, {a: 2}, {a: 3}]);
  assert.deepEqual(P.parseJSONValue('[1,2]\n[3]'), [[1, 2], [3]]);
  assert.deepEqual(P.parseJSONValue('{\n// note\n"a":1,\n"b":[1,2,],\n}'),
    {a: 1, b: [1, 2]});
  assert.equal(P.parseJSONValue('42'), 42);
  assert.deepEqual(P.parseJSONValue('[]'), []);
  assert.throws(() => P.parseJSONValue('not json at all'));
  assert.throws(() => P.parseJSONValue(''));
  // sample file parses and yields a table-ready array
  const v = P.parseJSONValue(sample("api-response.json"));
  assert.equal(v.products.length, 4);
  // detection: extensions and NDJSON content
  assert.equal(P.detectFormat("a.json", ""), "json");
  assert.equal(P.detectFormat("a.jsonl", ""), "json");
  assert.equal(P.detectFormat("a.ndjson", ""), "json");
  assert.equal(P.detectFormat("paste.txt", '{"a":1}\n{"a":2}'), "json");
  // stats stay correct on deep structures (iterative walk)
  let deep = {v: 1};
  for (let i = 0; i < 500; i++) deep = {child: deep};
  assert.equal(P.jsonStats(deep).depth, 502);
});

test("editing: typed values and path operations", () => {
  assert.equal(P.parseTypedValue("42", "auto"), 42);
  assert.equal(P.parseTypedValue("true", "auto"), true);
  assert.equal(P.parseTypedValue("null", "auto"), null);
  assert.equal(P.parseTypedValue("hello", "auto"), "hello");
  assert.equal(P.parseTypedValue("42", "string"), "42");
  assert.deepEqual(P.parseTypedValue('{"a":1}', "auto"), {a: 1});
  assert.throws(() => P.parseTypedValue("abc", "number"));
  assert.throws(() => P.parseTypedValue("maybe", "bool"));

  const value = {store: {name: "Old", open: true}, items: [1, 2, 3]};
  P.setAtPath(value, ["store", "name"], "New");
  assert.equal(value.store.name, "New");
  P.renameKeyAtPath(value, ["store", "open"], "is_open");
  assert.deepEqual(Object.keys(value.store), ["name", "is_open"]); // order kept
  assert.throws(() => P.renameKeyAtPath(value, ["store", "name"], "is_open"));
  P.deleteAtPath(value, ["items", 1]);
  assert.deepEqual(value.items, [1, 3]);
  assert.equal(P.setAtPath(value, [], 7), 7);
});

test("editing: serializers round-trip through the parsers", () => {
  // CSV
  const csv = P.serializeCSV(["name", "note"], [{name: "A, B", note: 'say "hi"'}]);
  assert.deepEqual(P.rowsToTable(P.parseDelimited(csv, ",")).records,
    [{name: "A, B", note: 'say "hi"'}]);

  // JSON
  const jsonValue = {a: [1, true, null], b: {c: "x"}};
  assert.deepEqual(P.parseJSONValue(P.serializeJSON(jsonValue)), jsonValue);

  // YAML (sample config, edited)
  const yamlValue = P.parseYAML(sample("config.yaml"));
  yamlValue.server.port = 9090;
  yamlValue.features.push({name: "new-flag", enabled: true});
  yamlValue.regions.push("APAC");
  assert.deepEqual(P.parseYAML(P.serializeYAML(yamlValue)), yamlValue);

  // XML (sample catalog, edited)
  const root = P.parseXML(sample("catalog.xml"));
  root.attrs.store = "Edited & Co";
  root.children[0].children[1].text = "99";
  root.children.push({tag: "product", attrs: {id: "5"}, children: [
    {tag: "name", attrs: {}, children: [], text: "New <Thing>"}], text: ""});
  const reparsed = P.parseXML(P.serializeXML(root));
  assert.equal(reparsed.attrs.store, "Edited & Co");
  assert.equal(reparsed.children[0].children[1].text, "99");
  assert.equal(reparsed.children.at(-1).children[0].text, "New <Thing>");

  // SQL (sample shop, edited)
  const tables = P.parseSQL(sample("shop.sql"));
  tables[0].name = "clients";
  for (const tb of tables) for (const fk of tb.fks)
    if (fk.refTable === "customers") fk.refTable = "clients";
  tables[2].columns.push({name: "sku", type: "VARCHAR(40)", pk: false, fk: false, notNull: false});
  const sqlAgain = P.parseSQL(P.serializeSQL(tables));
  assert.equal(sqlAgain[0].name, "clients");
  assert.ok(sqlAgain.some(tb => tb.fks.some(f => f.refTable === "clients")));
  assert.ok(sqlAgain[2].columns.some(c => c.name === "sku" && c.type === "VARCHAR(40)"));
  assert.ok(sqlAgain[2].fks.some(f => f.column === "category_id"));

  // INI (edited, secrets preserved in the file the user downloads)
  const ini = P.parseINI(sample("settings.ini"));
  ini.entries.find(e => e.key === "port" && e.section === "server").value = "9090";
  ini.entries.push({section: "mail", key: "retries", value: "3", masked: false});
  const iniAgain = P.parseINI(P.serializeINI(ini.entries));
  assert.equal(iniAgain.entries.length, ini.entries.length);
  assert.equal(iniAgain.entries.find(e => e.key === "port" && e.section === "server").value, "9090");
  assert.equal(iniAgain.entries.find(e => e.key === "password").value, "PLACEHOLDER-change-me");

  // Log (edited)
  const log = P.parseLog(sample("app.log"));
  log.entries[7].level = "WARN";
  log.entries.push({time: "2026-12-24 08:20:00", level: "INFO", message: "recovered"});
  const logAgain = P.parseLog(P.serializeLog(log.entries));
  assert.equal(logAgain.entries.length, log.entries.length);
  assert.equal(logAgain.entries[7].level, "WARN");
  assert.equal(logAgain.entries.at(-1).message, "recovered");
});

test("editing: HTML table surgery on the source", () => {
  const html = sample("page.html");
  let out = P.htmlEditTable(html, 0, {type: "cell", row: 0, col: 2, value: "49"});
  assert.match(out, /<td>49<\/td>/);
  out = P.htmlEditTable(out, 0, {type: "header", col: 0, value: "Item"});
  assert.match(out, /<th>Item<\/th>/);
  out = P.htmlEditTable(out, 0, {type: "addRow"});
  assert.equal(P.parseHTML(out).tables[0].records.length, 4);
  out = P.htmlEditTable(out, 0, {type: "deleteRow", row: 3});
  assert.equal(P.parseHTML(out).tables[0].records.length, 3);
  out = P.htmlEditTable(out, 0, {type: "addColumn", name: "Stock"});
  assert.deepEqual(P.parseHTML(out).tables[0].headers, ["Item", "Was", "Now", "Stock"]);
  out = P.htmlEditTable(out, 0, {type: "deleteColumn", col: 3});
  assert.deepEqual(P.parseHTML(out).tables[0].headers, ["Item", "Was", "Now"]);
  // values are escaped, never injected as markup
  out = P.htmlEditTable(html, 0, {type: "cell", row: 0, col: 0, value: "<script>x</script>"});
  assert.ok(!out.includes("<script>x</script>"));
  assert.match(out, /&lt;script&gt;/);
});
