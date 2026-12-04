/** @OnlyCurrentDoc  — limits the permission request to this one spreadsheet. */

/**
 * Receives the "Kirim pertanyaan" form on /langkah-layanan and appends a row to this spreadsheet.
 *
 * Setup (once):
 * 1. Open the spreadsheet → Extensions → Apps Script, paste this file, save.
 * 2. Deploy → New deployment → type "Web app".
 *    Execute as: Me.  Who has access: Anyone.
 * 3. Authorize, copy the Web app URL (ends in /exec) and put it in .env.local:
 *    NEXT_PUBLIC_QUESTION_ENDPOINT=https://script.google.com/macros/s/XXXX/exec
 * 4. Rebuild the site (npm run build).
 *
 * The script runs as the spreadsheet owner, so the spreadsheet itself can (and should) stay private.
 * After editing this file, use Deploy → Manage deployments → Edit → New version, or the URL keeps the old code.
 */

const SHEET_NAME = ""; // empty = first tab
const HEADERS = ["Waktu", "Nama", "Nomor yang dapat dihubungi", "Pertanyaan"];

function doPost(e) {
  const p = (e && e.parameter) || {};

  // Honeypot field: real visitors never see it.
  if (p.website) return json({ ok: true });

  const nama = clean(p.nama, 80);
  const kontak = clean(p.kontak, 20);
  const pertanyaan = clean(p.pertanyaan, 1000);
  if (!nama || !pertanyaan || !/^\+?[0-9][0-9\s-]{7,18}$/.test(kontak)) {
    return json({ ok: false, error: "invalid" });
  }

  const lock = LockService.getScriptLock();
  lock.waitLock(10000);
  try {
    const ss = SpreadsheetApp.getActiveSpreadsheet();
    const sheet = SHEET_NAME ? ss.getSheetByName(SHEET_NAME) : ss.getSheets()[0];
    if (sheet.getLastRow() === 0) sheet.appendRow(HEADERS);
    const wa = waNumber(kontak);
    sheet.appendRow([new Date(), text(nama), "", text(pertanyaan)]);
    // Clickable wa.me link (rich text, not a formula, so nothing from the visitor is evaluated).
    sheet
      .getRange(sheet.getLastRow(), 3)
      .setRichTextValue(
        SpreadsheetApp.newRichTextValue()
          .setText("wa.me/" + wa)
          .setLinkUrl("https://wa.me/" + wa)
          .build(),
      );
  } finally {
    lock.releaseLock();
  }
  return json({ ok: true });
}

// wa.me needs digits only, with country code: "0812-3456 7890" / "+62 812..." / "812..." -> "628123456789".
function waNumber(raw) {
  let digits = raw.replace(/\D/g, "");
  if (digits.startsWith("0")) digits = "62" + digits.slice(1);
  else if (digits.startsWith("8")) digits = "62" + digits;
  return digits;
}

function clean(value, max) {
  return String(value || "").trim().slice(0, max);
}

// Leading apostrophe stores the value as plain text: keeps the 0 / + of phone numbers
// and stops input like "=IMPORTXML(...)" from running as a formula.
function text(value) {
  return "'" + value;
}

function json(body) {
  return ContentService.createTextOutput(JSON.stringify(body)).setMimeType(
    ContentService.MimeType.JSON,
  );
}
