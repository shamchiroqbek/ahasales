// Sheet → website sync. Run by .github/workflows/sync-specs.yml (or by hand: see README.md).
//
//   SHEET_URL=<Apps Script web app URL>?key=<secret>   (or SHEET_FILE=path/to/values.json)
//   MODELS="A,B"   optional: also rebuild these models even if unchanged;  ALL=1 rebuilds every PDF
//
// 1. Reads the "Panel Specs" tab (row 1 = group, row 2 = column name, row 3+ = one model per row).
// 2. Writes specs.js (read by the website + Telegram mini app) and specs.json (snapshot used to spot changes).
// 3. Re-renders the spec PDF of every changed model into pdf/<model>.pdf from tools/specs/template.html.
// 4. Swaps those models' pages inside catalog/AHA-IFPD-All-Models.pdf.
// 5. Writes tools/specs/out/changed.json for the next workflow steps (Drive upload + Telegram message).
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

const HERE = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(HERE, "../..");
const P = (...a) => path.join(ROOT, ...a);

// ---------- 1. read the sheet ----------
let values;
if (process.env.SHEET_FILE) values = JSON.parse(fs.readFileSync(process.env.SHEET_FILE, "utf8")).values;
else {
  const r = await fetch(process.env.SHEET_URL, { redirect: "follow" });
  const j = await r.json();
  if (!j.values) throw new Error("Sheet API error: " + JSON.stringify(j).slice(0, 300));
  values = j.values;
}
const groupRow = values[0], head = values[1];
let g = "";
const cols = head.map((h, i) => { if (groupRow[i]) g = String(groupRow[i]).trim(); return { group: g, label: String(h).trim() }; });
const col = (group, label) => cols.findIndex(c => c.group.startsWith(group) && c.label === label);
const iModel = col("MODEL", "Model name"), iDisp = col("MODEL", "Display name (PDF & site)");
const FEAT = cols.map((c, i) => [c, i]).filter(([c]) => c.group.startsWith("MAJOR FEATURES"));
const SPEC = cols.map((c, i) => [c, i]).filter(([c]) => / \(spec page\)$/.test(c.group));
const clean = v => String(v ?? "").replace(/\s*\n\s*/g, " ").trim();
const LINE = d => /^premium/i.test(d) ? "PREMIUM LINE" : /^main/i.test(d) ? "MAINSTREAM LINE" : /^entry/i.test(d) ? "ENTRY LINE" : "SPECIALIZED LINE";

const specs = {};
for (const r of values.slice(2)) {
  const m = clean(r[iModel]); if (!m) continue;
  const rec = { grade: clean(r[iDisp]), F: [], S: [] };
  for (const [c, i] of FEAT) { const v = clean(r[i]); if (v) rec.F.push([c.label, v]); }
  for (const [c, i] of SPEC) {
    const v = clean(r[i]); if (!v) continue;
    const name = c.group.replace(/ \(spec page\)$/, "");
    let s = rec.S.find(x => x[0] === name); if (!s) rec.S.push(s = [name, []]);
    s[1].push([c.label, v]);
  }
  specs[m] = rec;
}
const models = Object.keys(specs);
if (models.length < 50) throw new Error(`Only ${models.length} models read from the sheet; stopping so nothing gets wiped.`);

// ---------- 2. specs.js + change detection ----------
const snapPath = P("specs.json");
const prev = fs.existsSync(snapPath) ? JSON.parse(fs.readFileSync(snapPath, "utf8")) : {};
const forced = new Set((process.env.MODELS || "").split(",").map(s => s.trim()).filter(Boolean));
const baseline = !fs.existsSync(snapPath); // first run: only record a snapshot, rebuild nothing unless asked
const changed = models.filter(m => process.env.ALL === "1" || forced.has(m) || (!baseline && JSON.stringify(prev[m]) !== JSON.stringify(specs[m])));
const fieldDiffs = [];
for (const m of changed) {
  const flat = o => Object.fromEntries([...(o?.F || []).map(([l, v]) => ["Major features · " + l, v]), ...(o?.S || []).flatMap(([s, r]) => r.map(([l, v]) => [s + " · " + l, v]))]);
  const a = flat(prev[m]), b = flat(specs[m]);
  for (const k of new Set([...Object.keys(a), ...Object.keys(b)])) if (a[k] !== b[k]) fieldDiffs.push({ model: m, field: k, from: a[k] ?? "", to: b[k] ?? "" });
}
fs.writeFileSync(snapPath, JSON.stringify(specs, null, 0));
// specs.js is what the website / mini app load: only the card rows, to keep it small.
const siteRows = r => {
  const g = k => ((r.S.find(x => x[0] === "GENERAL") || [, []])[1].find(x => x[0] === k) || [])[1] || "";
  const num = v => String(v).match(/[\d.]+/g) || [];
  const dim = num(g("Dimensions (W×H×D)")), net = num(g("Net Weight"))[0], gross = num(g("Gross Weight"))[0];
  const pw = (g("Power Supply").match(/≤\s*([\d.]+)\s*W/) || [])[1], vesa = num(g("VESA Mount"));
  const out = r.F.slice();
  if (dim.length === 3) out.push(["Dimensions (W × H × D)", dim.join(" × ") + " mm"]);
  if (net && gross) out.push(["Weight (Net / Gross)", net + " / " + gross + " kg"]);
  if (pw) out.push(["Power Consumption", "≤ " + pw + " W"]);
  if (vesa.length === 2) out.push(["VESA", vesa.join(" × ") + " mm"]);
  return out;
};
const site = Object.fromEntries(models.map(m => [m, { g: specs[m].grade, F: siteRows(specs[m]) }]));
fs.writeFileSync(P("specs.js"), "// Generated from the 'AHA IFPD Panel Specs (Master)' Google Sheet by tools/specs/sync.mjs. Do not edit by hand.\nwindow.SPECS = " + JSON.stringify(site) + ";\n");
console.log(`${models.length} models read, ${changed.length} changed`);

// ---------- 3. PDFs ----------
const photoMap = JSON.parse(fs.readFileSync(path.join(HERE, "photos.json"), "utf8"));
const FOOTER = ["AHA Uzbekistan / aha-uz.com", "17/1, Farovon Turmush Street, Ilg'or Mahalla, Fergana City, Fergana Region, Uzbekistan /+998 50 177 3991"];
const built = [];
if (changed.length) {
  const { chromium } = await import("playwright-core");
  const browser = await chromium.launch({ executablePath: process.env.CHROME || "/usr/bin/google-chrome" });
  const page = await browser.newPage({ viewport: { width: 794, height: 1123 } });
  await page.goto(pathToFileURL(path.join(HERE, "template.html")).href);
  for (const m of changed) {
    const s = specs[m];
    const size = (s.S.find(x => x[0] === "DISPLAY")?.[1].find(x => x[0] === "Screen Size")?.[1] || "").replace(/["”\s]/g, "");
    const photo = photoMap[m] ? pathToFileURL(P("pdfimg", photoMap[m] + ".jpg")).href : "";
    const d = { model: m, line: LINE(s.grade), grade: s.grade, subtitle: `${size}-inch 4K UHD Interactive Flat Panel Display`, photo, features: s.F, sections: s.S, footer: FOOTER };
    await page.evaluate(d => window.render(d), d);
    const out = P("pdf", m + ".pdf");
    await page.pdf({ path: out, width: "794px", height: "1123px", printBackground: true, pageRanges: "1-2" });
    built.push(m);
  }
  await browser.close();
}

// ---------- 4. catalog pages ----------
const pageMap = JSON.parse(fs.readFileSync(path.join(HERE, "catalog-pages.json"), "utf8"));
const inCatalog = built.filter(m => pageMap[m]);
if (inCatalog.length) {
  const { PDFDocument } = await import("pdf-lib");
  const catPath = P("catalog", "AHA-IFPD-All-Models.pdf");
  const cat = await PDFDocument.load(fs.readFileSync(catPath));
  for (const m of inCatalog) {
    const src = await PDFDocument.load(fs.readFileSync(P("pdf", m + ".pdf")));
    const [p1, p2] = await cat.copyPages(src, [0, 1]);
    const [a, b] = pageMap[m].map(n => n - 1);
    cat.removePage(b); cat.removePage(a);
    cat.insertPage(a, p1); cat.insertPage(b, p2);
  }
  fs.writeFileSync(catPath, await cat.save());
}

// ---------- 5. hand-off ----------
fs.mkdirSync(path.join(HERE, "out"), { recursive: true });
fs.writeFileSync(path.join(HERE, "out", "changed.json"), JSON.stringify({ changed, pdfs: built, catalog: inCatalog, diffs: fieldDiffs }, null, 1));
console.log("PDFs:", built.join(", ") || "none");
