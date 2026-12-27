/**
 * 웹앱 목록 — 새 앱은 여기에 한 묶음 추가하고, journal 폴더를 복사해 이름만 바꾸면 됩니다.
 *
 *   폴더 이름(= 주소 끝): {
 *     url     Apps Script 웹 앱 주소 (/exec 로 끝남, 액세스 권한 "모든 사용자")
 *     params  주소의 ?뒤 값 중 웹앱에 그대로 넘길 이름들 (선택)
 *     uid     기기 번호를 넘길 때 쓰는 저장 이름 (선택)
 *     listed  true 이면 첫 화면 목록에 보임 (선택). false 여도 이 파일은 공개되어 있음
 *   }
 */
const APPS = {
  'wlog-board': {
    title: 'wlog-board',
    desc: '게시판',
    url: 'https://script.google.com/macros/s/AKfycbwGK2RcAVpZ6g4Mdetlp-q_RFh1QRWzBHrCyve1SKYhiY3Y5jlTJ-jLx4kjbApMZSH1/exec',
    params: ['board'],
    uid: 'wlogBoardUid',
    listed: true
  },
  'journal': {
    title: '관찰·상담 일지',
    desc: '비밀번호 필요',
    url: 'https://script.google.com/macros/s/AKfycbzojsIT_ksfSyMn9Pd7lT_CoUCK9SwLpUPOvfsrydNv5ChdITZiOCafCvCPYqFkIYRb/exec',
    listed: false
  }
};
