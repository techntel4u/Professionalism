/**
 * City of Wolverhampton College course completions: one record for every course, and certificate checking.
 * Used by Digital Literacy in the Age of AI (IDs CWC-DL-...) and the Professionalism Programme (IDs CWC-PP-...).
 * Paste this into Extensions > Apps Script in the "Course completions" Google Sheet,
 * then deploy it as a Web app (see README.md in this folder). Both courses use the same Web app URL.
 *
 * Deploy it with Execute as: Me, and Who has access: Anyone within City of Wolverhampton College.
 * The courses open it as a page in a new tab (not in the background), so it works for anyone signed in to
 * a college Google account.
 *
 * POST (the "Save to my college record" button on a certificate): adds a row to the first tab and shows a page.
 *      The Email column is the college account Google says is signed in, so it can't be faked.
 * GET  ?action=verify&id=CWC-XX-XXXXXX (from a course's verify.html): shows a page saying whether the ID is genuine,
 *      with only the learner's name, course, course area, stage and completion date.
 *      Email and person code stay in the sheet. To withdraw a certificate, change its Status to "Revoked".
 *
 * PROGRESS (added December 2026): the courses also keep each learner's progress here, so they can carry on from any
 * computer. The course talks to this script through a hidden frame and gets a short message back.
 * POST {action:'progress', course, ref, data}: saves where the signed-in learner is now, in a separate
 *      "Course progress" spreadsheet. One row per learner per course, overwritten each time; earlier saves aren't kept.
 * GET  ?action=load&course=DL&ref=...: sends back the signed-in learner's own row. Nobody can load anyone else's.
 * POST {action:'record', embed:true, ref}: the same as the button, but answers with a message instead of a page,
 *      so the certificate is saved without the learner having to press anything.
 * After changing this file: Deploy > Manage deployments > Edit (pencil) > Version: New version > Deploy.
 * The web app URL stays the same.
 *
 * The academic year runs from 1 August to 31 July, so a completion in March 2027 is in 2026-27.
 */
var HEADERS = ['Recorded at', 'Academic year', 'Course', 'Credential ID', 'Name', 'Email', 'Person code', 'Course area', 'Level',
               'Completed on', 'Final check score', 'Status', 'Starting check', 'Catch-ups shown', 'Recaps',
               'CORE commitment 1', 'CORE commitment 2', 'CORE commitment 3'];   // add new columns at the end only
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
  } else {
    if (sh.getMaxColumns() < HEADERS.length) sh.insertColumnsAfter(sh.getMaxColumns(), HEADERS.length - sh.getMaxColumns());
    var top = sh.getRange(1, 1, 1, HEADERS.length);
    if (sh.getLastRow() === 1 || top.getValues()[0][HEADERS.length - 1] === '') {
      top.setValues([HEADERS]).setFontWeight('bold');   // bring the headings up to date when columns are added
    }
  }
  return sh;
}

function academicYear_(d) {
  var ym = Utilities.formatDate(d, 'Europe/London', 'yyyy-MM').split('-');   // UK time, whatever the script's own time zone
  var y = Number(ym[0]), start = Number(ym[1]) >= 8 ? y : y - 1;
  return start + '-' + String(start + 1).slice(2);
}

function clean_(v, max) {
  v = String(v == null ? '' : v).replace(/[\r\n\t]+/g, ' ').trim();
  if (/^[=+\-@]/.test(v)) v = "'" + v;   // stop text being read as a spreadsheet formula
  return v.slice(0, max || 120);
}

/* The three CORE commitments chosen in the Professionalism Programme. Blank for other courses. */
function commitments_(d) {
  var c = Array.isArray(d.commitments) ? d.commitments : [];
  return [0, 1, 2].map(function (i) { return clean_(c[i], 150); });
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

function esc_(s) {
  return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
    return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
  });
}

/* A simple page in the college colours that works on a phone. kind is good, bad or info. */
function page_(title, kind, bodyHtml) {
  var colour = { good: '#0e7c3a', bad: '#b3261e', info: '#0b2340' }[kind] || '#0b2340';
  var html = '<!DOCTYPE html><html lang="en-GB"><head><meta charset="utf-8"><title>' + esc_(title) + '</title>'
    + '<style>body{font-family:system-ui,-apple-system,"Segoe UI",Roboto,Arial,sans-serif;margin:0;background:#f4f6f9;color:#1b1b1b;line-height:1.5}'
    + '.bar{background:#0b2340;color:#fff;padding:14px 20px;font-weight:600}'
    + '.card{background:#fff;max-width:560px;margin:24px auto;padding:24px;border-radius:12px;border-top:6px solid ' + colour + ';box-shadow:0 2px 10px rgba(0,0,0,.08)}'
    + 'h1{font-size:1.4rem;margin:0 0 12px;color:' + colour + '}p{margin:0 0 12px}.muted{color:#555;font-size:.9rem}</style></head><body>'
    + '<div class="bar">City of Wolverhampton College</div><div class="card"><h1>' + esc_(title) + '</h1>' + bodyHtml + '</div></body></html>';
  return HtmlService.createHtmlOutput(html).setTitle(title)
    .addMetaTag('viewport', 'width=device-width, initial-scale=1');
}

/* A tiny page that sends a message to the course page that opened it in a hidden frame. */
function message_(obj) {
  var json = JSON.stringify(obj).replace(/</g, '\\u003c');
  return HtmlService.createHtmlOutput('<script>try{window.top.postMessage(' + json + ',"*")}catch(e){}</script>')
    .setXFrameOptionsMode(HtmlService.XFrameOptionsMode.ALLOWALL);
}

/* Progress: ONE row per learner per course, holding only where they are now. Each save overwrites it.
   It lives in its own spreadsheet, "Course progress", which the script makes the first time it's needed,
   so the Course completions sheet stays small and quick to open. */
var PROGRESS_HEADERS = ['Email', 'Course', 'Updated', 'Stage', 'Data 1', 'Data 2', 'Data 3', 'Data 4'];
var CHUNK = 45000;   // a cell holds up to 50,000 characters

function progressSheet_() {
  var props = PropertiesService.getScriptProperties(), id = props.getProperty('PROGRESS_ID'), ss = null;
  if (id) { try { ss = SpreadsheetApp.openById(id); } catch (err) { ss = null; } }
  if (!ss) {
    ss = SpreadsheetApp.create('Course progress (saved by the courses)');
    props.setProperty('PROGRESS_ID', ss.getId());
    var first = ss.getSheets()[0];
    first.setName('Progress');
    first.appendRow(PROGRESS_HEADERS);
    first.setFrozenRows(1);
    first.getRange(1, 1, 1, PROGRESS_HEADERS.length).setFontWeight('bold');
  }
  return ss.getSheetByName('Progress') || ss.getSheets()[0];
}

/* The row for this learner and course, or 0. TextFinder is fast even with thousands of rows. */
function progressRow_(sh, email, course) {
  var found = sh.getRange('A:A').createTextFinder(email).matchEntireCell(true).matchCase(false).findAll();
  for (var i = 0; i < found.length; i++) {
    var r = found[i].getRow();
    if (r > 1 && sh.getRange(r, 2).getValue() === course) return r;
  }
  return 0;
}

function signedIn_() {
  try { return String(Session.getActiveUser().getEmail() || '').toLowerCase(); } catch (err) { return ''; }
}

function saveProgress_(d) {
  var email = signedIn_(), course = /^(DL|PP)$/.test(d.course) ? d.course : '';
  if (!email || !course || !d.data) return message_({ cwc: 'saved', ref: d.ref, error: 'nosignin' });
  var text = JSON.stringify(d.data);
  if (text.length > CHUNK * 4) return message_({ cwc: 'saved', ref: d.ref, error: 'toobig' });
  var parts = [0, 1, 2, 3].map(function (i) { var p = text.slice(i * CHUNK, (i + 1) * CHUNK); return p ? "'" + p : ''; });
  var stage = String(d.data.level || '').replace(/[^a-z0-9]/gi, '').slice(0, 10);
  var values = [email, course, new Date(), stage].concat(parts);
  var sh = progressSheet_(), row = progressRow_(sh, email, course);
  if (!row) {
    /* Only adding a new learner needs the lock, so two first saves can't make two rows. */
    var lock = LockService.getScriptLock();
    if (!lock.tryLock(8000)) return message_({ cwc: 'saved', ref: d.ref, error: 'busy' });
    try {
      row = progressRow_(sh, email, course);
      if (!row) { sh.appendRow(values); return message_({ cwc: 'saved', ref: d.ref }); }
    } finally { lock.releaseLock(); }
  }
  sh.getRange(row, 1, 1, values.length).setValues([values]);
  return message_({ cwc: 'saved', ref: d.ref });
}

function loadProgress_(p) {
  var email = signedIn_(), course = /^(DL|PP)$/.test(p.course) ? p.course : '';
  if (!email || !course) return message_({ cwc: 'progress', ref: p.ref, error: 'nosignin' });
  var sh = progressSheet_(), row = progressRow_(sh, email, course), data = null;
  if (row) {
    var r = sh.getRange(row, 1, 1, PROGRESS_HEADERS.length).getValues()[0];
    data = [r[4], r[5], r[6], r[7]].map(function (x) { return String(x || ''); }).join('');   // Sheets drops the leading '
  }
  return message_({ cwc: 'progress', ref: p.ref, data: data });
}

/* Optional tidy-up: removes progress rows not updated for a year. Run it by hand, or add a monthly trigger
   (Triggers > Add trigger > removeOldProgress > Time-driven > Month timer). */
function removeOldProgress() {
  var sh = progressSheet_(), last = sh.getLastRow(); if (last < 2) return;
  var cutoff = new Date(Date.now() - 365 * 24 * 3600 * 1000);
  var dates = sh.getRange(2, 3, last - 1, 1).getValues();
  for (var i = dates.length - 1; i >= 0; i--) { if (dates[i][0] instanceof Date && dates[i][0] < cutoff) sh.deleteRow(i + 2); }
}

function now_() {
  return Utilities.formatDate(new Date(), 'Europe/London', "d MMMM yyyy 'at' HH:mm");
}

function doPost(e) {
  var d;
  try {
    var raw = (e && e.parameter && e.parameter.data) || (e && e.postData && e.postData.contents) || '';
    d = JSON.parse(raw);
  } catch (err) { d = null; }
  if (d && d.action === 'progress') return saveProgress_(d);
  var m = d && ID_PATTERN.exec(String(d.id || '').toUpperCase());
  if (d && d.embed && (d.action !== 'record' || !m)) return message_({ cwc: 'recorded', ref: d.ref, error: 'bad' });
  if (!d || d.action !== 'record' || !m) {
    return page_('Something went wrong', 'bad', '<p>We couldn\'t read your certificate details. Go back to the course and press <b>Save to my college record</b> again.</p>');
  }
  var id = m[0];
  var signedIn = '';
  try { signedIn = Session.getActiveUser().getEmail(); } catch (err) { signedIn = ''; }
  var lock = LockService.getScriptLock();
  lock.waitLock(10000);
  try {
    var sh = sheet_();
    var row = findRow_(sh, id), chosen = commitments_(d);
    if (row) {
      // Saved again: update the commitments, but only for the learner whose record it is.
      var owner = String(sh.getRange(row, COL['Email'] + 1).getValue()).toLowerCase();
      if (chosen[0] && signedIn && owner === signedIn.toLowerCase()) {
        sh.getRange(row, COL['CORE commitment 1'] + 1, 1, 3).setValues([chosen]);
      }
    } else {
      var now = new Date();
      sh.appendRow([
        now, academicYear_(now), COURSES[m[1]], id, clean_(d.name), clean_(signedIn || d.email), clean_(d.personCode, 30),
        clean_(d.sector), clean_(d.level), clean_(d.completed, 10), Number(d.score) || '', 'Valid',
        clean_(d.startCheck), clean_(d.catchUps, 300), clean_(d.recaps, 5)
      ].concat(chosen));
    }
  } finally {
    lock.releaseLock();
  }
  if (d.embed) return message_({ cwc: 'recorded', ref: d.ref, id: id });
  return page_('Saved to your college record', 'good',
    '<p>Well done, ' + esc_(d.name) + '. Your certificate for <b>' + esc_(COURSES[m[1]]) + '</b>'
    + (d.level ? ' (' + esc_(d.level) + ')' : '') + ' is saved.</p>'
    + '<p>Your credential ID is <b>' + esc_(id) + '</b>.</p>'
    + '<p class="muted">You can close this tab and go back to the course.</p>');
}

function doGet(e) {
  var p = (e && e.parameter) || {};
  if (p.action === 'load') return loadProgress_(p);
  if (p.action !== 'verify') {
    return page_('Go back to the course', 'info',
      '<p>If you were saving your certificate, you had to sign in first, so the details were lost on the way.</p>'
      + '<p>Go back to the course and press <b>Save to my college record</b> again. It will work now you\'re signed in.</p>');
  }
  var id = String(p.id || '').toUpperCase().trim();
  var row = ID_PATTERN.test(id) ? findRow_(sheet_(), id) : null;
  var r = row ? sheet_().getRange(row, 1, 1, HEADERS.length).getValues()[0] : null;
  if (!r || String(r[COL['Status']]).toLowerCase() !== 'valid') {
    return page_('Not found', 'bad', '<p>We couldn\'t find credential ID <b>' + esc_(id || '(none)') + '</b>.</p>'
      + '<p>Check it has been typed correctly, or contact the college.</p><p class="muted">Checked on ' + now_() + '.</p>');
  }
  var c = r[COL['Completed on']];
  var completed = c instanceof Date ? Utilities.formatDate(c, 'Europe/London', 'd MMMM yyyy')
    : (/^\d{4}-\d{2}-\d{2}$/.test(String(c)) ? Utilities.formatDate(new Date(String(c) + 'T12:00:00'), 'Europe/London', 'd MMMM yyyy') : String(c));
  return page_('Genuine certificate', 'good',
    '<p><b>' + esc_(r[COL['Name']]) + '</b> completed <b>' + esc_(r[COL['Course']]) + '</b> at City of Wolverhampton College'
    + (r[COL['Level']] ? ' (' + esc_(r[COL['Level']]) + ')' : '') + (r[COL['Course area']] ? ', in ' + esc_(r[COL['Course area']]) : '')
    + ', on ' + esc_(completed) + '.</p>'
    + '<p class="muted">Credential ID ' + esc_(id) + '. Checked on ' + now_() + ' from the college\'s own records.</p>');
}
