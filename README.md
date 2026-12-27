# wlog 웹앱 분배기

Google Apps Script 웹앱들을 `https://wlog31.github.io/앱이름/` 주소로 여는 페이지입니다.

| 주소 | 앱 |
| --- | --- |
| `/wlog-board/` (`?board=보드이름`) | 게시판 |
| `/journal/` | 관찰·상담 일지 (비밀번호 필요) |

## 새 앱 추가
1. Apps Script에서 웹 앱을 배포합니다. 실행 계정은 **나**, 액세스 권한은 **모든 사용자**입니다. `doGet`에는 `.setXFrameOptionsMode(HtmlService.XFrameOptionsMode.ALLOWALL)`이 있어야 합니다.
2. `apps.js`에 앱 이름과 주소를 추가합니다.
3. `journal` 폴더를 복사해 이름을 앱 이름으로 바꾸고, 안의 `<title>`을 고칩니다.

이 저장소는 공개되어 있습니다. 개인 정보를 다루는 앱은 앱 자체에 로그인이 있어야 합니다.
이름이 같은 다른 저장소에서 GitHub Pages를 켜면 그쪽 페이지가 먼저 열리므로, 앱 이름이 겹치지 않게 하세요.
