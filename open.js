/** 폴더 이름에 맞는 웹앱을 이 페이지 안에 띄웁니다. */
(() => {
  const name = location.pathname.split('/').filter(p => p && !p.endsWith('.html')).pop();
  const app = Object.hasOwn(APPS, name || '') ? APPS[name] : null;
  if (!app) {
    document.body.textContent = '등록되지 않은 앱입니다.';
    return;
  }
  document.title = app.title;

  const q = new URLSearchParams(), from = new URLSearchParams(location.search);
  for (const p of app.params || []) if (from.get(p)) q.set(p, from.get(p));

  // 기기 번호: 좋아요를 기기마다 한 번만 누르게 하는 무작위 번호(개인 정보 아님)
  if (app.uid) {
    try {
      let uid = localStorage.getItem(app.uid) || '';
      if (!/^[a-z0-9]{8,40}$/i.test(uid)) {
        uid = Array.from(crypto.getRandomValues(new Uint8Array(12)), b => b.toString(16).padStart(2, '0')).join('');
        localStorage.setItem(app.uid, uid);
      }
      q.set('uid', uid);
    } catch (e) { /* 저장소를 쓸 수 없으면 번호 없이 엽니다. */ }
  }

  // credentialless: 구글 로그인 정보(쿠키)를 보내지 않고 불러온다. 구글 계정이 여러 개 로그인되어 있으면
  // Apps Script 웹 앱이 "현재 파일을 열 수 없습니다"로 막히는 문제를 피한다.
  const f = document.createElement('iframe');
  f.title = app.title;
  f.allow = 'clipboard-write';
  f.setAttribute('credentialless', '');
  f.src = app.url + (q.toString() ? '?' + q : '');
  document.body.append(f);
})();
