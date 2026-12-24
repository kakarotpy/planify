# Planify

**Drop a file. Get the plan.**

Planify turns any file into diagrams, tables, charts and outlines — instantly,
in your browser. Give it a spreadsheet, a database schema, a JSON response, a
config file, a server log or a PDF, and it redraws the contents as something
you can actually read: sortable tables, entity-relationship diagrams,
collapsible trees, heading outlines, summaries and charts.

Everything runs **100% locally**. Your files are never uploaded to a server —
there is no server. Close the tab and the data is gone.

**Live demo:** https://planify.kakarot.cc.cd

![Planify home](docs/screenshots/home.png)

## Features

- **Drag & drop anywhere**, file picker, or paste raw text — the format is
  detected automatically from the extension and the content.
- **From → To chooser**: say what you are giving Planify and which view you
  want first (diagram, table, chart, outline or summary). Incompatible views
  are disabled with an explanation, a forced format overrides detection, and
  the chosen view is shown first. Leave both on Auto for the magic.
- **CSV / TSV / Excel (.xlsx)** → sortable, searchable table with column-type
  detection, per-column summaries (min / max / average / sum / distinct) and
  an instant bar or line chart.
- **SQL DDL** → interactive entity-relationship diagram: draggable tables,
  zoom and pan, foreign-key edges with crow's-foot ends, PK/FK badges.
- **JSON / XML / YAML** → collapsible structure tree with node/depth/key
  stats, plus a table view for arrays of objects and repeated XML elements.
- **Markdown / HTML / PDF** → headings outline, extracted tables, and
  link/image/word statistics. PDFs are read from their text layer, page by
  page, with heading-like lines as the outline.
- **Logs** → timestamp / level / message table with error rows highlighted,
  a level-count chart, and error/warning totals.
- **INI / ENV / config** → sections and keys as a table. Values whose keys
  look like secrets (`password`, `token`, `api_key`, …) are masked in the
  interface and in summary exports; downloading your edited config file
  keeps the real values, since it is your file coming back to you.
- **Edit in the preview**: every view is editable in place — table cells,
  rows and columns; JSON/YAML tree values and keys with type checking;
  XML elements, attributes and text; SQL table/column names and types;
  log and config entries; and a live source editor for Markdown, HTML and
  plain text. Stats, charts and exports update as you edit, with undo
  (Ctrl+Z), reset to the original, a dirty indicator, and **Download
  edited file** in the original format (CSV, JSON, YAML, XML, SQL, INI,
  log, Markdown, HTML, Excel). Your original file is never touched.
  PDF previews are read-only (download gives the extracted text).
- **Exports**: cleaned CSV, Markdown tables and summaries, Mermaid diagrams
  (`erDiagram` / `mindmap`) copied to the clipboard, ER diagram as SVG or PNG.
- **Built-in samples** for every format — one click, no file needed.
- **English / Arabic** interface with proper RTL, **light / dark** themes.
- No build step, no dependencies to install. One HTML file, one CSS file,
  one JS file. (Excel and PDF support load their readers on demand — see
  Privacy.)

## Screenshots

| | |
|---|---|
| ![CSV table and chart](docs/screenshots/csv.png) | ![SQL entity diagram](docs/screenshots/sql.png) |
| ![JSON tree](docs/screenshots/json.png) | ![XML tree and table](docs/screenshots/xml.png) |
| ![Log table and level chart](docs/screenshots/log.png) | ![Arabic RTL](docs/screenshots/arabic.png) |

## Quick start

Clone and open — that's it:

```bash
git clone https://github.com/kakarotpy/planify.git
cd planify
# open index.html in your browser, or serve the folder:
python3 -m http.server 8000
# then visit http://localhost:8000
```

Try the files in [`samples/`](samples/), or use the sample buttons in the app.
Parser unit tests run with `node --test tests/parsers.test.js`.

## Supported formats

| Format | What you get |
|---|---|
| `.csv`, `.tsv` (`,` `;` tab `\|` auto-detected) | Table, types, summaries, chart |
| `.xlsx`, `.xls` (first sheet) | Table, types, summaries, chart |
| `.sql` (`CREATE TABLE` DDL) | ER diagram, schema cards, Mermaid/SVG/PNG export |
| `.json` `.jsonl` `.ndjson` | Collapsible tree, stats, array-as-table, Mermaid/Markdown export. NDJSON, BOM, comments and trailing commas are accepted |
| `.xml` | Collapsible tree (elements, attributes, text), repeated-element table, stats |
| `.yaml`, `.yml` | Collapsible tree, stats, array-as-table (safe subset parser) |
| `.md`, `.markdown` | Headings outline, pipe tables, link/image/code stats |
| `.html`, `.htm` | Title, heading outline, extracted tables, link/image stats |
| `.log` (or log-shaped text) | Entry table, level chart, error/warning counts |
| `.ini`, `.env`, `.conf`, `.cfg` | Sections & keys table, secrets masked |
| `.pdf` | Per-page text, outline, table-ish rows, page/word stats |
| `.txt`, anything else | Structure summary and outline |

Pasted text is detected by content, so you can paste a schema, a log excerpt
or a YAML config without saving a file first. The From → To chooser can force
a format when detection would guess wrong.

Known limits, honestly: the YAML parser covers the common subset (nested
maps/lists, flow collections, quoted scalars, comments, block scalars) rather
than the full spec; PDF extraction reads the embedded text layer only, so
scanned PDFs without text produce little or nothing — there is no OCR.

## Privacy

Planify is a static page. Parsing, rendering and exporting all happen in
your browser tab; no file content is sent anywhere. The only network
requests are for fonts and, on demand, two reader libraries: SheetJS when
you open an Excel file and pdf.js when you open a PDF. Self-host those too
if you want a fully offline copy.

## Roadmap

- [ ] Multi-sheet Excel workbooks
- [ ] Image files: dimensions, palette, EXIF summary
- [ ] Shareable diagram links (state encoded in the URL, still no server)

## Contributing

Issues and pull requests are welcome — see [CONTRIBUTING.md](CONTRIBUTING.md).
Please keep the zero-build, zero-upload principles intact.

## License

Planify is **free for personal and other noncommercial use**. **Commercial
use is not permitted** under this license.

Licensed under the [PolyForm Noncommercial License 1.0.0](LICENSE).
