/**
 * City of Wolverhampton College course completions: one record for every course, and certificate checking.
 * Used by Digital Literacy in the Age of AI (IDs CWC-DL-...) and the Professionalism Programme (IDs CWC-PP-...).
 * Paste this into Extensions > Apps Script in the "Course completions" Google Sheet,
 * then deploy it as a Web app (see README.md in this folder). Both courses use the same Web app URL.
 *
 * POST (from a course, once per learner): adds a row to the first tab.
 * GET  ?action=verify&id=CWC-XX-XXXXXX (from a course's verify.html): says whether the ID is genuine.
 *      It returns only the learner's name, course, course area, stage and completion date.
 *      Email and person code stay in the sheet. To withdraw a certificate, change its Status to "Revoked".
 *
 * The academic year runs from 1 August to 31 July, so a completion in March 2027 is in 2026-27.
 */
var HEADERS = ['Recorded at', 'Academic year', 'Course', 'Credential ID', 'Name', 'Email', 'Person code', 'Course area', 'Level',
               'Completed on', 'Final check score', 'Status', 'Starting check', 'Catch-ups shown', 'Recaps'];
var COURSES = { DL: 'Digital Literacy in the Age of AI', PP: 'Professionalism Programme' };
var ID_PATTERN = /^CWC-(DL|PP)-[A-Z2-9]{6}$/;
var COL = {};
HEADERS.forEach(function (h, i) { COL[h] = i; });

function sheet_() {
  var sh = SpreadsheetApp.getActiveSpreadsheet().getSheets()[0];   // the first tab
  if (sh.getLastRow() === 0) {
    sh.appendRow(HEADERS);
    sh.setFrozenRows(1);
    sh.getRange(1, 1, 1, HEADERS.length).setFontWeight('bold');
  } else if (sh.getLastRow() === 1) {
    sh.getRange(1, 1, 1, HEADERS.length).setValues([HEADERS]);   // headers only so far: bring them up to date
  }
  return sh;
}

function academicYear_(d) {
  var y = d.getFullYear(), start = d.getMonth() >= 7 ? y : y - 1;   // August is month 7
  return start + '-' + String(start + 1).slice(2);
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
  var ids = sh.getRange(2, COL['Credential ID'] + 1, last - 1, 1).getValues();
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
  var m = ID_PATTERN.exec(id);
  if (!m) return json_({ ok: false });
  var lock = LockService.getScriptLock();
  lock.waitLock(10000);
  try {
    var sh = sheet_();
    if (findRow_(sh, id)) return json_({ ok: true, existing: true });
    var now = new Date();
    sh.appendRow([
      now, academicYear_(now), COURSES[m[1]], id, clean_(d.name), clean_(d.email), clean_(d.personCode, 30),
      clean_(d.sector), clean_(d.level), clean_(d.completed, 10), Number(d.score) || '', 'Valid',
      clean_(d.startCheck), clean_(d.catchUps, 300), clean_(d.recaps, 5)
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
  if (String(r[COL['Status']]).toLowerCase() !== 'valid') return json_({ valid: false });
  var c = r[COL['Completed on']];
  var completed = c instanceof Date ? Utilities.formatDate(c, 'Europe/London', 'yyyy-MM-dd') : String(c);
  return json_({ valid: true, course: r[COL['Course']], name: r[COL['Name']], sector: r[COL['Course area']],
                 level: r[COL['Level']], completed: completed });
}
