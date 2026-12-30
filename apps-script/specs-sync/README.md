# Master spec sheet → everything

Edit a spec in **AHA IFPD Panel Specs (Master)** (Google Drive › IFPD Model Lineup), then
**AHA Sync › Publish changes**. About 3–5 minutes later:

- the website and the Telegram mini app show the new value (`specs.js`)
- the model's spec PDF is rebuilt (`pdf/<model>.pdf`, same design as the Figma pages) and its pages in the full catalog are swapped
- the PDF of the same name in Google Drive gets the new content (same file, same link)
- the AI assistant's product list is refreshed
- you get a Telegram message listing each change (old → new)

Every edit is also written to the **Changelog** tab, with who made it and when.

Figma is not changed by this: it stays the design reference. If the page design changes in Figma,
`tools/specs/template.html` has to be updated once to match.

## One-time setup

1. **Apps Script** — in the master sheet: Extensions › Apps Script.
   - Paste `Code.gs` over the default code.
   - Project Settings › tick "Show appsscript.json", then paste `appsscript.json`.
   - Project Settings › Script properties: add `SYNC_SECRET` (any long random text), `GITHUB_TOKEN`, `TELEGRAM_TOKEN`, `TELEGRAM_CHAT_ID`.
   - Deploy › New deployment › Web app · Execute as: Me · Who has access: Anyone. Copy the URL (…/exec).
   - Reload the sheet, then AHA Sync › Install edit logging (run once) and approve the permissions.
2. **GitHub token** — github.com › Settings › Developer settings › Fine-grained tokens: repository `shamchiroqbek/ahasales`, permission **Contents: Read and write**. Put it in `GITHUB_TOKEN`.
3. **GitHub secrets** — repo › Settings › Secrets and variables › Actions: `SHEET_URL` = the …/exec URL, `SYNC_SECRET` = the same text as in step 1.
4. **Telegram** — send /start to your bot, then AHA Sync › Find my Telegram chat id, and put it in `TELEGRAM_CHAT_ID`. AHA Sync › Send test Telegram message to check.

## Notes

- Column names in row 2 and the group names in row 1 are read by the script: rename them only together with `tools/specs/sync.mjs`.
- To add a model: add a row, fill it, publish. Its card appears on the website once the model also exists in `data.js` (series, photo).
- Product photos for the PDFs: `pdfimg/` + `tools/specs/photos.json` (model → photo).
- If a publish fails, nothing is marked published and Telegram tells you which step failed.
