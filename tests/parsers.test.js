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
