// Cổng chặn nội dung edulabvn: chưa đăng nhập / chờ duyệt / hết hạn gói
// -> chuyển về dang-nhap.html. Chỉ hoạt động khi AUTH_CONFIG.enabled = true.
(function () {
  var page = location.pathname.split('/').pop() || 'index.html';
  if (page === 'dang-nhap.html' || page === 'quan-tri.html') return;
  function load(src) {
    return new Promise(function (res, rej) {
      var s = document.createElement('script'); s.src = src; s.onload = res; s.onerror = rej;
      document.head.appendChild(s);
    });
  }
  // Che nội dung trong lúc kiểm tra để tránh lộ bài trước khi chặn
  var veil = document.createElement('div');
  veil.id = 'auth-veil';
  veil.style.cssText = 'position:fixed;inset:0;background:linear-gradient(160deg,#e0f2fe,#ccfbf1);z-index:99999;display:flex;align-items:center;justify-content:center;font:700 18px system-ui;color:#075985;text-align:center;padding:20px';
  veil.textContent = '🎓 Bài Giảng Tương Tác — đang kiểm tra đăng nhập…';
  function showVeil() { if (document.body && !veil.parentNode) document.body.appendChild(veil); }
  if (document.body) showVeil(); else document.addEventListener('DOMContentLoaded', showVeil);

  load('auth-config.js').then(function () {
    if (!window.AUTH_CONFIG || !window.AUTH_CONFIG.enabled) { veil.remove(); return null; }
    return load('auth-logic.js')
      .then(function () { return load('https://www.gstatic.com/firebasejs/10.14.1/firebase-app-compat.js'); })
      .then(function () { return load('https://www.gstatic.com/firebasejs/10.14.1/firebase-auth-compat.js'); })
      .then(function () { return load('https://www.gstatic.com/firebasejs/10.14.1/firebase-firestore-compat.js'); })
      .then(function () {
        firebase.initializeApp(window.AUTH_CONFIG.firebaseConfig);
        return new Promise(function (resolve) {
          firebase.auth().onAuthStateChanged(function (u) { resolve(u); });
        });
      })
      .then(function (u) {
        if (!u) throw { reason: 'chua-dang-nhap' };
        return firebase.firestore().collection('users').doc(u.uid).get()
          .then(function (snap) {
            var data = snap.exists ? snap.data() : null;
            var d = window.AUTH_LOGIC.decideAccess(data, page, Date.now());
            if (!d.allow) throw { reason: d.reason };
            veil.remove();
            // Thanh tài khoản nhỏ góc phải: tên + gói + đăng xuất
            var bar = document.createElement('div');
            bar.style.cssText = 'position:fixed;top:10px;right:10px;z-index:99998;max-width:calc(100vw - 20px);background:rgba(255,255,255,.94);border:2px solid #14b8a6;border-radius:999px;padding:7px 14px;font:600 14px system-ui;color:#075e75;box-shadow:0 8px 22px rgba(3,105,161,.20);backdrop-filter:blur(6px)';
            var planTxt = d.effectivePlan === 'paid' ? 'Gói trả phí' : d.effectivePlan === 'trial' ? 'Dùng thử full' : 'Gói miễn phí';
            bar.innerHTML = '';
            var span = document.createElement('span');
            span.textContent = (data.name || data.email || '') + ' · ' + planTxt + ' · ';
            var out = document.createElement('a');
            out.href = '#'; out.textContent = 'Đăng xuất';
            out.onclick = function (e) { e.preventDefault(); firebase.auth().signOut().then(function () { location.href = 'dang-nhap.html'; }); };
            bar.appendChild(span); bar.appendChild(out);
            document.body.appendChild(bar);
          });
      });
  }).catch(function (e) {
    var reason = (e && e.reason) || 'loi';
    location.replace('dang-nhap.html?next=' + encodeURIComponent(page) + '&ly-do=' + encodeURIComponent(reason));
  });
})();
