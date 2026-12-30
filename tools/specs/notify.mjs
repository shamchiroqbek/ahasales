// Last step of sync-specs.yml: sends each rebuilt PDF to the sheet's Apps Script (which replaces the
// file of the same name in Google Drive, keeping its link), then the summary for the Telegram message.
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const HERE = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(HERE, "../..");
const { HOOK, KEY, RUN_URL } = process.env;
const post = async body => {
  // Apps Script answers POSTs with a 302 to the result; follow it with a GET.
  const r = await fetch(HOOK, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ key: KEY, ...body }), redirect: "follow" });
  const t = await r.text();
  try { return JSON.parse(t); } catch { throw new Error("Apps Script replied: " + t.slice(0, 200)); }
};

if (process.argv.includes("--failed")) {
  await post({ action: "done", ok: false, error: "GitHub workflow (see link)", url: RUN_URL }).catch(e => console.error(e));
  process.exit(0);
}

const out = JSON.parse(fs.readFileSync(path.join(HERE, "out", "changed.json"), "utf8"));
let drive = 0;
for (const m of out.pdfs) {
  const b64 = fs.readFileSync(path.join(ROOT, "pdf", m + ".pdf")).toString("base64");
  const r = await post({ action: "pdf", name: m + ".pdf", b64 });
  if (r.error) throw new Error(`Drive update for ${m}: ${r.error}`);
  drive += r.updated || 0;
  console.log(`${m}.pdf → ${r.updated} Drive file(s)`);
}
await post({ action: "done", ok: true, diffs: out.diffs, pdfs: out.pdfs.length, drive, url: "https://ahasales.vercel.app" });
