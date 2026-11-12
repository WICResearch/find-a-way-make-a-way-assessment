/** WV WIC Find a Way / Make a Way needs assessment (draft).
 * Bind this script to a dedicated Google Sheet using Extensions > Apps Script.
 * Deploy only after WV DOH privacy, information-security, and research approvals.
 */
const TAB = 'Needs_Assessment_Responses';
const FORM = 'find-a-way-needs-assessment';
const FIELDS = ['participation_status','familiarity','county','barriers','barriers_other','primary_barrier','primary_barrier_other','appointment_difficulty','benefit_difficulty','benefit_reasons','benefit_reasons_other','former_reason','former_reason_other','consider_return','return_support','considered_applying','not_applied_reasons','not_applied_reasons_other','explore_support','solutions','solutions_other','communications','communications_other','one_change','additional'];
function doPost(e) {
  try {
    const payload = JSON.parse(e.postData.contents || '{}');
    if (payload.form !== FORM || payload.version !== '1.0' || !payload.answers || typeof payload.answers !== 'object') throw new Error('Invalid payload');
    const a = payload.answers;
    // Anonymous survey: no name, phone, email, IP, case number, or referrer fields accepted.
    const sheet = SpreadsheetApp.getActiveSpreadsheet().getSheetByName(TAB) || SpreadsheetApp.getActiveSpreadsheet().insertSheet(TAB);
    if (sheet.getLastRow() === 0) sheet.appendRow(['submitted_at_utc','response_id',...FIELDS]);
    const id = Utilities.getUuid();
    const row = [new Date(),id,...FIELDS.map(k=>{
      let val = a[k];
      if (Array.isArray(val)) val = val.join(' | ');
      if (typeof val !== 'string') return '';
      // Limit text, and prevent spreadsheet formula injection.
      val = val.substring(0,k==='one_change'||k==='additional'?600:250);
      return /^[=+\-@\t\r]/.test(val) ? "'"+val : val;
    })];
    sheet.appendRow(row);
    return ContentService.createTextOutput(JSON.stringify({ok:true})).setMimeType(ContentService.MimeType.JSON);
  } catch(err) {
    console.error(err);
    return ContentService.createTextOutput(JSON.stringify({ok:false})).setMimeType(ContentService.MimeType.JSON);
  }
}
