// Project briefs (all 4 services) -> Google Sheet + email alert
// Paste this into the Sheet: Extensions > Apps Script. Then Deploy > New deployment > Web app,
// Execute as: Me, Who has access: Anyone. Copy the web app URL (ends with /exec).

const ALERT_TO = "contact@mostafadeknach.com";
const SHEET_NAME = "Briefs";

const COLUMNS = [
  ["received", "Received"], ["artist", "Artist name"], ["role", "Rap or sing"], ["language", "Language"], ["country", "Country"],
  ["released", "Released before"], ["music_links", "Music links"],
  ["genre", "Genre"], ["mood", "Mood"], ["tempo", "Tempo"], ["oriental_flavour", "Oriental flavour"],
  ["ref1", "Reference 1"], ["ref1_like", "Likes in 1"], ["ref2", "Reference 2"], ["ref2_like", "Likes in 2"], ["ref3", "Reference 3"], ["ref3_like", "Likes in 3"],
  ["idea_link", "Voice note / demo"], ["idea_notes", "About the song"],
  ["project", "Release type"], ["timeline", "Timeline"], ["budget", "Budget (USD)"],
  ["email", "Email"], ["instagram", "Instagram"], ["whatsapp", "WhatsApp"], ["notes", "Anything else"],
  ["status", "Status"],
  // added Dec 2026 for the 4-service form (kept at the end so older rows stay aligned)
  ["service", "Service"], ["beat", "Beat"], ["offer", "Offer"], ["studio", "Can record in Tripoli"],
];

function doPost(e) {
  const lock = LockService.getScriptLock();
  lock.waitLock(20000);
  try {
    const d = JSON.parse(e.postData.contents);
    if (d.website) return ok_();                       // spam bot filled the hidden field
    if (!d.artist || !d.email) return ok_();
    const clip = v => String(v == null ? "" : v).slice(0, 2000);
    d.received = new Date();
    d.status = "New";

    const ss = SpreadsheetApp.getActiveSpreadsheet();
    const sh = ss.getSheetByName(SHEET_NAME) || ss.insertSheet(SHEET_NAME);
    if (sh.getLastRow() === 0) {
      sh.appendRow(COLUMNS.map(c => c[1]));
      sh.getRange(1, 1, 1, COLUMNS.length).setFontWeight("bold").setBackground("#121212").setFontColor("#DAA520");
      sh.setFrozenRows(1);
    } else if (sh.getLastColumn() < COLUMNS.length) {
      // older sheet: add the new column headers once
      const from = sh.getLastColumn() + 1;
      sh.getRange(1, from, 1, COLUMNS.length - from + 1).setValues([COLUMNS.slice(from - 1).map(c => c[1])])
        .setFontWeight("bold").setBackground("#121212").setFontColor("#DAA520");
    }
    // a leading "=" or "+" would turn text into a formula, so prefix those with an apostrophe
    sh.appendRow(COLUMNS.map(([k]) => {
      const v = k === "received" ? d.received : clip(d[k]);
      return typeof v === "string" && /^[=+\-@]/.test(v) ? "'" + v : v;
    }));

    const rows = COLUMNS.filter(([k]) => k !== "status" && k !== "received" && d[k])
      .map(([k, label]) => `<tr><td style="padding:6px 14px 6px 0;color:#666;vertical-align:top;white-space:nowrap">${label}</td><td style="padding:6px 0">${esc_(clip(d[k])).replace(/\n/g, "<br>")}</td></tr>`).join("");
    MailApp.sendEmail({
      to: ALERT_TO,
      replyTo: d.email,
      subject: `New brief: ${clip(d.artist)} · ${clip(d.budget)}`,
      htmlBody: `<div style="font-family:Arial,sans-serif;font-size:14px;color:#121212">
        <p style="font-size:16px"><b>${esc_(clip(d.artist))}</b> sent a ${esc_(clip(d.service || "project"))} brief.</p>
        <table style="border-collapse:collapse">${rows}</table>
        <p style="color:#666;margin-top:18px">Reply to this email to answer them directly. All briefs: ${ss.getUrl()}</p></div>`,
    });
    return ok_();
  } finally {
    lock.releaseLock();
  }
}

function doGet() { return ContentService.createTextOutput("Beat brief inbox is running."); }
function ok_() { return ContentService.createTextOutput(JSON.stringify({ok: true})).setMimeType(ContentService.MimeType.JSON); }
function esc_(s) { return s.replace(/[&<>"]/g, c => ({"&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;"}[c])); }
