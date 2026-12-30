/**
 * AHA IFPD Panel Specs (Master) — sync script.
 * Lives in the master Google Sheet: Extensions → Apps Script. Setup steps: apps-script/specs-sync/README.md
 *
 * What it does
 *  - Every edit on "Panel Specs" is written to the "Changelog" tab (who, when, model, field, old → new).
 *  - Menu "AHA Sync → Publish changes" sends the unpublished changes to GitHub, which rebuilds the
 *    website / Telegram mini app data and the PDFs (.github/workflows/sync-specs.yml).
 *  - GitHub calls back here with the new PDFs: the matching files in Google Drive get the new content
 *    (same file, same link), the Changelog rows are marked published, and you get a Telegram message.
 *  - doGet (with the secret key) gives GitHub the sheet values.
 *
 * Script properties (Project Settings → Script properties):
 *   SYNC_SECRET       any long random text; the same value goes into the GitHub secret SYNC_SECRET
 *   GITHUB_TOKEN      fine-grained GitHub token for shamchiroqbek/ahasales with "Contents: read and write"
 *   TELEGRAM_TOKEN    your bot token from @BotFather
 *   TELEGRAM_CHAT_ID  your own chat id (send /start to the bot, then run "AHA Sync → Find my Telegram chat id")
 */
var SPECS_TAB = 'Panel Specs';
var LOG_TAB = 'Changelog';
var REPO = 'shamchiroqbek/ahasales';
var DRIVE_ROOT = '1qC14qs9jX33Yl_xONiO-Ozy3sxeVzTqL'; // "IFPD Model Lineup" folder

function prop(k) { return PropertiesService.getScriptProperties().getProperty(k) || ''; }

function onOpen() {
  SpreadsheetApp.getUi().createMenu('AHA Sync')
    .addItem('Publish changes', 'publishChanges')
    .addItem('Rebuild everything (all PDFs)', 'publishAll')
    .addSeparator()
    .addItem('Install edit logging (run once)', 'installTrigger')
    .addItem('Find my Telegram chat id', 'findChatId')
    .addItem('Send test Telegram message', 'testTelegram')
    .addToUi();
}

/** Run once: installs the trigger that records every edit (a plain onEdit cannot see who edited). */
function installTrigger() {
  ScriptApp.getProjectTriggers().forEach(function (t) { if (t.getHandlerFunction() === 'logEdit') ScriptApp.deleteTrigger(t); });
  ScriptApp.newTrigger('logEdit').forSpreadsheet(SpreadsheetApp.getActive()).onEdit().create();
  SpreadsheetApp.getUi().alert('Edit logging is on. Every change on "' + SPECS_TAB + '" now goes to the "' + LOG_TAB + '" tab.');
}

function logEdit(e) {
  var sh = e.range.getSheet();
  if (sh.getName() !== SPECS_TAB || e.range.getRow() < 3) return;
  var log = SpreadsheetApp.getActive().getSheetByName(LOG_TAB);
  var who = (e.user && e.user.getEmail()) || Session.getActiveUser().getEmail() || 'unknown';
  var head = sh.getRange(1, 1, 2, sh.getLastColumn()).getDisplayValues();
  var modelCol = head[1].indexOf('Model name') + 1;
  var groups = [], g = '';
  head[0].forEach(function (v) { if (v) g = v; groups.push(g); });
  var rows = [], now = new Date();
  var single = e.range.getNumRows() === 1 && e.range.getNumColumns() === 1;
  var vals = e.range.getDisplayValues();
  for (var r = 0; r < vals.length && rows.length < 200; r++) {
    var rowNo = e.range.getRow() + r;
    var model = sh.getRange(rowNo, modelCol).getDisplayValue();
    for (var c = 0; c < vals[r].length; c++) {
      var colNo = e.range.getColumn() + c;
      var field = groups[colNo - 1].replace(/ \(.*\)$/, '') + ' · ' + head[1][colNo - 1];
      rows.push([now, who, model, field, single ? (e.oldValue === undefined ? '' : e.oldValue) : '(pasted)', vals[r][c], 'No']);
    }
  }
  if (rows.length) log.getRange(log.getLastRow() + 1, 1, rows.length, 7).setValues(rows);
}

function publishAll() { publish_(true); }
function publishChanges() { publish_(false); }

function publish_(all) {
  var log = SpreadsheetApp.getActive().getSheetByName(LOG_TAB);
  var data = log.getDataRange().getValues();
  var models = {}, n = 0;
  for (var i = 1; i < data.length; i++) if (data[i][6] === 'No') { models[data[i][2]] = 1; n++; log.getRange(i + 1, 7).setValue('Sending…'); }
  if (!n && !all) { SpreadsheetApp.getUi().alert('Nothing to publish: no unpublished changes in the Changelog.'); return; }
  var res = UrlFetchApp.fetch('https://api.github.com/repos/' + REPO + '/dispatches', {
    method: 'post', contentType: 'application/json', muteHttpExceptions: true,
    headers: { Authorization: 'Bearer ' + prop('GITHUB_TOKEN'), Accept: 'application/vnd.github+json' },
    payload: JSON.stringify({ event_type: 'specs-updated', client_payload: { models: Object.keys(models).join(','), all: all ? '1' : '', by: Session.getActiveUser().getEmail() } })
  });
  if (res.getResponseCode() >= 300) {
    for (var j = 1; j < data.length; j++) if (data[j][6] === 'No') log.getRange(j + 1, 7).setValue('No');
    tg_('❌ Publish failed: GitHub said ' + res.getResponseCode() + '\n' + res.getContentText().slice(0, 300));
    SpreadsheetApp.getUi().alert('GitHub refused the request (' + res.getResponseCode() + '). Check GITHUB_TOKEN. Nothing was published.');
    return;
  }
  tg_('⏳ Publishing ' + (all ? 'all models' : n + ' change(s) on ' + Object.keys(models).length + ' model(s)') + '…');
  SpreadsheetApp.getActive().toast('Sent. You will get a Telegram message when the website, PDFs and Drive are updated (about 3–5 minutes).', 'AHA Sync', 10);
}

/** GitHub reads the sheet here: GET <web app URL>?key=SYNC_SECRET */
function doGet(e) {
  if (!e || !e.parameter || e.parameter.key !== prop('SYNC_SECRET')) return json_({ error: 'forbidden' });
  var sh = SpreadsheetApp.getActive().getSheetByName(SPECS_TAB);
  return json_({ values: sh.getDataRange().getDisplayValues() });
}

/** GitHub calls back here: {key, action:'pdf', name, b64}  or  {key, action:'done', ok, models, diffs, url, error} */
function doPost(e) {
  var b = JSON.parse(e.postData.contents);
  if (b.key !== prop('SYNC_SECRET')) return json_({ error: 'forbidden' });
  if (b.action === 'pdf') return json_(replaceDriveFile_(b.name, b.b64));
  if (b.action === 'done') return json_(finish_(b));
  return json_({ error: 'unknown action' });
}

function replaceDriveFile_(name, b64) {
  var blob = Utilities.newBlob(Utilities.base64Decode(b64), 'application/pdf', name);
  var ids = [];
  var it = DriveApp.searchFiles("title = '" + name.replace(/'/g, "\\'") + "' and mimeType = 'application/pdf' and trashed = false");
  while (it.hasNext()) { var f = it.next(); if (inRoot_(f)) ids.push(f.getId()); }
  ids.forEach(function (id) { Drive.Files.update({}, id, blob); });
  return { name: name, updated: ids.length };
}

function inRoot_(file) {
  var seen = 0, parents = file.getParents();
  while (parents.hasNext() && seen++ < 20) {
    var p = parents.next();
    if (p.getId() === DRIVE_ROOT) return true;
    parents = p.getParents();
  }
  return false;
}

function finish_(b) {
  var log = SpreadsheetApp.getActive().getSheetByName(LOG_TAB);
  var data = log.getDataRange().getValues();
  for (var i = 1; i < data.length; i++) if (data[i][6] === 'Sending…') log.getRange(i + 1, 7).setValue(b.ok ? 'Yes ' + Utilities.formatDate(new Date(), 'Asia/Seoul', 'yyyy-MM-dd HH:mm') : 'No');
  if (!b.ok) { tg_('❌ Publish failed at: ' + (b.error || 'unknown step') + '\nNothing in the Changelog was marked published. Details: ' + (b.url || '')); return { ok: true }; }
  var lines = (b.diffs || []).slice(0, 15).map(function (d) { return '• ' + d.model + ' — ' + d.field + ': ' + (d.from || '∅') + ' → ' + (d.to || '∅'); });
  if ((b.diffs || []).length > 15) lines.push('…and ' + (b.diffs.length - 15) + ' more');
  tg_('✅ Published' + (lines.length ? ':\n' + lines.join('\n') : ' (no spec values changed)') +
    '\n\nWebsite & mini app ✓  ·  PDFs ✓ (' + (b.pdfs || 0) + ')  ·  Drive ✓ (' + (b.drive || 0) + ' files)\n' + (b.url || ''));
  return { ok: true };
}

function tg_(text) {
  if (!prop('TELEGRAM_TOKEN') || !prop('TELEGRAM_CHAT_ID')) return;
  UrlFetchApp.fetch('https://api.telegram.org/bot' + prop('TELEGRAM_TOKEN') + '/sendMessage', {
    method: 'post', muteHttpExceptions: true,
    payload: { chat_id: prop('TELEGRAM_CHAT_ID'), text: text.slice(0, 4000), disable_web_page_preview: 'true' }
  });
}

function findChatId() {
  var r = JSON.parse(UrlFetchApp.fetch('https://api.telegram.org/bot' + prop('TELEGRAM_TOKEN') + '/getUpdates', { muteHttpExceptions: true }).getContentText());
  var ids = (r.result || []).map(function (u) { var m = u.message || u.edited_message || {}; return m.chat ? m.chat.id + ' (' + (m.chat.username || m.chat.first_name || '') + ')' : null; }).filter(String);
  SpreadsheetApp.getUi().alert(ids.length ? 'Chat ids seen by your bot:\n' + ids.join('\n') + '\n\nPut yours in the TELEGRAM_CHAT_ID script property.' : 'No messages found. Send /start to your bot in Telegram first, then run this again.');
}

function testTelegram() { tg_('👋 AHA Sync is connected. You will get publish notifications here.'); SpreadsheetApp.getActive().toast('Test message sent (if the token and chat id are right).'); }

function json_(o) { return ContentService.createTextOutput(JSON.stringify(o)).setMimeType(ContentService.MimeType.JSON); }
