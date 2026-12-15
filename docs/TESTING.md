# Verification

- `node --check assets/js/*.js` (run separately for each JS file): passed.
- `node tests/model.test.cjs`: 40 model assertions passed across EN, PT, ES, FR, RU; demo generation passed. Node is only a development-test tool, not a runtime requirement.
- Chromium end-to-end navigation was attempted with local HTTP and file URLs. Both were blocked by the environment's managed browser policy (`ERR_BLOCKED_BY_ADMINISTRATOR`). No claim is made that browser exports or UI interactions passed end-to-end tests.

## Manual smoke-test checklist
1. Open `/en/index.html` on GitHub Pages. Create a project and enter a name; check the preview.
2. Add two offices from the library, assign overlapping dates, duplicate one and change dates. Reorder using drag handles and arrows. Create a custom section and move a field to it.
3. Add a portrait with local upload; test URL images, caption and attribution. Add an election section with percentage and votes; verify the article table and bars.
4. Add Arabic and Hebrew text; check bidirectional display. Switch languages; confirm project remains open. Reload and confirm persistence.
5. Export project JSON, import it, compare fields and images. Try an invalid JSON and a `javascript:` image URL.
6. Export HTML, Wikitext, PNG (1×/2×/4×/8× transparent), JPEG, WEBP and SVG; inspect output. Test long infoboxes and local/remote images. Test PDF via browser printing.
7. Check desktop and mobile previews, keyboard controls, and the Chrome, Firefox, Edge and Safari browsers. Check URL images with and without CORS permission.
