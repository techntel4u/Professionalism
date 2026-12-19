/**
 * Professionalism Programme: completion record and certificate checking.
 * Paste this into Extensions > Apps Script in the "Professionalism Programme completions" Google Sheet,
 * then deploy it as a Web app (see README.md in this folder).
 *
 * POST (from the course, once per learner): adds a row to the first tab.
 * GET  ?action=verify&id=CWC-PP-XXXXXX (from verify.html): says whether the ID is genuine.
 *      It returns only the learner's name, course area and completion date. Email and person code
 *      stay in the sheet. To withdraw a certificate, change its Status to "Revoked".
 */
var HEADERS = ['Recorded at', 'Credential ID', 'Name', 'Email', 'Person code', 'Course area', 'Level', 'Completed on', 'Final check score', 'Status'];
var ID_PATTERN = /^CWC-PP-[A-Z2-9]{6}$/;

function sheet_() {
  var sh = SpreadsheetApp.getActiveSpreadsheet().getSheets()[0];   // the first tab
  if (sh.getLastRow() === 0) sh.appendRow(HEADERS);
  return sh;
}

function json_(obj) {
  return ContentService.createTextOutput(JSON.stringify(obj)).setMimeType(ContentService.MimeType.JSON);
}

function clean_(v, max) {
  v = String(v == null ? '' : v).replace(/[\r\n\t]+/g, ' ').trim();
  if (/^[=+\-@]/.test(v)) v = "'" + v;   // stop text being read as a spreadsheet formula
  return v.slice(0, max || 120);
}

function findRow_(sh, id) {
  var last = sh.getLastRow();
  if (last < 2) return null;
  var ids = sh.getRange(2, 2, last - 1, 1).getValues();
  for (var i = 0; i < ids.length; i++) {
    if (String(ids[i][0]).toUpperCase() === id) return i + 2;
  }
  return null;
}

function doPost(e) {
  var d;
  try { d = JSON.parse(e.postData.contents); } catch (err) { return json_({ ok: false }); }
  if (!d || d.action !== 'record') return json_({ ok: false });
  var id = String(d.id || '').toUpperCase();
  if (!ID_PATTERN.test(id)) return json_({ ok: false });
  var lock = LockService.getScriptLock();
  lock.waitLock(10000);
  try {
    var sh = sheet_();
    if (findRow_(sh, id)) return json_({ ok: true, existing: true });
    sh.appendRow([
      new Date(), id, clean_(d.name), clean_(d.email), clean_(d.personCode, 30), clean_(d.sector), clean_(d.level),
      clean_(d.completed, 10), Number(d.score) || '', 'Valid'
    ]);
    return json_({ ok: true });
  } finally {
    lock.releaseLock();
  }
}

function doGet(e) {
  var p = (e && e.parameter) || {};
  if (p.action !== 'verify') return json_({ ok: true });
  var id = String(p.id || '').toUpperCase().trim();
  if (!ID_PATTERN.test(id)) return json_({ valid: false });
  var sh = sheet_(), row = findRow_(sh, id);
  if (!row) return json_({ valid: false });
  var r = sh.getRange(row, 1, 1, HEADERS.length).getValues()[0];
  if (String(r[9]).toLowerCase() !== 'valid') return json_({ valid: false });
  var completed = r[7] instanceof Date ? Utilities.formatDate(r[7], 'Europe/London', 'yyyy-MM-dd') : String(r[7]);
  return json_({ valid: true, name: r[2], sector: r[5], completed: completed });
}
