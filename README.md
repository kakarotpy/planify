# Planify

**Drop a file. Get the plan.**

[![Try the live demo](https://img.shields.io/badge/%E2%96%B6%20Try%20the%20live%20demo-planify.kakarot.cc.cd-e8930c?style=for-the-badge)](https://planify.kakarot.cc.cd)

Planify turns any file into diagrams, tables, charts and outlines — instantly,
in your browser. Give it a spreadsheet, a database schema, a JSON response, a
config file, a calendar, a subtitle track, a notebook, a ZIP archive or an
image, and it redraws the contents as something you can actually read:
sortable tables, entity-relationship diagrams, collapsible trees, heading
outlines, simple maps, summaries and charts.

Everything runs **100% locally**. Your files are never uploaded to a server —
there is no server. Close the tab and the data is gone.

> ⭐ **If Planify saves you a trip to some sketchy online converter, please
> [star this repository](https://github.com/kakarotpy/planify)** — it is the
> simplest way to help more people find it. Thank you!

![Planify home](https://planify.kakarot.cc.cd/docs/screenshots/home.png)

## Features

- **Drag & drop anywhere**, file picker, or paste raw text — the format is
  detected automatically from the extension, the content, and (for binary
  files) the magic bytes, so a mislabelled file still opens correctly.
- **From → To chooser**: say what you are giving Planify and which view you
  want first (diagram, table, chart, outline or summary). Incompatible views
  are disabled with an explanation, a forced format overrides detection, and
  the chosen view is shown first. Leave both on Auto for the magic.
- **CSV / TSV / Excel (.xlsx)** → sortable, searchable table with column-type
  detection, per-column summaries (min / max / average / sum / distinct) and
  an instant bar or line chart.
- **SQL DDL** → interactive entity-relationship diagram: draggable tables,
  zoom and pan, foreign-key edges with crow's-foot ends, PK/FK badges.
- **JSON / XML / YAML / TOML** → collapsible structure tree with
  node/depth/key stats, plus a table view for arrays of objects and repeated
  XML elements.
- **Markdown / HTML / PDF / DOCX** → headings outline, extracted tables, and
  link/image/word statistics. PDFs are read from their text layer, page by
  page; DOCX text, headings and tables are read from the document XML inside
  the file, decompressed locally in your browser.
- **Logs** → timestamp / level / message table with error rows highlighted,
  a level-count chart, and error/warning totals.
- **INI / ENV / config** → sections and keys as a table. Values whose keys
  look like secrets (`password`, `token`, `api_key`, …) are masked in the
  interface and in summary exports; downloading your edited config file
  keeps the real values, since it is your file coming back to you.
- **Calendar (.ics) and contacts (.vcf)** → events and contacts as editable
  tables; download the edited file back in the same format.
- **Subtitles (.srt / .vtt)** → cue table with start/end timings, a
  cue-duration chart, and editable cue text and times.
- **Jupyter notebooks (.ipynb)** → headings outline from Markdown cells, a
  table of every cell (type, source, outputs), kernel/language summary.
  Cell sources and types are editable; outputs are shown as counts, not
  rendered.
- **HAR network logs** → every request as a table (method, URL, status,
  time, size, type), a status chart, and error totals. Method, URL and
  status are editable.
- **GeoJSON / GPX** → features, waypoints and tracks drawn on a simple map
  (no map tiles, no network), with a data table, bounding box, track
  distance and elevation. Point coordinates and waypoint fields are editable.
- **ZIP archives** → full contents listing (path, size, compressed size,
  modified date), size-by-type chart and compression summary. Listing only:
  files inside the archive are not extracted or changed.
- **Images (PNG / JPG / GIF / WebP / SVG)** → preview, dimensions, aspect
  ratio, basic header metadata (color type, components, frames, SVG
  viewBox/title, PNG text chunks) and a sampled color palette for raster
  images. Read-only.
- **Edit in the preview**: most views are editable in place — table cells,
  rows and columns; JSON/YAML/TOML tree values and keys with type checking;
  XML elements, attributes and text; SQL table/column names and types; log,
  config, calendar, contact, subtitle, notebook, HAR, GeoJSON and GPX
  entries; and a live source editor for Markdown, HTML and plain text.
  Stats, charts and exports update as you edit, with undo (Ctrl+Z), reset to
  the original, a dirty indicator, and **Download edited file** in the
  original format. Your original file is never touched. PDF, ZIP, DOCX and
  image previews are read-only (download gives the extracted text, the
  archive listing, or a metadata summary).
- **Exports**: cleaned CSV, Markdown tables and summaries, Mermaid diagrams
  (`erDiagram` / `mindmap`) copied to the clipboard, ER diagram as SVG or PNG.
- **Built-in samples** for every format — one click, no file needed.
- **English / Arabic** interface with proper RTL, **light / dark** themes.
- No build step, no dependencies to install. One HTML file, one CSS file,
  one JS file. (Excel and PDF support load their readers on demand — see
  Privacy. Everything else, including ZIP/DOCX decompression, uses only
  built-in browser APIs.)

## Screenshots

| | |
|---|---|
| ![CSV table and chart](https://planify.kakarot.cc.cd/docs/screenshots/csv.png) | ![SQL entity diagram](https://planify.kakarot.cc.cd/docs/screenshots/sql.png) |
| ![JSON tree](https://planify.kakarot.cc.cd/docs/screenshots/json.png) | ![XML tree and table](https://planify.kakarot.cc.cd/docs/screenshots/xml.png) |
| ![Log table and level chart](https://planify.kakarot.cc.cd/docs/screenshots/log.png) | ![Arabic RTL](https://planify.kakarot.cc.cd/docs/screenshots/arabic.png) |

## Quick start

**[Try it live](https://planify.kakarot.cc.cd)** — no install, nothing to
upload.

Or clone and open — that's it:

```bash
git clone https://github.com/kakarotpy/planify.git
cd planify
# open index.html in your browser, or serve the folder:
python3 -m http.server 8000
# then visit http://localhost:8000
```

Try the files in [`samples/`](samples/), or use the sample buttons in the app.
Parser unit tests run with `node --test`.

## Supported formats

| Format | What you get |
|---|---|
| `.csv`, `.tsv` (`,` `;` tab `\|` auto-detected) | Table, types, summaries, chart |
| `.xlsx`, `.xls` (first sheet) | Table, types, summaries, chart |
| `.sql` (`CREATE TABLE` DDL) | ER diagram, schema cards, Mermaid/SVG/PNG export |
| `.json` `.jsonl` `.ndjson` | Collapsible tree, stats, array-as-table, Mermaid/Markdown export. NDJSON, BOM, comments and trailing commas are accepted |
| `.xml` | Collapsible tree (elements, attributes, text), repeated-element table, stats |
| `.yaml`, `.yml` | Collapsible tree, stats, array-as-table (safe subset parser) |
| `.toml` | Collapsible tree, stats, array-of-tables as table |
| `.md`, `.markdown` | Headings outline, pipe tables, link/image/code stats |
| `.html`, `.htm` | Title, heading outline, extracted tables, link/image stats |
| `.log` (or log-shaped text) | Entry table, level chart, error/warning counts |
| `.ini`, `.env`, `.conf`, `.cfg` | Sections & keys table, secrets masked |
| `.ics` | Events table (title, start, end, location, status), editable |
| `.vcf` | Contacts table (name, phone, email, organization, address), editable |
| `.srt`, `.vtt` | Cue table with timings, duration chart, editable |
| `.ipynb` | Headings outline, cells table, kernel/language summary |
| `.har` | Requests table, status chart, size/time totals |
| `.geojson` | Simple map, features table, bounding box |
| `.gpx` | Track/waypoint map, points table, distance and elevation |
| `.zip` | Contents listing, size-by-type chart (read-only, no extraction) |
| `.docx` | Headings outline, tables, extracted text (read-only) |
| `.png`, `.jpg`, `.gif`, `.webp`, `.svg` | Preview, dimensions, header metadata, palette (read-only) |
| `.pdf` | Per-page text, outline, table-ish rows, page/word stats |
| `.txt`, anything else | Structure summary and outline |

Pasted text is detected by content, so you can paste a schema, a log excerpt,
a calendar invite or a TOML config without saving a file first. The
From → To chooser can force a format when detection would guess wrong.

Known limits, honestly:

- The YAML parser covers the common subset (nested maps/lists, flow
  collections, quoted scalars, comments, block scalars) rather than the full
  spec. The TOML parser likewise covers tables, arrays of tables, dotted
  keys, strings, numbers, booleans, datetimes (kept as text), arrays and
  inline tables; exotic values may be rejected.
- PDF extraction reads the embedded text layer only, so scanned PDFs without
  text produce little or nothing — there is no OCR.
- DOCX support reads paragraphs, heading styles and tables from
  `word/document.xml`. It is not a Word renderer: complex layout, tracked
  changes, footnotes, headers/footers and embedded objects are not shown,
  and the preview cannot be edited or saved back as DOCX.
- ZIP support is a contents listing read from the archive directory
  (including ZIP64 sizes). Encrypted or multi-part archives are not opened,
  and files are not extracted in the interface.
- Image metadata comes from the file header only — dimensions, color type,
  JPEG components/progressive flag, GIF frame count (approximate), WebP
  variant, SVG viewBox/title and PNG text chunks. There is no full EXIF
  reader, and images cannot be edited.
- The GeoJSON/GPX map is a plain coordinate plot with no map tiles or
  projection correction, so shapes near the poles will look stretched.
  GPX distance is a straight-line (haversine) sum over track points.
- Notebook outputs are counted, not rendered; HAR editing covers method,
  URL and status, not headers or bodies. Calendar recurrence rules (RRULE)
  are not expanded — each stored event is one row.
- Excel reads the first sheet only.

## Privacy

Planify is a static page. Parsing, rendering and exporting all happen in
your browser tab; no file content is sent anywhere. The only network
requests are for fonts and, on demand, two reader libraries: SheetJS when
you open an Excel file and pdf.js when you open a PDF. Self-host those too
if you want a fully offline copy.

## Roadmap

- [ ] Multi-sheet Excel workbooks
- [ ] Shareable diagram links (state encoded in the URL, still no server)

## Contributing

Issues and pull requests are welcome — see [CONTRIBUTING.md](CONTRIBUTING.md).
Please keep the zero-build, zero-upload principles intact.

## License

Planify is **source-available** and **free for personal and other
noncommercial use**. **Commercial use is not permitted** under this license.
It is not distributed under an OSI-approved open-source license.

Licensed under the [PolyForm Noncommercial License 1.0.0](LICENSE).
