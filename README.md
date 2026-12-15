# Wikibox Political & Leadership Emulator

[English](README.md) · [Português](README.pt.md) · [Español](README.es.md) · [Français](README.fr.md) · [Русский](README.ru.md)

**Powered by Patheon Team**

## Online editor

**[Launch the online editor](https://regulusanon.github.io/WikiboxPoliticalEmulator/en/)**

[English](https://regulusanon.github.io/WikiboxPoliticalEmulator/en/) · [Português](https://regulusanon.github.io/WikiboxPoliticalEmulator/pt/) · [Español](https://regulusanon.github.io/WikiboxPoliticalEmulator/es/) · [Français](https://regulusanon.github.io/WikiboxPoliticalEmulator/fr/) · [Русский](https://regulusanon.github.io/WikiboxPoliticalEmulator/ru/)


## About
A local-first static editor for political, royal, diplomatic and biographical infoboxes and complete encyclopedia-style articles. It supports real or fictional subjects without endorsing any political orientation. Not affiliated with Wikimedia.

## Getting started
1. Extract the ZIP into a folder. Open `en/index.html` (or `index.html`) in a modern browser. No runtime, package manager, account or build is needed. For consistent project storage, use a single HTTP(S) origin; browsers treat file URLs differently.
2. Enter a name and portrait under Personal details. Choose an office from Office library or add a custom office. Set start/end dates, status and related officeholders. Add more offices for concurrent, interrupted or repeated terms.
3. Click a section in the sidebar; add predefined or custom fields. Open the field's advanced settings to rename, change type, format, duplicate, hide or move it. Drag handles or arrow buttons reorder items. A parent/group label indents a section in the sidebar. Save/import individual section JSON files as reusable templates.
4. Use Appearance for colors, borders, widths, fonts and style presets. The article panel has an introduction, fiction notice, unlimited sections and an automatic table of contents. Text supports simple bold/italic markup, links, lists, quotes and pipe-separated tables. Article preview also builds an election table and vote-share bars from filled election sections.
5. Add an image by local upload, URL, paste or drop in the image editor. Add captions and license information, set dimensions and choose contain/cover. The image library allows reuse. SVG uploads are rasterized in an isolated browser image context; animated files are static in raster exports. Images supplied by URL may require permission for export.
6. Export JSON as an editable backup, or HTML, generic Wikitext, Markdown, TXT, PNG, JPEG, WEBP, SVG or print to PDF. Image exports use 1×, 2×, 4× or 8× resolution. PNG can have a transparent background. Save all projects with JSON Backup. Import project or backup JSON; invalid schema is rejected. Use Ctrl/⌘+Z, Shift+Z and S for undo, redo and save.

## Templates and files
The catalog contains 256 role names across 11 categories: heads of state, royalty, heads of government, executive, legislative, regional, party, diplomatic, activism, judiciary and political-military/religious authorities. There are also specialized field catalogs and 20 fictional demos, available from Examples and as JSON in `examples/`. `assets/js/catalog.js` and `templates/catalog.json` hold catalogs; `locales.js` holds translations; `model.js` stores/validates projects; `render.js` builds previews and exports; `app.js` implements editing. `assets/css/app.css` defines the interface. To contribute, edit the source, test all relevant language routes and submit a pull request. Keep changes dependency-free and preserve schema compatibility.

## Storage, privacy and troubleshooting
Projects are stored in IndexedDB with localStorage fallback. Clearing site data deletes them; use backups. External image URLs contact the corresponding hosts. No telemetry or account service is included. The application is not a fact checker; document real-world claims and image rights yourself. Undo is session-local (100 snapshots), not permanent revision history.

## Known limitations
The five language routes translate the main interface and common catalog items, but specialized catalog titles and some field-type labels remain in Portuguese or English. User-entered content is intentionally not translated. Grouping uses indentation, not true nested tabs. Image cropping is a cover/contain frame rather than a freeform crop tool. Article images are supported via the infobox, not an independent rich-media article editor. Wikitext uses a generic table, not automatic mapping to individual MediaWiki templates; upload local images to the wiki separately. SVG output uses HTML foreignObject, not pure vector paths; browser support and raster canvas size vary, and remote images without CORS require local upload. PDF is browser printing. Browser navigation was blocked in the development environment, so end-to-end export, cross-browser and hosted testing remain to be performed. JS syntax and model tests were run locally.

## License and credits
MIT. No runtime dependencies or bundled third-party imagery. This project is independent of Wikimedia.
