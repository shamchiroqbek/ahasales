// AHA quote calculator <-> "IFPD Price Calculator" sheet.
// Paste into Extensions > Apps Script, then Deploy > New deployment > Web app
// (Execute as: Me, Who has access: Anyone). Copy the /exec URL into quote.js (QUOTE_API).
// It only reads the currency rates and only appends to the Quotes tab: cost data never leaves the sheet.

function doGet(e) {
  var rows = SpreadsheetApp.getActive().getSheetByName('Settings').getRange('A6:B8').getValues();
  var rates = {};
  rows.forEach(function (r) { if (r[0] && Number(r[1])) rates[String(r[0]).trim()] = Number(r[1]); });
  return json({ rates: rates });
}

function doPost(e) {
  var body = JSON.parse(e.postData.contents || '{}');
  if (body.action !== 'save' || !Array.isArray(body.row) || body.row.length !== 24) return json({ ok: false });
  var row = body.row.map(function (v) { return typeof v === 'string' ? v.slice(0, 200).replace(/^[=+\-@]/, "'$&") : v; });
  var lock = LockService.getScriptLock(); lock.waitLock(10000);
  try { SpreadsheetApp.getActive().getSheetByName('Quotes').appendRow(row); } finally { lock.releaseLock(); }
  return json({ ok: true });
}

function json(o) { return ContentService.createTextOutput(JSON.stringify(o)).setMimeType(ContentService.MimeType.JSON); }
