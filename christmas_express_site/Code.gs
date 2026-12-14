const SHEET_NAME = "참석 신청";

function doPost(e) {
  const data = JSON.parse(e.postData.contents);
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  let sheet = ss.getSheetByName(SHEET_NAME);
  if (!sheet) {
    sheet = ss.insertSheet(SHEET_NAME);
    sheet.appendRow(["접수 시각", "이름", "성별", "나이", "초대한 사람"]);
  }
  sheet.appendRow([
    new Date(),
    data.name || "",
    data.gender || "",
    data.age || "",
    data.inviter || ""
  ]);
  return ContentService
    .createTextOutput(JSON.stringify({ok:true}))
    .setMimeType(ContentService.MimeType.JSON);
}
