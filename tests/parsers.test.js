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

test("TOML: tables, arrays of tables, dotted keys, scalars, round-trip", () => {
  const v = P.parseTOML([
    'title = "Northwind" # comment',
    "version = 2",
    "ratio = 1.5",
    "debug = false",
    "released = 2026-12-24",
    'regions = ["NA", "EU"]',
    "point = {x = 1, y = 2}",
    "[server]",
    'host = "0.0.0.0"',
    "port = 8080",
    "[database.pool]",
    "max = 20",
    "[[features]]",
    'name = "express"',
    "enabled = true",
    "[[features]]",
    'name = "gift-cards"',
    "enabled = false",
  ].join("\n"));
  assert.equal(v.title, "Northwind");
  assert.equal(v.ratio, 1.5);
  assert.equal(v.released, "2026-12-24");
  assert.deepEqual(v.regions, ["NA", "EU"]);
  assert.deepEqual(v.point, {x: 1, y: 2});
  assert.equal(v.server.port, 8080);
  assert.equal(v.database.pool.max, 20);
  assert.equal(v.features.length, 2);
  assert.equal(v.features[1].enabled, false);
  assert.deepEqual(P.parseTOML(P.serializeTOML(v)), v);
  assert.equal(P.parseTOML("a.b.c = 1\n").a.b.c, 1);
  assert.equal(P.parseTOML("hex = 0xFF\nbig = 1_000\n").hex, 255);
  assert.throws(() => P.parseTOML("not toml at all"));
});

test("ICS: events, all-day, unescaping, round-trip", () => {
  const {events, calendarName} = P.parseICS([
    "BEGIN:VCALENDAR", "X-WR-CALNAME:Team",
    "BEGIN:VEVENT", "UID:a@x", "DTSTART:20261228T100000Z", "DTEND:20261228T113000Z",
    "SUMMARY:Launch\\, phase 1", "LOCATION:Main office", "STATUS:CONFIRMED", "END:VEVENT",
    "BEGIN:VEVENT", "UID:b@x", "DTSTART;VALUE=DATE:20261230",
    "SUMMARY:Inventory", "END:VEVENT", "END:VCALENDAR",
  ].join("\r\n"));
  assert.equal(calendarName, "Team");
  assert.equal(events.length, 2);
  assert.equal(events[0].summary, "Launch, phase 1");
  assert.equal(events[0].start, "2026-12-28 10:00 UTC");
  assert.equal(events[1].allDay, true);
  assert.equal(events[1].start, "2026-12-30");
  const again = P.parseICS(P.serializeICS(events)).events;
  assert.equal(again[0].summary, "Launch, phase 1");
  assert.equal(again[0].start, "2026-12-28 10:00 UTC");
  assert.equal(again[1].allDay, true);
  assert.throws(() => P.parseICS("BEGIN:VCALENDAR\nEND:VCALENDAR"));
});

test("VCF: contacts, multiple phones/emails, round-trip", () => {
  const {contacts} = P.parseVCF([
    "BEGIN:VCARD", "VERSION:3.0", "FN:Sara Haddad", "ORG:Northwind",
    "TITLE:Marketing lead", "TEL:+213 555 010 101", "TEL:+213 555 010 199",
    "EMAIL:sara@example.com", "ADR:;;12 Market Street;Algiers;;;;", "END:VCARD",
    "BEGIN:VCARD", "VERSION:3.0", "N:Benali;Omar;;;", "EMAIL:omar@example.com", "END:VCARD",
  ].join("\r\n"));
  assert.equal(contacts.length, 2);
  assert.equal(contacts[0].name, "Sara Haddad");
  assert.match(contacts[0].phone, /010 101; \+213 555 010 199/);
  assert.match(contacts[0].address, /Market Street, Algiers/);
  assert.equal(contacts[1].name, "Omar Benali");
  const again = P.parseVCF(P.serializeVCF(contacts)).contacts;
  assert.equal(again[0].email, "sara@example.com");
  assert.equal(again[1].name, "Omar Benali");
});

test("Subtitles: SRT and VTT parsing, timing, round-trip", () => {
  const srt = P.parseSubtitles(
    "1\n00:00:01,000 --> 00:00:03,500\nWelcome.\n\n2\n00:00:04,000 --> 00:00:06,000\n<i>Sale</i> ends Sunday.\n");
  assert.equal(srt.kind, "srt");
  assert.equal(srt.cues.length, 2);
  assert.equal(srt.cues[0].start, 1);
  assert.equal(srt.cues[0].end, 3.5);
  assert.equal(srt.cues[1].text, "Sale ends Sunday.");
  assert.deepEqual(P.parseSubtitles(P.serializeSubtitles(srt.cues, "srt")).cues, srt.cues);

  const vtt = P.parseSubtitles(
    "WEBVTT\n\n00:01.000 --> 00:03.000\nHello\n\n00:04.500 --> 00:06.000 align:start\nWorld\n");
  assert.equal(vtt.kind, "vtt");
  assert.equal(vtt.cues[1].start, 4.5);
  assert.equal(P.formatSubtitleTime(3661.5, "vtt"), "01:01:01.500");
  assert.equal(P.parseSubtitleTime("01:01:01,500"), 3661.5);
  assert.throws(() => P.parseSubtitles("no cues here"));
});

test("Notebook and HAR: shape validation and summaries", () => {
  const nb = P.parseNotebook(JSON.stringify({
    cells: [
      {cell_type: "markdown", source: ["# Title\n", "\n", "Intro"]},
      {cell_type: "code", source: "print(1)", outputs: [{output_type: "stream"}], execution_count: 1},
    ],
    metadata: {kernelspec: {display_name: "Python 3"}, language_info: {name: "python"}},
    nbformat: 4, nbformat_minor: 5,
  }));
  assert.equal(nb.cells.length, 2);
  assert.equal(nb.codeCells, 1);
  assert.equal(nb.headings[0].text, "Title");
  assert.equal(nb.kernel, "Python 3");
  assert.throws(() => P.parseNotebook("{}"));

  const har = P.parseHAR({log: {creator: {name: "DevTools", version: "1"}, entries: [
    {time: 100, request: {method: "GET", url: "https://shop.example.com/api/products"},
     response: {status: 200, content: {size: 512, mimeType: "application/json; charset=utf-8"}}},
    {time: 50, request: {method: "POST", url: "https://shop.example.com/api/cart"},
     response: {status: 404, content: {size: 64, mimeType: "application/json"}}},
  ]}});
  assert.equal(har.entries.length, 2);
  assert.equal(har.entries[0].host, "shop.example.com");
  assert.equal(har.entries[0].type, "application/json");
  assert.equal(har.errors, 1);
  assert.equal(har.totalTime, 150);
  assert.throws(() => P.parseHAR("{}"));
});

test("GeoJSON: features, bbox, geometry types", () => {
  const geo = P.parseGeoJSON({type: "FeatureCollection", features: [
    {type: "Feature", properties: {name: "Algiers"},
     geometry: {type: "Point", coordinates: [3.042, 36.753]}},
    {type: "Feature", properties: {name: "Route"},
     geometry: {type: "LineString", coordinates: [[3.042, 36.753], [6.614, 36.365]]}},
  ]});
  assert.equal(geo.features.length, 2);
  assert.equal(geo.features[0].lon, 3.042);
  assert.equal(geo.types.Point, 1);
  assert.equal(geo.coordCount, 3);
  assert.deepEqual(geo.bbox, [3.042, 36.365, 6.614, 36.753]);
  assert.throws(() => P.parseGeoJSON({type: "FeatureCollection", features: []}));
});

test("GPX: waypoints, track distance, round-trip", () => {
  const gpx = P.parseGPX(`<?xml version="1.0"?>
<gpx version="1.1" xmlns="http://www.topografix.com/GPX/1/1">
  <metadata><name>Morning hike</name></metadata>
  <wpt lat="36.753" lon="3.042"><ele>120</ele><name>Trailhead</name></wpt>
  <trk><trkseg>
    <trkpt lat="36.753" lon="3.042"><ele>120</ele></trkpt>
    <trkpt lat="36.764" lon="3.063"><ele>415</ele></trkpt>
  </trkseg></trk>
</gpx>`);
  assert.equal(gpx.name, "Morning hike");
  assert.equal(gpx.waypoints[0].name, "Trailhead");
  assert.equal(gpx.trackPoints.length, 2);
  assert.ok(gpx.distanceKm > 2 && gpx.distanceKm < 2.6);
  assert.equal(gpx.maxEle, 415);
  const again = P.parseGPX(P.serializeGPX(gpx));
  assert.equal(again.waypoints[0].name, "Trailhead");
  assert.equal(again.trackPoints.length, 2);
  assert.throws(() => P.parseGPX("<html></html>"));
});

test("ZIP: listing from central directory, stored extraction, sniffing", async () => {
  const bytes = P.buildStoredZip([
    {name: "README.md", content: "# Shop\n"},
    {name: "assets/app.js", content: "console.log(1);\n"},
    {name: "data/", content: ""},
  ]);
  const entries = P.parseZipEntries(bytes);
  assert.equal(entries.length, 3);
  assert.equal(entries[0].name, "README.md");
  assert.equal(entries[0].size, 7);
  assert.equal(entries[2].dir, true);
  assert.equal(await P.extractZipText(bytes, "assets/app.js"), "console.log(1);\n");
  assert.equal(P.sniffBinaryFormat(bytes, "project.zip"), "zip");
  assert.equal(P.crc32(new TextEncoder().encode("123456789")), 0xCBF43926);
  assert.equal(P.formatBytes(1536), "1.5 KB");
  assert.throws(() => P.parseZipEntries(new Uint8Array([1, 2, 3])));
});

test("DOCX: headings, paragraphs, tables, core properties", async () => {
  const bytes = P.buildStoredZip([
    {name: "docProps/core.xml", content:
      '<cp:coreProperties xmlns:cp="urn:x" xmlns:dc="urn:y">' +
      "<dc:title>Quarterly Report</dc:title><dc:creator>Northwind</dc:creator></cp:coreProperties>"},
    {name: "word/document.xml", content:
      '<w:document xmlns:w="urn:w"><w:body>' +
      '<w:p><w:pPr><w:pStyle w:val="Heading1"/></w:pPr><w:r><w:t>Highlights</w:t></w:r></w:p>' +
      "<w:p><w:r><w:t>Sales grew this quarter.</w:t></w:r></w:p>" +
      "<w:tbl><w:tr><w:tc><w:p><w:r><w:t>Product</w:t></w:r></w:p></w:tc>" +
      "<w:tc><w:p><w:r><w:t>Units</w:t></w:r></w:p></w:tc></w:tr>" +
      "<w:tr><w:tc><w:p><w:r><w:t>Backpack</w:t></w:r></w:p></w:tc>" +
      "<w:tc><w:p><w:r><w:t>412</w:t></w:r></w:p></w:tc></w:tr></w:tbl>" +
      "</w:body></w:document>"},
  ]);
  assert.equal(P.sniffBinaryFormat(bytes, "report.docx"), "docx");
  assert.equal(P.sniffBinaryFormat(bytes, "report.zip"), "docx"); // content wins
  const doc = await P.parseDocx(bytes);
  assert.equal(doc.title, "Quarterly Report");
  assert.equal(doc.creator, "Northwind");
  assert.equal(doc.headings[0].text, "Highlights");
  assert.equal(doc.tables[0].records[0].Units, "412");
  assert.match(doc.text, /Sales grew/);
});

test("Images: PNG/JPEG/GIF/WebP/SVG headers", () => {
  const png = new Uint8Array(64);
  png.set([0x89, 0x50, 0x4E, 0x47, 0x0D, 0x0A, 0x1A, 0x0A]);
  const pngView = new DataView(png.buffer);
  pngView.setUint32(8, 13); png.set([0x49, 0x48, 0x44, 0x52], 12); // IHDR
  pngView.setUint32(16, 800); pngView.setUint32(20, 600);
  png[24] = 8; png[25] = 6;
  const pngInfo = P.parseImageHeader(png);
  assert.deepEqual([pngInfo.format, pngInfo.width, pngInfo.height], ["PNG", 800, 600]);
  assert.match(pngInfo.detail, /RGBA/);

  const jpeg = new Uint8Array([0xFF, 0xD8, 0xFF, 0xE0, 0, 16,
    ...new Array(14).fill(0),
    0xFF, 0xC0, 0, 17, 8, 0x02, 0x58, 0x03, 0x20, 3, 1, 0x22, 0, 2, 0x11, 1, 3, 0x11, 1,
    0xFF, 0xD9]);
  const jpegInfo = P.parseImageHeader(jpeg);
  assert.deepEqual([jpegInfo.format, jpegInfo.width, jpegInfo.height], ["JPEG", 800, 600]);

  const gif = new Uint8Array(32);
  gif.set(new TextEncoder().encode("GIF89a"));
  new DataView(gif.buffer).setUint16(6, 320, true);
  new DataView(gif.buffer).setUint16(8, 240, true);
  const gifInfo = P.parseImageHeader(gif);
  assert.deepEqual([gifInfo.format, gifInfo.width, gifInfo.height], ["GIF", 320, 240]);

  const webp = new Uint8Array(32);
  webp.set(new TextEncoder().encode("RIFF"), 0);
  webp.set(new TextEncoder().encode("WEBP"), 8);
  webp.set(new TextEncoder().encode("VP8X"), 12);
  webp[24] = 0x7F; webp[25] = 0x02; // width-1 = 639
  webp[27] = 0xDF; webp[28] = 0x01; // height-1 = 479
  const webpInfo = P.parseImageHeader(webp);
  assert.deepEqual([webpInfo.format, webpInfo.width, webpInfo.height], ["WebP", 640, 480]);

  const svg = P.parseSvgInfo(
    '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 400"><title>Logo</title></svg>');
  assert.deepEqual([svg.format, svg.width, svg.height, svg.title], ["SVG", 640, 400, "Logo"]);
  assert.throws(() => P.parseImageHeader(new Uint8Array([1, 2, 3, 4])));
});

test("detectFormat: new extensions and content sniffing", () => {
  assert.equal(P.detectFormat("a.toml", ""), "toml");
  assert.equal(P.detectFormat("a.ics", ""), "ics");
  assert.equal(P.detectFormat("a.vcf", ""), "vcf");
  assert.equal(P.detectFormat("a.srt", ""), "subtitle");
  assert.equal(P.detectFormat("a.vtt", ""), "subtitle");
  assert.equal(P.detectFormat("a.ipynb", ""), "ipynb");
  assert.equal(P.detectFormat("a.har", ""), "har");
  assert.equal(P.detectFormat("a.geojson", ""), "geojson");
  assert.equal(P.detectFormat("a.gpx", ""), "gpx");
  assert.equal(P.detectFormat("a.zip", ""), "zip");
  assert.equal(P.detectFormat("a.docx", ""), "docx");
  assert.equal(P.detectFormat("a.png", ""), "image");
  assert.equal(P.detectFormat("a.svg", ""), "image");

  assert.equal(P.detectFormat("paste.txt", "BEGIN:VCALENDAR\nBEGIN:VEVENT"), "ics");
  assert.equal(P.detectFormat("paste.txt", "BEGIN:VCARD\nFN:Sara"), "vcf");
  assert.equal(P.detectFormat("paste.txt", "WEBVTT\n\n00:01.000 --> 00:02.000\nHi"), "subtitle");
  assert.equal(P.detectFormat("paste.txt", "1\n00:00:01,000 --> 00:00:02,000\nHi"), "subtitle");
  assert.equal(P.detectFormat("paste.txt", 'title = "Shop"\n[server]\nport = 8080'), "toml");
  assert.equal(P.detectFormat("paste.txt",
    JSON.stringify({cells: [], nbformat: 4})), "ipynb");
  assert.equal(P.detectFormat("paste.txt",
    JSON.stringify({log: {entries: []}})), "har");
  assert.equal(P.detectFormat("paste.txt",
    JSON.stringify({type: "FeatureCollection", features: []})), "geojson");
  assert.equal(P.detectFormat("paste.txt", '<gpx version="1.1"></gpx>'), "gpx");
  assert.equal(P.detectFormat("paste.txt", '<svg viewBox="0 0 10 10"></svg>'), "image");
  // INI still wins for plain unquoted config
  assert.equal(P.detectFormat("paste.txt", "[app]\nname = shop\ndebug = false\nport = 8080"), "ini");
});

test("compatibility matrix: new formats", () => {
  assert.deepEqual(P.compatibleOutputs("toml"), ["diagram", "table", "summary"]);
  assert.deepEqual(P.compatibleOutputs("ics"), ["table", "summary"]);
  assert.deepEqual(P.compatibleOutputs("vcf"), ["table", "summary"]);
  assert.deepEqual(P.compatibleOutputs("subtitle"), ["table", "chart", "summary"]);
  assert.deepEqual(P.compatibleOutputs("ipynb"), ["outline", "table", "summary"]);
  assert.deepEqual(P.compatibleOutputs("har"), ["table", "chart", "summary"]);
  assert.deepEqual(P.compatibleOutputs("geojson"), ["diagram", "table", "summary"]);
  assert.deepEqual(P.compatibleOutputs("gpx"), ["diagram", "table", "summary"]);
  assert.deepEqual(P.compatibleOutputs("zip"), ["table", "chart", "summary"]);
  assert.deepEqual(P.compatibleOutputs("docx"), ["outline", "table", "summary"]);
  assert.deepEqual(P.compatibleOutputs("image"), ["diagram", "table", "summary"]);
  for (const f of P.FORMATS) assert.ok(P.COMPAT[f], f);
});
