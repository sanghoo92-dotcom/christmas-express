# CHRISTMAS EXPRESS 모바일 초대장

## 포함 파일
- `index.html`: 모바일 반응형 초대장
- `assets/christmas-express-poster.png`: 사용자가 제공한 공식 포스터
- `assets/church-night.png`: 사용자가 제공한 교회 사진
- `Code.gs`: 구글 스프레드시트 저장용 Apps Script

## 구글 스프레드시트 연결
1. Google Drive에서 새 Google 스프레드시트를 만듭니다.
2. 스프레드시트에서 확장 프로그램 > Apps Script를 엽니다.
3. 기본 코드를 지우고 `Code.gs` 내용을 붙여넣은 뒤 저장합니다.
4. 배포 > 새 배포 > 유형 선택(웹 앱)을 선택합니다.
5. 실행 사용자: 나, 액세스 권한: 모든 사용자로 설정하고 배포합니다.
6. 구글이 제공하는 웹 앱 URL을 복사합니다.
7. `index.html`의 `PASTE_YOUR_GOOGLE_APPS_SCRIPT_WEB_APP_URL_HERE` 부분을 해당 URL로 교체합니다.
8. 초대장 파일과 `assets` 폴더를 함께 웹 호스팅에 올리면 됩니다.

## 유의사항
- 현재 HTML은 미리보기 및 디자인용이며, Google Apps Script URL을 연결하고 웹에 배포하기 전에는 신청 내용이 저장되지 않습니다.
- 신청자 정보(이름, 성별, 나이, 초대한 사람)를 수집하므로 접근 권한을 주최 담당자에게만 제한하고, 행사 종료 후 보관 필요 여부를 검토해 주세요.
- 럭키드로우 티켓은 요청에 따라 웹에서 발급하지 않습니다. 현장에서 종이 티켓으로 배부한다는 안내만 포함했습니다.
