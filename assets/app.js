/* Planify — any file to plan. 100% client-side; files never leave the device. */
"use strict";

/* ================= i18n ================= */
const I18N = {
en:{
  brandTag:"any file → plan",
  privacyPill:"100% local — files never leave your device",
  heroKicker:"CSV · EXCEL · SQL · JSON · XML · YAML · TOML · MARKDOWN · HTML · LOG · INI · ICS · VCF · SRT · IPYNB · HAR · GEOJSON · GPX · ZIP · DOCX · IMAGE · PDF",
  heroTitle:'Drop a file.<br>Get the <em>plan</em>.',
  heroSub:"Planify reads messy files and redraws them as clean tables, entity diagrams, trees and charts — instantly, in your browser. Nothing is uploaded, ever.",
  fromLabel:"FROM", toLabel:"TO",
  chooserAria:"Choose the input format and the view you want first",
  hintAuto:"Drop anything — Planify detects the format and picks the best view.",
  hintFrom:(f,outs)=>`${f} can become: ${outs}. Other views are disabled.`,
  hintToFirst:(o)=>`The ${o} view will be shown first.`,
  name_auto:"Auto — detect format", name_csv:"CSV — spreadsheet", name_xlsx:"Excel — .xlsx",
  name_sql:"SQL — schema", name_json:"JSON — data", name_xml:"XML — data",
  name_yaml:"YAML — config / data", name_markdown:"Markdown — document",
  name_html:"HTML — web page", name_log:"Log — app / server log",
  name_ini:"INI / ENV — config", name_pdf:"PDF — document", name_text:"Text — plain text",
  name_toml:"TOML — config", name_ics:"ICS — calendar", name_vcf:"VCF — contacts",
  name_subtitle:"SRT / VTT — subtitles", name_ipynb:"IPYNB — Jupyter notebook",
  name_har:"HAR — network log", name_geojson:"GeoJSON — map data", name_gpx:"GPX — GPS track",
  name_zip:"ZIP — archive", name_docx:"DOCX — Word document", name_image:"Image — PNG / JPG / GIF / WebP / SVG",
  out_auto:"Auto — best view", out_diagram:"Diagram", out_table:"Table",
  out_chart:"Chart", out_outline:"Outline", out_summary:"Summary",
  dropTitle:"Drag & drop your file anywhere",
  dropHint:"or pick one of these",
  browse:"Browse files", paste:"Paste text",
  samplesLabel:"NO FILE HANDY? TRY A SAMPLE",
  recentLabel:"RECENT",
  fmtCsv:"Sortable table, column types, numeric summaries and an instant chart.",
  fmtSql:"CREATE TABLE statements become a draggable entity-relationship diagram.",
  fmtTree:"Nested data becomes a collapsible tree, with tables for repeated items.",
  fmtDocs:"Headings outline, extracted tables, links and document stats.",
  fmtLog:"Timestamped entries as a table, level counts as a chart, errors highlighted.",
  fmtIni:"Sections and keys as a table — secret-looking values stay masked.",
  fmtToml:"TOML tables and arrays of tables as a collapsible tree, like YAML.",
  fmtCalendar:"Calendar events and contacts as editable tables you can download back.",
  fmtSubtitles:"Subtitle cues with timings, durations chart and editable text.",
  fmtNotebook:"Notebook cells and HAR network requests as tables with outlines and charts.",
  fmtGeo:"GeoJSON features and GPX tracks drawn on a simple map with a data table.",
  fmtArchive:"ZIP contents, DOCX text and image dimensions — read locally, nothing extracted to a server.",
  newFile:"New file",
  footerNote:"Runs entirely in your browser. Your files are never uploaded.",
  footerLicense:"Free for personal & noncommercial use · PolyForm Noncommercial 1.0.0",
  pasteTitle:"Paste your content",
  pasteHint:"CSV, SQL, JSON, XML, YAML, TOML, Markdown, HTML, logs, config, calendar, contacts, subtitles or plain text — Planify detects the format.",
  cancel:"Cancel", convert:"Convert",
  dropOverlay:"Release to planify",
  sampleSales:"Sales data", sampleShop:"Shop database", sampleApi:"API response", sampleNotes:"Meeting notes",
  sampleCatalog:"Product catalog", sampleConfig:"App config", samplePage:"Web page",
  sampleLog:"Server log", sampleSettings:"Settings file", samplePdf:"Report PDF",
  sampleToml:"Project config", sampleCalendar:"Team calendar", sampleContacts:"Contacts",
  sampleSubtitles:"Subtitles", sampleNotebook:"Notebook", sampleHar:"Network log",
  sampleGeo:"Store map", sampleGpx:"Hike track", sampleArchive:"Project archive",
  sampleDocument:"Word report", sampleImage:"Logo image",
  rows:"Rows", columns:"Columns", numericCols:"Numeric columns", emptyCells:"Empty cells",
  tables:"Tables", relationships:"Relationships", totalColumns:"Columns",
  nodes:"Nodes", depth:"Max depth", keys:"Keys", arrays:"Arrays",
  lines:"Lines", words:"Words", characters:"Characters", headings:"Headings",
  elements:"Elements", attributes:"Attributes", pages:"Pages",
  links:"Links", images:"Images", codeBlocks:"Code blocks",
  errors:"Errors", warnings:"Warnings", sections:"Sections", masked:"Masked values",
  entries:"Entries", levels:"Levels", rootEl:"Root element",
  table:"Table", chart:"Chart", columnSummaries:"Column summaries",
  searchRows:"Search rows…", showingRows:(a,b)=>`Showing ${a} of ${b} rows`,
  bar:"Bar", line:"Line", valueColumn:"Value", labelColumn:"Label",
  min:"Min", max:"Max", avg:"Average", sum:"Sum", distinct:"Distinct", type:"Type",
  erDiagram:"Entity diagram", schemaTables:"Tables & columns",
  dragHint:"Drag tables to arrange · scroll to zoom · drag background to pan",
  jsonTree:"Structure tree", treeCapped:"Large file — the tree shows the first 3,000 nodes. The table and summary cover everything.", expandAll:"Expand all", collapseAll:"Collapse all",
  arrayTable:"Array as table", repeatedTable:"Repeated items as table",
  extractedTables:"Extracted tables",
  outline:"Outline", preview:"Preview", summary:"Summary",
  levelChart:"Entries by level", logEntries:"Log entries", configEntries:"Sections & keys",
  pageText:"Extracted text",
  section:"Section", key:"Key", value:"Value",
  time:"Time", level:"Level", message:"Message",
  chosenFirst:"Shown first",
  outputUnavailable:(o)=>`This file has no ${o} view, so here is everything it does have.`,
  exportCsv:"Clean CSV", exportMd:"Markdown", copyMermaid:"Copy Mermaid",
  exportSvg:"SVG", exportPng:"PNG",
  copied:"Copied to clipboard", downloaded:"Download started",
  parseError:"Could not parse this file as its format. Showing a structure summary instead.",
  unknownNote:"This format has no dedicated diagram yet, so here is its structure at a glance.",
  maskedNote:"Values that look like secrets are masked here and in every export.",
  pdfNote:"Text is read from the PDF's text layer only — scanned pages without text need OCR, which Planify does not do.",
  emptyFile:"That file is empty.",
  xlsxLoading:"Loading Excel reader…",
  pdfLoading:"Loading PDF reader…",
  pdfError:"Could not read that PDF. It may be encrypted or damaged.",
  pastedName:"pasted-content",
  primaryKey:"primary key", foreignKey:"foreign key",
  typeNumber:"number", typeDate:"date", typeBool:"boolean", typeText:"text",
  edit:"Edit", doneEditing:"Done", undo:"Undo", resetFile:"Reset to original",
  downloadEdited:"Download edited file", edited:"Edited", notEdited:"Original",
  addRow:"Add row", addColumn:"Add column", deleteRow:"Delete row", deleteColumn:"Delete column",
  renameColumn:"Rename column", addNode:"Add item", deleteNode:"Delete item",
  addChild:"Add element", addAttribute:"Add attribute", deleteElement:"Delete element",
  save:"Save", invalidValue:"That value is not valid here — nothing was changed.",
  editHint:"Edit mode: click a cell to change it. Changes update stats, charts and exports.",
  source:"Source", sourceHint:"Edit the source — the preview updates as you type.",
  addTable:"Add table", deleteTable:"Delete table", tableName:"Table name",
  columnName:"Column name", columnType:"Type", newKey:"Key", newValue:"Value",
  valueType:"Type", typeAuto:"auto", typeString:"string", typeNull:"null",
  typeObject:"object {}", typeArray:"array []", tagName:"Element name",
  maskedEditHint:"Leave blank to keep the current secret value.",
  levelInvalid:"Level must be TRACE, DEBUG, INFO, WARN, ERROR, FATAL or CRITICAL.",
  nameRequired:"A name is required and must be unique here.",
  events:"Events", allDay:"All-day", locations:"Locations", contacts:"Contacts",
  cues:"Cues", cueText:"Text", cueDurations:"Cue durations (seconds)", duration:"Duration",
  cells:"Cells", codeCells:"Code cells", markdownCells:"Markdown cells", cellType:"Cell type",
  cellSource:"Source", outputs:"Outputs", kernel:"Kernel", language:"Language",
  requests:"Requests", method:"Method", url:"URL", statusCode:"Status", timeMs:"Time (ms)",
  sizeBytes:"Size (bytes)", contentType:"Content type", statusChart:"Requests by status",
  totalTime:"Total time", totalSize:"Total size", creator:"Created by",
  features:"Features", coordinates:"Coordinates", geometryTypes:"Geometry types",
  geometry:"Geometry", longitude:"Longitude", latitude:"Latitude", bbox:"Bounding box",
  mapPreview:"Map", noCoordinates:"No coordinates to draw.",
  waypoints:"Waypoints", trackPoints:"Track points", distance:"Distance",
  maxElevation:"Max elevation", elevation:"Elevation",
  files:"Files", folders:"Folders", savedSpace:"Space saved", compressed:"Compressed (bytes)",
  modified:"Modified", filePath:"Path", archiveContents:"Archive contents", sizeByType:"Size by file type",
  paragraphs:"Paragraphs", dimensions:"Dimensions", width:"Width", height:"Height",
  aspectRatio:"Aspect ratio", formatLabel:"Format", colorInfo:"Color", frames:"Frames",
  imagePreview:"Preview", metadata:"Metadata", palette:"Palette",
  colName:"Name", phone:"Phone", email:"Email", org:"Organization", jobTitle:"Job title",
  address:"Address", eventTitle:"Event", start:"Start", end:"End", location:"Location",
  description:"Description", status:"Status",
  readOnlyNote:"Read-only preview — the original file is not changed.",
  downloadSummary:"Download summary",
  archiveNote:"Listing only: files inside the archive are not extracted or changed. Download gives this listing as CSV.",
  docxNote:"Text, headings and tables are read from the document locally. The preview is read-only; download gives the extracted text.",
  imageNote:"Dimensions and metadata are read from the image header locally. The preview is read-only.",
  langBtn:"العربية",
},
ar:{
  brandTag:"أي ملف ← مخطط",
  privacyPill:"محلي 100% — ملفاتك لا تغادر جهازك",
  heroKicker:"CSV · إكسل · SQL · JSON · XML · YAML · TOML · ماركداون · HTML · سجلات · INI · تقويم · جهات اتصال · ترجمة · دفاتر · شبكة · خرائط · أرشيف · مستندات · صور · PDF",
  heroTitle:'أسقط ملفاً.<br>وخذ <em>المخطط</em>.',
  heroSub:"يقرأ Planify الملفات المبعثرة ويعيد رسمها جداول نظيفة ومخططات كيانات وأشجاراً ورسوماً — فوراً داخل متصفحك. لا يُرفع أي شيء أبداً.",
  fromLabel:"من", toLabel:"إلى",
  chooserAria:"اختر صيغة الإدخال والعرض الذي تريده أولاً",
  hintAuto:"أسقط أي شيء — يكتشف Planify الصيغة ويختار أفضل عرض.",
  hintFrom:(f,outs)=>`يمكن تحويل ${f} إلى: ${outs}. العروض الأخرى معطّلة.`,
  hintToFirst:(o)=>`سيُعرض ${o} أولاً.`,
  name_auto:"تلقائي — اكتشاف الصيغة", name_csv:"CSV — جدول بيانات", name_xlsx:"إكسل — ‎.xlsx",
  name_sql:"SQL — مخطط قاعدة", name_json:"JSON — بيانات", name_xml:"XML — بيانات",
  name_yaml:"YAML — إعدادات / بيانات", name_markdown:"ماركداون — مستند",
  name_html:"HTML — صفحة ويب", name_log:"سجل — تطبيق / خادم",
  name_ini:"INI / ENV — إعدادات", name_pdf:"PDF — مستند", name_text:"نص — نص عادي",
  name_toml:"TOML — إعدادات", name_ics:"ICS — تقويم", name_vcf:"VCF — جهات اتصال",
  name_subtitle:"SRT / VTT — ترجمة", name_ipynb:"IPYNB — دفتر Jupyter",
  name_har:"HAR — سجل شبكة", name_geojson:"GeoJSON — بيانات خريطة", name_gpx:"GPX — مسار GPS",
  name_zip:"ZIP — أرشيف", name_docx:"DOCX — مستند Word", name_image:"صورة — PNG / JPG / GIF / WebP / SVG",
  out_auto:"تلقائي — أفضل عرض", out_diagram:"المخطط", out_table:"الجدول",
  out_chart:"الرسم", out_outline:"المخطط العام", out_summary:"الملخص",
  dropTitle:"اسحب ملفك وأفلته في أي مكان",
  dropHint:"أو اختر أحد هذين",
  browse:"تصفح الملفات", paste:"لصق نص",
  samplesLabel:"لا ملف عندك؟ جرّب عينة",
  recentLabel:"الأخيرة",
  fmtCsv:"جدول قابل للفرز، أنواع الأعمدة، ملخصات رقمية ورسم فوري.",
  fmtSql:"تتحول عبارات CREATE TABLE إلى مخطط كيانات وعلاقات قابل للسحب.",
  fmtTree:"تتحول البيانات المتداخلة إلى شجرة قابلة للطي، مع جداول للعناصر المتكررة.",
  fmtDocs:"مخطط عناوين، جداول مستخرجة، روابط وإحصاءات المستند.",
  fmtLog:"إدخالات مؤرخة كجدول، عدّ المستويات كرسم، والأخطاء مميزة.",
  fmtIni:"الأقسام والمفاتيح كجدول — القيم الشبيهة بالأسرار تبقى مقنّعة.",
  fmtToml:"جداول TOML ومصفوفات جداوله كشجرة قابلة للطي، مثل YAML.",
  fmtCalendar:"أحداث التقويم وجهات الاتصال كجداول قابلة للتحرير والتنزيل.",
  fmtSubtitles:"مقاطع الترجمة بتوقيتاتها ورسم لمددها ونص قابل للتحرير.",
  fmtNotebook:"خلايا الدفاتر وطلبات الشبكة كجداول مع مخططات ورسوم.",
  fmtGeo:"معالم GeoJSON ومسارات GPX مرسومة على خريطة بسيطة مع جدول بيانات.",
  fmtArchive:"محتويات ZIP ونص DOCX وأبعاد الصور — تُقرأ محلياً ولا يُستخرج شيء إلى خادم.",
  newFile:"ملف جديد",
  footerNote:"يعمل بالكامل داخل متصفحك. ملفاتك لا تُرفع أبداً.",
  footerLicense:"مجاني للاستخدام الشخصي وغير التجاري · PolyForm Noncommercial 1.0.0",
  pasteTitle:"الصق المحتوى",
  pasteHint:"CSV أو SQL أو JSON أو XML أو YAML أو TOML أو ماركداون أو HTML أو سجلات أو إعدادات أو تقويم أو جهات اتصال أو ترجمة أو نص عادي — يكتشف Planify الصيغة تلقائياً.",
  cancel:"إلغاء", convert:"حوّل",
  dropOverlay:"أفلت ليبدأ التحويل",
  sampleSales:"بيانات مبيعات", sampleShop:"قاعدة متجر", sampleApi:"رد API", sampleNotes:"ملاحظات اجتماع",
  sampleCatalog:"كتالوج منتجات", sampleConfig:"إعدادات تطبيق", samplePage:"صفحة ويب",
  sampleLog:"سجل خادم", sampleSettings:"ملف إعدادات", samplePdf:"تقرير PDF",
  sampleToml:"إعدادات مشروع", sampleCalendar:"تقويم فريق", sampleContacts:"جهات اتصال",
  sampleSubtitles:"ترجمة", sampleNotebook:"دفتر", sampleHar:"سجل شبكة",
  sampleGeo:"خريطة متاجر", sampleGpx:"مسار مشي", sampleArchive:"أرشيف مشروع",
  sampleDocument:"تقرير Word", sampleImage:"صورة شعار",
  rows:"الصفوف", columns:"الأعمدة", numericCols:"أعمدة رقمية", emptyCells:"خلايا فارغة",
  tables:"الجداول", relationships:"العلاقات", totalColumns:"الأعمدة",
  nodes:"العقد", depth:"أقصى عمق", keys:"المفاتيح", arrays:"المصفوفات",
  lines:"الأسطر", words:"الكلمات", characters:"الأحرف", headings:"العناوين",
  elements:"العناصر", attributes:"الخصائص", pages:"الصفحات",
  links:"الروابط", images:"الصور", codeBlocks:"كتل الكود",
  errors:"الأخطاء", warnings:"التحذيرات", sections:"الأقسام", masked:"قيم مقنّعة",
  entries:"الإدخالات", levels:"المستويات", rootEl:"العنصر الجذر",
  table:"الجدول", chart:"الرسم", columnSummaries:"ملخصات الأعمدة",
  searchRows:"ابحث في الصفوف…", showingRows:(a,b)=>`عرض ${a} من ${b} صف`,
  bar:"أعمدة", line:"خطي", valueColumn:"القيمة", labelColumn:"التصنيف",
  min:"الأدنى", max:"الأعلى", avg:"المتوسط", sum:"المجموع", distinct:"المميزة", type:"النوع",
  erDiagram:"مخطط الكيانات", schemaTables:"الجداول والأعمدة",
  dragHint:"اسحب الجداول لترتيبها · عجلة الفأرة للتقريب · اسحب الخلفية للتحريك",
  jsonTree:"شجرة البنية", treeCapped:"ملف كبير — تعرض الشجرة أول 3000 عقدة، والجدول والملخص يغطيان الكل.", expandAll:"توسيع الكل", collapseAll:"طي الكل",
  arrayTable:"المصفوفة كجدول", repeatedTable:"العناصر المتكررة كجدول",
  extractedTables:"الجداول المستخرجة",
  outline:"المخطط العام", preview:"معاينة", summary:"الملخص",
  levelChart:"الإدخالات حسب المستوى", logEntries:"إدخالات السجل", configEntries:"الأقسام والمفاتيح",
  pageText:"النص المستخرج",
  section:"القسم", key:"المفتاح", value:"القيمة",
  time:"الوقت", level:"المستوى", message:"الرسالة",
  chosenFirst:"يُعرض أولاً",
  outputUnavailable:(o)=>`لا يوجد عرض ${o} لهذا الملف، فإليك كل ما فيه.`,
  exportCsv:"CSV نظيف", exportMd:"Markdown", copyMermaid:"نسخ Mermaid",
  exportSvg:"SVG", exportPng:"PNG",
  copied:"نُسخ إلى الحافظة", downloaded:"بدأ التنزيل",
  parseError:"تعذّر تحليل الملف بصيغته، فعرضنا ملخص بنيته بدلاً من ذلك.",
  unknownNote:"لا مخطط مخصصاً لهذه الصيغة بعد، فهذا ملخص بنيتها.",
  maskedNote:"القيم الشبيهة بالأسرار مقنّعة هنا وفي كل تصدير.",
  pdfNote:"يُقرأ النص من طبقة النص في PDF فقط — الصفحات الممسوحة بلا نص تحتاج OCR، وهو ما لا يفعله Planify.",
  emptyFile:"هذا الملف فارغ.",
  xlsxLoading:"جارٍ تحميل قارئ إكسل…",
  pdfLoading:"جارٍ تحميل قارئ PDF…",
  pdfError:"تعذّرت قراءة ملف PDF هذا. قد يكون مشفراً أو تالفاً.",
  pastedName:"محتوى-ملصوق",
  primaryKey:"مفتاح أساسي", foreignKey:"مفتاح خارجي",
  typeNumber:"رقم", typeDate:"تاريخ", typeBool:"منطقي", typeText:"نص",
  edit:"تعديل", doneEditing:"تم", undo:"تراجع", resetFile:"استعادة الأصل",
  downloadEdited:"تنزيل الملف المعدّل", edited:"معدّل", notEdited:"الأصل",
  addRow:"إضافة صف", addColumn:"إضافة عمود", deleteRow:"حذف الصف", deleteColumn:"حذف العمود",
  renameColumn:"إعادة تسمية العمود", addNode:"إضافة عنصر", deleteNode:"حذف العنصر",
  addChild:"إضافة عنصر فرعي", addAttribute:"إضافة خاصية", deleteElement:"حذف العنصر",
  save:"حفظ", invalidValue:"هذه القيمة غير صالحة هنا — لم يتغير شيء.",
  editHint:"وضع التعديل: انقر خلية لتغييرها. تتحدث الإحصاءات والرسوم والتصدير فوراً.",
  source:"المصدر", sourceHint:"عدّل المصدر — تتحدث المعاينة أثناء الكتابة.",
  addTable:"إضافة جدول", deleteTable:"حذف الجدول", tableName:"اسم الجدول",
  columnName:"اسم العمود", columnType:"النوع", newKey:"المفتاح", newValue:"القيمة",
  valueType:"النوع", typeAuto:"تلقائي", typeString:"نص", typeNull:"فارغ",
  typeObject:"كائن {}", typeArray:"مصفوفة []", tagName:"اسم العنصر",
  maskedEditHint:"اتركه فارغاً للإبقاء على القيمة السرية الحالية.",
  levelInvalid:"يجب أن يكون المستوى TRACE أو DEBUG أو INFO أو WARN أو ERROR أو FATAL أو CRITICAL.",
  nameRequired:"الاسم مطلوب ويجب أن يكون فريداً هنا.",
  events:"الأحداث", allDay:"طوال اليوم", locations:"الأماكن", contacts:"جهات الاتصال",
  cues:"المقاطع", cueText:"النص", cueDurations:"مدد المقاطع (ثوانٍ)", duration:"المدة",
  cells:"الخلايا", codeCells:"خلايا الكود", markdownCells:"خلايا ماركداون", cellType:"نوع الخلية",
  cellSource:"المصدر", outputs:"المخرجات", kernel:"النواة", language:"اللغة",
  requests:"الطلبات", method:"الطريقة", url:"الرابط", statusCode:"الحالة", timeMs:"الوقت (ms)",
  sizeBytes:"الحجم (بايت)", contentType:"نوع المحتوى", statusChart:"الطلبات حسب الحالة",
  totalTime:"الوقت الكلي", totalSize:"الحجم الكلي", creator:"أُنشئ بواسطة",
  features:"المعالم", coordinates:"الإحداثيات", geometryTypes:"أنواع الأشكال",
  geometry:"الشكل", longitude:"خط الطول", latitude:"خط العرض", bbox:"الإطار المحيط",
  mapPreview:"الخريطة", noCoordinates:"لا إحداثيات للرسم.",
  waypoints:"نقاط الطريق", trackPoints:"نقاط المسار", distance:"المسافة",
  maxElevation:"أقصى ارتفاع", elevation:"الارتفاع",
  files:"الملفات", folders:"المجلدات", savedSpace:"المساحة الموفرة", compressed:"المضغوط (بايت)",
  modified:"آخر تعديل", filePath:"المسار", archiveContents:"محتويات الأرشيف", sizeByType:"الحجم حسب نوع الملف",
  paragraphs:"الفقرات", dimensions:"الأبعاد", width:"العرض", height:"الارتفاع",
  aspectRatio:"نسبة العرض", formatLabel:"الصيغة", colorInfo:"اللون", frames:"الإطارات",
  imagePreview:"معاينة", metadata:"البيانات الوصفية", palette:"الألوان",
  colName:"الاسم", phone:"الهاتف", email:"البريد", org:"الجهة", jobTitle:"المسمى الوظيفي",
  address:"العنوان", eventTitle:"الحدث", start:"البداية", end:"النهاية", location:"المكان",
  description:"الوصف", status:"الحالة",
  readOnlyNote:"معاينة للقراءة فقط — الملف الأصلي لا يتغير.",
  downloadSummary:"تنزيل الملخص",
  archiveNote:"قائمة فقط: الملفات داخل الأرشيف لا تُستخرج ولا تُعدّل. التنزيل يعطي هذه القائمة بصيغة CSV.",
  docxNote:"يُقرأ النص والعناوين والجداول من المستند محلياً. المعاينة للقراءة فقط، والتنزيل يعطي النص المستخرج.",
  imageNote:"تُقرأ الأبعاد والبيانات الوصفية من ترويسة الصورة محلياً. المعاينة للقراءة فقط.",
  langBtn:"English",
}};
let lang = (typeof localStorage !== "undefined" && localStorage.getItem("planify-lang")) || "en";
const t = (k) => I18N[lang][k] ?? I18N.en[k] ?? k;

/* ================= format / output compatibility ================= */
const FORMATS = ["auto","csv","xlsx","sql","json","xml","yaml","toml","markdown","html","log","ini","ics","vcf","subtitle","ipynb","har","geojson","gpx","zip","docx","image","pdf","text"];
const OUTPUTS = ["auto","diagram","table","chart","outline","summary"];
const COMPAT = {
  auto:["diagram","table","chart","outline","summary"],
  csv:["table","chart","summary"], xlsx:["table","chart","summary"],
  sql:["diagram","table","summary"],
  json:["diagram","table","summary"], xml:["diagram","table","summary"], yaml:["diagram","table","summary"],
  markdown:["outline","table","summary"], html:["outline","table","summary"], pdf:["outline","table","summary"],
  log:["table","chart","summary"], ini:["table","summary"], text:["outline","summary"],
  toml:["diagram","table","summary"],
  ics:["table","summary"], vcf:["table","summary"],
  subtitle:["table","chart","summary"], ipynb:["outline","table","summary"],
  har:["table","chart","summary"],
  geojson:["diagram","table","summary"], gpx:["diagram","table","summary"],
  zip:["table","chart","summary"], docx:["outline","table","summary"],
  image:["diagram","table","summary"],
};
const compatibleOutputs = (format) => COMPAT[format] || COMPAT.text;

/* ================= samples ================= */
const SAMPLES = [
{ id:"sales", tag:"CSV", nameKey:"sampleSales", filename:"sales.csv", content:
`date,product,category,units,price,revenue
2026-01-04,Atlas Backpack,Outdoor,42,89,3738
2026-01-05,Trail Shoes,Outdoor,67,129,8643
2026-01-06,Desk Lamp,Home,31,45,1395
2026-01-07,Ergo Chair,Home,18,249,4482
2026-01-08,Atlas Backpack,Outdoor,55,89,4895
2026-01-09,Water Bottle,Outdoor,120,19,2280
2026-01-10,Notebook Set,Office,84,24,2016
2026-01-11,Desk Lamp,Home,27,45,1215
2026-01-12,Trail Shoes,Outdoor,73,129,9417
2026-01-13,Monitor Stand,Office,22,79,1738
2026-01-14,Ergo Chair,Home,15,249,3735
2026-01-15,Water Bottle,Outdoor,98,19,1862`},
{ id:"shop", tag:"SQL", nameKey:"sampleShop", filename:"shop.sql", content:
`CREATE TABLE customers (
  id INTEGER PRIMARY KEY,
  name VARCHAR(120) NOT NULL,
  email VARCHAR(200) UNIQUE,
  city VARCHAR(80),
  created_at TIMESTAMP
);

CREATE TABLE categories (
  id INTEGER PRIMARY KEY,
  title VARCHAR(80) NOT NULL
);

CREATE TABLE products (
  id INTEGER PRIMARY KEY,
  category_id INTEGER REFERENCES categories(id),
  name VARCHAR(160) NOT NULL,
  price DECIMAL(10,2),
  stock INTEGER DEFAULT 0
);

CREATE TABLE orders (
  id INTEGER PRIMARY KEY,
  customer_id INTEGER NOT NULL,
  status VARCHAR(30),
  total DECIMAL(12,2),
  placed_at TIMESTAMP,
  FOREIGN KEY (customer_id) REFERENCES customers(id)
);

CREATE TABLE order_items (
  id INTEGER PRIMARY KEY,
  order_id INTEGER REFERENCES orders(id),
  product_id INTEGER REFERENCES products(id),
  quantity INTEGER NOT NULL,
  unit_price DECIMAL(10,2)
);

CREATE TABLE reviews (
  id INTEGER PRIMARY KEY,
  product_id INTEGER REFERENCES products(id),
  customer_id INTEGER REFERENCES customers(id),
  rating INTEGER,
  body TEXT
);`},
{ id:"api", tag:"JSON", nameKey:"sampleApi", filename:"api-response.json", content:
JSON.stringify({
  store:{name:"Northwind Outfitters",currency:"USD",open:true},
  generated_at:"2026-12-24T09:30:00Z",
  products:[
    {id:1,name:"Atlas Backpack",price:89,tags:["outdoor","travel"],stock:{warehouse:140,stores:32}},
    {id:2,name:"Trail Shoes",price:129,tags:["outdoor","running"],stock:{warehouse:86,stores:21}},
    {id:3,name:"Desk Lamp",price:45,tags:["home"],stock:{warehouse:210,stores:54}},
    {id:4,name:"Ergo Chair",price:249,tags:["home","office"],stock:{warehouse:37,stores:9}}
  ],
  summary:{total_products:4,average_price:128,best_seller:"Trail Shoes"},
  shipping:{free_over:75,regions:["NA","EU","MENA"],express:true}
},null,2)},
{ id:"catalog", tag:"XML", nameKey:"sampleCatalog", filename:"catalog.xml", content:
`<?xml version="1.0" encoding="UTF-8"?>
<catalog store="Northwind Outfitters" currency="USD">
  <product id="1" category="Outdoor">
    <name>Atlas Backpack</name>
    <price>89</price>
    <stock>172</stock>
  </product>
  <product id="2" category="Outdoor">
    <name>Trail Shoes</name>
    <price>129</price>
    <stock>107</stock>
  </product>
  <product id="3" category="Home">
    <name>Desk Lamp</name>
    <price>45</price>
    <stock>264</stock>
  </product>
  <product id="4" category="Home">
    <name>Ergo Chair</name>
    <price>249</price>
    <stock>46</stock>
  </product>
  <shipping free_over="75" express="true"/>
</catalog>`},
{ id:"config", tag:"YAML", nameKey:"sampleConfig", filename:"config.yaml", content:
`# Northwind Outfitters — application config
app:
  name: Northwind Outfitters
  version: 2.4.1
  debug: false
server:
  host: 0.0.0.0
  port: 8080
  workers: 4
database:
  engine: postgres
  pool:
    min: 2
    max: 20
features:
  - name: express-shipping
    enabled: true
  - name: gift-cards
    enabled: false
  - name: loyalty-points
    enabled: true
regions: [NA, EU, MENA]
limits:
  free_shipping_over: 75
  max_cart_items: 50`},
{ id:"notes", tag:"MD", nameKey:"sampleNotes", filename:"meeting-notes.md", content:
`# Product Launch — Meeting Notes

## Decisions
Ship the beta to the first 200 users next Monday. Pricing stays
as planned until we see activation numbers.

## Launch checklist

| Task | Owner | Due | Status |
| --- | --- | --- | --- |
| Announcement post | Sara | Monday | Draft |
| Rollback checklist | Omar | Tuesday | In progress |
| Metrics dashboard | Team | Friday | Done |
| Support rota | Lina | Friday | Open |

## Open questions
- Who owns the onboarding emails?
- Do we localize the landing page before or after launch?

## Action items
1. Sara drafts the announcement post.
2. Omar prepares the rollback checklist.
3. Team reviews metrics every Friday.

## Next meeting
Same time next week, bring activation data.`},
{ id:"page", tag:"HTML", nameKey:"samplePage", filename:"page.html", content:
`<!DOCTYPE html>
<html lang="en">
<head><title>Northwind Outfitters — Winter Sale</title></head>
<body>
  <h1>Winter Sale</h1>
  <p>Up to 40% off outdoor gear until Sunday.</p>
  <img src="/images/winter-sale.jpg" alt="Winter sale banner">
  <h2>Featured deals</h2>
  <table>
    <tr><th>Product</th><th>Was</th><th>Now</th></tr>
    <tr><td>Atlas Backpack</td><td>89</td><td>59</td></tr>
    <tr><td>Trail Shoes</td><td>129</td><td>89</td></tr>
    <tr><td>Desk Lamp</td><td>45</td><td>29</td></tr>
  </table>
  <h2>Shipping</h2>
  <p>Free shipping on orders over 75. See <a href="/shipping">shipping policy</a>
     and <a href="/returns">returns</a>.</p>
</body>
</html>`},
{ id:"log", tag:"LOG", nameKey:"sampleLog", filename:"app.log", content:
`2026-12-24 08:00:01 INFO  server started on port 8080
2026-12-24 08:00:03 INFO  connected to database (pool 2-20)
2026-12-24 08:01:12 DEBUG cache warmed: 412 entries
2026-12-24 08:03:45 INFO  GET /products 200 38ms
2026-12-24 08:04:02 INFO  GET /products/2 200 21ms
2026-12-24 08:05:19 WARN  slow query on orders (812ms)
2026-12-24 08:06:40 INFO  POST /cart 201 64ms
2026-12-24 08:07:55 ERROR payment gateway timeout after 5000ms
2026-12-24 08:07:56 WARN  retrying payment (attempt 2)
2026-12-24 08:07:58 INFO  payment completed for order 1042
2026-12-24 08:09:31 DEBUG session cleanup removed 17 sessions
2026-12-24 08:11:04 ERROR failed to send receipt email: SMTP refused
2026-12-24 08:12:47 INFO  GET /health 200 2ms
2026-12-24 08:15:20 WARN  disk usage at 81% on /var/log`},
{ id:"settings", tag:"INI", nameKey:"sampleSettings", filename:"settings.ini", content:
`; Northwind Outfitters — settings (placeholder values)
[app]
name = Northwind Outfitters
debug = false
language = en

[server]
host = 0.0.0.0
port = 8080
workers = 4

[database]
engine = postgres
host = localhost
port = 5432
password = PLACEHOLDER-change-me

[mail]
from = no-reply@example.com
api_key = PLACEHOLDER-not-a-real-key`},
{ id:"pdf", tag:"PDF", nameKey:"samplePdf", filename:"sample.pdf", file:"samples/sample.pdf" },
{ id:"toml", tag:"TOML", nameKey:"sampleToml", filename:"pyproject.toml", content:
`title = "Northwind Outfitters"
version = "2.4.1"
debug = false
regions = ["NA", "EU", "MENA"]

[server]
host = "0.0.0.0"
port = 8080
workers = 4

[database.pool]
min = 2
max = 20

[[features]]
name = "express-shipping"
enabled = true

[[features]]
name = "gift-cards"
enabled = false

[limits]
free_shipping_over = 75
max_cart_items = 50`},
{ id:"calendar", tag:"ICS", nameKey:"sampleCalendar", filename:"team-calendar.ics", content:
`BEGIN:VCALENDAR
VERSION:2.0
PRODID:-//Planify//Sample//EN
X-WR-CALNAME:Team calendar
BEGIN:VEVENT
UID:launch@northwind.example
DTSTART:20261228T100000Z
DTEND:20261228T113000Z
SUMMARY:Winter sale launch
LOCATION:Main office
DESCRIPTION:Final check of prices and banners.
STATUS:CONFIRMED
END:VEVENT
BEGIN:VEVENT
UID:inventory@northwind.example
DTSTART;VALUE=DATE:20261230
DTEND;VALUE=DATE:20261231
SUMMARY:Warehouse inventory
LOCATION:Warehouse B
STATUS:CONFIRMED
END:VEVENT
BEGIN:VEVENT
UID:review@northwind.example
DTSTART:20270104T140000Z
DTEND:20270104T150000Z
SUMMARY:Sales review
LOCATION:Meeting room 2
DESCRIPTION:Bring December numbers.
STATUS:TENTATIVE
END:VEVENT
END:VCALENDAR`},
{ id:"contacts", tag:"VCF", nameKey:"sampleContacts", filename:"contacts.vcf", content:
`BEGIN:VCARD
VERSION:3.0
FN:Sara Haddad
ORG:Northwind Outfitters
TITLE:Marketing lead
TEL:+213 555 010 101
EMAIL:sara@example.com
ADR:;;12 Market Street;Algiers;;;;
END:VCARD
BEGIN:VCARD
VERSION:3.0
FN:Omar Benali
ORG:Northwind Outfitters
TITLE:Warehouse manager
TEL:+213 555 010 102
EMAIL:omar@example.com
END:VCARD
BEGIN:VCARD
VERSION:3.0
FN:Lina Cherif
TITLE:Support lead
TEL:+213 555 010 103
EMAIL:lina@example.com
URL:https://example.com/support
END:VCARD`},
{ id:"subtitles", tag:"SRT", nameKey:"sampleSubtitles", filename:"intro.srt", content:
`1
00:00:01,000 --> 00:00:03,500
Welcome to the winter sale.

2
00:00:04,000 --> 00:00:06,800
Up to forty percent off outdoor gear.

3
00:00:07,200 --> 00:00:10,000
Free shipping on orders over seventy-five.

4
00:00:10,500 --> 00:00:13,000
The offer ends on Sunday night.`},
{ id:"notebook", tag:"IPYNB", nameKey:"sampleNotebook", filename:"sales-analysis.ipynb", content:
JSON.stringify({
  cells:[
    {cell_type:"markdown",metadata:{},source:"# Sales analysis\n\nWeekly revenue by category."},
    {cell_type:"code",metadata:{},execution_count:1,outputs:[{output_type:"stream",name:"stdout",text:"rows: 12\n"}],
     source:"import csv\nrows = list(csv.DictReader(open('sales.csv')))\nprint('rows:', len(rows))"},
    {cell_type:"markdown",metadata:{},source:"## Findings\n\nOutdoor gear leads in December."},
    {cell_type:"code",metadata:{},execution_count:2,outputs:[],
     source:"total = sum(float(r['revenue']) for r in rows)\nprint(total)"}
  ],
  metadata:{kernelspec:{display_name:"Python 3",language:"python",name:"python3"},
            language_info:{name:"python",version:"3.12"}},
  nbformat:4, nbformat_minor:5
},null,2)},
{ id:"har", tag:"HAR", nameKey:"sampleHar", filename:"network.har", content:
JSON.stringify({log:{
  version:"1.2",
  creator:{name:"Browser DevTools",version:"1.0"},
  pages:[{id:"page_1",title:"https://shop.example.com/"}],
  entries:[
    {time:142,request:{method:"GET",url:"https://shop.example.com/"},
     response:{status:200,statusText:"OK",content:{size:18432,mimeType:"text/html"}}},
    {time:38,request:{method:"GET",url:"https://shop.example.com/assets/app.css"},
     response:{status:200,statusText:"OK",content:{size:9216,mimeType:"text/css"}}},
    {time:96,request:{method:"GET",url:"https://shop.example.com/api/products"},
     response:{status:200,statusText:"OK",content:{size:5120,mimeType:"application/json"}}},
    {time:210,request:{method:"POST",url:"https://shop.example.com/api/cart"},
     response:{status:201,statusText:"Created",content:{size:256,mimeType:"application/json"}}},
    {time:64,request:{method:"GET",url:"https://shop.example.com/api/coupons/WINTER"},
     response:{status:404,statusText:"Not Found",content:{size:128,mimeType:"application/json"}}}
  ]
}},null,2)},
{ id:"geojson", tag:"GEO", nameKey:"sampleGeo", filename:"stores.geojson", content:
JSON.stringify({type:"FeatureCollection",features:[
  {type:"Feature",properties:{name:"Algiers store"},
   geometry:{type:"Point",coordinates:[3.042,36.753]}},
  {type:"Feature",properties:{name:"Oran store"},
   geometry:{type:"Point",coordinates:[-0.634,35.697]}},
  {type:"Feature",properties:{name:"Constantine store"},
   geometry:{type:"Point",coordinates:[6.614,36.365]}},
  {type:"Feature",properties:{name:"Delivery route"},
   geometry:{type:"LineString",coordinates:[[3.042,36.753],[4.5,36.4],[6.614,36.365]]}}
]},null,2)},
{ id:"gpx", tag:"GPX", nameKey:"sampleGpx", filename:"morning-hike.gpx", content:
`<?xml version="1.0" encoding="UTF-8"?>
<gpx version="1.1" creator="Planify sample" xmlns="http://www.topografix.com/GPX/1/1">
  <metadata><name>Morning hike</name></metadata>
  <wpt lat="36.7530" lon="3.0420"><ele>120</ele><name>Trailhead</name></wpt>
  <wpt lat="36.7600" lon="3.0550"><ele>340</ele><name>Lookout</name></wpt>
  <trk><name>Morning hike</name><trkseg>
    <trkpt lat="36.7530" lon="3.0420"><ele>120</ele><time>2026-12-24T07:00:00Z</time></trkpt>
    <trkpt lat="36.7560" lon="3.0480"><ele>210</ele><time>2026-12-24T07:20:00Z</time></trkpt>
    <trkpt lat="36.7600" lon="3.0550"><ele>340</ele><time>2026-12-24T07:45:00Z</time></trkpt>
    <trkpt lat="36.7640" lon="3.0630"><ele>415</ele><time>2026-12-24T08:10:00Z</time></trkpt>
  </trkseg></trk>
</gpx>`},
{ id:"archive", tag:"ZIP", nameKey:"sampleArchive", filename:"project.zip",
  binary:()=>buildStoredZip([
    {name:"README.md",content:"# Northwind storefront\n\nStatic shop pages and assets.\n"},
    {name:"index.html",content:"<!DOCTYPE html>\n<title>Northwind Outfitters</title>\n<h1>Winter Sale</h1>\n"},
    {name:"assets/styles.css",content:"body{font-family:sans-serif;margin:2rem}\n"},
    {name:"assets/app.js",content:"console.log('storefront ready');\n"},
    {name:"data/products.csv",content:"id,name,price\n1,Atlas Backpack,89\n2,Trail Shoes,129\n"},
    {name:"docs/shipping.txt",content:"Free shipping on orders over 75.\n"},
  ])},
{ id:"document", tag:"DOCX", nameKey:"sampleDocument", filename:"quarterly-report.docx",
  binary:()=>buildStoredZip([
    {name:"[Content_Types].xml",content:'<?xml version="1.0"?><Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types"><Default Extension="xml" ContentType="application/xml"/><Override PartName="/word/document.xml" ContentType="application/vnd.openxmlformats-officedocument.wordprocessingml.document.main+xml"/></Types>'},
    {name:"docProps/core.xml",content:'<?xml version="1.0"?><cp:coreProperties xmlns:cp="http://schemas.openxmlformats.org/package/2006/metadata/core-properties" xmlns:dc="http://purl.org/dc/elements/1.1/"><dc:title>Quarterly Sales Report</dc:title><dc:creator>Northwind Outfitters</dc:creator></cp:coreProperties>'},
    {name:"word/document.xml",content:'<?xml version="1.0"?><w:document xmlns:w="http://schemas.openxmlformats.org/wordprocessingml/2006/main"><w:body>' +
      '<w:p><w:pPr><w:pStyle w:val="Title"/></w:pPr><w:r><w:t>Quarterly Sales Report</w:t></w:r></w:p>' +
      '<w:p><w:pPr><w:pStyle w:val="Heading1"/></w:pPr><w:r><w:t>Highlights</w:t></w:r></w:p>' +
      '<w:p><w:r><w:t>Outdoor gear led the quarter, with the Atlas Backpack as the best seller.</w:t></w:r></w:p>' +
      '<w:p><w:pPr><w:pStyle w:val="Heading1"/></w:pPr><w:r><w:t>Top products</w:t></w:r></w:p>' +
      '<w:tbl><w:tr><w:tc><w:p><w:r><w:t>Product</w:t></w:r></w:p></w:tc><w:tc><w:p><w:r><w:t>Units</w:t></w:r></w:p></w:tc><w:tc><w:p><w:r><w:t>Revenue</w:t></w:r></w:p></w:tc></w:tr>' +
      '<w:tr><w:tc><w:p><w:r><w:t>Atlas Backpack</w:t></w:r></w:p></w:tc><w:tc><w:p><w:r><w:t>412</w:t></w:r></w:p></w:tc><w:tc><w:p><w:r><w:t>36668</w:t></w:r></w:p></w:tc></w:tr>' +
      '<w:tr><w:tc><w:p><w:r><w:t>Trail Shoes</w:t></w:r></w:p></w:tc><w:tc><w:p><w:r><w:t>638</w:t></w:r></w:p></w:tc><w:tc><w:p><w:r><w:t>82302</w:t></w:r></w:p></w:tc></w:tr></w:tbl>' +
      '<w:p><w:pPr><w:pStyle w:val="Heading1"/></w:pPr><w:r><w:t>Outlook</w:t></w:r></w:p>' +
      '<w:p><w:r><w:t>Free shipping stays available through the winter sale.</w:t></w:r></w:p>' +
      '</w:body></w:document>'},
  ])},
{ id:"image", tag:"SVG", nameKey:"sampleImage", filename:"logo.svg", content:
`<svg xmlns="http://www.w3.org/2000/svg" width="640" height="400" viewBox="0 0 640 400">
  <title>Northwind Outfitters logo</title>
  <rect width="640" height="400" fill="#0e3a5d"/>
  <circle cx="320" cy="170" r="86" fill="none" stroke="#f5b942" stroke-width="14"/>
  <path d="M250 250 L320 120 L390 250" fill="none" stroke="#fffdf6" stroke-width="14" stroke-linejoin="round"/>
  <text x="320" y="330" text-anchor="middle" font-family="sans-serif" font-size="34" font-weight="700" fill="#fffdf6">NORTHWIND</text>
</svg>`},

];

/* ================= utils ================= */
const $ = (s, r=document) => r.querySelector(s);
const esc = (s) => String(s ?? "").replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const fmtNum = (n) => {
  if (!isFinite(n)) return "—";
  const r = Math.round(n * 100) / 100;
  return r.toLocaleString(lang === "ar" ? "ar-DZ" : "en-US", {maximumFractionDigits:2});
};
function toast(msg){
  const el = $("#toast"); el.textContent = msg; el.hidden = false;
  clearTimeout(toast._h); toast._h = setTimeout(()=> el.hidden = true, 2600);
}
function download(name, content, type="text/plain"){
  const blob = content instanceof Blob ? content : new Blob([content], {type});
  const a = document.createElement("a");
  a.href = URL.createObjectURL(blob); a.download = name; a.click();
  setTimeout(()=>URL.revokeObjectURL(a.href), 4000);
  toast(t("downloaded"));
}
async function copyText(text){
  try{ await navigator.clipboard.writeText(text); toast(t("copied")); }
  catch{ toast(text.slice(0,80)); }
}
const baseName = (name) => name.replace(/\.[^.]+$/, "") || "planify";
function decodeEntities(s){
  return String(s ?? "")
    .replace(/&#x([0-9a-fA-F]+);/g, (_,h)=>String.fromCodePoint(parseInt(h,16)))
    .replace(/&#(\d+);/g, (_,d)=>String.fromCodePoint(+d))
    .replace(/&quot;/g,'"').replace(/&apos;/g,"'").replace(/&lt;/g,"<")
    .replace(/&gt;/g,">").replace(/&nbsp;/g," ").replace(/&amp;/g,"&");
}
const stripTags = (s) => decodeEntities(String(s ?? "").replace(/<[^>]*>/g," ")).replace(/\s+/g," ").trim();
const csvCell = (v) => /[",\n]/.test(String(v ?? "")) ? `"${String(v).replace(/"/g,'""')}"` : String(v ?? "");
const tableToCsv = (headers, records) =>
  [headers.map(csvCell).join(","), ...records.map(r=>headers.map(h=>csvCell(r[h] ?? "")).join(","))].join("\n");
const tableToMd = (headers, records) => [
  "| " + headers.join(" | ") + " |",
  "| " + headers.map(()=>"---").join(" | ") + " |",
  ...records.map(r=>"| " + headers.map(h=>String(r[h] ?? "").replace(/\|/g,"\\|").replace(/\n/g," ")).join(" | ") + " |"),
].join("\n");

/* ================= parsers (pure, testable) ================= */
function parseDelimited(text, delim){
  const rows = []; let row = [], cell = "", inQ = false;
  const s = text.replace(/\r\n?/g, "\n");
  for (let i = 0; i < s.length; i++){
    const c = s[i];
    if (inQ){
      if (c === '"'){ if (s[i+1] === '"'){ cell += '"'; i++; } else inQ = false; }
      else cell += c;
    } else if (c === '"') inQ = true;
    else if (c === delim){ row.push(cell); cell = ""; }
    else if (c === "\n"){ row.push(cell); rows.push(row); row = []; cell = ""; }
    else cell += c;
  }
  if (cell !== "" || row.length){ row.push(cell); rows.push(row); }
  return rows.filter(r => r.some(c => c.trim() !== ""));
}
function detectDelimiter(text){
  const first = text.split("\n").slice(0,5).join("\n");
  const counts = [",",";","\t","|"].map(d => [d, first.split(d).length - 1]);
  counts.sort((a,b)=>b[1]-a[1]);
  return counts[0][1] > 0 ? counts[0][0] : ",";
}
function rowsToTable(rows){
  if (!rows.length) return {headers:[], records:[]};
  const width = Math.max(...rows.map(r=>r.length));
  const headers = rows[0].map((h,i)=> (h||"").trim() || `col_${i+1}`);
  while (headers.length < width) headers.push(`col_${headers.length+1}`);
  const records = rows.slice(1).map(r => {
    const o = {}; headers.forEach((h,i)=> o[h] = (r[i] ?? "").trim()); return o;
  });
  return {headers, records};
}
function columnType(values){
  const vals = values.filter(v => v !== "" && v != null);
  if (!vals.length) return "text";
  const isNum = v => /^-?[\d,]*\.?\d+([eE][+-]?\d+)?%?$/.test(String(v).trim()) && !isNaN(parseFloat(String(v).replace(/[,%]/g,"")));
  const isBool = v => /^(true|false|yes|no)$/i.test(String(v).trim());
  const isDate = v => /^\d{4}-\d{2}-\d{2}([ T]\d{2}:\d{2})?/.test(String(v).trim()) || /^\d{1,2}[/-]\d{1,2}[/-]\d{2,4}$/.test(String(v).trim());
  const ratio = f => vals.filter(f).length / vals.length;
  if (ratio(isNum) >= .8) return "number";
  if (ratio(isBool) >= .8) return "bool";
  if (ratio(isDate) >= .8) return "date";
  return "text";
}
const toNumber = v => parseFloat(String(v).replace(/[,%\s]/g,""));

function parseSQL(text){
  const tables = [];
  const clean = text.replace(/--.*$/gm, "").replace(/\/\*[\s\S]*?\*\//g, "");
  const re = /CREATE\s+TABLE\s+(?:IF\s+NOT\s+EXISTS\s+)?["'`\[]?([\w.]+)["'`\]]?\s*\(([\s\S]*?)\)\s*(?:ENGINE|;|$)/gi;
  let m;
  while ((m = re.exec(clean))){
    const name = m[1].split(".").pop();
    const body = m[2];
    const parts = []; let depth = 0, cur = "";
    for (const c of body){
      if (c === "(") depth++;
      if (c === ")") depth--;
      if (c === "," && depth === 0){ parts.push(cur); cur = ""; }
      else cur += c;
    }
    if (cur.trim()) parts.push(cur);
    const columns = [], fks = [];
    let pkCols = [];
    for (let part of parts){
      part = part.trim();
      if (!part) continue;
      const fkM = part.match(/FOREIGN\s+KEY\s*\(\s*["'`]?(\w+)["'`]?\s*\)\s*REFERENCES\s+["'`]?([\w.]+)["'`]?\s*\(\s*["'`]?(\w+)["'`]?\s*\)/i);
      if (fkM){ fks.push({column:fkM[1], refTable:fkM[2].split(".").pop(), refColumn:fkM[3]}); continue; }
      const pkM = part.match(/^PRIMARY\s+KEY\s*\(([^)]+)\)/i);
      if (pkM){ pkCols = pkM[1].split(",").map(x=>x.trim().replace(/["'`]/g,"")); continue; }
      if (/^(CONSTRAINT|UNIQUE|CHECK|INDEX|KEY)\b/i.test(part)) continue;
      const colM = part.match(/^["'`\[]?(\w+)["'`\]]?\s+([A-Za-z]+(?:\s*\([^)]*\))?)/);
      if (!colM) continue;
      const col = {name:colM[1], type:colM[2].replace(/\s+/g," ").toUpperCase(),
                   pk:/PRIMARY\s+KEY/i.test(part), fk:false, notNull:/NOT\s+NULL/i.test(part)};
      const refM = part.match(/REFERENCES\s+["'`]?([\w.]+)["'`]?\s*\(\s*["'`]?(\w+)["'`]?\s*\)/i);
      if (refM) fks.push({column:col.name, refTable:refM[1].split(".").pop(), refColumn:refM[2]});
      columns.push(col);
    }
    const seenFk = new Set();
    const uniqFks = fks.filter(f=>{
      const k = `${f.column}->${f.refTable}.${f.refColumn}`;
      return seenFk.has(k) ? false : (seenFk.add(k), true);
    });
    columns.forEach(c=>{
      if (pkCols.includes(c.name)) c.pk = true;
      if (uniqFks.some(f=>f.column===c.name)) c.fk = true;
    });
    tables.push({name, columns, fks:uniqFks});
  }
  return tables;
}

function jsonStats(value){
  let nodes=0, keys=0, arrays=0, depth=0;
  const stack = [[value,1]];
  while (stack.length){
    const [v,d] = stack.pop();
    nodes++; depth=Math.max(depth,d);
    if (Array.isArray(v)){ arrays++; for (const x of v) stack.push([x,d+1]); }
    else if (v && typeof v==="object"){ const ks=Object.keys(v); keys+=ks.length; for (const k of ks) stack.push([v[k],d+1]); }
  }
  return {nodes, keys, arrays, depth};
}

/* Tolerant JSON: plain JSON, BOM, NDJSON/JSONL (one value per line),
   and JSONC-style comments / trailing commas. Throws if none fit. */
function parseJSONValue(text){
  const s = String(text).replace(/^\uFEFF/, "").trim();
  if (!s) throw new Error("empty json");
  try{ return JSON.parse(s); }catch{}
  const lines = s.split(/\r?\n/).map(l=>l.trim()).filter(Boolean);
  if (lines.length > 1){
    const values = [];
    let ok = true;
    for (const line of lines){
      try{ values.push(JSON.parse(line)); }catch{ ok = false; break; }
    }
    if (ok) return values;
  }
  const noComments = s
    .replace(/\/\*[\s\S]*?\*\//g, "")
    .replace(/(^|[^:])\/\/[^\n]*/g, "$1")
    .replace(/,\s*([}\]])/g, "$1");
  return JSON.parse(noComments);
}

/* ---- XML: small pure parser (elements / attributes / text, no eval) ---- */
function parseXML(text){
  const s = String(text).replace(/^\uFEFF/, "");
  let i = 0, root = null;
  const stack = [];
  const addText = (raw) => {
    if (!stack.length) return;
    const txt = decodeEntities(raw);
    if (txt.trim()) stack[stack.length-1].text += txt;
  };
  while (i < s.length){
    const lt = s.indexOf("<", i);
    if (lt === -1){ addText(s.slice(i)); break; }
    if (lt > i) addText(s.slice(i, lt));
    if (s.startsWith("<!--", lt)){ const e = s.indexOf("-->", lt); i = e === -1 ? s.length : e + 3; continue; }
    if (s.startsWith("<![CDATA[", lt)){
      const e = s.indexOf("]]>", lt);
      if (stack.length) stack[stack.length-1].text += s.slice(lt + 9, e === -1 ? s.length : e);
      i = e === -1 ? s.length : e + 3; continue;
    }
    if (s.startsWith("<?", lt)){ const e = s.indexOf("?>", lt); i = e === -1 ? s.length : e + 2; continue; }
    if (s.startsWith("<!", lt)){ // DOCTYPE and friends
      let e = s.indexOf(">", lt);
      const bracket = s.indexOf("[", lt);
      if (bracket !== -1 && (e === -1 || bracket < e)){
        const close = s.indexOf("]>", bracket);
        if (close !== -1) e = close + 1;
      }
      i = e === -1 ? s.length : e + 1; continue;
    }
    // find closing > respecting quoted attribute values
    let j = lt + 1, quote = null;
    while (j < s.length){
      const c = s[j];
      if (quote){ if (c === quote) quote = null; }
      else if (c === '"' || c === "'") quote = c;
      else if (c === ">") break;
      j++;
    }
    if (j >= s.length) break;
    const inside = s.slice(lt + 1, j).trim();
    i = j + 1;
    if (inside.startsWith("/")){ // closing tag: pop to the matching open tag (lenient)
      const tag = inside.slice(1).trim().split(/\s/)[0];
      for (let k = stack.length - 1; k >= 0; k--)
        if (stack[k].tag === tag){ stack.length = k; break; }
      continue;
    }
    const selfClosing = inside.endsWith("/");
    const body = selfClosing ? inside.slice(0, -1).trim() : inside;
    const tagM = body.match(/^([^\s/>]+)/);
    if (!tagM) continue;
    const node = {tag: tagM[1], attrs:{}, children:[], text:""};
    const attrRe = /([^\s=/>]+)\s*=\s*(?:"([^"]*)"|'([^']*)')/g;
    let am;
    while ((am = attrRe.exec(body.slice(tagM[0].length))))
      node.attrs[am[1]] = decodeEntities(am[2] ?? am[3] ?? "");
    if (stack.length) stack[stack.length-1].children.push(node);
    else if (!root) root = node;
    if (!selfClosing) stack.push(node);
  }
  if (!root) throw new Error("no XML root element");
  (function trim(n){ n.text = n.text.replace(/\s+/g," ").trim(); n.children.forEach(trim); })(root);
  return root;
}
function xmlStats(root){
  let elements=0, attributes=0, depth=0;
  (function walk(n,d){
    elements++; attributes += Object.keys(n.attrs).length; depth = Math.max(depth,d);
    n.children.forEach(c=>walk(c,d+1));
  })(root,1);
  return {elements, attributes, depth};
}
function xmlToValue(node){
  const attrEntries = Object.entries(node.attrs);
  if (!node.children.length && !attrEntries.length) return node.text;
  const out = {};
  for (const [k,v] of attrEntries) out["@"+k] = v;
  for (const child of node.children){
    const v = xmlToValue(child);
    if (child.tag in out){
      if (!Array.isArray(out[child.tag])) out[child.tag] = [out[child.tag]];
      out[child.tag].push(v);
    } else out[child.tag] = v;
  }
  if (node.text) out["#text"] = node.text;
  return out;
}
function xmlRepeatedTable(root){
  let best = null;
  (function walk(node){
    const groups = {};
    for (const c of node.children) (groups[c.tag] ??= []).push(c);
    for (const [tag, list] of Object.entries(groups)){
      if (list.length >= 2 && (!best || list.length > best.list.length))
        best = {tag, list, parent: node};
    }
    node.children.forEach(walk);
  })(root);
  if (!best) return null;
  const headers = [];
  const records = best.list.map(node=>{
    const r = {};
    for (const [k,v] of Object.entries(node.attrs)){ if (!headers.includes("@"+k)) headers.push("@"+k); r["@"+k] = v; }
    for (const c of node.children){
      if (!headers.includes(c.tag)) headers.push(c.tag);
      r[c.tag] = c.children.length ? c.children.map(x=>x.text).filter(Boolean).join(", ") : c.text;
    }
    if (node.text){ if (!headers.includes("#text")) headers.push("#text"); r["#text"] = node.text; }
    return r;
  });
  records.forEach(r=>headers.forEach(h=>{ if (!(h in r)) r[h] = ""; }));
  return {tag: best.tag, headers, records, nodes: best.list, parent: best.parent};
}

/* ---- YAML: safe subset parser (nested maps/lists/scalars/flow, no eval) ---- */
function yamlScalar(raw){
  const s = raw.trim();
  if (s === "" || s === "~" || /^(null|Null|NULL)$/.test(s)) return null;
  if (/^(true|True|TRUE)$/.test(s)) return true;
  if (/^(false|False|FALSE)$/.test(s)) return false;
  if (/^-?\d+$/.test(s)) return parseInt(s,10);
  if (/^-?(\d+\.\d*|\.\d+)([eE][+-]?\d+)?$/.test(s) || /^-?\d+[eE][+-]?\d+$/.test(s)) return parseFloat(s);
  if (s.startsWith('"') && s.endsWith('"') && s.length >= 2){
    try{ return JSON.parse(s); }catch{ return s.slice(1,-1); }
  }
  if (s.startsWith("'") && s.endsWith("'") && s.length >= 2) return s.slice(1,-1).replace(/''/g,"'");
  return s;
}
function yamlFlow(s){
  let i = 0;
  const skip = ()=>{ while (i < s.length && /\s/.test(s[i])) i++; };
  function parseValue(){
    skip();
    const c = s[i];
    if (c === "["){
      i++; const arr = [];
      skip(); if (s[i] === "]"){ i++; return arr; }
      while (i < s.length){
        arr.push(parseValue()); skip();
        if (s[i] === ","){ i++; continue; }
        if (s[i] === "]") i++;
        break;
      }
      return arr;
    }
    if (c === "{"){
      i++; const obj = {};
      skip(); if (s[i] === "}"){ i++; return obj; }
      while (i < s.length){
        skip();
        const key = parsePlain([":",",","}"]);
        if (s[i] === ":") i++;
        obj[String(key).trim()] = parseValue(); skip();
        if (s[i] === ","){ i++; continue; }
        if (s[i] === "}") i++;
        break;
      }
      return obj;
    }
    if (c === '"' || c === "'"){
      const q = c; let j = i + 1;
      while (j < s.length && s[j] !== q){ if (q === '"' && s[j] === "\\") j++; j++; }
      const raw = s.slice(i, Math.min(j + 1, s.length));
      i = j + 1;
      return yamlScalar(raw);
    }
    return yamlScalar(parsePlain([",","]","}"]));
  }
  function parsePlain(stops){
    const start = i;
    while (i < s.length && !stops.includes(s[i])) i++;
    return s.slice(start, i).trim();
  }
  return parseValue();
}
function yamlValue(raw){
  const s = raw.trim().replace(/^[&*][\w-]+\s+/, ""); // drop anchor/alias marker
  if (s.startsWith("[") || s.startsWith("{")) return yamlFlow(s);
  return yamlScalar(s);
}
function stripYamlComment(line){
  let quote = null;
  for (let i = 0; i < line.length; i++){
    const c = line[i];
    if (quote){ if (c === quote) quote = null; }
    else if (c === '"' || c === "'") quote = c;
    else if (c === "#" && (i === 0 || /\s/.test(line[i-1]))) return line.slice(0, i);
  }
  return line;
}
function parseYAML(text){
  const rawLines = String(text).replace(/\r\n?/g,"\n").split("\n");
  const lines = [];
  for (const raw of rawLines){
    if (/^\s*(---|\.\.\.)\s*$/.test(raw)) continue;
    const noComment = stripYamlComment(raw.replace(/\t/g,"  "));
    if (!noComment.trim()) continue;
    const indent = noComment.match(/^ */)[0].length;
    lines.push({indent, content: noComment.trim()});
  }
  if (!lines.length) throw new Error("empty YAML");
  let pos = 0;
  const isListItem = (l) => l.content === "-" || l.content.startsWith("- ");
  const splitKey = (content) => {
    const m = content.match(/^([^:\[\]{},#]+?):(?:\s+(.*))?$/);
    if (!m) return null;
    let key = m[1].trim();
    if ((key.startsWith('"') && key.endsWith('"')) || (key.startsWith("'") && key.endsWith("'")))
      key = String(yamlScalar(key));
    return {key, rest: (m[2] ?? "").trim()};
  };
  function parseBlock(minIndent){
    if (pos >= lines.length) return null;
    const first = lines[pos];
    if (first.indent < minIndent) return null;
    if (isListItem(first)) return parseList(first.indent);
    if (splitKey(first.content)) return parseMap(first.indent);
    // plain scalar (possibly folded over following deeper lines)
    let val = first.content; pos++;
    while (pos < lines.length && lines[pos].indent > first.indent && !splitKey(lines[pos].content) && !isListItem(lines[pos])){
      val += " " + lines[pos].content; pos++;
    }
    return yamlValue(val);
  }
  function parseMap(indent){
    const obj = {};
    while (pos < lines.length){
      const line = lines[pos];
      if (line.indent !== indent || isListItem(line)) break;
      const kv = splitKey(line.content);
      if (!kv) break;
      pos++;
      if (kv.rest === "|" || kv.rest === ">" || kv.rest === "|-" || kv.rest === ">-"){
        const parts = [];
        while (pos < lines.length && lines[pos].indent > indent){ parts.push(lines[pos].content); pos++; }
        obj[kv.key] = parts.join(kv.rest.startsWith(">") ? " " : "\n");
      } else if (kv.rest !== ""){
        obj[kv.key] = yamlValue(kv.rest);
      } else if (pos < lines.length && lines[pos].indent > indent){
        obj[kv.key] = parseBlock(lines[pos].indent);
      } else if (pos < lines.length && lines[pos].indent === indent && isListItem(lines[pos])){
        obj[kv.key] = parseList(indent); // sequences may sit at the key's indent
      } else obj[kv.key] = null;
    }
    return obj;
  }
  function parseList(indent){
    const arr = [];
    while (pos < lines.length){
      const line = lines[pos];
      if (line.indent !== indent || !isListItem(line)) break;
      const after = line.content === "-" ? "" : line.content.slice(2).trim();
      const itemIndent = indent + 2;
      if (after === ""){
        pos++;
        arr.push(pos < lines.length && lines[pos].indent > indent ? parseBlock(lines[pos].indent) : null);
      } else if (splitKey(after) && !after.startsWith("[") && !after.startsWith("{")){
        // inline first key of a map: rewrite as a virtual line at itemIndent
        lines[pos] = {indent: itemIndent, content: after};
        arr.push(parseMap(itemIndent));
      } else if (after === "-" || after.startsWith("- ")){
        lines[pos] = {indent: itemIndent, content: after};
        arr.push(parseList(itemIndent));
      } else {
        pos++;
        arr.push(yamlValue(after));
      }
    }
    return arr;
  }
  const value = parseBlock(lines[0].indent);
  if (value === null || value === undefined) throw new Error("could not parse YAML");
  return value;
}

/* ---- Markdown ---- */
function splitPipeRow(line){
  let s = line.trim();
  if (s.startsWith("|")) s = s.slice(1);
  if (s.endsWith("|") && !s.endsWith("\\|")) s = s.slice(0,-1);
  const cells = []; let cur = "";
  for (let i = 0; i < s.length; i++){
    if (s[i] === "\\" && s[i+1] === "|"){ cur += "|"; i++; }
    else if (s[i] === "|"){ cells.push(cur.trim()); cur = ""; }
    else cur += s[i];
  }
  cells.push(cur.trim());
  return cells;
}
function parseMarkdown(text){
  const lines = String(text).replace(/\r\n?/g,"\n").split("\n");
  const headings = [], tables = [];
  let codeBlocks = 0, inFence = false, listItems = 0;
  for (let i = 0; i < lines.length; i++){
    const line = lines[i];
    if (/^\s*(```|~~~)/.test(line)){ if (!inFence) codeBlocks++; inFence = !inFence; continue; }
    if (inFence) continue;
    const h = line.match(/^(#{1,6})\s+(.+?)\s*#*\s*$/);
    if (h){ headings.push({level:h[1].length, text:h[2].trim()}); continue; }
    if (/^\s*([-*+]|\d+[.)])\s+/.test(line)) listItems++;
    // pipe table: header row + separator row
    if (line.includes("|") && i + 1 < lines.length &&
        /^\s*\|?[\s:|-]+\|?\s*$/.test(lines[i+1]) && lines[i+1].includes("-")){
      const headers = splitPipeRow(line);
      const sep = splitPipeRow(lines[i+1]);
      if (sep.length === headers.length && sep.every(c=>/^:?-{1,}:?$/.test(c))){
        const records = [];
        let j = i + 2;
        while (j < lines.length && lines[j].includes("|") && lines[j].trim()){
          const cells = splitPipeRow(lines[j]);
          const r = {};
          headers.forEach((hd,k)=> r[hd] = cells[k] ?? "");
          records.push(r); j++;
        }
        tables.push({headers, records, start: i, end: j - 1});
        i = j - 1;
      }
    }
  }
  const images = [...String(text).matchAll(/!\[([^\]]*)\]\(([^)\s]+)[^)]*\)/g)]
    .map(m=>({alt:m[1], src:m[2]}));
  const links = [...String(text).matchAll(/(?<!!)\[([^\]]+)\]\(([^)\s]+)[^)]*\)/g)]
    .map(m=>({text:m[1], href:m[2]}));
  return {
    headings, tables, links, images, codeBlocks, listItems,
    lines: lines.length,
    words: (String(text).match(/\S+/g) || []).length,
    characters: String(text).length,
  };
}

/* ---- HTML (regex extraction; no script execution, ever) ---- */
function parseHTML(text){
  const s = String(text);
  const titleM = s.match(/<title[^>]*>([\s\S]*?)<\/title>/i);
  const headings = [...s.matchAll(/<h([1-6])[^>]*>([\s\S]*?)<\/h\1>/gi)]
    .map(m=>({level:+m[1], text:stripTags(m[2])})).filter(h=>h.text);
  const tables = [];
  for (const tm of s.matchAll(/<table[\s\S]*?<\/table>/gi)){
    const rows = [...tm[0].matchAll(/<tr[^>]*>([\s\S]*?)<\/tr>/gi)].map(rm =>
      [...rm[1].matchAll(/<t[hd][^>]*>([\s\S]*?)<\/t[hd]>/gi)].map(cm=>stripTags(cm[1])));
    const clean = rows.filter(r=>r.length);
    if (clean.length) tables.push(rowsToTable(clean));
  }
  const links = [...s.matchAll(/<a\s[^>]*href\s*=\s*(?:"([^"]*)"|'([^']*)')/gi)]
    .map(m=>({href: decodeEntities(m[1] ?? m[2] ?? "")})).filter(l=>l.href && !l.href.startsWith("#"));
  const images = [...s.matchAll(/<img\s[^>]*>/gi)].map(m=>{
    const src = m[0].match(/src\s*=\s*(?:"([^"]*)"|'([^']*)')/i);
    const alt = m[0].match(/alt\s*=\s*(?:"([^"]*)"|'([^']*)')/i);
    return {src: decodeEntities(src?.[1] ?? src?.[2] ?? ""), alt: decodeEntities(alt?.[1] ?? alt?.[2] ?? "")};
  });
  const bodyText = stripTags(s.replace(/<script[\s\S]*?<\/script>/gi,"").replace(/<style[\s\S]*?<\/style>/gi,""));
  return {
    title: titleM ? stripTags(titleM[1]) : "",
    headings, tables, links, images,
    words: (bodyText.match(/\S+/g) || []).length,
    lines: s.split("\n").length,
  };
}

/* ---- Logs ---- */
const LOG_LEVELS = ["TRACE","DEBUG","INFO","WARN","WARNING","ERROR","FATAL","CRITICAL"];
function parseLogLine(line){
  let rest = line.trim(), time = "";
  const ts = rest.match(/^\[?(\d{4}-\d{2}-\d{2}[T ]\d{2}:\d{2}:\d{2}(?:[.,]\d+)?(?:Z|[+-]\d{2}:?\d{2})?)\]?\s*/);
  if (ts){ time = ts[1]; rest = rest.slice(ts[0].length); }
  else {
    const ts2 = rest.match(/^\[?(\d{2}:\d{2}:\d{2}(?:[.,]\d+)?)\]?\s+/);
    if (ts2){ time = ts2[1]; rest = rest.slice(ts2[0].length); }
  }
  let level = "";
  const lv = rest.match(/^\[?(TRACE|DEBUG|INFO|WARN|WARNING|ERROR|FATAL|CRITICAL)\]?\b\s*[:\-]?\s*/i);
  if (lv){ level = lv[1].toUpperCase() === "WARNING" ? "WARN" : lv[1].toUpperCase(); rest = rest.slice(lv[0].length); }
  if (!time && !level) return null;
  return {time, level, message: rest.trim()};
}
function parseLog(text){
  const lines = String(text).replace(/\r\n?/g,"\n").split("\n");
  const entries = [];
  let blank = 0;
  for (const line of lines){
    if (!line.trim()){ blank++; continue; }
    const parsed = parseLogLine(line);
    if (parsed) entries.push(parsed);
    else if (entries.length && /^\s/.test(line))
      entries[entries.length-1].message += "\n" + line.trim(); // stack-trace continuation
    else entries.push({time:"", level:"", message:line.trim()});
  }
  const counts = {};
  for (const e of entries) if (e.level) counts[e.level] = (counts[e.level] || 0) + 1;
  const errors = (counts.ERROR || 0) + (counts.FATAL || 0) + (counts.CRITICAL || 0);
  return {entries, counts, errors, warnings: counts.WARN || 0,
          lines: lines.length - blank, levels: Object.keys(counts).length};
}

/* ---- INI / ENV / config (secret-looking values are masked) ---- */
const SECRET_KEY = /(pass(word|wd)?|token|secret|api[_-]?key|private[_-]?key|credential|auth|access[_-]?key)/i;
const isSecretKey = (key) => SECRET_KEY.test(String(key));
const maskValue = (key, value) => isSecretKey(key) && String(value) !== "" ? "••••••••" : String(value ?? "");
function parseINI(text){
  const entries = [];
  let section = "";
  for (const raw of String(text).replace(/\r\n?/g,"\n").split("\n")){
    const line = raw.trim();
    if (!line || line.startsWith(";") || line.startsWith("#")) continue;
    const sec = line.match(/^\[([^\]]+)\]$/);
    if (sec){ section = sec[1].trim(); continue; }
    const kv = line.match(/^(?:export\s+)?([\w.\-]+)\s*[=:]\s*(.*)$/);
    if (!kv) continue;
    let value = kv[2].trim();
    if ((value.startsWith('"') && value.endsWith('"')) || (value.startsWith("'") && value.endsWith("'")))
      value = value.slice(1,-1);
    entries.push({section, key:kv[1], value, masked: isSecretKey(kv[1]) && value !== ""});
  }
  const sections = [...new Set(entries.map(e=>e.section))];
  return {entries, sections, masked: entries.filter(e=>e.masked).length};
}

/* ---- PDF text analysis (pure; extraction itself uses pdf.js) ---- */
function pdfAnalyze(pagesText){
  const pages = pagesText.map((txt,i)=>({n:i+1, text:txt}));
  const allLines = pagesText.flatMap(txt=>txt.split("\n").map(l=>l.trim()).filter(Boolean));
  const words = pagesText.join(" ").match(/\S+/g)?.length || 0;
  const headings = [];
  for (const line of allLines){
    if (line.length > 70 || line.split(/\s+/).length > 9) continue;
    const numbered = /^\d+(\.\d+)*[.)]?\s+[A-Z]/.test(line);
    const titleCase = /^[A-Z][\w&'’-]*(?:\s+(?:[A-Z][\w&'’-]*|of|the|and|in|to|for))*$/.test(line) && line.split(/\s+/).length >= 2;
    const allCaps = /^[A-Z][A-Z0-9 &'’-]{3,}$/.test(line);
    if ((numbered || titleCase || allCaps) && !/[.,;:]$/.test(line))
      headings.push({level: numbered ? (line.match(/\./g)||[]).length + 1 : 1, text:line});
  }
  // table-ish lines: consistent multi-space separated cells
  const cellRows = allLines
    .map(l=>l.split(/\s{2,}|\t/).map(c=>c.trim()).filter(Boolean))
    .filter(cells=>cells.length >= 3);
  let table = null;
  if (cellRows.length >= 3){
    const widthCounts = {};
    cellRows.forEach(c=> widthCounts[c.length] = (widthCounts[c.length]||0) + 1);
    const [width, count] = Object.entries(widthCounts).sort((a,b)=>b[1]-a[1])[0];
    if (count >= 3) table = rowsToTable(cellRows.filter(c=>c.length === +width));
  }
  return {pages, pageCount: pages.length, words, lines: allLines.length,
          headings: headings.slice(0,60), table, text: pagesText.join("\n\n")};
}


/* ---- editing: typed values, path ops, serializers (pure, testable) ---- */
function parseTypedValue(raw, type = "auto"){
  const str = String(raw ?? "");
  if (type === "string") return str;
  if (type === "null") return null;
  if (type === "object") return {};
  if (type === "array") return [];
  const v = str.trim();
  if (type === "number"){
    if (v === "" || isNaN(Number(v))) throw new Error("not a number");
    return Number(v);
  }
  if (type === "bool"){
    if (/^(true|false)$/i.test(v)) return v.toLowerCase() === "true";
    throw new Error("not a boolean");
  }
  // auto
  if (v === "null" || v === "~") return null;
  if (/^(true|false)$/i.test(v)) return v.toLowerCase() === "true";
  if (/^-?\d+(\.\d+)?([eE][+-]?\d+)?$/.test(v)) return Number(v);
  if (/^[[{]/.test(v)){ try{ return JSON.parse(v); }catch{ return str; } }
  return str;
}
const getAtPath = (root, path) => path.reduce((v,k)=> v?.[k], root);
function setAtPath(root, path, value){
  if (!path.length) return value;
  const parent = getAtPath(root, path.slice(0,-1));
  parent[path[path.length-1]] = value;
  return root;
}
function deleteAtPath(root, path){
  const parent = getAtPath(root, path.slice(0,-1));
  const key = path[path.length-1];
  if (Array.isArray(parent)) parent.splice(+key, 1);
  else delete parent[key];
  return root;
}
function renameKeyAtPath(root, path, newKey){
  const parent = getAtPath(root, path.slice(0,-1));
  const oldKey = path[path.length-1];
  if (Array.isArray(parent) || !(oldKey in parent)) throw new Error("not an object key");
  if (!newKey || (newKey !== oldKey && newKey in parent)) throw new Error("duplicate key");
  const rebuilt = {};
  for (const [k,v] of Object.entries(parent)) rebuilt[k === oldKey ? newKey : k] = v;
  for (const k of Object.keys(parent)) delete parent[k];
  Object.assign(parent, rebuilt);
  return root;
}
const serializeCSV = (headers, records) => tableToCsv(headers, records) + "\n";
const serializeJSON = (value) => JSON.stringify(value, null, 2) + "\n";
function yamlNeedsQuote(s){
  return s === "" || /^\s|\s$/.test(s) || /[:#\[\]{},&*!|>'"%@`]/.test(s) ||
    /^(true|false|null|~|[-+]?\d[\d.]*)$/i.test(s) || s.startsWith("- ") || s.includes("\n");
}
const yamlScalarOut = (v) =>
  v === null ? "~" : typeof v === "boolean" || typeof v === "number" ? String(v)
  : yamlNeedsQuote(String(v)) ? JSON.stringify(String(v)) : String(v);
function serializeYAML(value){
  const lines = [];
  (function emit(v, indent, keyPrefix){
    const pad = " ".repeat(indent);
    if (Array.isArray(v)){
      if (!v.length){ lines.push(`${pad}${keyPrefix}[]`); return; }
      if (keyPrefix) lines.push(`${pad}${keyPrefix.trimEnd()}`);
      const itemPad = " ".repeat(keyPrefix ? indent + 2 : indent);
      for (const item of v){
        if (item && typeof item === "object"){
          const start = lines.length;
          emit(item, itemPad.length + 2, "");
          lines[start] = `${itemPad}- ` + lines[start].slice(itemPad.length + 2);
        } else lines.push(`${itemPad}- ${yamlScalarOut(item)}`);
      }
    } else if (v && typeof v === "object"){
      const entries = Object.entries(v);
      if (!entries.length){ lines.push(`${pad}${keyPrefix}{}`); return; }
      if (keyPrefix) lines.push(`${pad}${keyPrefix.trimEnd()}`);
      const keyPad = " ".repeat(keyPrefix ? indent + 2 : indent);
      for (const [k,x] of entries){
        const key = yamlNeedsQuote(k) ? JSON.stringify(k) : k;
        if (x && typeof x === "object" && Object.keys(x).length) emit(x, keyPad.length, `${key}: `);
        else if (Array.isArray(x) && x.length) emit(x, keyPad.length, `${key}: `);
        else lines.push(`${keyPad}${key}: ${x && typeof x === "object" ? (Array.isArray(x) ? "[]" : "{}") : yamlScalarOut(x)}`);
      }
    } else lines.push(`${pad}${keyPrefix}${yamlScalarOut(v)}`);
  })(value, 0, "");
  return lines.join("\n") + "\n";
}
const xmlEsc = (s) => String(s ?? "").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;");
const xmlAttrEsc = (s) => xmlEsc(s).replace(/"/g,"&quot;");
function serializeXML(root){
  const lines = ['<?xml version="1.0" encoding="UTF-8"?>'];
  (function emit(node, depth){
    const pad = "  ".repeat(depth);
    const attrs = Object.entries(node.attrs).map(([k,v])=>` ${k}="${xmlAttrEsc(v)}"`).join("");
    if (!node.children.length && !node.text){ lines.push(`${pad}<${node.tag}${attrs}/>`); return; }
    if (!node.children.length){ lines.push(`${pad}<${node.tag}${attrs}>${xmlEsc(node.text)}</${node.tag}>`); return; }
    lines.push(`${pad}<${node.tag}${attrs}>`);
    if (node.text) lines.push(`${pad}  ${xmlEsc(node.text)}`);
    node.children.forEach(c=>emit(c, depth+1));
    lines.push(`${pad}</${node.tag}>`);
  })(root, 0);
  return lines.join("\n") + "\n";
}
function serializeSQL(tables){
  return tables.map(tb=>{
    const pks = tb.columns.filter(c=>c.pk);
    const lines = tb.columns.map(c=>{
      let line = `  ${c.name} ${c.type || "TEXT"}`;
      if (c.pk && pks.length === 1) line += " PRIMARY KEY";
      if (c.notNull) line += " NOT NULL";
      const fk = tb.fks.find(f=>f.column === c.name);
      if (fk) line += ` REFERENCES ${fk.refTable}(${fk.refColumn})`;
      return line;
    });
    if (pks.length > 1) lines.push(`  PRIMARY KEY (${pks.map(c=>c.name).join(", ")})`);
    for (const fk of tb.fks)
      if (!tb.columns.some(c=>c.name === fk.column))
        lines.push(`  FOREIGN KEY (${fk.column}) REFERENCES ${fk.refTable}(${fk.refColumn})`);
    return `CREATE TABLE ${tb.name} (\n${lines.join(",\n")}\n);`;
  }).join("\n\n") + "\n";
}
function serializeINI(entries){
  const order = [];
  const groups = new Map();
  for (const e of entries){
    if (!groups.has(e.section)){ groups.set(e.section, []); order.push(e.section); }
    groups.get(e.section).push(e);
  }
  const blocks = order.map(section=>{
    const lines = section ? [`[${section}]`] : [];
    for (const e of groups.get(section)) lines.push(`${e.key} = ${e.value}`);
    return lines.join("\n");
  });
  return blocks.join("\n\n") + "\n";
}
function serializeLog(entries){
  return entries.map(e=>{
    const head = [e.time, e.level].filter(Boolean).join(" ");
    const msg = String(e.message ?? "").replace(/\n/g, "\n  ");
    return head ? `${head} ${msg}` : msg;
  }).join("\n") + "\n";
}
/* HTML table surgery on the source text (flat tables; nested tables are left alone) */
function htmlTableRanges(text){
  return [...String(text).matchAll(/<table[\s\S]*?<\/table>/gi)]
    .map(m=>({start:m.index, end:m.index + m[0].length, html:m[0]}));
}
function htmlEditTable(text, tableIdx, op){
  const ranges = htmlTableRanges(text);
  const range = ranges[tableIdx];
  if (!range) throw new Error("no such table");
  let html = range.html;
  const rows = [...html.matchAll(/<tr[^>]*>[\s\S]*?<\/tr>/gi)];
  const cellRe = /<t([hd])([^>]*)>[\s\S]*?<\/t\1>/gi;
  const replaceRow = (rowIdx, newRowHtml) => {
    const r = rows[rowIdx]; if (!r) throw new Error("no such row");
    html = html.slice(0, r.index) + newRowHtml + html.slice(r.index + r[0].length);
  };
  if (op.type === "cell" || op.type === "header"){
    const rowIdx = op.type === "header" ? 0 : op.row + 1;
    const r = rows[rowIdx]; if (!r) throw new Error("no such row");
    const cells = [...r[0].matchAll(cellRe)];
    const cell = cells[op.col]; if (!cell) throw new Error("no such cell");
    const tag = cell[1];
    const newCell = `<t${tag}${cell[2]}>${xmlEsc(op.value)}</t${tag}>`;
    replaceRow(rowIdx, r[0].slice(0, cell.index) + newCell + r[0].slice(cell.index + cell[0].length));
  } else if (op.type === "addRow"){
    const width = rows.length ? [...rows[0][0].matchAll(cellRe)].length : 1;
    const newRow = `<tr>${"<td></td>".repeat(width)}</tr>`;
    const last = rows[rows.length-1];
    if (last) html = html.slice(0, last.index + last[0].length) + "\n    " + newRow + html.slice(last.index + last[0].length);
    else html = html.replace(/<\/table>/i, newRow + "</table>");
  } else if (op.type === "deleteRow"){
    replaceRow(op.row + 1, "");
  } else if (op.type === "addColumn"){
    // rebuild from the end so row offsets stay valid
    for (let i = rows.length - 1; i >= 0; i--){
      const tag = i === 0 ? "th" : "td";
      const content = i === 0 ? xmlEsc(op.name) : "";
      replaceRow(i, rows[i][0].replace(/<\/tr>/i, `<${tag}>${content}</${tag}></tr>`));
    }
  } else if (op.type === "deleteColumn"){
    for (let i = rows.length - 1; i >= 0; i--){
      const cells = [...rows[i][0].matchAll(cellRe)];
      const cell = cells[op.col]; if (!cell) continue;
      replaceRow(i, rows[i][0].slice(0, cell.index) + rows[i][0].slice(cell.index + cell[0].length));
    }
  }
  return text.slice(0, range.start) + html + text.slice(range.end);
}


/* ---- TOML: common subset (tables, arrays of tables, dotted keys,
   strings, numbers, booleans, datetimes as text, arrays, inline tables) ---- */
function parseTOML(text){
  const s = String(text).replace(/^\uFEFF/, "");
  let i = 0;
  const err = (m) => { throw new Error("TOML: " + m); };
  function skipSpaceAndComments(newlines){
    while (i < s.length){
      const c = s[i];
      if (c === " " || c === "\t" || c === "\r" || (newlines && c === "\n")) i++;
      else if (c === "#"){ while (i < s.length && s[i] !== "\n") i++; }
      else break;
    }
  }
  function parseKeyPart(){
    skipSpaceAndComments(false);
    const c = s[i];
    if (c === '"' || c === "'"){
      const v = parseString();
      return v;
    }
    const m = s.slice(i).match(/^[A-Za-z0-9_-]+/);
    if (!m) err("expected a key at " + i);
    i += m[0].length;
    return m[0];
  }
  function parseKeyPath(){
    const parts = [parseKeyPart()];
    for (;;){
      skipSpaceAndComments(false);
      if (s[i] !== ".") break;
      i++;
      parts.push(parseKeyPart());
    }
    return parts;
  }
  function parseString(){
    const q = s[i];
    if (s.startsWith(q.repeat(3), i)){
      const end = s.indexOf(q.repeat(3), i + 3);
      if (end === -1) err("unterminated multiline string");
      let body = s.slice(i + 3, end);
      i = end + 3;
      if (body.startsWith("\n")) body = body.slice(1);
      if (q === '"'){
        try{ return JSON.parse('"' + body.replace(/"/g, '\\"').replace(/\n/g, "\\n") + '"'); }
        catch{ return body; }
      }
      return body;
    }
    let j = i + 1;
    while (j < s.length && s[j] !== q && s[j] !== "\n"){
      if (q === '"' && s[j] === "\\") j++;
      j++;
    }
    if (s[j] !== q) err("unterminated string");
    const raw = s.slice(i, j + 1);
    i = j + 1;
    if (q === "'") return raw.slice(1, -1);
    try{ return JSON.parse(raw); }catch{ return raw.slice(1, -1); }
  }
  function parseValue(){
    skipSpaceAndComments(false);
    const c = s[i];
    if (c === '"' || c === "'") return parseString();
    if (c === "["){
      i++;
      const arr = [];
      for (;;){
        skipSpaceAndComments(true);
        if (s[i] === "]"){ i++; return arr; }
        if (i >= s.length) err("unterminated array");
        arr.push(parseValue());
        skipSpaceAndComments(true);
        if (s[i] === ","){ i++; continue; }
        if (s[i] === "]"){ i++; return arr; }
        err("expected , or ] in array");
      }
    }
    if (c === "{"){
      i++;
      const obj = {};
      for (;;){
        skipSpaceAndComments(false);
        if (s[i] === "}"){ i++; return obj; }
        const path = parseKeyPath();
        skipSpaceAndComments(false);
        if (s[i] !== "=") err("expected = in inline table");
        i++;
        assign(obj, path, parseValue());
        skipSpaceAndComments(false);
        if (s[i] === ","){ i++; continue; }
        if (s[i] === "}"){ i++; return obj; }
        err("expected , or } in inline table");
      }
    }
    const rest = s.slice(i);
    let m = rest.match(/^(true|false)\b/);
    if (m){ i += m[0].length; return m[1] === "true"; }
    m = rest.match(/^\d{4}-\d{2}-\d{2}(?:[Tt ]\d{2}:\d{2}:\d{2}(?:\.\d+)?(?:[Zz]|[+-]\d{2}:\d{2})?)?/);
    if (m){ i += m[0].length; return m[0].replace(/[Tt ]/, "T"); }
    m = rest.match(/^\d{2}:\d{2}:\d{2}(?:\.\d+)?/);
    if (m){ i += m[0].length; return m[0]; }
    m = rest.match(/^[+-]?(?:0x[0-9a-fA-F_]+|0o[0-7_]+|0b[01_]+)/);
    if (m){
      i += m[0].length;
      const clean = m[0].replace(/_/g, "");
      const sign = clean.startsWith("-") ? -1 : 1;
      return sign * parseInt(clean.replace(/^[+-]/, ""), clean.includes("0x") ? 16 : clean.includes("0o") ? 8 : 2);
    }
    m = rest.match(/^[+-]?(?:inf|nan)\b/);
    if (m){ i += m[0].length; return m[0].includes("nan") ? NaN : (m[0].startsWith("-") ? -Infinity : Infinity); }
    m = rest.match(/^[+-]?(?:\d[\d_]*(?:\.\d[\d_]*)?(?:[eE][+-]?\d[\d_]*)?)/);
    if (m){ i += m[0].length; return Number(m[0].replace(/_/g, "")); }
    err("unsupported value at " + i);
  }
  function assign(target, path, value){
    let node = target;
    for (let k = 0; k < path.length - 1; k++){
      const key = path[k];
      if (Array.isArray(node[key])) node[key] = node[key][node[key].length - 1] ?? {};
      if (!node[key] || typeof node[key] !== "object") node[key] = {};
      node = node[key];
    }
    node[path[path.length - 1]] = value;
  }
  function tableFor(path, arrayOfTables){
    let node = root;
    for (let k = 0; k < path.length; k++){
      const key = path[k];
      const last = k === path.length - 1;
      if (last && arrayOfTables){
        if (!Array.isArray(node[key])) node[key] = [];
        const item = {};
        node[key].push(item);
        return item;
      }
      if (Array.isArray(node[key])) node = node[key][node[key].length - 1];
      else {
        if (!node[key] || typeof node[key] !== "object") node[key] = {};
        node = node[key];
      }
    }
    return node;
  }
  const root = {};
  let current = root;
  for (;;){
    skipSpaceAndComments(true);
    if (i >= s.length) break;
    if (s[i] === "["){
      const arrayOfTables = s[i + 1] === "[";
      i += arrayOfTables ? 2 : 1;
      const path = parseKeyPath();
      skipSpaceAndComments(false);
      if (arrayOfTables){
        if (!s.startsWith("]]", i)) err("expected ]]");
        i += 2;
      } else {
        if (s[i] !== "]") err("expected ]");
        i++;
      }
      current = tableFor(path, arrayOfTables);
    } else {
      const path = parseKeyPath();
      skipSpaceAndComments(false);
      if (s[i] !== "=") err("expected = after key");
      i++;
      assign(current, path, parseValue());
    }
    skipSpaceAndComments(false);
    if (i < s.length && s[i] !== "\n") err("unexpected trailing content at " + i);
  }
  if (!Object.keys(root).length) throw new Error("empty TOML");
  return root;
}
const tomlKeyOut = (k) => /^[A-Za-z0-9_-]+$/.test(k) ? k : JSON.stringify(k);
function tomlValueOut(v){
  if (typeof v === "string") return JSON.stringify(v);
  if (typeof v === "boolean") return String(v);
  if (typeof v === "number") return Number.isFinite(v) ? String(v) : (isNaN(v) ? "nan" : v > 0 ? "inf" : "-inf");
  if (v === null || v === undefined) return '""';
  if (Array.isArray(v)) return "[" + v.map(tomlValueOut).join(", ") + "]";
  return "{ " + Object.entries(v).map(([k, x]) => `${tomlKeyOut(k)} = ${tomlValueOut(x)}`).join(", ") + " }";
}
function serializeTOML(value){
  const lines = [];
  const isTable = (v) => v && typeof v === "object" && !Array.isArray(v);
  const isTableArray = (v) => Array.isArray(v) && v.length > 0 && v.every(isTable);
  function emitTable(obj, path){
    const entries = Object.entries(obj);
    const scalars = entries.filter(([, v]) => !isTable(v) && !isTableArray(v));
    const tables = entries.filter(([, v]) => isTable(v) || isTableArray(v));
    if (path.length){
      if (lines.length && lines[lines.length - 1] !== "") lines.push("");
      lines.push(`[${path.map(tomlKeyOut).join(".")}]`);
    }
    for (const [k, v] of scalars) lines.push(`${tomlKeyOut(k)} = ${tomlValueOut(v)}`);
    for (const [k, v] of tables){
      if (isTableArray(v)){
        for (const item of v){
          if (lines.length && lines[lines.length - 1] !== "") lines.push("");
          lines.push(`[[${[...path, k].map(tomlKeyOut).join(".")}]]`);
          const sub = Object.entries(item);
          for (const [sk, sv] of sub.filter(([, x]) => !isTable(x) && !isTableArray(x)))
            lines.push(`${tomlKeyOut(sk)} = ${tomlValueOut(sv)}`);
          for (const [sk, sv] of sub.filter(([, x]) => isTable(x) || isTableArray(x)))
            emitTable(isTable(sv) ? sv : {}, [...path, k, sk]);
        }
      } else emitTable(v, [...path, k]);
    }
  }
  emitTable(value && typeof value === "object" ? value : {}, []);
  return lines.join("\n") + "\n";
}

/* ---- iCalendar (.ics) and vCard (.vcf): unfolded property lines ---- */
const unfoldLines = (text) => String(text).replace(/^\uFEFF/, "")
  .replace(/\r\n[ \t]/g, "").replace(/\n[ \t]/g, "").split(/\r\n|\r|\n/);
const icsUnescape = (s) => String(s ?? "").replace(/\\n/gi, "\n").replace(/\\,/g, ",")
  .replace(/\\;/g, ";").replace(/\\\\/g, "\\");
const icsEscape = (s) => String(s ?? "").replace(/\\/g, "\\\\").replace(/\n/g, "\\n")
  .replace(/,/g, "\\,").replace(/;/g, "\\;");
function formatIcsDate(raw){
  const v = String(raw ?? "").trim();
  let m = v.match(/^(\d{4})(\d{2})(\d{2})$/);
  if (m) return `${m[1]}-${m[2]}-${m[3]}`;
  m = v.match(/^(\d{4})(\d{2})(\d{2})T(\d{2})(\d{2})(\d{2})?(Z)?$/);
  if (m) return `${m[1]}-${m[2]}-${m[3]} ${m[4]}:${m[5]}${m[7] ? " UTC" : ""}`;
  return v;
}
function icsDateOut(display){
  const v = String(display ?? "").trim();
  let m = v.match(/^(\d{4})-(\d{2})-(\d{2})$/);
  if (m) return {params: ";VALUE=DATE", value: `${m[1]}${m[2]}${m[3]}`};
  m = v.match(/^(\d{4})-(\d{2})-(\d{2})[ T](\d{2}):(\d{2})(?::(\d{2}))?\s*(UTC|Z)?$/i);
  if (m) return {params: "", value: `${m[1]}${m[2]}${m[3]}T${m[4]}${m[5]}${m[6] || "00"}${m[7] ? "Z" : ""}`};
  m = v.match(/^(\d{8})(?:T\d{6}Z?)?$/);
  if (m) return {params: v.length === 8 ? ";VALUE=DATE" : "", value: v};
  return {params: "", value: v.replace(/[^\dTZ]/gi, "")};
}
function parseICS(text){
  const events = [];
  let cur = null, calendarName = "";
  for (const line of unfoldLines(text)){
    const idx = line.indexOf(":");
    if (idx === -1) continue;
    const head = line.slice(0, idx), value = line.slice(idx + 1);
    const name = head.split(";")[0].trim().toUpperCase();
    if (name === "BEGIN" && value.trim().toUpperCase() === "VEVENT"){
      cur = {summary: "", start: "", end: "", location: "", description: "",
             status: "", uid: "", organizer: "", allDay: false};
    } else if (name === "END" && value.trim().toUpperCase() === "VEVENT"){
      if (cur) events.push(cur);
      cur = null;
    } else if (cur){
      if (name === "SUMMARY") cur.summary = icsUnescape(value);
      else if (name === "DTSTART"){ cur.start = formatIcsDate(value); cur.allDay = /^\d{8}$/.test(value.trim()); }
      else if (name === "DTEND") cur.end = formatIcsDate(value);
      else if (name === "LOCATION") cur.location = icsUnescape(value);
      else if (name === "DESCRIPTION") cur.description = icsUnescape(value);
      else if (name === "STATUS") cur.status = value.trim();
      else if (name === "UID") cur.uid = value.trim();
      else if (name === "ORGANIZER") cur.organizer = icsUnescape(value).replace(/^mailto:/i, "");
    } else if (name === "X-WR-CALNAME") calendarName = icsUnescape(value);
  }
  if (!events.length) throw new Error("no calendar events");
  events.sort((a, b) => String(a.start).localeCompare(String(b.start)));
  return {events, calendarName};
}
function serializeICS(events){
  const lines = ["BEGIN:VCALENDAR", "VERSION:2.0", "PRODID:-//Planify//EN"];
  events.forEach((e, idx) => {
    lines.push("BEGIN:VEVENT");
    lines.push(`UID:${e.uid || `planify-${idx + 1}@local`}`);
    const start = icsDateOut(e.start), end = icsDateOut(e.end);
    if (e.start) lines.push(`DTSTART${start.params}:${start.value}`);
    if (e.end) lines.push(`DTEND${end.params}:${end.value}`);
    if (e.summary) lines.push(`SUMMARY:${icsEscape(e.summary)}`);
    if (e.location) lines.push(`LOCATION:${icsEscape(e.location)}`);
    if (e.description) lines.push(`DESCRIPTION:${icsEscape(e.description)}`);
    if (e.status) lines.push(`STATUS:${icsEscape(e.status)}`);
    if (e.organizer) lines.push(`ORGANIZER:mailto:${e.organizer}`);
    lines.push("END:VEVENT");
  });
  lines.push("END:VCALENDAR");
  return lines.join("\r\n") + "\r\n";
}
function parseVCF(text){
  const contacts = [];
  let cur = null;
  const push = (obj, key, value) => { if (value) obj[key] = obj[key] ? obj[key] + "; " + value : value; };
  for (const line of unfoldLines(text)){
    const idx = line.indexOf(":");
    if (idx === -1) continue;
    const head = line.slice(0, idx), value = line.slice(idx + 1);
    const name = head.split(";")[0].trim().toUpperCase().replace(/^item\d+\./i, "");
    if (name === "BEGIN" && value.trim().toUpperCase() === "VCARD"){
      cur = {name: "", phone: "", email: "", org: "", title: "", address: "", url: "", birthday: "", note: ""};
    } else if (name === "END" && value.trim().toUpperCase() === "VCARD"){
      if (cur && (cur.name || cur.phone || cur.email)) contacts.push(cur);
      cur = null;
    } else if (cur){
      const v = icsUnescape(value).trim();
      if (name === "FN") cur.name = v;
      else if (name === "N" && !cur.name){
        const parts = v.split(";").map(x => x.trim()).filter(Boolean);
        cur.name = [parts[1], parts[0]].filter(Boolean).join(" ") || parts.join(" ");
      }
      else if (name === "TEL") push(cur, "phone", v.replace(/^tel:/i, ""));
      else if (name === "EMAIL") push(cur, "email", v.replace(/^mailto:/i, ""));
      else if (name === "ORG") cur.org = v.split(";").filter(Boolean).join(" · ");
      else if (name === "TITLE") cur.title = v;
      else if (name === "ADR") cur.address = v.split(";").map(x => x.trim()).filter(Boolean).join(", ");
      else if (name === "URL") push(cur, "url", v);
      else if (name === "BDAY") cur.birthday = formatIcsDate(v);
      else if (name === "NOTE") cur.note = v;
    }
  }
  if (!contacts.length) throw new Error("no contacts");
  return {contacts};
}
function serializeVCF(contacts){
  const cards = contacts.map(c => {
    const lines = ["BEGIN:VCARD", "VERSION:3.0", `FN:${icsEscape(c.name)}`];
    for (const p of String(c.phone || "").split(";").map(x => x.trim()).filter(Boolean))
      lines.push(`TEL:${icsEscape(p)}`);
    for (const e of String(c.email || "").split(";").map(x => x.trim()).filter(Boolean))
      lines.push(`EMAIL:${icsEscape(e)}`);
    if (c.org) lines.push(`ORG:${icsEscape(c.org)}`);
    if (c.title) lines.push(`TITLE:${icsEscape(c.title)}`);
    if (c.address) lines.push(`ADR:;;${icsEscape(c.address)};;;;`);
    if (c.url) lines.push(`URL:${c.url}`);
    if (c.birthday) lines.push(`BDAY:${icsDateOut(c.birthday).value}`);
    if (c.note) lines.push(`NOTE:${icsEscape(c.note)}`);
    lines.push("END:VCARD");
    return lines.join("\r\n");
  });
  return cards.join("\r\n") + "\r\n";
}

/* ---- subtitles (.srt / .vtt) ---- */
function parseSubtitleTime(raw){
  const m = String(raw).trim().match(/^(?:(\d+):)?(\d{1,2}):(\d{2})[.,](\d{1,3})$/);
  if (!m) return NaN;
  return (+(m[1] || 0)) * 3600 + (+m[2]) * 60 + (+m[3]) + (+m[4].padEnd(3, "0")) / 1000;
}
function formatSubtitleTime(seconds, kind = "srt"){
  const total = Math.max(0, Math.round((+seconds || 0) * 1000));
  const ms = total % 1000, sec = Math.floor(total / 1000) % 60,
        min = Math.floor(total / 60000) % 60, hr = Math.floor(total / 3600000);
  const sep = kind === "vtt" ? "." : ",";
  return `${String(hr).padStart(2, "0")}:${String(min).padStart(2, "0")}:${String(sec).padStart(2, "0")}${sep}${String(ms).padStart(3, "0")}`;
}
function parseSubtitles(text){
  const s = String(text).replace(/^\uFEFF/, "").replace(/\r\n?/g, "\n");
  const kind = /^WEBVTT\b/.test(s.trimStart()) ? "vtt" : "srt";
  const cues = [];
  const blocks = s.split(/\n\s*\n/);
  for (const block of blocks){
    const lines = block.split("\n").map(l => l.trimEnd()).filter(l => l.trim() !== "");
    const timeIdx = lines.findIndex(l => l.includes("-->"));
    if (timeIdx === -1) continue;
    const [startRaw, endPart] = lines[timeIdx].split("-->");
    const start = parseSubtitleTime(startRaw);
    const end = parseSubtitleTime((endPart || "").trim().split(/\s+/)[0]);
    if (isNaN(start) || isNaN(end)) continue;
    const cueText = lines.slice(timeIdx + 1).join("\n")
      .replace(/<[^>]+>/g, "").replace(/\{\\[^}]*\}/g, "").trim();
    cues.push({start, end, text: cueText});
  }
  if (!cues.length) throw new Error("no subtitle cues");
  return {kind, cues};
}
function serializeSubtitles(cues, kind = "srt"){
  if (kind === "vtt"){
    return "WEBVTT\n\n" + cues.map(c =>
      `${formatSubtitleTime(c.start, "vtt")} --> ${formatSubtitleTime(c.end, "vtt")}\n${c.text}`).join("\n\n") + "\n";
  }
  return cues.map((c, idx) =>
    `${idx + 1}\n${formatSubtitleTime(c.start)} --> ${formatSubtitleTime(c.end)}\n${c.text}`).join("\n\n") + "\n";
}

/* ---- Jupyter notebook (.ipynb) and HAR: JSON with a known shape ---- */
const cellSource = (cell) => Array.isArray(cell?.source) ? cell.source.join("") : String(cell?.source ?? "");
function parseNotebook(value){
  const nb = typeof value === "string" ? JSON.parse(value) : value;
  if (!nb || !Array.isArray(nb.cells)) throw new Error("not a notebook");
  const cells = nb.cells.map(cell => ({
    type: cell.cell_type || "raw",
    source: cellSource(cell),
    outputs: Array.isArray(cell.outputs) ? cell.outputs.length : 0,
    executionCount: cell.execution_count ?? "",
  }));
  const headings = [];
  for (const cell of cells){
    if (cell.type !== "markdown") continue;
    for (const line of cell.source.split("\n")){
      const m = line.match(/^(#{1,6})\s+(.+)/);
      if (m) headings.push({level: m[1].length, text: m[2].trim()});
    }
  }
  return {
    cells, headings,
    codeCells: cells.filter(c => c.type === "code").length,
    markdownCells: cells.filter(c => c.type === "markdown").length,
    kernel: nb.metadata?.kernelspec?.display_name || nb.metadata?.kernelspec?.name || "",
    language: nb.metadata?.language_info?.name || "",
    nbformat: nb.nbformat ? `${nb.nbformat}.${nb.nbformat_minor || 0}` : "",
  };
}
function parseHAR(value){
  const har = typeof value === "string" ? JSON.parse(value) : value;
  const raw = har?.log?.entries;
  if (!Array.isArray(raw)) throw new Error("not a HAR file");
  const entries = raw.map(e => {
    const url = e.request?.url || "";
    let host = "", path = url;
    try{ const u = new URL(url); host = u.host; path = u.pathname + u.search; }catch{}
    return {
      method: e.request?.method || "",
      url, host, path,
      status: e.response?.status ?? "",
      statusText: e.response?.statusText || "",
      time: Math.round(e.time || 0),
      size: Math.max(0, e.response?.content?.size ?? e.response?.bodySize ?? 0),
      type: (e.response?.content?.mimeType || "").split(";")[0],
    };
  });
  return {
    entries,
    creator: [har.log.creator?.name, har.log.creator?.version].filter(Boolean).join(" "),
    pages: Array.isArray(har.log.pages) ? har.log.pages.length : 0,
    totalTime: entries.reduce((sum, e) => sum + e.time, 0),
    totalSize: entries.reduce((sum, e) => sum + e.size, 0),
    errors: entries.filter(e => +e.status >= 400).length,
  };
}

/* ---- GeoJSON and GPX ---- */
function geoFeatures(value){
  if (!value || typeof value !== "object") return [];
  if (value.type === "FeatureCollection" && Array.isArray(value.features)) return value.features;
  if (value.type === "Feature") return [value];
  if (value.type && value.coordinates) return [{type: "Feature", properties: {}, geometry: value}];
  if (Array.isArray(value.geometries))
    return value.geometries.map(g => ({type: "Feature", properties: {}, geometry: g}));
  return [];
}
function collectCoords(geometry, out = []){
  if (!geometry) return out;
  if (Array.isArray(geometry.geometries)) geometry.geometries.forEach(g => collectCoords(g, out));
  const walk = (c) => {
    if (!Array.isArray(c)) return;
    if (typeof c[0] === "number" && typeof c[1] === "number"){ out.push([c[0], c[1]]); return; }
    c.forEach(walk);
  };
  walk(geometry.coordinates);
  return out;
}
function parseGeoJSON(value){
  const geo = typeof value === "string" ? JSON.parse(value) : value;
  const rawFeatures = geoFeatures(geo);
  if (!rawFeatures.length) throw new Error("no GeoJSON features");
  const shapes = [], allCoords = [], types = {};
  const features = rawFeatures.map((f, idx) => {
    const geometry = f.geometry || null;
    const type = geometry?.type || "None";
    types[type] = (types[type] || 0) + 1;
    const coords = collectCoords(geometry);
    coords.forEach(c => allCoords.push(c));
    if (type === "Point" && coords.length) shapes.push({kind: "point", points: [coords[0]]});
    else if (coords.length > 1) shapes.push({kind: "line", points: coords});
    const props = f.properties || {};
    return {
      name: String(props.name || props.title || props.id || f.id || `Feature ${idx + 1}`),
      type,
      lon: type === "Point" && coords.length ? coords[0][0] : "",
      lat: type === "Point" && coords.length ? coords[0][1] : "",
      points: coords.length,
      properties: props,
    };
  });
  const lons = allCoords.map(c => c[0]), lats = allCoords.map(c => c[1]);
  return {
    features, shapes, types,
    bbox: allCoords.length ? [Math.min(...lons), Math.min(...lats), Math.max(...lons), Math.max(...lats)] : null,
    coordCount: allCoords.length,
  };
}
const haversineKm = (a, b) => {
  const rad = Math.PI / 180;
  const dLat = (b.lat - a.lat) * rad, dLon = (b.lon - a.lon) * rad;
  const h = Math.sin(dLat / 2) ** 2 +
    Math.cos(a.lat * rad) * Math.cos(b.lat * rad) * Math.sin(dLon / 2) ** 2;
  return 6371 * 2 * Math.atan2(Math.sqrt(h), Math.sqrt(1 - h));
};
function parseGPX(text){
  const root = parseXML(text);
  const local = (tag) => tag.split(":").pop().toLowerCase();
  if (local(root.tag) !== "gpx") throw new Error("not a GPX file");
  const waypoints = [], trackPoints = [], routePoints = [];
  let name = "";
  const pointOf = (node) => {
    const p = {name: "", lat: parseFloat(node.attrs.lat), lon: parseFloat(node.attrs.lon),
               ele: "", time: "", desc: ""};
    for (const child of node.children){
      const tag = local(child.tag);
      if (tag === "name") p.name = child.text;
      else if (tag === "ele") p.ele = parseFloat(child.text);
      else if (tag === "time") p.time = child.text;
      else if (tag === "desc") p.desc = child.text;
    }
    return p;
  };
  (function walk(node, inTrack, inRoute){
    const tag = local(node.tag);
    if (tag === "metadata" || tag === "trk" || tag === "rte"){
      const nameNode = node.children.find(c => local(c.tag) === "name");
      if (nameNode && !name) name = nameNode.text;
    }
    if (tag === "wpt"){ waypoints.push(pointOf(node)); return; }
    if (tag === "trkpt"){ trackPoints.push(pointOf(node)); return; }
    if (tag === "rtept"){ routePoints.push(pointOf(node)); return; }
    node.children.forEach(c => walk(c, inTrack || tag === "trk", inRoute || tag === "rte"));
  })(root, false, false);
  const path = trackPoints.length ? trackPoints : routePoints;
  let distanceKm = 0;
  for (let k = 1; k < path.length; k++)
    if (isFinite(path[k].lat) && isFinite(path[k - 1].lat)) distanceKm += haversineKm(path[k - 1], path[k]);
  const eles = path.map(p => p.ele).filter(v => typeof v === "number" && isFinite(v));
  const all = [...waypoints, ...path].filter(p => isFinite(p.lat) && isFinite(p.lon));
  return {
    name, waypoints, trackPoints, routePoints, distanceKm,
    maxEle: eles.length ? Math.max(...eles) : null,
    minEle: eles.length ? Math.min(...eles) : null,
    bbox: all.length ? [Math.min(...all.map(p => p.lon)), Math.min(...all.map(p => p.lat)),
                        Math.max(...all.map(p => p.lon)), Math.max(...all.map(p => p.lat))] : null,
  };
}
function serializeGPX(model){
  const pt = (tag, p) =>
    `  <${tag} lat="${p.lat}" lon="${p.lon}">` +
    (p.ele !== "" && p.ele != null && isFinite(p.ele) ? `<ele>${p.ele}</ele>` : "") +
    (p.name ? `<name>${xmlEsc(p.name)}</name>` : "") +
    (p.desc ? `<desc>${xmlEsc(p.desc)}</desc>` : "") +
    (p.time ? `<time>${xmlEsc(p.time)}</time>` : "") +
    `</${tag}>`;
  const lines = ['<?xml version="1.0" encoding="UTF-8"?>',
    '<gpx version="1.1" creator="Planify" xmlns="http://www.topografix.com/GPX/1/1">'];
  if (model.name) lines.push(`  <metadata><name>${xmlEsc(model.name)}</name></metadata>`);
  for (const p of model.waypoints || []) lines.push(pt("wpt", p));
  if ((model.trackPoints || []).length){
    lines.push("  <trk><trkseg>");
    for (const p of model.trackPoints) lines.push(pt("trkpt", p));
    lines.push("  </trkseg></trk>");
  }
  if ((model.routePoints || []).length){
    lines.push("  <rte>");
    for (const p of model.routePoints) lines.push(pt("rtept", p));
    lines.push("  </rte>");
  }
  lines.push("</gpx>");
  return lines.join("\n") + "\n";
}

/* ---- ZIP listing (central directory) and local decompression ---- */
const CRC_TABLE = (() => {
  const table = new Int32Array(256);
  for (let n = 0; n < 256; n++){
    let c = n;
    for (let k = 0; k < 8; k++) c = c & 1 ? 0xEDB88320 ^ (c >>> 1) : c >>> 1;
    table[n] = c;
  }
  return table;
})();
function crc32(bytes){
  let crc = 0xFFFFFFFF;
  for (let k = 0; k < bytes.length; k++) crc = CRC_TABLE[(crc ^ bytes[k]) & 0xFF] ^ (crc >>> 8);
  return (crc ^ 0xFFFFFFFF) >>> 0;
}
function dosDateTime(date, time){
  if (!date) return "";
  const y = ((date >> 9) & 0x7F) + 1980, mo = (date >> 5) & 0x0F, d = date & 0x1F;
  const h = (time >> 11) & 0x1F, mi = (time >> 5) & 0x3F;
  const pad = (n) => String(n).padStart(2, "0");
  return `${y}-${pad(mo)}-${pad(d)} ${pad(h)}:${pad(mi)}`;
}
function parseZipEntries(bytes){
  const data = bytes instanceof Uint8Array ? bytes : new Uint8Array(bytes);
  const view = new DataView(data.buffer, data.byteOffset, data.byteLength);
  const decoder = new TextDecoder("utf-8");
  let eocd = -1;
  for (let k = data.length - 22; k >= Math.max(0, data.length - 22 - 65536); k--){
    if (view.getUint32(k, true) === 0x06054B50){ eocd = k; break; }
  }
  const entries = [];
  const readName = (offset, length) => decoder.decode(data.subarray(offset, offset + length));
  if (eocd !== -1){
    const count = view.getUint16(eocd + 10, true);
    let pos = view.getUint32(eocd + 16, true);
    for (let n = 0; n < count && pos + 46 <= data.length; n++){
      if (view.getUint32(pos, true) !== 0x02014B50) break;
      const method = view.getUint16(pos + 10, true);
      const modTime = view.getUint16(pos + 12, true);
      const modDate = view.getUint16(pos + 14, true);
      let compressed = view.getUint32(pos + 20, true);
      let size = view.getUint32(pos + 24, true);
      const nameLen = view.getUint16(pos + 28, true);
      const extraLen = view.getUint16(pos + 30, true);
      const commentLen = view.getUint16(pos + 32, true);
      let localOffset = view.getUint32(pos + 42, true);
      const name = readName(pos + 46, nameLen);
      // ZIP64 extra field carries the real values when the 32-bit ones saturate
      let extraPos = pos + 46 + nameLen;
      const extraEnd = extraPos + extraLen;
      while (extraPos + 4 <= extraEnd){
        const tag = view.getUint16(extraPos, true);
        const len = view.getUint16(extraPos + 2, true);
        if (tag === 0x0001){
          let p = extraPos + 4;
          const read64 = () => {
            const lo = view.getUint32(p, true), hi = view.getUint32(p + 4, true);
            p += 8;
            return hi * 4294967296 + lo;
          };
          if (size === 0xFFFFFFFF) size = read64();
          if (compressed === 0xFFFFFFFF) compressed = read64();
          if (localOffset === 0xFFFFFFFF) localOffset = read64();
        }
        extraPos += 4 + len;
      }
      entries.push({name, size, compressed, method, modified: dosDateTime(modDate, modTime),
                    dir: name.endsWith("/"), localOffset});
      pos += 46 + nameLen + extraLen + commentLen;
    }
  }
  if (!entries.length){
    // fall back to scanning local file headers
    let pos = 0;
    while (pos + 30 <= data.length && view.getUint32(pos, true) === 0x04034B50){
      const method = view.getUint16(pos + 8, true);
      const modTime = view.getUint16(pos + 10, true);
      const modDate = view.getUint16(pos + 12, true);
      const compressed = view.getUint32(pos + 18, true);
      const size = view.getUint32(pos + 22, true);
      const nameLen = view.getUint16(pos + 26, true);
      const extraLen = view.getUint16(pos + 28, true);
      const name = readName(pos + 30, nameLen);
      entries.push({name, size, compressed, method, modified: dosDateTime(modDate, modTime),
                    dir: name.endsWith("/"), localOffset: pos});
      if (!compressed && size) break; // data descriptor follows; cannot walk further
      pos += 30 + nameLen + extraLen + compressed;
    }
  }
  if (!entries.length) throw new Error("not a ZIP archive");
  return entries;
}
async function unzipEntry(bytes, entry){
  const data = bytes instanceof Uint8Array ? bytes : new Uint8Array(bytes);
  const view = new DataView(data.buffer, data.byteOffset, data.byteLength);
  const pos = entry.localOffset;
  if (view.getUint32(pos, true) !== 0x04034B50) throw new Error("bad local header");
  const nameLen = view.getUint16(pos + 26, true);
  const extraLen = view.getUint16(pos + 28, true);
  const start = pos + 30 + nameLen + extraLen;
  const payload = data.subarray(start, start + entry.compressed);
  if (entry.method === 0) return new Uint8Array(payload);
  if (entry.method === 8){
    if (typeof DecompressionStream === "undefined") throw new Error("no decompression support");
    const stream = new Blob([payload]).stream()
      .pipeThrough(new DecompressionStream("deflate-raw"));
    return new Uint8Array(await new Response(stream).arrayBuffer());
  }
  throw new Error("unsupported compression method " + entry.method);
}
async function extractZipText(bytes, entryName){
  const entries = parseZipEntries(bytes);
  const entry = entries.find(e => e.name === entryName);
  if (!entry) return null;
  return new TextDecoder("utf-8").decode(await unzipEntry(bytes, entry));
}
function buildStoredZip(files){
  const encoder = new TextEncoder();
  const chunks = [], central = [];
  let offset = 0;
  const now = new Date();
  const dosTime = (now.getHours() << 11) | (now.getMinutes() << 5) | (now.getSeconds() >> 1);
  const dosDate = ((now.getFullYear() - 1980) << 9) | ((now.getMonth() + 1) << 5) | now.getDate();
  for (const file of files){
    const nameBytes = encoder.encode(file.name);
    const content = typeof file.content === "string" ? encoder.encode(file.content) : file.content;
    const crc = crc32(content);
    const local = new DataView(new ArrayBuffer(30));
    local.setUint32(0, 0x04034B50, true);
    local.setUint16(4, 20, true);
    local.setUint16(8, 0, true);
    local.setUint16(10, dosTime, true);
    local.setUint16(12, dosDate, true);
    local.setUint32(14, crc, true);
    local.setUint32(18, content.length, true);
    local.setUint32(22, content.length, true);
    local.setUint16(26, nameBytes.length, true);
    chunks.push(new Uint8Array(local.buffer), nameBytes, content);
    const cen = new DataView(new ArrayBuffer(46));
    cen.setUint32(0, 0x02014B50, true);
    cen.setUint16(4, 20, true);
    cen.setUint16(6, 20, true);
    cen.setUint16(10, 0, true);
    cen.setUint16(12, dosTime, true);
    cen.setUint16(14, dosDate, true);
    cen.setUint32(16, crc, true);
    cen.setUint32(20, content.length, true);
    cen.setUint32(24, content.length, true);
    cen.setUint16(28, nameBytes.length, true);
    cen.setUint32(42, offset, true);
    central.push(new Uint8Array(cen.buffer), nameBytes);
    offset += 30 + nameBytes.length + content.length;
  }
  const centralSize = central.reduce((sum, c) => sum + c.length, 0);
  const end = new DataView(new ArrayBuffer(22));
  end.setUint32(0, 0x06054B50, true);
  end.setUint16(8, files.length, true);
  end.setUint16(10, files.length, true);
  end.setUint32(12, centralSize, true);
  end.setUint32(16, offset, true);
  const all = [...chunks, ...central, new Uint8Array(end.buffer)];
  const out = new Uint8Array(all.reduce((sum, c) => sum + c.length, 0));
  let pos = 0;
  for (const chunk of all){ out.set(chunk, pos); pos += chunk.length; }
  return out;
}
const formatBytes = (n) => {
  const units = ["B", "KB", "MB", "GB"];
  let v = +n || 0, u = 0;
  while (v >= 1024 && u < units.length - 1){ v /= 1024; u++; }
  return `${Math.round(v * 10) / 10} ${units[u]}`;
};

/* ---- DOCX: document.xml inside the ZIP, read locally ---- */
function parseDocxXml(xml){
  const root = parseXML(xml);
  const local = (tag) => tag.split(":").pop().toLowerCase();
  const attrVal = (node) => node.attrs["w:val"] ?? node.attrs.val ?? Object.values(node.attrs)[0] ?? "";
  const textOf = (node) => {
    let out = "";
    (function walk(n){
      const tag = local(n.tag);
      if (tag === "t") out += n.text;
      else if (tag === "tab") out += "\t";
      else if (tag === "br" || tag === "cr") out += "\n";
      n.children.forEach(walk);
    })(node);
    return out.replace(/[ \t]+/g, " ").trim();
  };
  const headings = [], paragraphs = [], tables = [];
  const body = root.children.find(c => local(c.tag) === "body") || root;
  for (const child of body.children){
    const tag = local(child.tag);
    if (tag === "p"){
      const text = textOf(child);
      if (!text) continue;
      const pPr = child.children.find(c => local(c.tag) === "ppr");
      const styleNode = pPr?.children.find(c => local(c.tag) === "pstyle");
      const style = styleNode ? String(attrVal(styleNode)) : "";
      const headingMatch = style.match(/^Heading(\d)$/i);
      if (headingMatch) headings.push({level: +headingMatch[1], text});
      else if (/^Title$/i.test(style)) headings.push({level: 1, text});
      paragraphs.push(text);
    } else if (tag === "tbl"){
      const rows = child.children.filter(c => local(c.tag) === "tr").map(tr =>
        tr.children.filter(c => local(c.tag) === "tc").map(tc => textOf(tc)));
      const clean = rows.filter(r => r.length);
      if (clean.length) tables.push(rowsToTable(clean));
    }
  }
  const text = paragraphs.join("\n\n");
  return {headings, paragraphs, tables, text,
          words: (text.match(/\S+/g) || []).length, title: "", creator: ""};
}
async function parseDocx(bytes){
  const xml = await extractZipText(bytes, "word/document.xml");
  if (!xml) throw new Error("no word/document.xml — not a DOCX file");
  const doc = parseDocxXml(xml);
  try{
    const core = await extractZipText(bytes, "docProps/core.xml");
    if (core){
      const root = parseXML(core);
      for (const child of root.children){
        const tag = child.tag.split(":").pop().toLowerCase();
        if (tag === "title") doc.title = child.text;
        if (tag === "creator") doc.creator = child.text;
      }
    }
  }catch{}
  return doc;
}

/* ---- images: dimensions and basic metadata from the file header ---- */
function parseSvgInfo(text){
  const s = String(text);
  const svgTag = s.match(/<svg\b[^>]*>/i)?.[0] || "";
  const attr = (name) => svgTag.match(new RegExp(`${name}\\s*=\\s*["']([^"']*)["']`, "i"))?.[1] || "";
  const viewBox = attr("viewBox").split(/[\s,]+/).filter(Boolean).map(Number);
  const num = (v) => { const n = parseFloat(v); return isFinite(n) ? n : null; };
  let width = num(attr("width")), height = num(attr("height"));
  if ((!width || !height) && viewBox.length === 4){ width = width || viewBox[2]; height = height || viewBox[3]; }
  const title = stripTags(s.match(/<title[^>]*>([\s\S]*?)<\/title>/i)?.[1] || "");
  return {format: "SVG", width, height, viewBox: viewBox.length === 4 ? viewBox.join(" ") : "",
          title, detail: "vector"};
}
function parseImageHeader(bytes, name = ""){
  const data = bytes instanceof Uint8Array ? bytes : new Uint8Array(bytes);
  const view = new DataView(data.buffer, data.byteOffset, data.byteLength);
  const ascii = (start, len) => String.fromCharCode(...data.subarray(start, start + len));
  // PNG
  if (data.length > 24 && data[0] === 0x89 && ascii(1, 3) === "PNG"){
    const width = view.getUint32(16), height = view.getUint32(20);
    const bitDepth = data[24], colorType = data[25];
    const colorNames = {0: "grayscale", 2: "RGB", 3: "palette", 4: "grayscale + alpha", 6: "RGBA"};
    const textChunks = {};
    let pos = 8;
    while (pos + 12 <= data.length){
      const len = view.getUint32(pos);
      const type = ascii(pos + 4, 4);
      if (type === "tEXt" && len < 65536){
        const chunk = data.subarray(pos + 8, pos + 8 + len);
        const zero = chunk.indexOf(0);
        if (zero > 0) textChunks[ascii(pos + 8, zero)] =
          new TextDecoder("latin1").decode(chunk.subarray(zero + 1)).slice(0, 200);
      }
      if (type === "IEND") break;
      pos += 12 + len;
    }
    return {format: "PNG", width, height, bitDepth,
            detail: `${bitDepth}-bit ${colorNames[colorType] || "color type " + colorType}`,
            textChunks};
  }
  // JPEG
  if (data.length > 4 && data[0] === 0xFF && data[1] === 0xD8){
    let pos = 2;
    while (pos + 4 <= data.length){
      if (data[pos] !== 0xFF){ pos++; continue; }
      const marker = data[pos + 1];
      if (marker === 0xD9 || marker === 0xDA) break;
      const len = view.getUint16(pos + 2);
      if (marker >= 0xC0 && marker <= 0xCF && marker !== 0xC4 && marker !== 0xC8 && marker !== 0xCC){
        return {format: "JPEG", height: view.getUint16(pos + 5), width: view.getUint16(pos + 7),
                bitDepth: data[pos + 4], components: data[pos + 9],
                detail: `${data[pos + 9]} components${marker === 0xC2 ? ", progressive" : ""}`};
      }
      pos += 2 + len;
    }
    throw new Error("no JPEG frame header found");
  }
  // GIF
  if (data.length > 13 && ascii(0, 3) === "GIF"){
    const width = view.getUint16(6, true), height = view.getUint16(8, true);
    let frames = 0;
    for (let k = 13; k < data.length - 1; k++)
      if (data[k] === 0x2C && data[k - 1] === 0x00) frames++;
    return {format: "GIF", width, height, frames: Math.max(1, frames),
            detail: ascii(3, 3) === "89a" ? "GIF89a" : "GIF87a"};
  }
  // WebP
  if (data.length > 30 && ascii(0, 4) === "RIFF" && ascii(8, 4) === "WEBP"){
    const chunk = ascii(12, 4);
    if (chunk === "VP8X"){
      const width = 1 + (data[24] | (data[25] << 8) | (data[26] << 16));
      const height = 1 + (data[27] | (data[28] << 8) | (data[29] << 16));
      return {format: "WebP", width, height, detail: "extended (VP8X)"};
    }
    if (chunk === "VP8L"){
      const bits = view.getUint32(21, true);
      return {format: "WebP", width: (bits & 0x3FFF) + 1, height: ((bits >> 14) & 0x3FFF) + 1,
              detail: "lossless (VP8L)"};
    }
    if (chunk === "VP8 "){
      const width = view.getUint16(26, true) & 0x3FFF;
      const height = view.getUint16(28, true) & 0x3FFF;
      return {format: "WebP", width, height, detail: "lossy (VP8)"};
    }
    throw new Error("unsupported WebP chunk");
  }
  // SVG passed as bytes
  const head = new TextDecoder("utf-8", {fatal: false}).decode(data.subarray(0, 4096));
  if (/<svg[\s>]/i.test(head)) return parseSvgInfo(new TextDecoder().decode(data));
  throw new Error("unrecognized image format");
}
function sniffBinaryFormat(bytes, name = ""){
  const data = bytes instanceof Uint8Array ? bytes : new Uint8Array(bytes);
  const ext = (name.split(".").pop() || "").toLowerCase();
  if (data.length > 4 && data[0] === 0x50 && data[1] === 0x4B && data[2] === 0x03 && data[3] === 0x04){
    if (ext === "docx") return "docx";
    try{
      const names = parseZipEntries(data).map(e => e.name);
      if (names.includes("word/document.xml")) return "docx";
    }catch{}
    return "zip";
  }
  if (data.length > 8 && data[0] === 0x89 && data[1] === 0x50) return "image";
  if (data.length > 3 && data[0] === 0xFF && data[1] === 0xD8) return "image";
  if (data.length > 6 && String.fromCharCode(...data.subarray(0, 3)) === "GIF") return "image";
  if (data.length > 12 && String.fromCharCode(...data.subarray(8, 12)) === "WEBP") return "image";
  return null;
}

/* ---- format detection ---- */
function sniffFormat(text){
  const s = text.trim();
  if (!s) return "text";
  if (/^BEGIN:VCALENDAR/i.test(s)) return "ics";
  if (/^BEGIN:VCARD/i.test(s)) return "vcf";
  if (/^WEBVTT\b/.test(s)) return "subtitle";
  if (/\d{1,2}:\d{2}:\d{2},\d{3}\s*-->/.test(s)) return "subtitle";
  if (/<gpx[\s>]/i.test(s.slice(0, 2000))) return "gpx";
  if (/<svg[\s>]/i.test(s.slice(0, 2000))) return "image";
  if (/^<\?xml/i.test(s)) return "xml";
  if (/^<!doctype\s+html/i.test(s) || /^<html[\s>]/i.test(s) ||
      (/<\/(div|table|body|head|p|span|a)>/i.test(s) && /<(div|table|body|head|p|span|a)[\s>]/i.test(s))) return "html";
  if (/^<[\w:.-]+(\s[^>]*)?>/.test(s) && /<\/[\w:.-]+>\s*$/.test(s)) return "xml";
  if (/CREATE\s+TABLE/i.test(s)) return "sql";
  if (/^[\[{]/.test(s)){
    try{
      const v = parseJSONValue(s);
      if (v && typeof v === "object" && !Array.isArray(v)){
        if (Array.isArray(v.cells) && "nbformat" in v) return "ipynb";
        if (Array.isArray(v.log?.entries)) return "har";
        if (["FeatureCollection","Feature","Point","MultiPoint","LineString",
             "MultiLineString","Polygon","MultiPolygon","GeometryCollection"].includes(v.type))
          return "geojson";
      }
      return "json";
    }catch{}
  }
  const lines = s.split("\n").filter(l=>l.trim());
  const logHits = lines.filter(l=>{ const p = parseLogLine(l); return p && p.level; }).length;
  if (logHits >= 3 && logHits / lines.length >= .5) return "log";
  const tomlLines = lines.filter(l => !l.trim().startsWith("#"));
  const tomlHits = tomlLines.filter(l =>
    /^\[\[[\w."'-]+\]\]$/.test(l.trim()) ||
    /^[\w."'-]+(\s*\.\s*[\w."'-]+)*\s*=\s*(".*"|\'.*\'|\[.*\]|\{.*\}|true|false|[+-]?[\d_]+(\.\d+)?|\d{4}-\d{2}-\d{2}.*)$/.test(l.trim())).length;
  const tomlStrong = tomlLines.some(l =>
    /^\[\[/.test(l.trim()) || /^[\w."'-]+\s*=\s*(".*"|\[|\{)/.test(l.trim()));
  if (tomlStrong && tomlHits >= 2 && tomlHits / Math.max(tomlLines.length, 1) >= .5) return "toml";
  const iniHits = lines.filter(l=>/^\[[^\]]+\]$/.test(l.trim()) || /^[\w.\-]+\s*=\s*\S/.test(l.trim())).length;
  const hasSection = lines.some(l=>/^\[[^\]]+\]$/.test(l.trim()));
  if ((hasSection && iniHits >= 3) || (iniHits >= 3 && iniHits / lines.length >= .7 && !lines.some(l=>l.includes(",")))) return "ini";
  const mdHeadings = lines.filter(l=>/^#{1,6}\s+/.test(l)).length;
  const hasPipeTable = lines.some((l,i)=>l.includes("|") && /^\s*\|?[\s:|-]+\|?\s*$/.test(lines[i+1]||"") && (lines[i+1]||"").includes("-"));
  if (hasPipeTable || mdHeadings >= 2) return "markdown";
  const yamlHits = lines.filter(l=>/^\s*[\w.\-]+\s*:\s+\S/.test(l) || /^\s*[\w.\-]+\s*:$/.test(l) || /^\s*-\s+\S/.test(l)).length;
  if (yamlHits >= 3 && yamlHits / lines.length >= .6 && !s.includes("{")) return "yaml";
  if (lines.length >= 2){
    const delim = detectDelimiter(s);
    if (lines[0].includes(delim) && lines[1].includes(delim)) return "csv";
  }
  return "text";
}
function detectFormat(name, text){
  const ext = (name.split(".").pop() || "").toLowerCase();
  const byExt = {
    xlsx:"xlsx", xls:"xlsx", csv:"csv", tsv:"csv", sql:"sql", json:"json",
    xml:"xml", yaml:"yaml", yml:"yaml", jsonl:"json", ndjson:"json", jsonc:"json", md:"markdown", markdown:"markdown",
    html:"html", htm:"html", log:"log", ini:"ini", env:"ini", conf:"ini",
    cfg:"ini", properties:"ini", pdf:"pdf",
    toml:"toml", ics:"ics", vcf:"vcf", srt:"subtitle", vtt:"subtitle",
    ipynb:"ipynb", har:"har", geojson:"geojson", gpx:"gpx",
    zip:"zip", docx:"docx",
    png:"image", jpg:"image", jpeg:"image", gif:"image", webp:"image", svg:"image",
  };
  if (byExt[ext]) return byExt[ext];
  return sniffFormat(text || "");
}
if (typeof module !== "undefined") module.exports = {
  parseDelimited, detectDelimiter, rowsToTable, columnType, parseSQL, jsonStats, parseJSONValue,
  parseXML, xmlStats, xmlToValue, xmlRepeatedTable,
  parseYAML, parseMarkdown, parseHTML, parseLog, parseLogLine,
  parseINI, isSecretKey, maskValue, pdfAnalyze,
  parseTypedValue, getAtPath, setAtPath, deleteAtPath, renameKeyAtPath,
  serializeCSV, serializeJSON, serializeYAML, serializeXML, serializeSQL,
  serializeINI, serializeLog, htmlEditTable,
  parseTOML, serializeTOML, parseICS, serializeICS, parseVCF, serializeVCF,
  parseSubtitles, serializeSubtitles, parseSubtitleTime, formatSubtitleTime,
  parseNotebook, parseHAR, parseGeoJSON, geoFeatures, parseGPX, serializeGPX,
  parseZipEntries, unzipEntry, extractZipText, buildStoredZip, crc32, formatBytes,
  parseDocxXml, parseDocx, parseImageHeader, parseSvgInfo, sniffBinaryFormat,
  detectFormat, sniffFormat, COMPAT, compatibleOutputs, FORMATS, OUTPUTS,
};

/* ================= app state ================= */
const state = { recent: [], current: null, from: "auto", to: "auto",
  editingPanels: new Set(), pendingCell: null };
const landingEl = () => $("#landing"), resultEl = () => $("#result");

function applyI18n(){
  document.documentElement.lang = lang;
  document.documentElement.dir = lang === "ar" ? "rtl" : "ltr";
  document.querySelectorAll("[data-i18n]").forEach(el => el.textContent = t(el.dataset.i18n));
  document.querySelectorAll("[data-i18n-html]").forEach(el => el.innerHTML = t(el.dataset.i18nHtml));
  $("#langToggle").textContent = t("langBtn");
  renderChooser(); renderSamples(); renderRecent();
  if (state.current) renderResult(state.current, false);
}

/* ================= From → To chooser ================= */
function renderChooser(){
  const fromSel = $("#fromSel"), toSel = $("#toSel");
  if (!fromSel || !toSel) return;
  const allowed = compatibleOutputs(state.from);
  if (state.to !== "auto" && !allowed.includes(state.to)) state.to = "auto";
  fromSel.innerHTML = FORMATS.map(f=>
    `<option value="${f}"${f===state.from?" selected":""}>${esc(t("name_"+f))}</option>`).join("");
  toSel.innerHTML = OUTPUTS.map(o=>{
    const disabled = o !== "auto" && !allowed.includes(o);
    return `<option value="${o}"${o===state.to?" selected":""}${disabled?" disabled":""}>${esc(t("out_"+o))}</option>`;
  }).join("");
  fromSel.value = state.from; toSel.value = state.to;
  const hint = $("#chooserHint");
  if (state.from === "auto" && state.to === "auto") hint.textContent = t("hintAuto");
  else {
    const parts = [];
    if (state.from !== "auto")
      parts.push(t("hintFrom")(t("name_"+state.from).split(" — ")[0],
        allowed.map(o=>t("out_"+o)).join(" · ")));
    if (state.to !== "auto") parts.push(t("hintToFirst")(t("out_"+state.to)));
    hint.textContent = parts.join(" ");
  }
}
function applyChosenOutput(){
  if (state.to === "auto") return;
  const body = $("#resultBody");
  const panel = body.querySelector(`.panel[data-output="${state.to}"]`);
  if (!panel){
    body.insertAdjacentHTML("afterbegin", `<div class="notice">${esc(t("outputUnavailable")(t("out_"+state.to)))}</div>`);
    return;
  }
  panel.classList.add("panel-chosen");
  const head = panel.querySelector(".panel-head h3");
  if (head && !head.querySelector(".chosen-chip"))
    head.insertAdjacentHTML("beforeend", ` <span class="chosen-chip">${esc(t("chosenFirst"))}</span>`);
  const notice = body.querySelector(":scope > .notice");
  if (notice) notice.after(panel); else body.prepend(panel);
}


/* ================= editing core =================
   Each open file keeps a parsed model, the original snapshot, an undo
   stack of snapshots and a dirty flag. Every edit commits through
   commitEdit(), which snapshots for undo, mutates the model and
   re-renders the whole preview (stats, chart, exports) preserving
   scroll and focus. The original file is untouched until download. */
const snapshotModel = (current) => JSON.stringify(current.model);
function buildModel(current){
  const {format, text} = current;
  switch (format){
    case "csv": case "xlsx":
      return current.table || rowsToTable(parseDelimited(text, detectDelimiter(text)));
    case "sql": {
      const tables = parseSQL(text);
      if (!tables.length) throw new Error("no tables");
      return {tables};
    }
    case "json": return {value: parseJSONValue(text)};
    case "yaml": return {value: parseYAML(text)};
    case "xml": return {root: parseXML(text)};
    case "log": return {entries: parseLog(text).entries};
    case "ini": {
      const ini = parseINI(text);
      if (!ini.entries.length) throw new Error("no config entries");
      return {entries: ini.entries};
    }
    case "toml": return {value: parseTOML(text)};
    case "ics": return {events: parseICS(text).events};
    case "vcf": return {contacts: parseVCF(text).contacts};
    case "subtitle": return parseSubtitles(text);
    case "ipynb": {
      const notebook = JSON.parse(text);
      parseNotebook(notebook);
      return {notebook};
    }
    case "har": {
      const har = JSON.parse(text);
      parseHAR(har);
      return {har};
    }
    case "geojson": {
      const geo = JSON.parse(text);
      parseGeoJSON(geo);
      return {geo};
    }
    case "gpx": return parseGPX(text);
    case "zip":
      if (!current.zipEntries) throw new Error("archive not read");
      return {entries: current.zipEntries};
    case "docx":
      if (!current.docx) throw new Error("document not read");
      return {doc: current.docx, text: current.docx.text};
    case "image":
      if (!current.imageInfo) throw new Error("image not read");
      return {info: current.imageInfo};
    case "pdf": return {analysis: current.pdf, text: current.text};
    default: return {text}; // markdown, html, text
  }
}
function initEditing(current){
  if (current.model) return;
  current.model = buildModel(current);
  current.originalSnapshot = snapshotModel(current);
  current.undoStack = [];
  current.dirty = false;
}
function pushUndo(current, snapshot){
  current.undoStack.push(snapshot ?? snapshotModel(current));
  if (current.undoStack.length > 60) current.undoStack.shift();
}
function refreshDirty(current){
  current.dirty = snapshotModel(current) !== current.originalSnapshot;
}
function rerenderPreserving(){
  const current = state.current;
  const scrollY = window.scrollY;
  const active = document.activeElement;
  const focusKey = active?.dataset?.focusKey;
  const selStart = active?.selectionStart, selEnd = active?.selectionEnd;
  renderResult(current, false, {preserveScroll:true});
  window.scrollTo({top:scrollY});
  if (focusKey){
    const el = document.querySelector(`[data-focus-key="${CSS.escape(focusKey)}"]`);
    if (el){
      el.focus();
      if (selStart != null && el.setSelectionRange)
        try{ el.setSelectionRange(selStart, selEnd); }catch{}
    }
  }
  if (state.pendingCell){
    const {key, row, col} = state.pendingCell;
    state.pendingCell = null;
    const btn = document.querySelector(
      `[data-edit-key="${CSS.escape(key)}"] .cell-btn[data-row="${row}"][data-col="${col}"]`);
    if (btn) btn.click();
  }
}
function commitEdit(mutator){
  const current = state.current;
  pushUndo(current);
  try{ mutator(current.model); }
  catch(e){ current.undoStack.pop(); toast(t("invalidValue")); return false; }
  refreshDirty(current);
  rerenderPreserving();
  return true;
}
function undoEdit(){
  const current = state.current;
  if (!current?.undoStack?.length) return;
  current.model = JSON.parse(current.undoStack.pop());
  refreshDirty(current);
  rerenderPreserving();
}
function resetEdit(){
  const current = state.current;
  if (!current?.dirty) return;
  pushUndo(current);
  current.model = JSON.parse(current.originalSnapshot);
  current.dirty = false;
  rerenderPreserving();
}
function editedFile(current){
  const model = current.model;
  const extOf = (name, fallback) => {
    const ext = (name.split(".").pop() || "").toLowerCase();
    return /^[a-z0-9]{1,8}$/.test(ext) && name.includes(".") ? name : `${baseName(name)}.${fallback}`;
  };
  switch (current.format){
    case "csv": return {name: extOf(current.name, "csv"),
      content: serializeCSV(model.headers, model.records), type:"text/csv"};
    case "xlsx": return {name: extOf(current.name, "xlsx"), xlsx:true};
    case "sql": return {name: extOf(current.name, "sql"),
      content: serializeSQL(model.tables), type:"text/plain"};
    case "json": return {name: extOf(current.name, "json"),
      content: serializeJSON(model.value), type:"application/json"};
    case "yaml": return {name: extOf(current.name, "yaml"),
      content: serializeYAML(model.value), type:"text/yaml"};
    case "xml": return {name: extOf(current.name, "xml"),
      content: serializeXML(model.root), type:"application/xml"};
    case "log": return {name: extOf(current.name, "log"),
      content: serializeLog(model.entries), type:"text/plain"};
    case "ini": return {name: extOf(current.name, "ini"),
      content: serializeINI(model.entries), type:"text/plain"};
    case "toml": return {name: extOf(current.name, "toml"),
      content: serializeTOML(model.value), type:"text/plain"};
    case "ics": return {name: extOf(current.name, "ics"),
      content: serializeICS(model.events), type:"text/calendar"};
    case "vcf": return {name: extOf(current.name, "vcf"),
      content: serializeVCF(model.contacts), type:"text/vcard"};
    case "subtitle": return {name: baseName(current.name) + "." + model.kind,
      content: serializeSubtitles(model.cues, model.kind), type:"text/plain"};
    case "ipynb": return {name: extOf(current.name, "ipynb"),
      content: serializeJSON(model.notebook), type:"application/json"};
    case "har": return {name: extOf(current.name, "har"),
      content: serializeJSON(model.har), type:"application/json"};
    case "geojson": return {name: extOf(current.name, "geojson"),
      content: serializeJSON(model.geo), type:"application/geo+json"};
    case "gpx": return {name: extOf(current.name, "gpx"),
      content: serializeGPX(model), type:"application/gpx+xml"};
    case "zip": return {name: baseName(current.name) + "-listing.csv",
      content: serializeCSV(["path","size","compressed","modified"],
        model.entries.map(e => ({path:e.name, size:e.size, compressed:e.compressed, modified:e.modified}))),
      type:"text/csv"};
    case "docx": return {name: baseName(current.name) + ".txt",
      content: model.text, type:"text/plain"};
    case "image": return {name: baseName(current.name) + "-summary.md",
      content: imageSummaryMd(model.info, current.name), type:"text/markdown"};
    case "pdf": return {name: baseName(current.name) + ".txt",
      content: model.text, type:"text/plain"};
    case "markdown": return {name: extOf(current.name, "md"),
      content: model.text, type:"text/markdown"};
    case "html": return {name: extOf(current.name, "html"),
      content: model.text, type:"text/html"};
    default: return {name: extOf(current.name, "txt"),
      content: model.text, type:"text/plain"};
  }
}
function downloadEdited(){
  const current = state.current;
  if (!current?.model) return;
  const file = editedFile(current);
  if (file.xlsx){
    if (window.XLSX){
      const {headers, records} = current.model;
      const ws = XLSX.utils.aoa_to_sheet([headers, ...records.map(r=>headers.map(h=>r[h] ?? ""))]);
      const wb = XLSX.utils.book_new();
      XLSX.utils.book_append_sheet(wb, ws, "Sheet1");
      XLSX.writeFile(wb, file.name);
      toast(t("downloaded"));
    } else {
      download(baseName(current.name) + ".csv",
        serializeCSV(current.model.headers, current.model.records), "text/csv");
    }
    return;
  }
  download(file.name, file.content, file.type);
}
function renderEditBar(){
  const bar = $("#editBar");
  const current = state.current;
  if (!bar || !current?.model){ if (bar) bar.innerHTML = ""; return; }
  if (current.readOnly){
    bar.innerHTML = `
      <span class="dirty-state" role="status">
        <span class="dirty-dot" aria-hidden="true"></span>${esc(t("readOnlyNote"))}
      </span>
      <span class="edit-bar-actions">
        <button class="btn btn-small btn-primary" type="button" data-act="download">${esc(t("downloadSummary"))}</button>
      </span>`;
    bar.querySelector('[data-act="download"]').addEventListener("click", downloadEdited);
    return;
  }
  bar.innerHTML = `
    <span class="dirty-state ${current.dirty ? "is-dirty" : ""}" role="status">
      <span class="dirty-dot" aria-hidden="true"></span>${esc(current.dirty ? t("edited") : t("notEdited"))}
    </span>
    <span class="edit-bar-actions">
      <button class="btn btn-small" type="button" data-act="undo" ${current.undoStack.length ? "" : "disabled"}>${esc(t("undo"))}</button>
      <button class="btn btn-small" type="button" data-act="reset" ${current.dirty ? "" : "disabled"}>${esc(t("resetFile"))}</button>
      <button class="btn btn-small btn-primary" type="button" data-act="download">${esc(t("downloadEdited"))}</button>
    </span>`;
  bar.querySelector('[data-act="undo"]').addEventListener("click", undoEdit);
  bar.querySelector('[data-act="reset"]').addEventListener("click", resetEdit);
  bar.querySelector('[data-act="download"]').addEventListener("click", downloadEdited);
}
/* small inline form used by table/tree editors */
function inlineForm(fields, onSave){
  const form = document.createElement("form");
  form.className = "inline-form";
  form.innerHTML = fields.map(f=>{
    if (f.type === "select")
      return `<label>${esc(f.label)}<select name="${f.name}">${f.options.map(o=>
        `<option value="${esc(o.value)}"${o.value===f.value?" selected":""}>${esc(o.label)}</option>`).join("")}</select></label>`;
    return `<label>${esc(f.label)}<input name="${f.name}" value="${esc(f.value ?? "")}"
      ${f.placeholder ? `placeholder="${esc(f.placeholder)}"` : ""} dir="auto" autocomplete="off"></label>`;
  }).join("") + `<span class="inline-form-actions">
      <button class="btn btn-small btn-primary" type="submit">${esc(t("save"))}</button>
      <button class="btn btn-small" type="button" data-cancel>${esc(t("cancel"))}</button>
    </span>`;
  form.addEventListener("submit", e=>{
    e.preventDefault();
    const data = {};
    for (const f of fields) data[f.name] = form.elements[f.name].value;
    if (onSave(data) === false){
      form.classList.add("invalid");
      toast(t("invalidValue"));
      form.querySelector("input,select")?.focus();
    }
  });
  form.querySelector("[data-cancel]").addEventListener("click", ()=>rerenderPreserving());
  return form;
}
const typeOptions = (selected) => [
  ["auto", t("typeAuto")], ["string", t("typeString")], ["number", t("typeNumber")],
  ["bool", t("typeBool")], ["null", t("typeNull")],
].map(([value,label])=>({value, label}));
const guessType = (v) => v === null ? "null" : typeof v === "number" ? "number"
  : typeof v === "boolean" ? "bool" : "string";

/* ================= shared panel builders ================= */
function statCard(value, label){
  return `<div class="stat"><div class="stat-value">${esc(value)}</div><div class="stat-label">${esc(label)}</div></div>`;
}
function exportBtn(label, fn){
  const b = document.createElement("button");
  b.className = "btn btn-small"; b.type = "button"; b.textContent = label;
  b.addEventListener("click", fn); return b;
}
function makePanel(output, title, bodyHTML, headExtra = ""){
  const panel = document.createElement("section");
  panel.className = "panel"; panel.dataset.output = output;
  panel.innerHTML = `<div class="panel-head"><h3>${esc(title)}</h3>${headExtra}</div>${bodyHTML}`;
  return panel;
}
function summaryPanel(rows, extraHTML = ""){
  return makePanel("summary", t("summary"),
    `<div class="panel-body"><div class="summary-card summary-wide"><dl>
      ${rows.map(([k,v])=>`<dt>${esc(k)}</dt><dd dir="auto">${esc(v)}</dd>`).join("")}
    </dl></div>${extraHTML}</div>`);
}
function outlinePanel(headings){
  return makePanel("outline", t("outline"),
    `<div class="panel-body"><ul class="heading-outline">
      ${headings.map(h=>`<li style="padding-inline-start:${(h.level-1)*26}px"><span>${"#".repeat(h.level)}</span>${esc(h.text)}</li>`).join("")}
    </ul></div>`);
}
function mermaidOutline(headings, name){
  const lines = ["mindmap", `  root((${name.replace(/[()]/g,"")}))`];
  const min = Math.min(...headings.map(h=>h.level), 1);
  for (const h of headings)
    lines.push("  ".repeat(h.level - min + 2) + h.text.replace(/[()[\]{}]/g,""));
  return lines.join("\n");
}
function valueToMarkdown(value, title){
  const lines = [`# ${title}`, ""];
  (function walk(v, d){
    if (Array.isArray(v)) v.forEach((x,i)=>{ lines.push(`${"  ".repeat(d)}- [${i}]`); walk(x,d+1); });
    else if (v && typeof v==="object") Object.entries(v).forEach(([k,x])=>{
      lines.push(`${"  ".repeat(d)}- **${k}**${x && typeof x==="object" ? "" : ": "+x}`);
      if (x && typeof x==="object") walk(x,d+1);
    });
  })(value, 0);
  return lines.join("\n");
}

/* ================= table renderer (editable) =================
   opts.edit = { key, fixedColumns, onCell(record,header,value,row,col),
     onRename(oldName,newName), onAddRow(), onDeleteRow(record,row),
     onAddColumn(name), onDeleteColumn(header,col),
     cellEditable(record,header,row,col), cellDisplay(record,header,row,col) }
   Callbacks commit through commitEdit(); returning false rejects the edit. */
const cap = s => s.charAt(0).toUpperCase() + s.slice(1);
function tableHTML(headers, types, editing, edit){
  const head = headers.map((h,i)=>{
    if (!editing || !edit)
      return `<th data-col="${i}" scope="col">${esc(h)}<span class="col-type">${esc(t("type"+cap(types[i])))}</span></th>`;
    const rename = edit.onRename
      ? `<button class="th-name" type="button" data-rename="${i}" title="${esc(t("renameColumn"))}">${esc(h)}</button>`
      : `<span>${esc(h)}</span>`;
    const del = edit.onDeleteColumn && headers.length > 1
      ? `<button class="mini-btn th-del" type="button" data-delcol="${i}" aria-label="${esc(t("deleteColumn"))}: ${esc(h)}">×</button>` : "";
    return `<th data-col="${i}" scope="col"><span class="th-edit">${rename}${del}</span><span class="col-type">${esc(t("type"+cap(types[i])))}</span></th>`;
  }).join("");
  const rowHead = editing && edit?.onDeleteRow ? `<th class="row-actions-head" scope="col"><span class="sr-only">${esc(t("deleteRow"))}</span></th>` : "";
  return `<div class="table-wrap"><table class="data"><thead><tr>${rowHead}${head}</tr></thead><tbody></tbody></table></div>
          <div class="table-foot"></div>`;
}
function fillTable(panel, headers, records, types, opts){
  const tbody = panel.querySelector("tbody"), foot = panel.querySelector(".table-foot");
  const LIMIT = 500;
  const shown = records.slice(0, LIMIT);
  const editing = panel.dataset.editing === "1";
  const edit = opts.edit;
  tbody.innerHTML = shown.map(r=>{
    const rowIdx = opts.allRecords.indexOf(r);
    const del = editing && edit?.onDeleteRow
      ? `<td class="row-actions"><button class="mini-btn" type="button" data-delrow="${rowIdx}" aria-label="${esc(t("deleteRow"))}">×</button></td>` : "";
    const cells = headers.map((h,i)=>{
      const display = edit?.cellDisplay ? edit.cellDisplay(r,h,rowIdx,i) : r[h];
      const editable = editing && edit?.onCell &&
        (!edit.cellEditable || edit.cellEditable(r,h,rowIdx,i));
      if (editable)
        return `<td class="${types[i]==="number"?"num":""}"><button class="cell-btn" type="button"
          data-row="${rowIdx}" data-col="${i}" dir="auto">${display === "" || display == null
            ? '<span class="null">—</span>' : esc(display)}</button></td>`;
      if (display === "" || display == null) return `<td class="null">—</td>`;
      return `<td class="${types[i]==="number"?"num":""}" dir="auto">${esc(display)}</td>`;
    }).join("");
    return `<tr${opts.rowClass && opts.rowClass(r) ? ` class="${opts.rowClass(r)}"` : ""}>${del}${cells}</tr>`;
  }).join("");
  foot.innerHTML = `<span>${esc(t("showingRows")(fmtNum(shown.length), fmtNum(records.length)))}</span>
    ${editing ? `<span class="edit-hint">${esc(t("editHint"))}</span>` : ""}`;
}
function makeTablePanel(title, headers, records, opts = {}){
  opts.allRecords = records;
  const edit = opts.edit;
  const editKey = edit?.key || title;
  const editing = !!(edit && state.editingPanels.has(editKey));
  const types = headers.map(h => columnType(records.map(r=>r[h])));
  const toolbarParts = [];
  if (opts.search)
    toolbarParts.push(`<input type="search" placeholder="${esc(t("searchRows"))}" aria-label="${esc(t("searchRows"))}">`);
  if (edit){
    toolbarParts.push(`<button class="btn btn-small ${editing ? "btn-primary" : ""}" type="button" data-edit-toggle aria-pressed="${editing}">${esc(editing ? t("doneEditing") : t("edit"))}</button>`);
    if (editing && edit.onAddRow)
      toolbarParts.push(`<button class="btn btn-small" type="button" data-addrow>+ ${esc(t("addRow"))}</button>`);
    if (editing && edit.onAddColumn)
      toolbarParts.push(`<button class="btn btn-small" type="button" data-addcol>+ ${esc(t("addColumn"))}</button>`);
  }
  const toolbarHTML = toolbarParts.length ? `<div class="toolbar">${toolbarParts.join("")}</div>` : "";
  const panel = makePanel(opts.output || "table", title,
    `<div class="panel-body flush">${tableHTML(headers, types, editing, edit)}</div>`, toolbarHTML);
  panel.dataset.editKey = editKey;
  panel.dataset.editing = editing ? "1" : "";
  let view = records;
  let sortCol = -1, sortDir = 1;
  const search = panel.querySelector("input[type=search]");
  const match = r => !search || !search.value ||
    headers.some(h=>String(r[h]).toLowerCase().includes(search.value.toLowerCase()));
  const rerender = () => { fillTable(panel, headers, view, types, opts); wireCells(); };
  function wireCells(){
    if (!edit) return;
    panel.querySelectorAll(".cell-btn").forEach(btn=>{
      btn.addEventListener("click", ()=>{
        const row = +btn.dataset.row, col = +btn.dataset.col;
        const record = records[row], header = headers[col];
        const current = edit.cellEditValue ? edit.cellEditValue(record,header,row,col)
                                           : (record[header] ?? "");
        const td = btn.closest("td");
        const form = inlineForm(
          [{name:"value", label:header, value:current,
            placeholder: edit.cellPlaceholder?.(record,header,row,col)}],
          (data)=> edit.onCell(record, header, data.value, row, col));
        td.replaceChildren(form);
        const input = form.querySelector("input");
        input.focus(); input.select();
      });
    });
    panel.querySelectorAll("[data-delrow]").forEach(btn=>
      btn.addEventListener("click", ()=>{
        const row = +btn.dataset.delrow;
        edit.onDeleteRow(records[row], row);
      }));
  }
  rerender();
  // sorting (disabled in edit mode: header click renames instead)
  panel.querySelectorAll("th[data-col]").forEach(th=>{
    th.addEventListener("click", e=>{
      if (panel.dataset.editing === "1" || e.target.closest("button")) return;
      const i = +th.dataset.col;
      sortDir = sortCol === i ? -sortDir : 1; sortCol = i;
      const h = headers[i];
      records.sort((a,b)=>{
        const x=a[h], y=b[h];
        if (types[i]==="number") return (toNumber(x)-toNumber(y))*sortDir;
        return String(x).localeCompare(String(y), undefined, {numeric:true})*sortDir;
      });
      panel.querySelectorAll(".sort-arrow").forEach(el=>el.remove());
      th.insertAdjacentHTML("beforeend", ` <span class="sort-arrow">${sortDir>0?"▲":"▼"}</span>`);
      view = records.filter(match); rerender();
    });
  });
  if (search) search.addEventListener("input", ()=>{ view = records.filter(match); rerender(); });
  if (edit){
    panel.querySelector("[data-edit-toggle]").addEventListener("click", ()=>{
      if (state.editingPanels.has(editKey)) state.editingPanels.delete(editKey);
      else state.editingPanels.add(editKey);
      rerenderPreserving();
    });
    // double-click / double-tap a cell jumps straight into editing it
    panel.querySelector("tbody").addEventListener("dblclick", e=>{
      if (panel.dataset.editing === "1") return;
      const td = e.target.closest("td"); if (!td) return;
      const tr = td.parentElement;
      const row = records.indexOf(view[[...tr.parentElement.children].indexOf(tr)]);
      const col = [...tr.children].indexOf(td);
      if (row < 0 || col < 0 || col >= headers.length) return;
      state.editingPanels.add(editKey);
      state.pendingCell = {key:editKey, row, col};
      rerenderPreserving();
    });
    panel.querySelector("[data-addrow]")?.addEventListener("click", ()=>edit.onAddRow());
    panel.querySelector("[data-addcol]")?.addEventListener("click", ()=>{
      const foot = panel.querySelector(".table-foot");
      const form = inlineForm(
        [{name:"name", label:t("addColumn"), value:""}],
        (data)=>{
          const name = data.name.trim();
          if (!name || headers.includes(name)){ toast(t("nameRequired")); return false; }
          return edit.onAddColumn(name);
        });
      foot.replaceChildren(form);
      form.querySelector("input").focus();
    });
    panel.querySelectorAll("[data-delcol]").forEach(btn=>
      btn.addEventListener("click", ()=>{
        const col = +btn.dataset.delcol;
        edit.onDeleteColumn(headers[col], col);
      }));
    panel.querySelectorAll("[data-rename]").forEach(btn=>
      btn.addEventListener("click", ()=>{
        const col = +btn.dataset.rename, oldName = headers[col];
        const th = btn.closest("th");
        const form = inlineForm(
          [{name:"name", label:t("renameColumn"), value:oldName}],
          (data)=>{
            const name = data.name.trim();
            if (!name || (name !== oldName && headers.includes(name))){
              toast(t("nameRequired")); return false;
            }
            if (name === oldName){ rerenderPreserving(); return true; }
            return edit.onRename(oldName, name, col);
          });
        th.replaceChildren(form);
        const input = form.querySelector("input");
        input.focus(); input.select();
      }));
  }
  return panel;
}
/* generic editable-table callbacks for a plain {headers, records} model */
function plainTableEdit(key, getTable){
  return {
    key,
    onCell: (record, header, value) => commitEdit(()=>{ record[header] = value; }),
    onRename: (oldName, newName) => commitEdit(()=>{
      const tb = getTable();
      tb.headers = tb.headers.map(h=>h === oldName ? newName : h);
      for (const r of tb.records){
        const rebuilt = {};
        for (const h of tb.headers) rebuilt[h] = h === newName ? r[oldName] : r[h];
        for (const k of Object.keys(r)) delete r[k];
        Object.assign(r, rebuilt);
      }
    }),
    onAddRow: () => commitEdit(()=>{
      const tb = getTable();
      const r = {}; tb.headers.forEach(h=>r[h] = "");
      tb.records.push(r);
    }),
    onDeleteRow: (record) => commitEdit(()=>{
      const tb = getTable();
      tb.records.splice(tb.records.indexOf(record), 1);
    }),
    onAddColumn: (name) => commitEdit(()=>{
      const tb = getTable();
      tb.headers.push(name);
      tb.records.forEach(r=>r[name] = "");
    }),
    onDeleteColumn: (header) => commitEdit(()=>{
      const tb = getTable();
      tb.headers = tb.headers.filter(h=>h !== header);
      tb.records.forEach(r=>delete r[header]);
    }),
  };
}
function drawChart(canvas, labels, values, kind){
  const dpr = window.devicePixelRatio || 1;
  const W = canvas.clientWidth, H = 320;
  canvas.width = W*dpr; canvas.height = H*dpr;
  const ctx = canvas.getContext("2d"); ctx.scale(dpr,dpr);
  const css = getComputedStyle(document.documentElement);
  const ink = css.getPropertyValue("--ink-2").trim(), grid = css.getPropertyValue("--line").trim();
  const blue = document.documentElement.dataset.theme==="dark" ? "#4d94c4" : "#15507e";
  const amber = css.getPropertyValue("--amber").trim();
  const pad = {l:76,r:16,t:16,b:44}, cw = W-pad.l-pad.r, ch = H-pad.t-pad.b;
  const max = Math.max(...values, 0), min = Math.min(...values, 0);
  const span = (max-min) || 1;
  const y = v => pad.t + ch - ((v-min)/span)*ch;
  ctx.font = "12px 'IBM Plex Mono',monospace"; ctx.fillStyle = ink;
  for (let i=0;i<=4;i++){
    const v = min + span*i/4, yy = y(v);
    ctx.strokeStyle = grid; ctx.beginPath(); ctx.moveTo(pad.l,yy); ctx.lineTo(W-pad.r,yy); ctx.stroke();
    ctx.textAlign = "end"; ctx.fillText(fmtNum(v), pad.l-8, yy+4);
  }
  const n = values.length, step = cw/Math.max(n,1);
  if (kind === "bar"){
    const bw = Math.min(46, step*0.62);
    values.forEach((v,i)=>{
      const x = pad.l + step*i + (step-bw)/2;
      ctx.fillStyle = i%2 ? amber : blue;
      ctx.beginPath(); ctx.roundRect(x, y(Math.max(v,0)), bw, Math.abs(y(v)-y(0))||2, [4,4,0,0]); ctx.fill();
    });
  } else {
    ctx.strokeStyle = blue; ctx.lineWidth = 2.5; ctx.beginPath();
    values.forEach((v,i)=>{
      const x = pad.l + step*i + step/2;
      i ? ctx.lineTo(x,y(v)) : ctx.moveTo(x,y(v));
    });
    ctx.stroke();
    values.forEach((v,i)=>{
      const x = pad.l + step*i + step/2;
      ctx.fillStyle = amber; ctx.beginPath(); ctx.arc(x,y(v),4,0,7); ctx.fill();
      ctx.strokeStyle = blue; ctx.lineWidth = 1.6; ctx.stroke();
    });
  }
  ctx.fillStyle = ink; ctx.textAlign = "center";
  const every = Math.ceil(n/12);
  labels.forEach((l,i)=>{
    if (i%every) return;
    const x = pad.l + step*i + step/2;
    ctx.save(); ctx.translate(x, H-pad.b+14);
    ctx.fillText(String(l).slice(0,14), 0, 0); ctx.restore();
  });
}
function renderTabular(name, model){
  const {headers, records} = model;
  const types = headers.map(h => columnType(records.map(r=>r[h])));
  const numericIdx = types.map((ty,i)=>ty==="number"?i:-1).filter(i=>i>=0);
  const empty = records.reduce((s,r)=>s+headers.filter(h=>r[h]===""||r[h]==null).length,0);
  $("#statRow").innerHTML =
    statCard(fmtNum(records.length), t("rows")) +
    statCard(fmtNum(headers.length), t("columns")) +
    statCard(fmtNum(numericIdx.length), t("numericCols")) +
    statCard(fmtNum(empty), t("emptyCells"));

  const body = $("#resultBody"); body.innerHTML = "";
  body.appendChild(makeTablePanel(t("table"), headers, records,
    {search:true, edit: plainTableEdit("main-table", ()=>state.current.model)}));

  if (numericIdx.length){
    const labelOptions = headers.map((h,i)=>`<option value="${i}">${esc(h)}</option>`).join("");
    const valueOptions = numericIdx.map(i=>`<option value="${i}">${esc(headers[i])}</option>`).join("");
    const chartPanel = makePanel("chart", t("chart"),
      `<div class="panel-body"><canvas class="chart" role="img" aria-label="${esc(t("chart"))}"></canvas></div>`,
      `<div class="toolbar">
        <label>${esc(t("labelColumn"))} <select class="label-sel">${labelOptions}</select></label>
        <label>${esc(t("valueColumn"))} <select class="value-sel">${valueOptions}</select></label>
        <span class="seg"><button type="button" data-kind="bar" aria-pressed="true">${esc(t("bar"))}</button><button type="button" data-kind="line" aria-pressed="false">${esc(t("line"))}</button></span>
      </div>`);
    body.appendChild(chartPanel);
    const canvas = chartPanel.querySelector("canvas");
    let kind = "bar";
    const redraw = ()=>{
      const li = +chartPanel.querySelector(".label-sel").value;
      const vi = +chartPanel.querySelector(".value-sel").value;
      const rows = records.slice(0,60);
      drawChart(canvas, rows.map(r=>r[headers[li]]), rows.map(r=>toNumber(r[headers[vi]])||0), kind);
    };
    chartPanel.querySelector(".value-sel").value = numericIdx[numericIdx.length-1];
    chartPanel.querySelectorAll(".seg button").forEach(b=>b.addEventListener("click",()=>{
      kind = b.dataset.kind;
      chartPanel.querySelectorAll(".seg button").forEach(x=>x.setAttribute("aria-pressed", x===b));
      redraw();
    }));
    chartPanel.querySelectorAll("select").forEach(s=>s.addEventListener("change", redraw));
    requestAnimationFrame(redraw);
    window.addEventListener("resize", redraw, {once:true});
  }

  const sumPanel = makePanel("summary", t("columnSummaries"),
    `<div class="panel-body"><div class="summary-grid">${headers.map((h,i)=>{
      const vals = records.map(r=>r[h]).filter(v=>v!==""&&v!=null);
      const distinct = new Set(vals.map(String)).size;
      let rows = `<dt>${esc(t("type"))}</dt><dd>${esc(t("type"+cap(types[i])))}</dd>
                  <dt>${esc(t("distinct"))}</dt><dd>${fmtNum(distinct)}</dd>`;
      if (types[i]==="number"){
        const nums = vals.map(toNumber).filter(isFinite);
        rows += `<dt>${esc(t("min"))}</dt><dd>${fmtNum(Math.min(...nums))}</dd>
                 <dt>${esc(t("max"))}</dt><dd>${fmtNum(Math.max(...nums))}</dd>
                 <dt>${esc(t("avg"))}</dt><dd>${fmtNum(nums.reduce((a,b)=>a+b,0)/nums.length)}</dd>
                 <dt>${esc(t("sum"))}</dt><dd>${fmtNum(nums.reduce((a,b)=>a+b,0))}</dd>`;
      }
      return `<div class="summary-card"><h4 dir="auto">${esc(h)}</h4><dl>${rows}</dl></div>`;
    }).join("")}</div></div>`);
  body.appendChild(sumPanel);

  const bar = $("#exportBar"); bar.innerHTML = "";
  bar.append(
    exportBtn(t("exportCsv"), ()=>download(baseName(name)+"-clean.csv", tableToCsv(headers, records), "text/csv")),
    exportBtn(t("exportMd"), ()=>download(baseName(name)+".md", tableToMd(headers, records.slice(0,200)), "text/markdown"))
  );
}

/* ================= SQL / ER diagram ================= */
function mermaidER(tables){
  const lines = ["erDiagram"];
  for (const tb of tables){
    lines.push(`  ${tb.name} {`);
    for (const c of tb.columns)
      lines.push(`    ${c.type.replace(/\(.*\)/,"").toLowerCase()} ${c.name}${c.pk?" PK":c.fk?" FK":""}`);
    lines.push("  }");
  }
  for (const tb of tables)
    for (const fk of tb.fks)
      lines.push(`  ${fk.refTable} ||--o{ ${tb.name} : "${fk.column}"`);
  return lines.join("\n");
}
function renderSQL(name, model){
  const tables = model.tables;
  const rels = tables.reduce((s,tb)=>s+tb.fks.length,0);
  const cols = tables.reduce((s,tb)=>s+tb.columns.length,0);
  $("#statRow").innerHTML =
    statCard(fmtNum(tables.length), t("tables")) +
    statCard(fmtNum(rels), t("relationships")) +
    statCard(fmtNum(cols), t("totalColumns"));

  const body = $("#resultBody"); body.innerHTML = "";
  const panel = makePanel("diagram", t("erDiagram"),
    `<div class="er-wrap"><svg role="img" aria-label="${esc(t("erDiagram"))}"></svg>
    <div class="er-controls">
      <button type="button" data-z="in" aria-label="Zoom in">+</button>
      <button type="button" data-z="out" aria-label="Zoom out">−</button>
      <button type="button" data-z="fit" aria-label="Fit">⤢</button>
    </div></div>`,
    `<span class="mono" style="color:var(--ink-3);font-size:.8rem">${esc(t("dragHint"))}</span>`);
  body.appendChild(panel);
  const svg = panel.querySelector("svg");
  const NS = "http://www.w3.org/2000/svg";
  const NODE_W = 230, HEAD_H = 36, ROW_H = 24;
  const nodeH = tb => HEAD_H + tb.columns.length*ROW_H + 10;
  const depth = {}; tables.forEach(tb=>depth[tb.name]=0);
  for (let i=0;i<tables.length;i++)
    for (const tb of tables) for (const fk of tb.fks)
      if (depth[fk.refTable] !== undefined)
        depth[tb.name] = Math.max(depth[tb.name], depth[fk.refTable]+1);
  const byDepth = {};
  tables.forEach(tb=>{ (byDepth[depth[tb.name]] ??= []).push(tb); });
  const pos = {};
  Object.entries(byDepth).forEach(([d,list])=>{
    let y = 30;
    list.forEach(tb=>{ pos[tb.name] = {x: 30 + (+d)*(NODE_W+110), y}; y += nodeH(tb)+36; });
  });
  const worldW = Math.max(...tables.map(tb=>pos[tb.name].x+NODE_W))+30;
  const worldH = Math.max(...tables.map(tb=>pos[tb.name].y+nodeH(tb)))+30;

  const g = document.createElementNS(NS,"g"); svg.appendChild(g);
  const edgeLayer = document.createElementNS(NS,"g"); g.appendChild(edgeLayer);
  const nodeEls = {};
  for (const tb of tables){
    const node = document.createElementNS(NS,"g");
    node.setAttribute("class","er-node"); node.dataset.table = tb.name;
    const h = nodeH(tb);
    node.innerHTML =
      `<rect class="body" width="${NODE_W}" height="${h}" rx="9"></rect>
       <path class="head-bg" d="M0 9 a9 9 0 0 1 9-9 h${NODE_W-18} a9 9 0 0 1 9 9 v${HEAD_H-9} h-${NODE_W} Z"></path>
       <text class="title" x="14" y="24">${esc(tb.name)}</text>` +
      tb.columns.map((c,i)=>{
        const y = HEAD_H + 20 + i*ROW_H;
        const badge = c.pk ? `<text class="badge" x="${NODE_W-44}" y="${y}" fill="var(--amber)">PK</text>`
                    : c.fk ? `<text class="badge" x="${NODE_W-44}" y="${y}" fill="var(--teal)">FK</text>` : "";
        return `<text x="14" y="${y}" ${c.pk?'font-weight="700"':""}>${esc(c.name)}</text>
                <text class="type" x="${NODE_W-52}" y="${y}" text-anchor="end">${esc(c.type)}</text>${badge}`;
      }).join("");
    g.appendChild(node); nodeEls[tb.name] = node;
  }
  function drawEdges(){
    edgeLayer.innerHTML = "";
    for (const tb of tables) for (const fk of tb.fks){
      if (!pos[fk.refTable]) continue;
      const a = pos[fk.refTable], b = pos[tb.name];
      const aRight = a.x + NODE_W, bLeft = b.x;
      const ay = a.y + HEAD_H/2 + 30, by = b.y + HEAD_H/2 + 30;
      const midX = (aRight + bLeft)/2;
      const path = document.createElementNS(NS,"path");
      path.setAttribute("class","er-edge");
      path.setAttribute("d", `M ${aRight} ${ay} C ${midX} ${ay}, ${midX} ${by}, ${bLeft} ${by}`);
      edgeLayer.appendChild(path);
      const foot = document.createElementNS(NS,"path");
      foot.setAttribute("class","er-edge");
      foot.setAttribute("d", `M ${bLeft-14} ${by-8} L ${bLeft} ${by} L ${bLeft-14} ${by+8} M ${bLeft-14} ${by} L ${bLeft} ${by}`);
      edgeLayer.appendChild(foot);
      const label = document.createElementNS(NS,"text");
      label.setAttribute("class","er-edge-label");
      label.setAttribute("x", midX); label.setAttribute("y", (ay+by)/2 - 6);
      label.setAttribute("text-anchor","middle"); label.textContent = fk.column;
      edgeLayer.appendChild(label);
    }
  }
  function place(){
    for (const tb of tables)
      nodeEls[tb.name].setAttribute("transform", `translate(${pos[tb.name].x},${pos[tb.name].y})`);
    drawEdges();
  }
  let view = {x:0,y:0,k:1};
  const applyView = ()=> g.setAttribute("transform", `translate(${view.x},${view.y}) scale(${view.k})`);
  function fit(){
    const r = svg.getBoundingClientRect();
    view.k = Math.min(r.width/worldW, r.height/worldH, 1.15);
    view.x = (r.width - worldW*view.k)/2; view.y = (r.height - worldH*view.k)/2;
    applyView();
  }
  place(); requestAnimationFrame(fit);
  panel.querySelectorAll(".er-controls button").forEach(b=>b.addEventListener("click",()=>{
    if (b.dataset.z==="fit") return fit();
    view.k = Math.min(2.5, Math.max(.2, view.k * (b.dataset.z==="in"?1.25:.8)));
    applyView();
  }));
  svg.addEventListener("wheel", e=>{
    e.preventDefault();
    view.k = Math.min(2.5, Math.max(.2, view.k * (e.deltaY<0?1.1:.9)));
    applyView();
  }, {passive:false});
  let drag = null;
  svg.addEventListener("pointerdown", e=>{
    const node = e.target.closest(".er-node");
    drag = node ? {table:node.dataset.table, dx:e.clientX/view.k - pos[node.dataset.table].x, dy:e.clientY/view.k - pos[node.dataset.table].y}
                : {pan:true, dx:e.clientX - view.x, dy:e.clientY - view.y};
    svg.setPointerCapture(e.pointerId);
  });
  svg.addEventListener("pointermove", e=>{
    if (!drag) return;
    if (drag.pan){ view.x = e.clientX - drag.dx; view.y = e.clientY - drag.dy; applyView(); }
    else {
      pos[drag.table].x = e.clientX/view.k - drag.dx;
      pos[drag.table].y = e.clientY/view.k - drag.dy;
      place();
    }
  });
  svg.addEventListener("pointerup", ()=> drag = null);

  body.appendChild(makeSqlEditorPanel(tables));
  body.appendChild(summaryPanel([
    [t("tables"), fmtNum(tables.length)],
    [t("relationships"), fmtNum(rels)],
    [t("totalColumns"), fmtNum(cols)],
    [t("tables"), tables.map(tb=>tb.name).join(", ")],
  ]));

  const bar = $("#exportBar"); bar.innerHTML = "";
  const svgString = ()=>{
    const clone = svg.cloneNode(true);
    clone.setAttribute("xmlns", NS);
    clone.setAttribute("width", worldW); clone.setAttribute("height", worldH);
    clone.setAttribute("viewBox", `0 0 ${worldW} ${worldH}`);
    const cg = clone.querySelector("g"); cg.removeAttribute("transform");
    const style = document.createElementNS(NS,"style");
    style.textContent = `.er-node rect.body{fill:#fffdf6;stroke:#0e3a5d;stroke-width:1.8}
      .er-node text{fill:#14293e;font-family:sans-serif;font-size:13px}
      .er-node text.title{fill:#fff;font-weight:700;font-size:14px}
      .er-node text.type{fill:#71869a;font-size:11px}
      .er-edge{fill:none;stroke:#e8930c;stroke-width:2}
      .er-edge-label{fill:#43586c;font-size:11px;font-family:monospace}`;
    clone.insertBefore(style, clone.firstChild);
    clone.querySelectorAll(".head-bg").forEach(p=>p.setAttribute("fill","#0e3a5d"));
    return new XMLSerializer().serializeToString(clone);
  };
  bar.append(
    exportBtn(t("copyMermaid"), ()=>copyText(mermaidER(tables))),
    exportBtn(t("exportSvg"), ()=>download(baseName(name)+"-er.svg", svgString(), "image/svg+xml")),
    exportBtn(t("exportPng"), ()=>{
      const img = new Image();
      img.onload = ()=>{
        const c = document.createElement("canvas");
        c.width = worldW*2; c.height = worldH*2;
        const ctx = c.getContext("2d");
        ctx.fillStyle = "#f6f3ea"; ctx.fillRect(0,0,c.width,c.height);
        ctx.drawImage(img,0,0,c.width,c.height);
        c.toBlob(b=>download(baseName(name)+"-er.png", b), "image/png");
      };
      img.src = "data:image/svg+xml;charset=utf-8,"+encodeURIComponent(svgString());
    })
  );
}


/* ================= source pane (Markdown / HTML / text) ================= */
function makeSourcePanel(){
  const panel = makePanel("summary", t("source"),
    `<div class="panel-body">
       <p class="source-hint">${esc(t("sourceHint"))}</p>
       <textarea class="source-editor" data-focus-key="source-editor" spellcheck="false"
         aria-label="${esc(t("source"))}" dir="auto"></textarea>
     </div>`);
  const area = panel.querySelector(".source-editor");
  area.value = state.current.model.text;
  let burstSnapshot = null, timer = null;
  area.addEventListener("input", ()=>{
    const current = state.current;
    if (burstSnapshot === null) burstSnapshot = snapshotModel(current);
    current.model.text = area.value;
    refreshDirty(current);
    renderEditBar();
    clearTimeout(timer);
    timer = setTimeout(()=>{
      pushUndo(current, burstSnapshot);
      burstSnapshot = null;
      rerenderPreserving();
    }, 700);
  });
  return panel;
}

/* ================= SQL schema editor ================= */
function makeSqlEditorPanel(tables){
  const panel = makePanel("table", t("schemaTables"),
    `<div class="panel-body"><div class="summary-grid sql-grid">${tables.map((tb,ti)=>`
      <div class="summary-card sql-card">
        <div class="sql-table-head">
          <input class="sql-input sql-table-name" value="${esc(tb.name)}" dir="auto"
            data-sql="table-name" data-ti="${ti}" data-focus-key="sql-table-${ti}"
            aria-label="${esc(t("tableName"))}" autocomplete="off">
          <button class="mini-btn" type="button" data-sql-del-table="${ti}"
            aria-label="${esc(t("deleteTable"))}: ${esc(tb.name)}">×</button>
        </div>
        ${tb.columns.map((c,ci)=>{
          const fk = tb.fks.find(f=>f.column === c.name);
          return `<div class="sql-col-row">
            <input class="sql-input" value="${esc(c.name)}" dir="auto"
              data-sql="col-name" data-ti="${ti}" data-ci="${ci}"
              data-focus-key="sql-col-${ti}-${ci}" aria-label="${esc(t("columnName"))}" autocomplete="off">
            <input class="sql-input sql-type" value="${esc(c.type)}" dir="ltr"
              data-sql="col-type" data-ti="${ti}" data-ci="${ci}"
              data-focus-key="sql-type-${ti}-${ci}" aria-label="${esc(t("columnType"))}" autocomplete="off">
            <label class="sql-pk"><input type="checkbox" data-sql-pk data-ti="${ti}" data-ci="${ci}"
              ${c.pk ? "checked" : ""}> PK</label>
            ${fk ? `<span class="sql-fk" dir="ltr">→ ${esc(fk.refTable)}.${esc(fk.refColumn)}</span>` : ""}
            <button class="mini-btn" type="button" data-sql-del-col data-ti="${ti}" data-ci="${ci}"
              aria-label="${esc(t("deleteColumn"))}: ${esc(c.name)}">×</button>
          </div>`;
        }).join("")}
        <button class="btn btn-small" type="button" data-sql-add-col="${ti}">+ ${esc(t("addColumn"))}</button>
      </div>`).join("")}</div></div>`,
    `<div class="toolbar"><button class="btn btn-small" type="button" data-sql-add-table>+ ${esc(t("addTable"))}</button></div>`);
  const validName = (name, taken) => name.trim() && !taken.includes(name.trim());
  panel.addEventListener("change", e=>{
    const el = e.target;
    const ti = +el.dataset.ti, ci = +el.dataset.ci;
    if (el.dataset.sql === "table-name"){
      const oldName = tables[ti].name, newName = el.value.trim();
      if (newName === oldName) return;
      if (!validName(newName, tables.map(x=>x.name))){ toast(t("nameRequired")); rerenderPreserving(); return; }
      commitEdit(m=>{
        m.tables[ti].name = newName;
        for (const tb of m.tables) for (const fk of tb.fks)
          if (fk.refTable === oldName) fk.refTable = newName;
      });
    } else if (el.dataset.sql === "col-name"){
      const tb = tables[ti], oldName = tb.columns[ci].name, newName = el.value.trim();
      if (newName === oldName) return;
      if (!validName(newName, tb.columns.map(c=>c.name))){ toast(t("nameRequired")); rerenderPreserving(); return; }
      commitEdit(m=>{
        m.tables[ti].columns[ci].name = newName;
        for (const fk of m.tables[ti].fks) if (fk.column === oldName) fk.column = newName;
        for (const other of m.tables) for (const fk of other.fks)
          if (fk.refTable === tb.name && fk.refColumn === oldName) fk.refColumn = newName;
      });
    } else if (el.dataset.sql === "col-type"){
      const newType = el.value.trim().toUpperCase() || "TEXT";
      commitEdit(m=>{ m.tables[ti].columns[ci].type = newType; });
    } else if (el.hasAttribute("data-sql-pk")){
      commitEdit(m=>{ m.tables[ti].columns[ci].pk = el.checked; });
    }
  });
  panel.addEventListener("click", e=>{
    const delTable = e.target.closest("[data-sql-del-table]");
    const addCol = e.target.closest("[data-sql-add-col]");
    const delCol = e.target.closest("[data-sql-del-col]");
    const addTable = e.target.closest("[data-sql-add-table]");
    if (delTable){
      const ti = +delTable.dataset.sqlDelTable, name = tables[ti].name;
      commitEdit(m=>{
        m.tables.splice(ti, 1);
        for (const tb of m.tables) tb.fks = tb.fks.filter(f=>f.refTable !== name);
      });
    } else if (addCol){
      const ti = +addCol.dataset.sqlAddCol;
      commitEdit(m=>{
        const tb = m.tables[ti];
        let n = tb.columns.length + 1, name = `column_${n}`;
        while (tb.columns.some(c=>c.name === name)) name = `column_${++n}`;
        tb.columns.push({name, type:"TEXT", pk:false, fk:false, notNull:false});
      });
    } else if (delCol){
      const ti = +delCol.dataset.ti, ci = +delCol.dataset.ci;
      const tb = tables[ti], colName = tb.columns[ci].name;
      commitEdit(m=>{
        m.tables[ti].columns.splice(ci, 1);
        m.tables[ti].fks = m.tables[ti].fks.filter(f=>f.column !== colName);
        for (const other of m.tables)
          other.fks = other.fks.filter(f=>!(f.refTable === tb.name && f.refColumn === colName));
        for (const other of m.tables) for (const c of other.columns)
          c.fk = other.fks.some(f=>f.column === c.name);
      });
    } else if (addTable){
      commitEdit(m=>{
        let n = m.tables.length + 1, name = `table_${n}`;
        while (m.tables.some(x=>x.name === name)) name = `table_${++n}`;
        m.tables.push({name, fks:[], columns:[
          {name:"id", type:"INTEGER", pk:true, fk:false, notNull:false}]});
      });
    }
  });
  return panel;
}

/* editable callbacks for an array-of-objects table (JSON / YAML) */
function objectArrayEdit(key, arr){
  return {
    key,
    onCell: (record, header, value, row) => {
      let typed;
      try{ typed = parseTypedValue(value, "auto"); }catch{ return false; }
      return commitEdit(()=>{ arr[row][header] = typed; });
    },
    onRename: (oldName, newName) => commitEdit(()=>{
      for (const obj of arr) if (oldName in obj) renameKeyAtPath(obj, [oldName], newName);
    }),
    onAddRow: () => commitEdit(()=>{ arr.push({}); }),
    onDeleteRow: (record, row) => commitEdit(()=>{ arr.splice(row, 1); }),
    onAddColumn: (name) => commitEdit(()=>{ for (const obj of arr) obj[name] = ""; }),
    onDeleteColumn: (header) => commitEdit(()=>{ for (const obj of arr) delete obj[header]; }),
  };
}

/* ================= tree (JSON / XML / YAML) ================= */
let treeBudget = 0;
const pathAttr = (path) => esc(JSON.stringify(path));
function treeActions(path, isContainer){
  return `<span class="tree-actions">
    ${isContainer ? `<button class="mini-btn" type="button" data-tree-add data-path="${pathAttr(path)}" aria-label="${esc(t("addNode"))}">+</button>` : ""}
    ${path.length ? `<button class="mini-btn" type="button" data-tree-del data-path="${pathAttr(path)}" aria-label="${esc(t("deleteNode"))}">×</button>` : ""}
  </span>`;
}
function treeHTML(value, key, path = [], keyKind = "root"){
  const label = key !== undefined
    ? (keyKind === "key"
        ? `<button class="key-btn" type="button" data-tree-key data-path="${pathAttr(path)}" title="${esc(t("renameColumn"))}">${esc(key)}</button>: `
        : `<span class="key">${esc(key)}</span>: `)
    : "";
  if (++treeBudget > 3000) return `<li>${label}<span class="meta">…</span></li>`;
  if (Array.isArray(value)){
    if (!value.length)
      return `<li>${label}<span class="meta">[]</span>${treeActions(path, true)}</li>`;
    return `<li><button class="tree-toggle" type="button" aria-expanded="true">−</button>${label}<span class="meta">[${value.length}]</span>${treeActions(path, true)}
      <ul>${value.map((v,i)=>treeHTML(v, String(i), [...path, i], "index")).join("")}</ul></li>`;
  }
  if (value && typeof value === "object"){
    const entries = Object.entries(value);
    if (!entries.length)
      return `<li>${label}<span class="meta">{}</span>${treeActions(path, true)}</li>`;
    return `<li><button class="tree-toggle" type="button" aria-expanded="true">−</button>${label}<span class="meta">{${entries.length}}</span>${treeActions(path, true)}
      <ul>${entries.map(([k,v])=>treeHTML(v, k, [...path, k], "key")).join("")}</ul></li>`;
  }
  const cls = typeof value === "string" ? "str" : typeof value === "number" ? "num-v"
            : typeof value === "boolean" ? "bool-v" : "null-v";
  const shown = typeof value === "string" ? `"${esc(value)}"` : esc(value ?? "null");
  return `<li>${label}<button class="leaf-btn ${cls}" type="button" data-tree-leaf data-path="${pathAttr(path)}">${shown}</button>${treeActions(path, false)}</li>`;
}
function makeTreePanel(value, rootKey){
  treeBudget = 0;
  const tree = treeHTML(value, rootKey);
  const capped = treeBudget > 3000;
  const panel = makePanel("diagram", t("jsonTree"),
    `<div class="panel-body"><div class="tree" dir="ltr"><ul>${tree}</ul></div>${capped ? `<p class="notice">${esc(t("treeCapped"))}</p>` : ""}</div>`,
    `<div class="toolbar">
      <button class="btn btn-small" data-act="expand" type="button">${esc(t("expandAll"))}</button>
      <button class="btn btn-small" data-act="collapse" type="button">${esc(t("collapseAll"))}</button>
    </div>`);
  const openForm = (li, form) => {
    li.querySelector(":scope > .inline-form")?.remove();
    li.appendChild(form);
    form.querySelector("input")?.focus();
    form.querySelector("input")?.select();
  };
  panel.querySelector(".tree").addEventListener("click", e=>{
    const toggle = e.target.closest(".tree-toggle");
    if (toggle){
      const ul = toggle.parentElement.querySelector(":scope > ul");
      const open = toggle.getAttribute("aria-expanded") === "true";
      toggle.setAttribute("aria-expanded", String(!open));
      toggle.textContent = open ? "+" : "−";
      if (ul) ul.hidden = open;
      return;
    }
    const leaf = e.target.closest("[data-tree-leaf]");
    const keyBtn = e.target.closest("[data-tree-key]");
    const addBtn = e.target.closest("[data-tree-add]");
    const delBtn = e.target.closest("[data-tree-del]");
    const model = state.current.model;
    if (leaf){
      const path = JSON.parse(leaf.dataset.path);
      const current = getAtPath(model.value, path);
      openForm(leaf.closest("li"), inlineForm([
        {name:"value", label:t("newValue"), value: current ?? ""},
        {name:"type", label:t("valueType"), type:"select", value:guessType(current),
         options:typeOptions()},
      ], (data)=>{
        let typed;
        try{ typed = parseTypedValue(data.value, data.type); }catch{ return false; }
        return commitEdit(m=>{ m.value = setAtPath(m.value, path, typed); });
      }));
    } else if (keyBtn){
      const path = JSON.parse(keyBtn.dataset.path);
      openForm(keyBtn.closest("li"), inlineForm([
        {name:"name", label:t("newKey"), value:path[path.length-1]},
      ], (data)=>{
        const name = data.name.trim();
        if (!name){ toast(t("nameRequired")); return false; }
        try{
          return commitEdit(m=>{ renameKeyAtPath(m.value, path, name); });
        }catch{ toast(t("nameRequired")); return false; }
      }));
    } else if (addBtn){
      const path = JSON.parse(addBtn.dataset.path);
      const container = getAtPath(model.value, path);
      const isObject = container && typeof container === "object" && !Array.isArray(container);
      const fields = [
        ...(isObject ? [{name:"key", label:t("newKey"), value:""}] : []),
        {name:"value", label:t("newValue"), value:""},
        {name:"type", label:t("valueType"), type:"select", value:"auto",
         options:[...typeOptions(),
           {value:"object", label:t("typeObject")}, {value:"array", label:t("typeArray")}]},
      ];
      openForm(addBtn.closest("li"), inlineForm(fields, (data)=>{
        let typed;
        try{ typed = parseTypedValue(data.value, data.type); }catch{ return false; }
        if (isObject){
          const key = data.key.trim();
          if (!key || key in container){ toast(t("nameRequired")); return false; }
          return commitEdit(m=>{ getAtPath(m.value, path)[key] = typed; });
        }
        return commitEdit(m=>{ getAtPath(m.value, path).push(typed); });
      }));
    } else if (delBtn){
      const path = JSON.parse(delBtn.dataset.path);
      commitEdit(m=>{ deleteAtPath(m.value, path); });
    }
  });
  panel.querySelectorAll("[data-act]").forEach(b=>b.addEventListener("click",()=>{
    const open = b.dataset.act === "expand";
    panel.querySelectorAll(".tree-toggle").forEach(btn=>{
      btn.setAttribute("aria-expanded", String(open)); btn.textContent = open ? "−" : "+";
      const ul = btn.parentElement.querySelector(":scope > ul"); if (ul) ul.hidden = !open;
    });
  }));
  return panel;
}
/* XML tree: elements, attributes and text are all editable in place */
const xmlNodeAt = (root, path) => path.reduce((n,i)=>n.children[i], root);
const validXmlName = (name) => /^[A-Za-z_][\w.-]*(:[A-Za-z_][\w.-]*)?$/.test(name);
function xmlTreeHTML(node, path = []){
  if (++treeBudget > 3000) return `<li><span class="meta">…</span></li>`;
  const hasKids = node.children.length > 0;
  const attrItems = Object.entries(node.attrs).map(([k,v])=>
    `<li><button class="key-btn" type="button" data-xml-attr-name data-path="${pathAttr(path)}" data-attr="${esc(k)}">@${esc(k)}</button>:
     <button class="leaf-btn str" type="button" data-xml-attr-value data-path="${pathAttr(path)}" data-attr="${esc(k)}">"${esc(v)}"</button>
     <span class="tree-actions"><button class="mini-btn" type="button" data-xml-attr-del data-path="${pathAttr(path)}" data-attr="${esc(k)}" aria-label="${esc(t("deleteNode"))}">×</button></span></li>`).join("");
  const textItem = node.text
    ? `<li><button class="leaf-btn str" type="button" data-xml-text data-path="${pathAttr(path)}">"${esc(node.text)}"</button></li>` : "";
  const inner = attrItems + textItem +
    node.children.map((c,i)=>xmlTreeHTML(c, [...path, i])).join("");
  return `<li>${inner ? `<button class="tree-toggle" type="button" aria-expanded="true">−</button>` : ""}
    <span class="meta">&lt;</span><button class="key-btn" type="button" data-xml-tag data-path="${pathAttr(path)}" title="${esc(t("tagName"))}">${esc(node.tag)}</button><span class="meta">&gt;</span>
    <span class="tree-actions">
      <button class="mini-btn" type="button" data-xml-add-child data-path="${pathAttr(path)}" aria-label="${esc(t("addChild"))}">+</button>
      <button class="mini-btn" type="button" data-xml-add-attr data-path="${pathAttr(path)}" aria-label="${esc(t("addAttribute"))}">@</button>
      ${path.length ? `<button class="mini-btn" type="button" data-xml-del data-path="${pathAttr(path)}" aria-label="${esc(t("deleteElement"))}">×</button>` : ""}
    </span>
    ${inner ? `<ul>${inner}</ul>` : ""}</li>`;
}
function makeXmlTreePanel(root){
  treeBudget = 0;
  const tree = xmlTreeHTML(root);
  const capped = treeBudget > 3000;
  const panel = makePanel("diagram", t("jsonTree"),
    `<div class="panel-body"><div class="tree" dir="ltr"><ul>${tree}</ul></div>${capped ? `<p class="notice">${esc(t("treeCapped"))}</p>` : ""}</div>`,
    `<div class="toolbar">
      <button class="btn btn-small" data-act="expand" type="button">${esc(t("expandAll"))}</button>
      <button class="btn btn-small" data-act="collapse" type="button">${esc(t("collapseAll"))}</button>
    </div>`);
  const openForm = (li, form) => {
    li.querySelector(":scope > .inline-form")?.remove();
    li.appendChild(form);
    form.querySelector("input")?.focus();
    form.querySelector("input")?.select();
  };
  panel.querySelector(".tree").addEventListener("click", e=>{
    const toggle = e.target.closest(".tree-toggle");
    if (toggle){
      const ul = toggle.parentElement.querySelector(":scope > ul");
      const open = toggle.getAttribute("aria-expanded") === "true";
      toggle.setAttribute("aria-expanded", String(!open));
      toggle.textContent = open ? "+" : "−";
      if (ul) ul.hidden = open;
      return;
    }
    const btn = e.target.closest("[data-xml-tag],[data-xml-text],[data-xml-attr-name],[data-xml-attr-value],[data-xml-attr-del],[data-xml-add-child],[data-xml-add-attr],[data-xml-del]");
    if (!btn) return;
    const path = JSON.parse(btn.dataset.path);
    const node = xmlNodeAt(state.current.model.root, path);
    const li = btn.closest("li");
    if (btn.hasAttribute("data-xml-tag")){
      openForm(li, inlineForm([{name:"name", label:t("tagName"), value:node.tag}], (data)=>{
        const name = data.name.trim();
        if (!validXmlName(name)){ toast(t("nameRequired")); return false; }
        return commitEdit(m=>{ xmlNodeAt(m.root, path).tag = name; });
      }));
    } else if (btn.hasAttribute("data-xml-text")){
      openForm(li, inlineForm([{name:"value", label:t("newValue"), value:node.text}], (data)=>
        commitEdit(m=>{ xmlNodeAt(m.root, path).text = data.value; })));
    } else if (btn.hasAttribute("data-xml-attr-value")){
      const attr = btn.dataset.attr;
      openForm(li, inlineForm([{name:"value", label:"@"+attr, value:node.attrs[attr]}], (data)=>
        commitEdit(m=>{ xmlNodeAt(m.root, path).attrs[attr] = data.value; })));
    } else if (btn.hasAttribute("data-xml-attr-name")){
      const attr = btn.dataset.attr;
      openForm(li, inlineForm([{name:"name", label:t("newKey"), value:attr}], (data)=>{
        const name = data.name.trim();
        if (!validXmlName(name) || (name !== attr && name in node.attrs)){
          toast(t("nameRequired")); return false;
        }
        return commitEdit(m=>{
          const n = xmlNodeAt(m.root, path), rebuilt = {};
          for (const [k,v] of Object.entries(n.attrs)) rebuilt[k === attr ? name : k] = v;
          n.attrs = rebuilt;
        });
      }));
    } else if (btn.hasAttribute("data-xml-attr-del")){
      const attr = btn.dataset.attr;
      commitEdit(m=>{ delete xmlNodeAt(m.root, path).attrs[attr]; });
    } else if (btn.hasAttribute("data-xml-add-child")){
      openForm(li, inlineForm([
        {name:"name", label:t("tagName"), value:""},
        {name:"value", label:t("newValue"), value:""},
      ], (data)=>{
        const name = data.name.trim();
        if (!validXmlName(name)){ toast(t("nameRequired")); return false; }
        return commitEdit(m=>{
          xmlNodeAt(m.root, path).children.push(
            {tag:name, attrs:{}, children:[], text:data.value});
        });
      }));
    } else if (btn.hasAttribute("data-xml-add-attr")){
      openForm(li, inlineForm([
        {name:"name", label:t("newKey"), value:""},
        {name:"value", label:t("newValue"), value:""},
      ], (data)=>{
        const name = data.name.trim();
        if (!validXmlName(name) || name in node.attrs){
          toast(t("nameRequired")); return false;
        }
        return commitEdit(m=>{ xmlNodeAt(m.root, path).attrs[name] = data.value; });
      }));
    } else if (btn.hasAttribute("data-xml-del")){
      commitEdit(m=>{
        const parent = xmlNodeAt(m.root, path.slice(0,-1));
        parent.children.splice(path[path.length-1], 1);
      });
    }
  });
  panel.querySelectorAll("[data-act]").forEach(b=>b.addEventListener("click",()=>{
    const open = b.dataset.act === "expand";
    panel.querySelectorAll(".tree-toggle").forEach(btn=>{
      btn.setAttribute("aria-expanded", String(open)); btn.textContent = open ? "−" : "+";
      const ul = btn.parentElement.querySelector(":scope > ul"); if (ul) ul.hidden = !open;
    });
  }));
  return panel;
}
function findObjectArray(value){
  if (Array.isArray(value) && value.length && value.every(v=>v && typeof v==="object" && !Array.isArray(v))) return value;
  if (value && typeof value === "object")
    for (const v of Object.values(value)){ const f = findObjectArray(v); if (f) return f; }
  return null;
}
function objectArrayTable(arr){
  const headers = [...new Set(arr.flatMap(o=>Object.keys(o)))];
  const records = arr.map(o=>{
    const r = {};
    headers.forEach(h=>{ const v = o[h]; r[h] = v==null ? "" : typeof v==="object" ? JSON.stringify(v) : String(v); });
    return r;
  });
  return {headers, records};
}
function mermaidTree(value, name){
  const lines = ["mindmap", `  root((${name.replace(/[()]/g,"")}))`];
  (function walk(v, indent){
    if (Array.isArray(v)){ v.slice(0,12).forEach((x,i)=>{ lines.push(`${indent}[${i}]`); walk(x, indent+"  "); }); }
    else if (v && typeof v==="object")
      Object.entries(v).slice(0,20).forEach(([k,x])=>{
        lines.push(`${indent}${k.replace(/[()[\]{}]/g,"")}`);
        if (x && typeof x==="object") walk(x, indent+"  ");
      });
  })(value, "    ");
  return lines.join("\n");
}
function renderJSON(name, model){
  const value = model.value;
  const s = jsonStats(value);
  $("#statRow").innerHTML =
    statCard(fmtNum(s.nodes), t("nodes")) +
    statCard(fmtNum(s.depth), t("depth")) +
    statCard(fmtNum(s.keys), t("keys")) +
    statCard(fmtNum(s.arrays), t("arrays"));
  const body = $("#resultBody"); body.innerHTML = "";
  body.appendChild(makeTreePanel(value));
  const arr = findObjectArray(value);
  if (arr){
    const {headers, records} = objectArrayTable(arr);
    body.appendChild(makeTablePanel(t("arrayTable"), headers, records,
      {edit: objectArrayEdit("json-array", arr)}));
  }
  body.appendChild(summaryPanel([
    [t("nodes"), fmtNum(s.nodes)], [t("depth"), fmtNum(s.depth)],
    [t("keys"), fmtNum(s.keys)], [t("arrays"), fmtNum(s.arrays)],
  ]));
  const bar = $("#exportBar"); bar.innerHTML = "";
  bar.append(
    exportBtn(t("copyMermaid"), ()=>copyText(mermaidTree(value, baseName(name)))),
    exportBtn(t("exportMd"), ()=>download(baseName(name)+".md", valueToMarkdown(value, baseName(name)), "text/markdown"))
  );
}

function xmlRepeatedEdit(repeated){
  const {nodes, parent, tag} = repeated;
  const childOf = (node, header) => node.children.find(c=>c.tag === header);
  return {
    key: "xml-repeated",
    cellEditable: (record, header, row) => {
      if (header.startsWith("@") || header === "#text") return true;
      const child = childOf(nodes[row], header);
      return !child || child.children.length === 0;
    },
    onCell: (record, header, value, row) => commitEdit(()=>{
      const node = nodes[row];
      if (header.startsWith("@")) node.attrs[header.slice(1)] = value;
      else if (header === "#text") node.text = value;
      else {
        let child = childOf(node, header);
        if (!child){ child = {tag:header, attrs:{}, children:[], text:""}; node.children.push(child); }
        child.text = value;
      }
    }),
    onRename: (oldName, newName) => {
      const wasAttr = oldName.startsWith("@"), isAttr = newName.startsWith("@");
      const bare = isAttr ? newName.slice(1) : newName;
      if (wasAttr !== isAttr || !validXmlName(bare)){ toast(t("nameRequired")); return false; }
      return commitEdit(()=>{
        for (const node of nodes){
          if (wasAttr){
            const rebuilt = {};
            for (const [k,v] of Object.entries(node.attrs))
              rebuilt[k === oldName.slice(1) ? bare : k] = v;
            node.attrs = rebuilt;
          } else for (const c of node.children) if (c.tag === oldName) c.tag = bare;
        }
      });
    },
    onAddRow: () => commitEdit(()=>{
      const node = {tag, attrs:{}, children:[], text:""};
      for (const h of repeated.headers){
        if (h.startsWith("@")) node.attrs[h.slice(1)] = "";
        else if (h !== "#text") node.children.push({tag:h, attrs:{}, children:[], text:""});
      }
      parent.children.push(node);
    }),
    onDeleteRow: (record, row) => commitEdit(()=>{
      const idx = parent.children.indexOf(nodes[row]);
      if (idx >= 0) parent.children.splice(idx, 1);
    }),
    onAddColumn: (name) => {
      const isAttr = name.startsWith("@");
      const bare = isAttr ? name.slice(1) : name;
      if (!validXmlName(bare)){ toast(t("nameRequired")); return false; }
      return commitEdit(()=>{
        for (const node of nodes){
          if (isAttr) node.attrs[bare] = "";
          else if (!childOf(node, bare))
            node.children.push({tag:bare, attrs:{}, children:[], text:""});
        }
      });
    },
    onDeleteColumn: (header) => commitEdit(()=>{
      for (const node of nodes){
        if (header.startsWith("@")) delete node.attrs[header.slice(1)];
        else if (header === "#text") node.text = "";
        else node.children = node.children.filter(c=>c.tag !== header);
      }
    }),
  };
}
function renderXML(name, model){
  const root = model.root;
  const s = xmlStats(root);
  const value = xmlToValue(root);
  $("#statRow").innerHTML =
    statCard(fmtNum(s.elements), t("elements")) +
    statCard(fmtNum(s.attributes), t("attributes")) +
    statCard(fmtNum(s.depth), t("depth")) +
    statCard("<"+root.tag+">", t("rootEl"));
  const body = $("#resultBody"); body.innerHTML = "";
  body.appendChild(makeXmlTreePanel(root));
  const repeated = xmlRepeatedTable(root);
  if (repeated)
    body.appendChild(makeTablePanel(`${t("repeatedTable")} — <${repeated.tag}>`,
      repeated.headers, repeated.records, {edit: xmlRepeatedEdit(repeated)}));
  body.appendChild(summaryPanel([
    [t("elements"), fmtNum(s.elements)], [t("attributes"), fmtNum(s.attributes)],
    [t("depth"), fmtNum(s.depth)], [t("rootEl"), `<${root.tag}>`],
  ]));
  const bar = $("#exportBar"); bar.innerHTML = "";
  bar.append(
    exportBtn(t("copyMermaid"), ()=>copyText(mermaidTree(value, root.tag))),
    exportBtn(t("exportMd"), ()=>download(baseName(name)+".md", valueToMarkdown(value, root.tag), "text/markdown"))
  );
}
function renderYAML(name, model){
  const value = model.value;
  const s = jsonStats(value);
  $("#statRow").innerHTML =
    statCard(fmtNum(s.nodes), t("nodes")) +
    statCard(fmtNum(s.depth), t("depth")) +
    statCard(fmtNum(s.keys), t("keys")) +
    statCard(fmtNum(s.arrays), t("arrays"));
  const body = $("#resultBody"); body.innerHTML = "";
  body.appendChild(makeTreePanel(value));
  const arr = findObjectArray(value);
  if (arr){
    const {headers, records} = objectArrayTable(arr);
    body.appendChild(makeTablePanel(t("arrayTable"), headers, records,
      {edit: objectArrayEdit("yaml-array", arr)}));
  }
  body.appendChild(summaryPanel([
    [t("nodes"), fmtNum(s.nodes)], [t("depth"), fmtNum(s.depth)],
    [t("keys"), fmtNum(s.keys)], [t("arrays"), fmtNum(s.arrays)],
  ]));
  const bar = $("#exportBar"); bar.innerHTML = "";
  bar.append(
    exportBtn(t("copyMermaid"), ()=>copyText(mermaidTree(value, baseName(name)))),
    exportBtn(t("exportMd"), ()=>download(baseName(name)+".md", valueToMarkdown(value, baseName(name)), "text/markdown"))
  );
}

/* ================= documents (Markdown / HTML / PDF) ================= */
function tablesPanel(tables, editForTable){
  const panel = makePanel("table", t("extractedTables"), `<div class="panel-body"></div>`);
  const host = panel.querySelector(".panel-body");
  tables.forEach((tb, idx)=>{
    const sub = document.createElement("div");
    sub.className = "sub-table";
    sub.innerHTML = `<h4 class="mono">${esc(t("table"))} ${idx+1}</h4>`;
    const inner = makeTablePanel("", tb.headers, tb.records,
      editForTable ? {edit: editForTable(tb, idx)} : {});
    inner.classList.add("panel-nested");
    inner.querySelector(".panel-head").remove();
    sub.appendChild(inner);
    host.appendChild(sub);
  });
  return panel;
}
function docSummaryMd(name, doc){
  const lines = [`# ${baseName(name)}`, ""];
  if (doc.title) lines.push(`- Title: ${doc.title}`);
  lines.push(`- ${t("headings")}: ${doc.headings.length}`,
             `- ${t("tables")}: ${doc.tables.length}`,
             `- ${t("links")}: ${doc.links?.length ?? 0}`,
             `- ${t("images")}: ${doc.images?.length ?? 0}`,
             `- ${t("words")}: ${doc.words}`, "");
  for (const h of doc.headings) lines.push(`${"#".repeat(h.level)} ${h.text}`);
  doc.tables.forEach((tb,i)=>{
    lines.push("", `## ${t("table")} ${i+1}`, "", tableToMd(tb.headers, tb.records));
  });
  if (doc.links?.length){
    lines.push("", `## ${t("links")}`, "");
    for (const l of doc.links) lines.push(`- ${l.text ? `[${l.text}](${l.href})` : l.href}`);
  }
  return lines.join("\n");
}

function markdownTableEdit(tb, idx){
  const apply = (mutate) => {
    const copy = {headers:[...tb.headers], records:tb.records.map(r=>({...r}))};
    mutate(copy);
    return commitEdit(m=>{
      const lines = m.text.replace(/\r\n?/g,"\n").split("\n");
      const replacement = tableToMd(copy.headers, copy.records).split("\n");
      lines.splice(tb.start, tb.end - tb.start + 1, ...replacement);
      m.text = lines.join("\n");
    });
  };
  const plain = plainTableEdit(`md-table-${idx}`, ()=>null);
  return {
    key: `md-table-${idx}`,
    onCell: (record, header, value, row) =>
      apply(copy=>{ copy.records[row][header] = value; }),
    onRename: (oldName, newName) => apply(copy=>{
      copy.headers = copy.headers.map(h=>h === oldName ? newName : h);
      for (const r of copy.records){ r[newName] = r[oldName]; delete r[oldName]; }
    }),
    onAddRow: () => apply(copy=>{
      const r = {}; copy.headers.forEach(h=>r[h] = ""); copy.records.push(r);
    }),
    onDeleteRow: (record, row) => apply(copy=>{ copy.records.splice(row, 1); }),
    onAddColumn: (name) => apply(copy=>{
      copy.headers.push(name); copy.records.forEach(r=>r[name] = "");
    }),
    onDeleteColumn: (header) => apply(copy=>{
      copy.headers = copy.headers.filter(h=>h !== header);
      copy.records.forEach(r=>delete r[header]);
    }),
  };
}
function htmlTableEdit(idx){
  const apply = (op) => commitEdit(m=>{ m.text = htmlEditTable(m.text, idx, op); });
  return {
    key: `html-table-${idx}`,
    onCell: (record, header, value, row, col) => apply({type:"cell", row, col, value}),
    onRename: (oldName, newName, col) => apply({type:"header", col, value:newName}),
    onAddRow: () => apply({type:"addRow"}),
    onDeleteRow: (record, row) => apply({type:"deleteRow", row}),
    onAddColumn: (name) => apply({type:"addColumn", name}),
    onDeleteColumn: (header, col) => apply({type:"deleteColumn", col}),
  };
}
function renderMarkdown(name, model){
  const text = model.text;
  const doc = parseMarkdown(text);
  $("#statRow").innerHTML =
    statCard(fmtNum(doc.headings.length), t("headings")) +
    statCard(fmtNum(doc.tables.length), t("tables")) +
    statCard(fmtNum(doc.links.length), t("links")) +
    statCard(fmtNum(doc.words), t("words"));
  const body = $("#resultBody"); body.innerHTML = "";
  if (doc.headings.length) body.appendChild(outlinePanel(doc.headings));
  if (doc.tables.length)
    body.appendChild(tablesPanel(doc.tables, (tb, idx)=>markdownTableEdit(tb, idx)));
  body.appendChild(summaryPanel([
    [t("headings"), fmtNum(doc.headings.length)], [t("tables"), fmtNum(doc.tables.length)],
    [t("links"), fmtNum(doc.links.length)], [t("images"), fmtNum(doc.images.length)],
    [t("codeBlocks"), fmtNum(doc.codeBlocks)], [t("lines"), fmtNum(doc.lines)],
    [t("words"), fmtNum(doc.words)], [t("characters"), fmtNum(doc.characters)],
  ]));
  body.appendChild(makeSourcePanel());
  const bar = $("#exportBar"); bar.innerHTML = "";
  bar.append(
    exportBtn(t("exportMd"), ()=>download(baseName(name)+"-summary.md", docSummaryMd(name, doc), "text/markdown")),
    exportBtn(t("copyMermaid"), ()=>copyText(mermaidOutline(doc.headings, baseName(name))))
  );
}
function renderHTML(name, model){
  const text = model.text;
  const doc = parseHTML(text);
  $("#statRow").innerHTML =
    statCard(fmtNum(doc.headings.length), t("headings")) +
    statCard(fmtNum(doc.tables.length), t("tables")) +
    statCard(fmtNum(doc.links.length), t("links")) +
    statCard(fmtNum(doc.images.length), t("images"));
  const body = $("#resultBody"); body.innerHTML = "";
  if (doc.headings.length) body.appendChild(outlinePanel(doc.headings));
  if (doc.tables.length)
    body.appendChild(tablesPanel(doc.tables, (tb, idx)=>htmlTableEdit(idx)));
  const linkList = doc.links.length
    ? `<ul class="link-list">${doc.links.slice(0,50).map(l=>`<li dir="ltr">${esc(l.href)}</li>`).join("")}</ul>` : "";
  body.appendChild(summaryPanel([
    ...(doc.title ? [[t("preview"), doc.title]] : []),
    [t("headings"), fmtNum(doc.headings.length)], [t("tables"), fmtNum(doc.tables.length)],
    [t("links"), fmtNum(doc.links.length)], [t("images"), fmtNum(doc.images.length)],
    [t("words"), fmtNum(doc.words)], [t("lines"), fmtNum(doc.lines)],
  ], linkList));
  body.appendChild(makeSourcePanel());
  const bar = $("#exportBar"); bar.innerHTML = "";
  bar.append(
    exportBtn(t("exportMd"), ()=>download(baseName(name)+".md", docSummaryMd(name, doc), "text/markdown")),
    exportBtn(t("copyMermaid"), ()=>copyText(mermaidOutline(doc.headings, baseName(name))))
  );
}
function renderPDF(name, model){
  const analysis = model.analysis;
  $("#statRow").innerHTML =
    statCard(fmtNum(analysis.pageCount), t("pages")) +
    statCard(fmtNum(analysis.words), t("words")) +
    statCard(fmtNum(analysis.headings.length), t("headings")) +
    statCard(fmtNum(analysis.lines), t("lines"));
  const body = $("#resultBody"); body.innerHTML = "";
  body.insertAdjacentHTML("beforeend", `<div class="notice">${esc(t("pdfNote"))}</div>`);
  if (analysis.headings.length) body.appendChild(outlinePanel(analysis.headings));
  if (analysis.table) body.appendChild(tablesPanel([analysis.table]));
  const preview = makePanel("summary", t("pageText"),
    analysis.pages.map(p=>`<details class="page-block" ${p.n===1?"open":""}>
      <summary class="mono">${esc(t("pages"))} ${p.n}</summary>
      <pre class="raw" dir="auto">${esc(p.text.slice(0,20000))}</pre></details>`).join(""));
  body.appendChild(preview);
  const bar = $("#exportBar"); bar.innerHTML = "";
  bar.append(
    exportBtn(t("exportMd"), ()=>{
      const lines = [`# ${baseName(name)}`, "",
        `- ${t("pages")}: ${analysis.pageCount}`, `- ${t("words")}: ${analysis.words}`, ""];
      for (const h of analysis.headings) lines.push(`${"#".repeat(Math.min(h.level+1,6))} ${h.text}`);
      if (analysis.table) lines.push("", tableToMd(analysis.table.headers, analysis.table.records));
      lines.push("", "---", "", analysis.text);
      download(baseName(name)+".md", lines.join("\n"), "text/markdown");
    }),
    exportBtn(t("copyMermaid"), ()=>copyText(mermaidOutline(analysis.headings, baseName(name))))
  );
}

/* ================= log ================= */
function renderLog(name, model){
  const entries = model.entries;
  const counts = {};
  for (const e of entries) if (e.level) counts[e.level] = (counts[e.level] || 0) + 1;
  const log = {entries, counts,
    errors: (counts.ERROR||0) + (counts.FATAL||0) + (counts.CRITICAL||0),
    warnings: counts.WARN || 0,
    lines: entries.length, levels: Object.keys(counts).length};
  $("#statRow").innerHTML =
    statCard(fmtNum(log.lines), t("lines")) +
    statCard(fmtNum(log.errors), t("errors")) +
    statCard(fmtNum(log.warnings), t("warnings")) +
    statCard(fmtNum(log.levels), t("levels"));
  const body = $("#resultBody"); body.innerHTML = "";
  const headers = [t("time"), t("level"), t("message")];
  const records = log.entries.map(e=>({[headers[0]]:e.time, [headers[1]]:e.level, [headers[2]]:e.message}));
  const logFields = ["time", "level", "message"];
  body.appendChild(makeTablePanel(t("logEntries"), headers, records, {
    search:true,
    rowClass:(r)=> /ERROR|FATAL|CRITICAL/.test(r[headers[1]]) ? "row-error"
                 : r[headers[1]] === "WARN" ? "row-warn" : "",
    edit: {
      key: "log-table",
      onCell: (record, header, value, row, col) => {
        if (col === 1){
          const level = value.trim().toUpperCase();
          if (level && !LOG_LEVELS.includes(level)){ toast(t("levelInvalid")); return false; }
          return commitEdit(m=>{ m.entries[row].level = level === "WARNING" ? "WARN" : level; });
        }
        return commitEdit(m=>{ m.entries[row][logFields[col]] = value; });
      },
      onAddRow: () => commitEdit(m=>{
        m.entries.push({time:"", level:"INFO", message:""});
      }),
      onDeleteRow: (record, row) => commitEdit(m=>{ m.entries.splice(row, 1); }),
    },
  }));
  const order = ["TRACE","DEBUG","INFO","WARN","ERROR","FATAL","CRITICAL"];
  const present = order.filter(l=>log.counts[l]);
  if (present.length){
    const chartPanel = makePanel("chart", t("levelChart"),
      `<div class="panel-body"><canvas class="chart" role="img" aria-label="${esc(t("levelChart"))}"></canvas></div>`);
    body.appendChild(chartPanel);
    const canvas = chartPanel.querySelector("canvas");
    const redraw = ()=>drawChart(canvas, present, present.map(l=>log.counts[l]), "bar");
    requestAnimationFrame(redraw);
    window.addEventListener("resize", redraw, {once:true});
  }
  body.appendChild(summaryPanel([
    [t("entries"), fmtNum(log.entries.length)],
    [t("errors"), fmtNum(log.errors)], [t("warnings"), fmtNum(log.warnings)],
    ...present.map(l=>[l, fmtNum(log.counts[l])]),
  ]));
  const bar = $("#exportBar"); bar.innerHTML = "";
  bar.append(
    exportBtn(t("exportCsv"), ()=>download(baseName(name)+".csv", tableToCsv(headers, records), "text/csv")),
    exportBtn(t("exportMd"), ()=>download(baseName(name)+".md",
      `# ${baseName(name)}\n\n- ${t("errors")}: ${log.errors}\n- ${t("warnings")}: ${log.warnings}\n\n` +
      tableToMd(headers, records.slice(0,500)), "text/markdown"))
  );
}

/* ================= INI / ENV ================= */
function renderINI(name, model){
  const ini = {entries: model.entries,
    sections: [...new Set(model.entries.map(e=>e.section))],
    masked: model.entries.filter(e=>e.masked).length};
  $("#statRow").innerHTML =
    statCard(fmtNum(ini.sections.filter(Boolean).length), t("sections")) +
    statCard(fmtNum(ini.entries.length), t("keys")) +
    statCard(fmtNum(ini.masked), t("masked"));
  const body = $("#resultBody"); body.innerHTML = "";
  if (ini.masked) body.insertAdjacentHTML("beforeend", `<div class="notice">${esc(t("maskedNote"))}</div>`);
  const headers = [t("section"), t("key"), t("value")];
  const records = ini.entries.map(e=>({
    [headers[0]]: e.section || "—", [headers[1]]: e.key, [headers[2]]: maskValue(e.key, e.value),
  }));
  const iniFields = ["section", "key", "value"];
  body.appendChild(makeTablePanel(t("configEntries"), headers, records, {
    search:true,
    edit: {
      key: "ini-table",
      cellEditValue: (record, header, row, col) =>
        col === 2 && ini.entries[row].masked ? "" : record[header],
      cellPlaceholder: (record, header, row, col) =>
        col === 2 && ini.entries[row].masked ? t("maskedEditHint") : undefined,
      onCell: (record, header, value, row, col) => commitEdit(m=>{
        const entry = m.entries[row];
        if (col === 2){
          if (entry.masked && value === "") return; // keep current secret
          entry.value = value;
        } else entry[iniFields[col]] = value;
        entry.masked = isSecretKey(entry.key) && entry.value !== "";
      }),
      onAddRow: () => commitEdit(m=>{
        m.entries.push({section:"", key:"new_key", value:"", masked:false});
      }),
      onDeleteRow: (record, row) => commitEdit(m=>{ m.entries.splice(row, 1); }),
    },
  }));
  body.appendChild(summaryPanel([
    [t("sections"), ini.sections.filter(Boolean).join(", ") || "—"],
    [t("keys"), fmtNum(ini.entries.length)],
    [t("masked"), fmtNum(ini.masked)],
  ]));
  const bar = $("#exportBar"); bar.innerHTML = "";
  bar.append(
    exportBtn(t("exportCsv"), ()=>download(baseName(name)+".csv", tableToCsv(headers, records), "text/csv")),
    exportBtn(t("exportMd"), ()=>download(baseName(name)+".md",
      `# ${baseName(name)}\n\n` + tableToMd(headers, records), "text/markdown"))
  );
}

/* ================= text ================= */
function renderText(name, text, note){
  const lines = text.split("\n");
  const words = (text.match(/\S+/g)||[]).length;
  const headings = lines.map(l=>l.match(/^(#{1,6})\s+(.+)/)).filter(Boolean)
                        .map(m=>({level:m[1].length, text:m[2].trim()}));
  $("#statRow").innerHTML =
    statCard(fmtNum(lines.length), t("lines")) +
    statCard(fmtNum(words), t("words")) +
    statCard(fmtNum(text.length), t("characters")) +
    statCard(fmtNum(headings.length), t("headings"));
  const body = $("#resultBody"); body.innerHTML = "";
  if (note) body.insertAdjacentHTML("beforeend", `<div class="notice">${esc(note)}</div>`);
  if (headings.length) body.appendChild(outlinePanel(headings));
  body.appendChild(makePanel("summary", t("preview"),
    `<pre class="raw" dir="auto">${esc(text.slice(0,20000))}</pre>`));
  if (state.current?.model && typeof state.current.model.text === "string" &&
      state.current.format === "text")
    body.appendChild(makeSourcePanel());
  const bar = $("#exportBar"); bar.innerHTML = "";
  bar.append(exportBtn(t("exportMd"), ()=>{
    const md = [`# ${baseName(name)}`, "",
      `- ${t("lines")}: ${lines.length}`, `- ${t("words")}: ${words}`, "",
      ...headings.map(h=>`${"#".repeat(h.level)} ${h.text}`)].join("\n");
    download(baseName(name)+"-summary.md", md, "text/markdown");
  }));
}


/* ================= new format renderers ================= */
function chartPanel(title, labels, values, kind = "bar"){
  const panel = makePanel("chart", title,
    `<div class="panel-body"><canvas class="chart" role="img" aria-label="${esc(title)}"></canvas></div>`);
  const canvas = panel.querySelector("canvas");
  const redraw = () => drawChart(canvas, labels, values, kind);
  requestAnimationFrame(redraw);
  window.addEventListener("resize", redraw, {once: true});
  return panel;
}
/* editable table over model rows: fields map header index -> row property */
function rowsEdit(key, getRows, fields, makeRow){
  return {
    key,
    onCell: (record, header, value, row, col) =>
      commitEdit(m => { getRows(m)[row][fields[col]] = value; }),
    onAddRow: makeRow ? () => commitEdit(m => { getRows(m).push(makeRow()); }) : undefined,
    onDeleteRow: (record, row) => commitEdit(m => { getRows(m).splice(row, 1); }),
  };
}
function exportTableButtons(name, headers, records, mdTitle){
  const bar = $("#exportBar"); bar.innerHTML = "";
  bar.append(
    exportBtn(t("exportCsv"), () => download(baseName(name) + ".csv", tableToCsv(headers, records), "text/csv")),
    exportBtn(t("exportMd"), () => download(baseName(name) + ".md",
      `# ${mdTitle || baseName(name)}\n\n` + tableToMd(headers, records.slice(0, 500)), "text/markdown"))
  );
}
function renderTOML(name, model){
  const value = model.value;
  const s = jsonStats(value);
  $("#statRow").innerHTML =
    statCard(fmtNum(s.nodes), t("nodes")) +
    statCard(fmtNum(s.depth), t("depth")) +
    statCard(fmtNum(s.keys), t("keys")) +
    statCard(fmtNum(s.arrays), t("arrays"));
  const body = $("#resultBody"); body.innerHTML = "";
  body.appendChild(makeTreePanel(value));
  const arr = findObjectArray(value);
  if (arr){
    const {headers, records} = objectArrayTable(arr);
    body.appendChild(makeTablePanel(t("arrayTable"), headers, records,
      {edit: objectArrayEdit("toml-array", arr)}));
  }
  body.appendChild(summaryPanel([
    [t("nodes"), fmtNum(s.nodes)], [t("depth"), fmtNum(s.depth)],
    [t("keys"), fmtNum(s.keys)], [t("arrays"), fmtNum(s.arrays)],
  ]));
  const bar = $("#exportBar"); bar.innerHTML = "";
  bar.append(
    exportBtn(t("copyMermaid"), () => copyText(mermaidTree(value, baseName(name)))),
    exportBtn(t("exportMd"), () => download(baseName(name) + ".md", valueToMarkdown(value, baseName(name)), "text/markdown"))
  );
}
function renderICS(name, model){
  const events = model.events;
  const allDay = events.filter(e => e.allDay).length;
  $("#statRow").innerHTML =
    statCard(fmtNum(events.length), t("events")) +
    statCard(fmtNum(allDay), t("allDay")) +
    statCard(fmtNum(new Set(events.map(e => e.location).filter(Boolean)).size), t("locations"));
  const body = $("#resultBody"); body.innerHTML = "";
  const headers = [t("eventTitle"), t("start"), t("end"), t("location"), t("description"), t("status")];
  const fields = ["summary", "start", "end", "location", "description", "status"];
  const records = events.map(e => Object.fromEntries(headers.map((h, i) => [h, e[fields[i]] || ""])));
  body.appendChild(makeTablePanel(t("events"), headers, records, {
    search: true,
    edit: rowsEdit("ics-table", m => m.events, fields,
      () => ({summary: "", start: "", end: "", location: "", description: "", status: "", uid: "", organizer: "", allDay: false})),
  }));
  body.appendChild(summaryPanel([
    [t("events"), fmtNum(events.length)],
    ...(events.length ? [[t("start"), events[0].start], [t("end"), events[events.length - 1].end || events[events.length - 1].start]] : []),
  ]));
  exportTableButtons(name, headers, records);
}
function renderVCF(name, model){
  const contacts = model.contacts;
  $("#statRow").innerHTML =
    statCard(fmtNum(contacts.length), t("contacts")) +
    statCard(fmtNum(contacts.filter(c => c.phone).length), t("phone")) +
    statCard(fmtNum(contacts.filter(c => c.email).length), t("email"));
  const body = $("#resultBody"); body.innerHTML = "";
  const headers = [t("colName"), t("phone"), t("email"), t("org"), t("jobTitle"), t("address")];
  const fields = ["name", "phone", "email", "org", "title", "address"];
  const records = contacts.map(c => Object.fromEntries(headers.map((h, i) => [h, c[fields[i]] || ""])));
  body.appendChild(makeTablePanel(t("contacts"), headers, records, {
    search: true,
    edit: rowsEdit("vcf-table", m => m.contacts, fields,
      () => ({name: "", phone: "", email: "", org: "", title: "", address: "", url: "", birthday: "", note: ""})),
  }));
  body.appendChild(summaryPanel([[t("contacts"), fmtNum(contacts.length)]]));
  exportTableButtons(name, headers, records);
}
function renderSubtitles(name, model){
  const cues = model.cues;
  const total = cues.length ? Math.max(...cues.map(c => c.end)) : 0;
  const words = cues.reduce((sum, c) => sum + (c.text.match(/\S+/g) || []).length, 0);
  $("#statRow").innerHTML =
    statCard(fmtNum(cues.length), t("cues")) +
    statCard(formatSubtitleTime(total, model.kind), t("duration")) +
    statCard(fmtNum(words), t("words"));
  const body = $("#resultBody"); body.innerHTML = "";
  const headers = ["#", t("start"), t("end"), t("cueText")];
  const records = cues.map((c, i) => ({
    "#": i + 1,
    [headers[1]]: formatSubtitleTime(c.start, model.kind),
    [headers[2]]: formatSubtitleTime(c.end, model.kind),
    [headers[3]]: c.text.replace(/\n/g, " / "),
  }));
  body.appendChild(makeTablePanel(t("cues"), headers, records, {
    search: true,
    edit: {
      key: "subtitle-table",
      cellEditable: (record, header, row, col) => col > 0,
      onCell: (record, header, value, row, col) => {
        if (col === 1 || col === 2){
          const sec = parseSubtitleTime(value);
          if (isNaN(sec)){ toast(t("invalidValue")); return false; }
          return commitEdit(m => { m.cues[row][col === 1 ? "start" : "end"] = sec; });
        }
        return commitEdit(m => { m.cues[row].text = value.replace(/\s*\/\s*/g, "\n"); });
      },
      onAddRow: () => commitEdit(m => {
        const last = m.cues[m.cues.length - 1];
        const start = last ? last.end + 0.5 : 0;
        m.cues.push({start, end: start + 2, text: ""});
      }),
      onDeleteRow: (record, row) => commitEdit(m => { m.cues.splice(row, 1); }),
    },
  }));
  if (cues.length)
    body.appendChild(chartPanel(t("cueDurations"),
      cues.slice(0, 40).map((c, i) => String(i + 1)),
      cues.slice(0, 40).map(c => Math.round((c.end - c.start) * 10) / 10)));
  body.appendChild(summaryPanel([
    [t("cues"), fmtNum(cues.length)], [t("duration"), formatSubtitleTime(total, model.kind)],
    [t("words"), fmtNum(words)],
  ]));
  exportTableButtons(name, headers, records);
}
function renderNotebook(name, model){
  const nb = parseNotebook(model.notebook);
  $("#statRow").innerHTML =
    statCard(fmtNum(nb.cells.length), t("cells")) +
    statCard(fmtNum(nb.codeCells), t("codeCells")) +
    statCard(fmtNum(nb.markdownCells), t("markdownCells")) +
    statCard(nb.language || "—", t("language"));
  const body = $("#resultBody"); body.innerHTML = "";
  if (nb.headings.length) body.appendChild(outlinePanel(nb.headings));
  const headers = ["#", t("cellType"), t("cellSource"), t("outputs")];
  const records = nb.cells.map((c, i) => ({
    "#": i + 1, [headers[1]]: c.type,
    [headers[2]]: c.source.replace(/\s+/g, " ").slice(0, 160),
    [headers[3]]: c.type === "code" ? c.outputs : "",
  }));
  body.appendChild(makeTablePanel(t("cells"), headers, records, {
    search: true,
    edit: {
      key: "notebook-table",
      cellEditable: (record, header, row, col) => col === 1 || col === 2,
      cellEditValue: (record, header, row, col) =>
        col === 2 ? cellSource(model.notebook.cells[row]) : record[header],
      onCell: (record, header, value, row, col) => {
        if (col === 1 && !["code", "markdown", "raw"].includes(value.trim().toLowerCase())){
          toast(t("invalidValue")); return false;
        }
        return commitEdit(m => {
          const cell = m.notebook.cells[row];
          if (col === 1){
            cell.cell_type = value.trim().toLowerCase();
            if (cell.cell_type === "code"){ cell.outputs ??= []; cell.execution_count ??= null; }
            else { delete cell.outputs; delete cell.execution_count; }
          } else cell.source = value;
        });
      },
      onAddRow: () => commitEdit(m => {
        m.notebook.cells.push({cell_type: "markdown", metadata: {}, source: ""});
      }),
      onDeleteRow: (record, row) => commitEdit(m => { m.notebook.cells.splice(row, 1); }),
    },
  }));
  body.appendChild(summaryPanel([
    [t("cells"), fmtNum(nb.cells.length)], [t("codeCells"), fmtNum(nb.codeCells)],
    [t("markdownCells"), fmtNum(nb.markdownCells)],
    ...(nb.kernel ? [[t("kernel"), nb.kernel]] : []),
    ...(nb.nbformat ? [["nbformat", nb.nbformat]] : []),
  ]));
  const bar = $("#exportBar"); bar.innerHTML = "";
  bar.append(exportBtn(t("exportMd"), () => {
    const md = nb.cells.map(c => c.type === "markdown" ? c.source
      : "```" + (nb.language || "") + "\n" + c.source + "\n```").join("\n\n");
    download(baseName(name) + ".md", md, "text/markdown");
  }));
}
function renderHAR(name, model){
  const har = parseHAR(model.har);
  $("#statRow").innerHTML =
    statCard(fmtNum(har.entries.length), t("requests")) +
    statCard(fmtNum(har.errors), t("errors")) +
    statCard(formatBytes(har.totalSize), t("totalSize")) +
    statCard(fmtNum(har.totalTime) + " ms", t("totalTime"));
  const body = $("#resultBody"); body.innerHTML = "";
  const headers = [t("method"), t("url"), t("statusCode"), t("timeMs"), t("sizeBytes"), t("contentType")];
  const records = har.entries.map(e => ({
    [headers[0]]: e.method, [headers[1]]: e.url, [headers[2]]: e.status,
    [headers[3]]: e.time, [headers[4]]: e.size, [headers[5]]: e.type,
  }));
  body.appendChild(makeTablePanel(t("requests"), headers, records, {
    search: true,
    rowClass: (r) => +r[headers[2]] >= 400 ? "row-error" : "",
    edit: {
      key: "har-table",
      cellEditable: (record, header, row, col) => col <= 2,
      onCell: (record, header, value, row, col) => commitEdit(m => {
        const entry = m.har.log.entries[row];
        if (col === 0) entry.request.method = value.toUpperCase();
        else if (col === 1) entry.request.url = value;
        else entry.response.status = parseInt(value, 10) || 0;
      }),
      onDeleteRow: (record, row) => commitEdit(m => { m.har.log.entries.splice(row, 1); }),
    },
  }));
  const byStatus = {};
  for (const e of har.entries){
    const bucket = e.status ? Math.floor(+e.status / 100) + "xx" : "—";
    byStatus[bucket] = (byStatus[bucket] || 0) + 1;
  }
  const statusKeys = Object.keys(byStatus).sort();
  if (statusKeys.length)
    body.appendChild(chartPanel(t("statusChart"), statusKeys, statusKeys.map(k => byStatus[k])));
  body.appendChild(summaryPanel([
    [t("requests"), fmtNum(har.entries.length)], [t("errors"), fmtNum(har.errors)],
    [t("totalSize"), formatBytes(har.totalSize)], [t("totalTime"), fmtNum(har.totalTime) + " ms"],
    ...(har.creator ? [[t("creator"), har.creator]] : []),
  ]));
  exportTableButtons(name, headers, records);
}
function mapPanel(title, shapes){
  const points = shapes.flatMap(s => s.points);
  const panel = makePanel("diagram", title, `<div class="map-wrap"></div>`);
  const host = panel.querySelector(".map-wrap");
  if (!points.length){
    host.innerHTML = `<p class="map-empty">${esc(t("noCoordinates"))}</p>`;
    return panel;
  }
  const lons = points.map(p => p[0]), lats = points.map(p => p[1]);
  let minLon = Math.min(...lons), maxLon = Math.max(...lons);
  let minLat = Math.min(...lats), maxLat = Math.max(...lats);
  if (maxLon - minLon < 0.001){ minLon -= 0.005; maxLon += 0.005; }
  if (maxLat - minLat < 0.001){ minLat -= 0.005; maxLat += 0.005; }
  const W = 820, H = 420, pad = 36;
  const x = (lon) => pad + ((lon - minLon) / (maxLon - minLon)) * (W - pad * 2);
  const y = (lat) => H - pad - ((lat - minLat) / (maxLat - minLat)) * (H - pad * 2);
  const grid = [0.25, 0.5, 0.75].map(f =>
    `<line x1="${pad + f * (W - pad * 2)}" y1="${pad}" x2="${pad + f * (W - pad * 2)}" y2="${H - pad}"/>` +
    `<line x1="${pad}" y1="${pad + f * (H - pad * 2)}" x2="${W - pad}" y2="${pad + f * (H - pad * 2)}"/>`).join("");
  const drawn = shapes.map(shape => {
    if (shape.kind === "point"){
      const [lon, lat] = shape.points[0];
      return `<circle class="map-point" cx="${x(lon).toFixed(1)}" cy="${y(lat).toFixed(1)}" r="6"/>`;
    }
    const step = Math.max(1, Math.floor(shape.points.length / 600));
    const pts = shape.points.filter((_, i) => i % step === 0 || i === shape.points.length - 1)
      .map(p => `${x(p[0]).toFixed(1)},${y(p[1]).toFixed(1)}`).join(" ");
    return `<polyline class="map-line" points="${pts}"/>`;
  }).join("");
  host.innerHTML =
    `<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="${esc(title)}" dir="ltr">
       <g class="map-grid">${grid}</g>${drawn}
       <text class="map-label" x="${pad}" y="${H - 10}">${minLon.toFixed(4)}, ${minLat.toFixed(4)}</text>
       <text class="map-label" x="${W - pad}" y="22" text-anchor="end">${maxLon.toFixed(4)}, ${maxLat.toFixed(4)}</text>
     </svg>`;
  return panel;
}
const bboxText = (bbox) => bbox ? bbox.map(v => Math.round(v * 10000) / 10000).join(", ") : "—";
function renderGeoJSON(name, model){
  const geo = parseGeoJSON(model.geo);
  $("#statRow").innerHTML =
    statCard(fmtNum(geo.features.length), t("features")) +
    statCard(fmtNum(geo.coordCount), t("coordinates")) +
    statCard(fmtNum(Object.keys(geo.types).length), t("geometryTypes"));
  const body = $("#resultBody"); body.innerHTML = "";
  body.appendChild(mapPanel(t("mapPreview"), geo.shapes));
  const headers = [t("colName"), t("geometry"), t("longitude"), t("latitude"), t("coordinates")];
  const records = geo.features.map(f => ({
    [headers[0]]: f.name, [headers[1]]: f.type,
    [headers[2]]: f.lon === "" ? "" : Math.round(f.lon * 100000) / 100000,
    [headers[3]]: f.lat === "" ? "" : Math.round(f.lat * 100000) / 100000,
    [headers[4]]: f.points,
  }));
  body.appendChild(makeTablePanel(t("features"), headers, records, {
    search: true,
    edit: {
      key: "geojson-table",
      cellEditable: (record, header, row, col) =>
        col === 0 || ((col === 2 || col === 3) && geo.features[row].type === "Point"),
      onCell: (record, header, value, row, col) => {
        if ((col === 2 || col === 3) && isNaN(parseFloat(value))){
          toast(t("invalidValue")); return false;
        }
        return commitEdit(m => {
          const feature = geoFeatures(m.geo)[row];
          if (!feature) return;
          if (col === 0){
            feature.properties = feature.properties || {};
            feature.properties.name = value;
          } else if (feature.geometry?.type === "Point"){
            feature.geometry.coordinates[col === 2 ? 0 : 1] = parseFloat(value);
          }
        });
      },
      onDeleteRow: (record, row) => commitEdit(m => {
        if (Array.isArray(m.geo.features)) m.geo.features.splice(row, 1);
      }),
    },
  }));
  body.appendChild(summaryPanel([
    [t("features"), fmtNum(geo.features.length)],
    [t("geometryTypes"), Object.entries(geo.types).map(([k, v]) => `${k}: ${v}`).join(" · ")],
    [t("bbox"), bboxText(geo.bbox)],
  ]));
  exportTableButtons(name, headers, records);
}
function renderGPX(name, model){
  const path = model.trackPoints.length ? model.trackPoints : model.routePoints;
  $("#statRow").innerHTML =
    statCard(fmtNum(model.waypoints.length), t("waypoints")) +
    statCard(fmtNum(path.length), t("trackPoints")) +
    statCard(fmtNum(Math.round(model.distanceKm * 100) / 100) + " km", t("distance")) +
    statCard(model.maxEle == null ? "—" : fmtNum(model.maxEle) + " m", t("maxElevation"));
  const body = $("#resultBody"); body.innerHTML = "";
  const shapes = [];
  if (path.length > 1) shapes.push({kind: "line", points: path.map(p => [p.lon, p.lat])});
  for (const p of model.waypoints) shapes.push({kind: "point", points: [[p.lon, p.lat]]});
  body.appendChild(mapPanel(t("mapPreview"), shapes));
  const useWaypoints = model.waypoints.length > 0;
  const rows = useWaypoints ? model.waypoints : path;
  const headers = [t("colName"), t("latitude"), t("longitude"), t("elevation"), t("time")];
  const fields = ["name", "lat", "lon", "ele", "time"];
  const records = rows.map(p => Object.fromEntries(headers.map((h, i) => [h, p[fields[i]] ?? ""])));
  const edit = rowsEdit("gpx-table",
    m => useWaypoints ? m.waypoints : (m.trackPoints.length ? m.trackPoints : m.routePoints),
    fields,
    useWaypoints ? () => ({name: "", lat: 0, lon: 0, ele: "", time: "", desc: ""}) : null);
  const baseOnCell = edit.onCell;
  edit.onCell = (record, header, value, row, col) => {
    if ((col === 1 || col === 2 || col === 3) && value !== "" && isNaN(parseFloat(value))){
      toast(t("invalidValue")); return false;
    }
    return commitEdit(m => {
      const list = useWaypoints ? m.waypoints : (m.trackPoints.length ? m.trackPoints : m.routePoints);
      const field = fields[col];
      list[row][field] = (col === 1 || col === 2 || col === 3) && value !== ""
        ? parseFloat(value) : value;
      const fresh = {waypoints: m.waypoints, trackPoints: m.trackPoints, routePoints: m.routePoints};
      const p = fresh.trackPoints.length ? fresh.trackPoints : fresh.routePoints;
      let d = 0;
      for (let k = 1; k < p.length; k++) d += haversineKm(p[k - 1], p[k]);
      m.distanceKm = d;
    });
  };
  body.appendChild(makeTablePanel(useWaypoints ? t("waypoints") : t("trackPoints"),
    headers, records, {search: true, edit}));
  body.appendChild(summaryPanel([
    ...(model.name ? [[t("colName"), model.name]] : []),
    [t("waypoints"), fmtNum(model.waypoints.length)],
    [t("trackPoints"), fmtNum(path.length)],
    [t("distance"), fmtNum(Math.round(model.distanceKm * 100) / 100) + " km"],
    [t("bbox"), bboxText(model.bbox)],
  ]));
  exportTableButtons(name, headers, records);
}
function renderZIP(name, model){
  const entries = model.entries;
  const files = entries.filter(e => !e.dir);
  const totalSize = files.reduce((sum, e) => sum + e.size, 0);
  const totalCompressed = files.reduce((sum, e) => sum + e.compressed, 0);
  $("#statRow").innerHTML =
    statCard(fmtNum(files.length), t("files")) +
    statCard(fmtNum(entries.length - files.length), t("folders")) +
    statCard(formatBytes(totalSize), t("totalSize")) +
    statCard(totalSize ? Math.round((1 - totalCompressed / totalSize) * 100) + "%" : "—", t("savedSpace"));
  const body = $("#resultBody"); body.innerHTML = "";
  body.insertAdjacentHTML("beforeend", `<div class="notice">${esc(t("archiveNote"))}</div>`);
  const headers = [t("filePath"), t("sizeBytes"), t("compressed"), t("modified")];
  const records = entries.map(e => ({
    [headers[0]]: e.name,
    [headers[1]]: e.dir ? "" : e.size,
    [headers[2]]: e.dir ? "" : e.compressed,
    [headers[3]]: e.modified,
  }));
  body.appendChild(makeTablePanel(t("archiveContents"), headers, records, {search: true}));
  const byExt = {};
  for (const f of files){
    const ext = (f.name.split(".").pop() || "").toLowerCase() || "—";
    byExt[ext] = (byExt[ext] || 0) + f.size;
  }
  const topExt = Object.entries(byExt).sort((a, b) => b[1] - a[1]).slice(0, 8);
  if (topExt.length)
    body.appendChild(chartPanel(t("sizeByType"), topExt.map(([k]) => "." + k), topExt.map(([, v]) => v)));
  body.appendChild(summaryPanel([
    [t("files"), fmtNum(files.length)],
    [t("totalSize"), formatBytes(totalSize)],
    [t("compressed"), formatBytes(totalCompressed)],
  ]));
  exportTableButtons(name, headers, records);
}
function renderDOCX(name, model){
  const doc = model.doc;
  $("#statRow").innerHTML =
    statCard(fmtNum(doc.headings.length), t("headings")) +
    statCard(fmtNum(doc.paragraphs.length), t("paragraphs")) +
    statCard(fmtNum(doc.tables.length), t("tables")) +
    statCard(fmtNum(doc.words), t("words"));
  const body = $("#resultBody"); body.innerHTML = "";
  body.insertAdjacentHTML("beforeend", `<div class="notice">${esc(t("docxNote"))}</div>`);
  if (doc.headings.length) body.appendChild(outlinePanel(doc.headings));
  if (doc.tables.length) body.appendChild(tablesPanel(doc.tables));
  body.appendChild(makePanel("summary", t("pageText"),
    `<pre class="raw" dir="auto">${esc(doc.text.slice(0, 20000))}</pre>`));
  body.appendChild(summaryPanel([
    ...(doc.title ? [[t("preview"), doc.title]] : []),
    ...(doc.creator ? [[t("creator"), doc.creator]] : []),
    [t("headings"), fmtNum(doc.headings.length)],
    [t("paragraphs"), fmtNum(doc.paragraphs.length)],
    [t("tables"), fmtNum(doc.tables.length)],
    [t("words"), fmtNum(doc.words)],
  ]));
  const bar = $("#exportBar"); bar.innerHTML = "";
  bar.append(exportBtn(t("exportMd"), () => {
    const lines = [`# ${doc.title || baseName(name)}`, ""];
    for (const h of doc.headings) lines.push(`${"#".repeat(Math.min(h.level + 1, 6))} ${h.text}`);
    doc.tables.forEach((tb, i) => lines.push("", `## ${t("table")} ${i + 1}`, "", tableToMd(tb.headers, tb.records)));
    lines.push("", "---", "", doc.text);
    download(baseName(name) + ".md", lines.join("\n"), "text/markdown");
  }));
}
function imageSummaryMd(info, name){
  const lines = [`# ${baseName(name)}`, "", `- Format: ${info.format}`];
  if (info.width && info.height) lines.push(`- Dimensions: ${info.width} × ${info.height}`);
  if (info.detail) lines.push(`- Detail: ${info.detail}`);
  if (info.frames) lines.push(`- Frames: ${info.frames}`);
  if (info.title) lines.push(`- Title: ${info.title}`);
  if (info.viewBox) lines.push(`- viewBox: ${info.viewBox}`);
  return lines.join("\n") + "\n";
}
function renderImage(name, model){
  const info = model.info;
  const ratio = info.width && info.height
    ? Math.round((info.width / info.height) * 100) / 100 : null;
  $("#statRow").innerHTML =
    statCard(info.format, t("formatLabel")) +
    statCard(info.width ? fmtNum(info.width) + " px" : "—", t("width")) +
    statCard(info.height ? fmtNum(info.height) + " px" : "—", t("height")) +
    statCard(ratio ? String(ratio) : "—", t("aspectRatio"));
  const body = $("#resultBody"); body.innerHTML = "";
  body.insertAdjacentHTML("beforeend", `<div class="notice">${esc(t("imageNote"))}</div>`);
  const previewPanel = makePanel("diagram", t("imagePreview"),
    `<div class="panel-body image-stage"></div>`);
  const stage = previewPanel.querySelector(".image-stage");
  if (state.current?.previewUrl){
    const img = document.createElement("img");
    img.className = "image-preview";
    img.alt = name;
    img.src = state.current.previewUrl;
    stage.appendChild(img);
    if (info.format !== "SVG"){
      img.addEventListener("load", () => {
        try{
          const canvas = document.createElement("canvas");
          const scale = Math.min(1, 80 / Math.max(img.naturalWidth, 1));
          canvas.width = Math.max(1, Math.round(img.naturalWidth * scale));
          canvas.height = Math.max(1, Math.round(img.naturalHeight * scale));
          const ctx = canvas.getContext("2d", {willReadFrequently: true});
          ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
          const data = ctx.getImageData(0, 0, canvas.width, canvas.height).data;
          const buckets = new Map();
          for (let k = 0; k < data.length; k += 16){
            if (data[k + 3] < 128) continue;
            const key = [data[k] >> 5, data[k + 1] >> 5, data[k + 2] >> 5].join(",");
            const bucket = buckets.get(key) || {r: 0, g: 0, b: 0, n: 0};
            bucket.r += data[k]; bucket.g += data[k + 1]; bucket.b += data[k + 2]; bucket.n++;
            buckets.set(key, bucket);
          }
          const top = [...buckets.values()].sort((a, b) => b.n - a.n).slice(0, 6);
          if (top.length && stage.isConnected){
            const palette = document.createElement("div");
            palette.className = "palette";
            palette.innerHTML = `<span class="palette-label mono">${esc(t("palette"))}</span>` +
              top.map(b => {
                const hex = "#" + [b.r, b.g, b.b]
                  .map(v => Math.round(v / b.n).toString(16).padStart(2, "0")).join("");
                return `<span class="swatch" title="${hex}"><i style="background:${hex}"></i>${hex}</span>`;
              }).join("");
            stage.appendChild(palette);
          }
        }catch{}
      });
    }
  }
  body.appendChild(previewPanel);
  const rows = [
    [t("formatLabel"), info.format],
    [t("dimensions"), info.width && info.height ? `${info.width} × ${info.height}` : "—"],
    ...(ratio ? [[t("aspectRatio"), String(ratio)]] : []),
    ...(info.detail ? [[t("colorInfo"), info.detail]] : []),
    ...(info.frames ? [[t("frames"), fmtNum(info.frames)]] : []),
    ...(info.title ? [[t("preview"), info.title]] : []),
    ...(info.viewBox ? [["viewBox", info.viewBox]] : []),
    ...Object.entries(info.textChunks || {}).map(([k, v]) => [k, v]),
  ];
  const headers = [t("key"), t("value")];
  const records = rows.map(([k, v]) => ({[headers[0]]: k, [headers[1]]: v}));
  body.appendChild(makeTablePanel(t("metadata"), headers, records, {output: "table"}));
  body.appendChild(summaryPanel(rows));
  exportTableButtons(name, headers, records);
}

/* ================= flow ================= */
function renderResult(current, pushRecent = true, opts = {}){
  state.current = current;
  const {name, format, text, size} = current;
  landingEl().hidden = true; resultEl().hidden = false;
  $("#fileName").textContent = name;
  $("#fileMeta").textContent = `${format.toUpperCase()} · ${fmtNum(size)} B`;
  if (!opts.preserveScroll) window.scrollTo({top:0});
  try{
    initEditing(current);
    const model = current.model;
    if (format === "csv" || format === "xlsx"){
      if (!model.records.length) throw new Error("empty");
      renderTabular(name, model);
    } else if (format === "sql"){
      renderSQL(name, model);
    } else if (format === "json"){
      renderJSON(name, model);
    } else if (format === "xml"){
      renderXML(name, model);
    } else if (format === "yaml"){
      renderYAML(name, model);
    } else if (format === "markdown"){
      renderMarkdown(name, model);
    } else if (format === "html"){
      renderHTML(name, model);
    } else if (format === "log"){
      renderLog(name, model);
    } else if (format === "ini"){
      renderINI(name, model);
    } else if (format === "toml"){
      renderTOML(name, model);
    } else if (format === "ics"){
      renderICS(name, model);
    } else if (format === "vcf"){
      renderVCF(name, model);
    } else if (format === "subtitle"){
      renderSubtitles(name, model);
    } else if (format === "ipynb"){
      renderNotebook(name, model);
    } else if (format === "har"){
      renderHAR(name, model);
    } else if (format === "geojson"){
      renderGeoJSON(name, model);
    } else if (format === "gpx"){
      renderGPX(name, model);
    } else if (format === "zip"){
      renderZIP(name, model);
    } else if (format === "docx"){
      renderDOCX(name, model);
    } else if (format === "image"){
      renderImage(name, model);
    } else if (format === "pdf"){
      if (!model.analysis) throw new Error("pdf not extracted");
      renderPDF(name, model);
    } else {
      renderText(name, model.text, format === "text" ? t("unknownNote") : null);
    }
  }catch(e){
    // Wrong From choice or mislabelled extension: retry once with the
    // format the content actually looks like, instead of a dead summary.
    const detected = text ? sniffFormat(text) : "text";
    if (!current.retried && detected !== format && detected !== "text"){
      const {model, originalSnapshot, undoStack, dirty, ...rest} = current;
      renderResult({...rest, format:detected, retried:true}, pushRecent, opts);
      return;
    }
    current.model = null;
    if (format === "pdf") toast(t("pdfError"));
    renderText(name, text || "", t("parseError"));
  }
  renderEditBar();
  applyChosenOutput();
  if (pushRecent && !state.recent.some(r=>r.name===name && r.size===size)){
    state.recent.unshift(current);
    state.recent = state.recent.slice(0,6);
    renderRecent();
  }
}
function convertText(name, text){
  if (!text.trim()){ toast(t("emptyFile")); return; }
  const format = state.from !== "auto" ? state.from : detectFormat(name, text);
  if (format === "image"){
    // pasted or sampled SVG text: preview from a blob, metadata from the markup
    try{
      const info = parseSvgInfo(text);
      const previewUrl = URL.createObjectURL(new Blob([text], {type:"image/svg+xml"}));
      renderResult({name, text, size:new Blob([text]).size, format, imageInfo:info,
                    previewUrl, readOnly:true});
    }catch(e){ toast(t("parseError")); }
    return;
  }
  if (format === "pdf" || format === "xlsx" || format === "zip" || format === "docx"){
    // binary formats need the original file, not pasted text
    toast(t("parseError"));
    renderResult({name, text, size:new Blob([text]).size, format:"text"});
    return;
  }
  renderResult({name, text, size:new Blob([text]).size, format});
}
let sheetJsPromise = null;
function loadSheetJS(){
  if (window.XLSX) return Promise.resolve();
  if (!sheetJsPromise){
    toast(t("xlsxLoading"));
    sheetJsPromise = new Promise((resolve, reject)=>{
      const s = document.createElement("script");
      s.src = "https://cdn.sheetjs.com/xlsx-0.20.3/package/dist/xlsx.full.min.js";
      s.onload = resolve; s.onerror = reject;
      document.head.appendChild(s);
    });
  }
  return sheetJsPromise;
}
let pdfJsPromise = null;
function loadPdfJS(){
  if (!pdfJsPromise){
    toast(t("pdfLoading"));
    const base = "https://cdn.jsdelivr.net/npm/pdfjs-dist@4.2.67/build/";
    pdfJsPromise = import(base + "pdf.min.mjs").then(pdfjs=>{
      pdfjs.GlobalWorkerOptions.workerSrc = base + "pdf.worker.min.mjs";
      return pdfjs;
    });
  }
  return pdfJsPromise;
}
async function extractPdfText(arrayBuffer){
  const pdfjs = await loadPdfJS();
  const pdf = await pdfjs.getDocument({data: arrayBuffer,
    standardFontDataUrl: "https://cdn.jsdelivr.net/npm/pdfjs-dist@4.2.67/standard_fonts/"}).promise;
  const pagesText = [];
  for (let p = 1; p <= pdf.numPages; p++){
    const page = await pdf.getPage(p);
    const content = await page.getTextContent();
    const rows = new Map();
    for (const item of content.items){
      if (!("str" in item)) continue;
      const y = Math.round(item.transform[5]);
      if (!rows.has(y)) rows.set(y, []);
      rows.get(y).push(item);
    }
    const lines = [...rows.entries()].sort((a,b)=>b[0]-a[0]).map(([,items])=>{
      items.sort((a,b)=>a.transform[4]-b.transform[4]);
      let line = "", prevEnd = null, prevSize = 12;
      for (const item of items){
        const x = item.transform[4];
        if (prevEnd !== null){
          const gap = x - prevEnd;
          line += gap > prevSize * 1.4 ? "   " : " ";
        }
        line += item.str;
        prevEnd = x + (item.width || 0);
        prevSize = Math.abs(item.transform[3]) || 12;
      }
      return line.trim();
    }).filter(Boolean);
    pagesText.push(lines.join("\n"));
  }
  return pdfAnalyze(pagesText);
}
async function handlePdf(name, arrayBuffer, size){
  try{
    const analysis = await extractPdfText(arrayBuffer);
    renderResult({name, text:analysis.text, size, format:"pdf", pdf:analysis});
  }catch(e){
    toast(t("pdfError"));
  }
}
async function handleXlsx(file){
  try{
    await loadSheetJS();
    const buf = await file.arrayBuffer();
    const wb = XLSX.read(buf, {type:"array"});
    const ws = wb.Sheets[wb.SheetNames[0]];
    const rows = XLSX.utils.sheet_to_json(ws, {header:1, defval:""})
      .map(r=>r.map(c=>String(c ?? "")));
    const table = rowsToTable(rows.filter(r=>r.some(c=>c.trim()!=="")));
    renderResult({name:file.name, text:"", size:file.size, format:"xlsx", table});
  }catch(e){ toast(t("parseError")); }
}
async function handleBinary(name, arrayBuffer, size, forced){
  const bytes = new Uint8Array(arrayBuffer);
  const detected = sniffBinaryFormat(bytes, name);
  const format = forced && forced !== "auto" ? forced : detected;
  try{
    if (format === "zip"){
      renderResult({name, text:"", size, format, zipEntries:parseZipEntries(bytes), readOnly:true});
    } else if (format === "docx"){
      const doc = await parseDocx(bytes);
      renderResult({name, text:doc.text, size, format, docx:doc, readOnly:true});
    } else if (format === "image"){
      const info = parseImageHeader(bytes, name);
      const mime = {PNG:"image/png", JPEG:"image/jpeg", GIF:"image/gif",
                    WebP:"image/webp", SVG:"image/svg+xml"}[info.format] || "application/octet-stream";
      const previewUrl = URL.createObjectURL(new Blob([bytes], {type:mime}));
      renderResult({name, text:"", size, format, imageInfo:info, previewUrl, readOnly:true});
    } else {
      toast(t("parseError"));
    }
  }catch(e){ toast(t("parseError")); }
}
async function handleFile(file){
  if (!file) return;
  const ext = (file.name.split(".").pop()||"").toLowerCase();
  const forced = state.from;
  if (forced === "pdf" || (forced === "auto" && ext === "pdf"))
    return handlePdf(file.name, await file.arrayBuffer(), file.size);
  if (forced === "xlsx" || (forced === "auto" && ["xlsx","xls"].includes(ext)))
    return handleXlsx(file);
  const binaryExts = ["zip","docx","png","jpg","jpeg","gif","webp"];
  if (["zip","docx","image"].includes(forced) ||
      (forced === "auto" && binaryExts.includes(ext))){
    const buf = await file.arrayBuffer();
    return handleBinary(file.name, buf, file.size, forced === "auto" ? null : forced);
  }
  if (forced === "auto"){
    // mislabelled binary files are still caught by their magic bytes
    const buf = await file.arrayBuffer();
    const bytes = new Uint8Array(buf);
    if (sniffBinaryFormat(bytes, file.name))
      return handleBinary(file.name, buf, file.size, null);
    convertText(file.name, new TextDecoder().decode(bytes));
    return;
  }
  const text = await file.text();
  convertText(file.name, text);
}
function renderSamples(){
  const row = $("#sampleRow"); if (!row) return;
  row.innerHTML = "";
  for (const s of SAMPLES){
    const b = document.createElement("button");
    b.className = "sample-chip"; b.type = "button";
    b.innerHTML = `<span class="mono">${s.tag}</span> ${esc(t(s.nameKey))}`;
    b.addEventListener("click", async ()=>{
      if (s.binary){
        const bytes = s.binary();
        handleBinary(s.filename, bytes.buffer, bytes.byteLength, null);
      } else if (s.file){
        try{
          const res = await fetch(s.file);
          if (!res.ok) throw new Error(res.status);
          const buf = await res.arrayBuffer();
          handlePdf(s.filename, buf, buf.byteLength);
        }catch(e){ toast(t("pdfError")); }
      } else convertText(s.filename, s.content);
    });
    row.appendChild(b);
  }
}
function renderRecent(){
  const wrap = $("#recentWrap"), row = $("#recentRow");
  if (!wrap || !row) return;
  wrap.hidden = !state.recent.length;
  row.innerHTML = "";
  for (const r of state.recent){
    const b = document.createElement("button");
    b.className = "sample-chip"; b.type = "button";
    b.innerHTML = `<span class="mono">${esc(r.format.toUpperCase())}</span> <span dir="auto">${esc(r.name)}</span>`;
    b.addEventListener("click", ()=>renderResult(r, false));
    row.appendChild(b);
  }
}
function goHome(){
  state.current = null;
  state.editingPanels.clear();
  resultEl().hidden = true; landingEl().hidden = false;
  window.scrollTo({top:0});
}

/* ================= wiring ================= */
if (typeof document !== "undefined") document.addEventListener("DOMContentLoaded", ()=>{
  const savedTheme = localStorage.getItem("planify-theme");
  if (savedTheme) document.documentElement.dataset.theme = savedTheme;
  else if (matchMedia("(prefers-color-scheme: dark)").matches)
    document.documentElement.dataset.theme = "dark";
  applyI18n();

  $("#fromSel").addEventListener("change", e=>{
    state.from = e.target.value;
    renderChooser();
  });
  $("#toSel").addEventListener("change", e=>{
    state.to = e.target.value;
    renderChooser();
  });

  $("#themeToggle").addEventListener("click", ()=>{
    const next = document.documentElement.dataset.theme === "dark" ? "light" : "dark";
    document.documentElement.dataset.theme = next;
    localStorage.setItem("planify-theme", next);
    if (state.current) renderResult(state.current, false);
  });
  $("#langToggle").addEventListener("click", ()=>{
    lang = lang === "en" ? "ar" : "en";
    localStorage.setItem("planify-lang", lang);
    applyI18n();
  });
  const input = $("#fileInput");
  $("#browseBtn").addEventListener("click", e=>{ e.stopPropagation(); input.click(); });
  $("#dropzone").addEventListener("click", ()=>input.click());
  $("#dropzone").addEventListener("keydown", e=>{
    if (e.key === "Enter" || e.key === " "){ e.preventDefault(); input.click(); }
  });
  input.addEventListener("change", ()=>{ handleFile(input.files[0]); input.value = ""; });

  const dialog = $("#pasteDialog");
  $("#pasteBtn").addEventListener("click", e=>{ e.stopPropagation(); dialog.showModal(); $("#pasteArea").focus(); });
  $("#pasteGo").addEventListener("click", ()=>{
    const text = $("#pasteArea").value;
    if (text.trim()) convertText(t("pastedName")+".txt", text);
  });

  $("#backBtn").addEventListener("click", goHome);
  document.addEventListener("keydown", e=>{
    if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "z" && !e.shiftKey){
      const tag = document.activeElement?.tagName;
      if (tag === "INPUT" || tag === "TEXTAREA" || tag === "SELECT") return;
      if (state.current?.undoStack?.length){ e.preventDefault(); undoEdit(); }
    }
  });
  $("#brandHome").addEventListener("click", e=>{ e.preventDefault(); goHome(); });

  let dragDepth = 0;
  const overlay = $("#dropOverlay");
  window.addEventListener("dragenter", e=>{
    e.preventDefault(); dragDepth++; overlay.hidden = false;
    $("#dropzone").classList.add("dragging");
  });
  window.addEventListener("dragleave", e=>{
    if (--dragDepth <= 0){ dragDepth = 0; overlay.hidden = true; $("#dropzone").classList.remove("dragging"); }
  });
  window.addEventListener("dragover", e=>e.preventDefault());
  window.addEventListener("drop", e=>{
    e.preventDefault(); dragDepth = 0; overlay.hidden = true;
    $("#dropzone").classList.remove("dragging");
    handleFile(e.dataTransfer.files[0]);
  });
  // deep-link sample for demos/screenshots: ?sample=sales|shop|api|catalog|config|notes|page|log|settings|toml|calendar|contacts|subtitles|notebook|har|geojson|gpx|archive|document|image|pdf &lang=ar &theme=dark &from=xml&to=table
  const params = new URLSearchParams(location.search);
  if (params.get("lang") === "ar" && lang !== "ar"){ lang = "ar"; }
  if (params.get("theme")) document.documentElement.dataset.theme = params.get("theme");
  if (FORMATS.includes(params.get("from"))) state.from = params.get("from");
  if (OUTPUTS.includes(params.get("to"))) state.to = params.get("to");
  if (params.get("lang") || params.get("from") || params.get("to")) applyI18n();
  const sample = SAMPLES.find(s=>s.id === params.get("sample"));
  if (sample){
    if (sample.binary){
      const bytes = sample.binary();
      handleBinary(sample.filename, bytes.buffer, bytes.byteLength, null);
    } else if (sample.file){
      fetch(sample.file).then(r=>r.arrayBuffer())
        .then(buf=>handlePdf(sample.filename, buf, buf.byteLength))
        .catch(()=>toast(t("pdfError")));
    } else convertText(sample.filename, sample.content);
  }
});
