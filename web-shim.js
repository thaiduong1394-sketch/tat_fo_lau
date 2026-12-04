/* Tát Fờ Lâu – bản website: đăng nhập (Gmail / email + mật khẩu) và dữ liệu dùng chung qua Firebase.
   File này thay cho phần "Claude" của bản chạy trong Claude: cung cấp window.claude.use('db' | 'user' | 'downloads'). */
(function () {
  const $ = id => document.getElementById(id);
  const esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const COLORS = ['#2563ff', '#16a34a', '#ea580c', '#7c3aed', '#db2777', '#0891b2', '#ca8a04', '#dc2626', '#0d9488', '#4f46e5'];
  const colorOf = id => { let h = 0; for (const c of String(id)) h = (h * 31 + c.charCodeAt(0)) >>> 0; return COLORS[h % COLORS.length] };
  const avSvg = (n, c) => 'data:image/svg+xml,' + encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="64" height="64"><rect width="64" height="64" rx="32" fill="${c}"/><text x="32" y="41" font-family="Arial,sans-serif" font-size="26" font-weight="700" fill="#fff" text-anchor="middle">${esc((String(n || '?').trim().split(/\s+/).pop() || '?')[0].toUpperCase())}</text></svg>`);
  const clean = d => JSON.parse(JSON.stringify(d === undefined ? null : d));

  const ERR = {
    'auth/invalid-credential': 'Sai email hoặc mật khẩu.', 'auth/wrong-password': 'Sai email hoặc mật khẩu.', 'auth/user-not-found': 'Chưa có tài khoản với email này – chọn “Tạo tài khoản”.',
    'auth/invalid-email': 'Email không hợp lệ.', 'auth/email-already-in-use': 'Email này đã có tài khoản – chọn “Đăng nhập”.', 'auth/weak-password': 'Mật khẩu cần ít nhất 6 ký tự.',
    'auth/popup-closed-by-user': 'Bạn đã đóng cửa sổ đăng nhập Google.', 'auth/cancelled-popup-request': 'Bạn đã đóng cửa sổ đăng nhập Google.',
    'auth/network-request-failed': 'Không có mạng – kiểm tra kết nối rồi thử lại.', 'auth/too-many-requests': 'Thử quá nhiều lần – đợi vài phút rồi thử lại.',
    'auth/unauthorized-domain': 'Tên miền website chưa được cho phép trong Firebase (Authentication → Settings → Authorized domains).',
    'auth/operation-not-allowed': 'Cách đăng nhập này chưa được bật trong Firebase (Authentication → Sign-in method).',
    'auth/missing-password': 'Hãy nhập mật khẩu.'
  };
  const errMsg = e => ERR[e && e.code] || ('Không đăng nhập được' + (e && e.message ? ': ' + e.message : '.'));

  function gate(html) { const g = $('gate'); g.hidden = false; $('gcard').innerHTML = html }

  /* ---------- chưa cấu hình Firebase ---------- */
  const cfg = window.FIREBASE_CONFIG;
  document.addEventListener('DOMContentLoaded', () => {
    if (!window.firebase) { gate('<img class="glogo" src="icon-192.png" alt=""><h1>Không tải được Firebase</h1><p>Kiểm tra kết nối mạng rồi tải lại trang.</p>'); return }
    if (!cfg || !cfg.apiKey || /DÁN|PASTE/i.test(cfg.apiKey)) {
      gate(`<img class="glogo" src="icon-192.png" alt=""><h1>Chưa cấu hình</h1><div class="gsetup"><p>Website cần được nối với một project Firebase (miễn phí). Làm một lần theo file <code>README.md</code> trong repo, sau đó dán cấu hình vào <code>firebase-config.js</code>.</p></div>`);
      return
    }
    start()
  });

  function start() {
    firebase.initializeApp(cfg);
    const auth = firebase.auth(), fs = firebase.firestore();
    try { fs.settings({ ignoreUndefinedProperties: true, merge: true }) } catch (e) { }
    window.__webSignOut = () => auth.signOut().then(() => location.reload());
    auth.getRedirectResult().catch(e => showLogin(errMsg(e)));
    let started = false;
    auth.onAuthStateChanged(u => {
      if (!u) { if (started) { location.reload(); return } showLogin(); return }
      if (started) return; started = true;
      gate('<div class="gspin"></div><p style="text-align:center">Đang mở bảng việc…</p><button class="glink" onclick="window.__webSignOut&&window.__webSignOut()" style="margin:6px auto 0;display:block">Đăng xuất, dùng tài khoản khác</button>');
      boot(u, fs).catch(e => gate(`<img class="glogo" src="icon-192.png" alt=""><h1>Lỗi kết nối dữ liệu</h1><p>${esc(e && e.message || e)}</p><button class="gbtn" onclick="location.reload()">Thử lại</button><button class="glink" onclick="window.__webSignOut&&window.__webSignOut()" style="margin:8px auto 0;display:block">Đăng xuất, dùng tài khoản khác</button>`))
    })

    /* ---------- màn hình đăng nhập ---------- */
    let mode = 'in';
    function showLogin(err, ok) {
      gate(`<img class="glogo" src="icon-192.png" alt=""><div><h1>Tát Fờ Lâu</h1><p>Đăng nhập để cùng cả nhóm xem và cập nhật việc.</p></div>
      <button class="gbtn" id="gG" type="button"><svg width="20" height="20" viewBox="0 0 48 48"><path fill="#FFC107" d="M43.6 20.5H42V20H24v8h11.3C33.7 32.7 29.2 36 24 36c-6.6 0-12-5.4-12-12s5.4-12 12-12c3.1 0 5.8 1.2 7.9 3l5.7-5.7C34 6.1 29.3 4 24 4 12.9 4 4 12.9 4 24s8.9 20 20 20 20-8.9 20-20c0-1.3-.1-2.4-.4-3.5z"/><path fill="#FF3D00" d="M6.3 14.7l6.6 4.8C14.7 15.1 19 12 24 12c3.1 0 5.8 1.2 7.9 3l5.7-5.7C34 6.1 29.3 4 24 4 16.3 4 9.7 8.3 6.3 14.7z"/><path fill="#4CAF50" d="M24 44c5.2 0 9.9-2 13.4-5.2l-6.2-5.2C29.2 35.1 26.7 36 24 36c-5.2 0-9.6-3.3-11.3-7.9l-6.5 5C9.5 39.6 16.2 44 24 44z"/><path fill="#1976D2" d="M43.6 20.5H42V20H24v8h11.3c-.8 2.2-2.2 4.2-4.1 5.6l6.2 5.2C37 39.2 44 34 44 24c0-1.3-.1-2.4-.4-3.5z"/></svg>Đăng nhập bằng Gmail</button>
      <div class="gor">hoặc dùng email + mật khẩu</div>
      <div class="gtabs"><button type="button" data-m="in" aria-pressed="${mode === 'in'}">Đăng nhập</button><button type="button" data-m="up" aria-pressed="${mode === 'up'}">Tạo tài khoản</button></div>
      <form id="gF" style="display:grid;gap:10px" novalidate>
        ${mode === 'up' ? '<input class="gf" id="gN" placeholder="Tên hiển thị (VD: Thái Dương)" autocomplete="name" required>' : ''}
        <input class="gf" id="gE" type="email" placeholder="Email" autocomplete="email" required>
        <input class="gf" id="gP" type="password" placeholder="Mật khẩu${mode === 'up' ? ' (ít nhất 6 ký tự)' : ''}" autocomplete="${mode === 'up' ? 'new-password' : 'current-password'}" required>
        ${err ? `<div class="gerr">${esc(err)}</div>` : ''}${ok ? `<div class="gok">${esc(ok)}</div>` : ''}
        <button class="gbtn pri" id="gS">${mode === 'up' ? 'Tạo tài khoản' : 'Đăng nhập'}</button>
      </form>
      ${mode === 'in' ? '<button class="glink" id="gR" type="button">Quên mật khẩu?</button>' : ''}<p style="font-size:11.5px;color:#94a3b8;text-align:center">Phiên bản ${esc(window.APP_VERSION || '')}</p>`);
      $('gG').onclick = async () => {
        const p = new firebase.auth.GoogleAuthProvider(); p.setCustomParameters({ prompt: 'select_account' });
        try { await auth.signInWithPopup(p) } catch (e) {
          if (e && (e.code === 'auth/popup-blocked' || e.code === 'auth/operation-not-supported-in-this-environment')) return auth.signInWithRedirect(p);
          showLogin(errMsg(e))
        }
      };
      document.querySelectorAll('[data-m]').forEach(b => b.onclick = () => { mode = b.dataset.m; showLogin() });
      $('gF').onsubmit = async ev => {
        ev.preventDefault(); const em = $('gE').value.trim(), pw = $('gP').value, b = $('gS'); b.disabled = true;
        try {
          if (mode === 'up') {
            const nm = ($('gN').value || '').trim(); if (!nm) { b.disabled = false; return showLogin('Hãy nhập tên hiển thị.') }
            const r = await auth.createUserWithEmailAndPassword(em, pw); await r.user.updateProfile({ displayName: nm });
            try { await fs.collection('profiles').doc(r.user.uid).set({ name: nm, email: em, avatarUrl: '', color: colorOf(r.user.uid), at: Date.now() }, { merge: true }) } catch (e) { }
          } else await auth.signInWithEmailAndPassword(em, pw)
        } catch (e) { b.disabled = false; showLogin(errMsg(e)) }
      };
      const r = $('gR'); if (r) r.onclick = async () => {
        const em = ($('gE').value || '').trim(); if (!em) return showLogin('Nhập email của bạn trước, rồi bấm “Quên mật khẩu?”.');
        try { await auth.sendPasswordResetEmail(em); showLogin(null, 'Đã gửi email đặt lại mật khẩu tới ' + em + '.') } catch (e) { showLogin(errMsg(e)) }
      }
    }
  }

  /* ---------- tự báo khi có bản cập nhật ---------- */
  function watchVersion() {
    const cur = window.APP_VERSION || '';let shown = false;
    const check = async () => {
      if (shown) return;
      try {
        const r = await fetch('version.json?t=' + Date.now(), { cache: 'no-store' }); if (!r.ok) return; const v = (await r.json()).version;
        if (v && cur && v !== cur) {
          shown = true; const b = document.createElement('div'); b.className = 'upd';
          b.innerHTML = `<span>🎉 Đã có bản cập nhật <b>${esc(v)}</b></span><button type="button">Tải lại ngay</button>`;
          b.querySelector('button').onclick = () => location.reload(); document.body.append(b)
        }
      } catch (e) { }
    };
    setTimeout(check, 20000); setInterval(check, 5 * 60000); window.addEventListener('focus', check)
  }

  /* ---------- sau khi đăng nhập: dựng window.claude rồi chạy app ---------- */
  async function boot(u, fs) {
    const meProf = { name: u.displayName || (u.email || '').split('@')[0] || 'Thành viên', email: u.email || '', avatarUrl: u.photoURL || '', color: colorOf(u.uid) };
    await fs.collection('profiles').doc(u.uid).set({ ...meProf, seen: Date.now() }, { merge: true });
    // chủ app = đúng email cấu hình trong firebase-config.js (OWNER_EMAIL) và email đã xác minh (Gmail luôn đã xác minh)
    const OWN = String(window.OWNER_EMAIL || '').trim().toLowerCase();
    const isOwn = !!OWN && String(u.email || '').toLowerCase() === OWN && u.emailVerified !== false;
    const profiles = {};
    fs.collection('profiles').onSnapshot(s => { s.forEach(d => { const v = d.data(); const c = v.color || colorOf(d.id); profiles[d.id] = { id: d.id, name: v.name || '', email: v.email || '', avatarUrl: v.avatarUrl || avSvg(v.name, c), color: c } }) }, () => { });

    const wq = q => ({
      where: (...a) => wq(q.where(...a)), orderBy: (...a) => wq(q.orderBy(...a)), limit: n => wq(q.limit(n)),
      get: () => q.get(), onSnapshot: (n, e) => q.onSnapshot(n, e)
    });
    const wdoc = r => ({
      id: r.id, path: r.path, collection: p => wcol(r.collection(p)),
      get: () => r.get(), set: (d, o) => r.set(clean(d), o || {}), update: d => r.update(clean(d)), delete: () => r.delete(),
      onSnapshot: (n, e) => r.onSnapshot(n, e)
    });
    const wcol = c => Object.assign(wq(c), { id: c.id, path: c.path, doc: id => wdoc(id ? c.doc(id) : c.doc()), add: d => c.add(clean(d)) });
    const db = { collection: p => wcol(fs.collection(p)), doc: p => wdoc(fs.doc(p)) };

    const user = {
      me: async () => ({ id: u.uid, name: meProf.name, email: u.email || '', avatarUrl: meProf.avatarUrl || avSvg(meProf.name, meProf.color), color: meProf.color, isOwner: isOwn, web: true }),
      id: async () => u.uid,
      can: async () => true,
      profiles: async ids => { const o = {}; for (const id of ids) if (profiles[id]) o[id] = profiles[id]; return o },
      search: async q => {
        q = String(q || '').toLowerCase().trim(); if (!profiles[u.uid]) profiles[u.uid] = { id: u.uid, ...meProf };
        if (!Object.keys(profiles).length) { try { (await fs.collection('profiles').get()).forEach(d => { profiles[d.id] = { id: d.id, ...d.data() } }) } catch (e) { } }
        return Object.values(profiles).filter(p => !q || (p.name || '').toLowerCase().includes(q) || (p.email || '').toLowerCase().includes(q)).slice(0, 12).map(p => ({ ...p, isMe: p.id === u.uid }))
      }
    };
    const downloads = {
      save: async ({ filename, data }) => {
        const blob = data instanceof Blob ? data : new Blob([data]); const a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = filename || 'file';
        document.body.append(a); a.click(); setTimeout(() => { URL.revokeObjectURL(a.href); a.remove() }, 1500); return true
      }
    };
    window.claude = { use: async n => n === 'db' ? db : n === 'user' ? user : n === 'downloads' ? downloads : null };

    watchVersion();
    const src = $('appsrc').textContent, sc = document.createElement('script'); sc.textContent = src; document.body.append(sc);
    $('gate').hidden = true
  }
})();
