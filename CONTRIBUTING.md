# Contributing to Planify

Thanks for helping make files readable.

## Ground rules

1. **Zero build step.** The app must run by opening `index.html` or serving
   the folder statically. No bundlers, no transpilers.
2. **Zero uploads.** File contents never leave the browser. No analytics,
   no beacons, no server calls with user data.
3. **Both languages.** New UI strings go into both the `en` and `ar`
   dictionaries in `assets/app.js`, and layouts must work in RTL.
4. **Both themes.** Check light and dark before submitting.

## Adding a format

1. Write a pure parser (no DOM) near the other parsers in `assets/app.js`
   and export it in the `module.exports` line so it can be unit-tested.
2. Add a renderer that fills `#statRow`, `#resultBody` and `#exportBar`.
3. Teach `detectFormat` about the extension/content.
4. Add a sample file under `samples/` and a one-click sample in the app.

## Testing

Parsers are plain functions — test them with Node:

```bash
node -e 'const p = require("./assets/app.js"); console.log(p.parseSQL("CREATE TABLE t (id INTEGER PRIMARY KEY);"))'
```

Then open the app, drop your sample, and check desktop and mobile widths,
light and dark, English and Arabic.

## License

By contributing, you agree your contributions are licensed under the
PolyForm Noncommercial License 1.0.0, the same license as the project.
