(function () {
  'use strict';
  var SB = 'https://looepytttvyowhtenmnp.supabase.co';
  var KEY = 'sb_publishable_plh7kOsXIUyhygzfOLwrGA_udznt6Df';
  var SS = 'nitaq.cloud.session';
  var LS = 'watchlist';
  var AT = 'nitaq.cloud.at';
  var s = null, lastErr = '', busy = false, timer = null;
  var dead = false;
  /* هل الجلسة المخزّنة لسه شغالة؟ التوكن بيفضل شكله سليم بعد ما الحساب يتقفل أو يتشال،
     فلازم نسأل السيرفر نفسه قبل ما نكتب «متزامن». */
  function verifySession() {
    if (!s) { dead = false; return Promise.resolve(); }
    if (s.exp && s.exp * 1000 < Date.now() + 60000) { dead = true; return Promise.resolve(); }
    return fetch(SB + '/auth/v1/user', { headers: { apikey: KEY, Authorization: 'Bearer ' + s.at } })
      .then(function (r) { dead = (r.status === 401 || r.status === 403 || r.status === 400); })
      .catch(function () { dead = true; });
  }


  try { s = JSON.parse(localStorage.getItem(SS) || 'null'); } catch (e) { s = null; }

  function writeSession(v) {
    try { v ? localStorage.setItem(SS, JSON.stringify(v)) : localStorage.removeItem(SS); } catch (e) {}
  }
  function localDoc() {
    try { return JSON.parse(localStorage.getItem(LS) || '{}') || {}; } catch (e) { return {}; }
  }
  function api(path, opt) {
    opt = opt || {};
    return fetch(SB + '/rest/v1/' + path, {
      method: opt.method || 'GET',
      headers: {
        'Content-Type': 'application/json',
        apikey: KEY,
        Authorization: 'Bearer ' + s.at,
        Prefer: opt.prefer || ''
      },
      body: opt.body
    }).then(function (r) {
      if (!r.ok) return r.text().then(function (x) { throw new Error('HTTP ' + r.status + ' ' + x.slice(0, 120)); });
      return r.status === 204 ? null : r.json().catch(function () { return null; });
    });
  }
  function authReq(path, body) {
    return fetch(SB + '/auth/v1/' + path, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', apikey: KEY },
      body: JSON.stringify(body)
    }).then(function (r) {
      return r.json().then(function (j) {
        if (!r.ok) throw new Error(j.error_description || j.msg || j.message || ('HTTP ' + r.status));
        return j;
      });
    });
  }
  function adopt(j, email) {
    s = { at: j.access_token, rt: j.refresh_token, uid: j.user && j.user.id, email: email };
    writeSession(s);
  }
  function pull() {
    if (!s) return Promise.resolve(false);
    return api('nitaq_watch?select=data,updated_at&user_id=eq.' + s.uid).then(function (rows) {
      var row = rows && rows[0];
      if (!row) return false;
      var mine = '';
      try { mine = localStorage.getItem(AT) || ''; } catch (e) {}
      if (String(row.updated_at) <= mine) return false;
      try {
        localStorage.setItem(LS, JSON.stringify(row.data || {}));
        localStorage.setItem(AT, String(row.updated_at));
      } catch (e) {}
      return true;
    });
  }
  function push() {
    if (!s || dead) return Promise.resolve();
    if (busy) return Promise.resolve();
    busy = true;
    paint('sync');
    var now = new Date().toISOString();
    return api('nitaq_watch?on_conflict=user_id', {
      method: 'POST',
      prefer: 'resolution=merge-duplicates,return=minimal',
      body: JSON.stringify([{ user_id: s.uid, data: localDoc(), updated_at: now }])
    }).then(function () {
      try { localStorage.setItem(AT, now); } catch (e) {}
      lastErr = ''; paint('ok');
    }).catch(function (e) {
      lastErr = e.message || 'error'; paint('err');
    }).then(function () { busy = false; });
  }
  function soon() { clearTimeout(timer); timer = setTimeout(push, 700); }

  var CSS = '#nq-btn{position:fixed;bottom:16px;right:16px;z-index:9000;display:flex;align-items:center;gap:8px;padding:9px 14px;border-radius:999px;border:1px solid #0e7c6b33;background:#fff;color:#0b3b34;font:600 13px/1 system-ui,"Segoe UI",Tahoma,sans-serif;box-shadow:0 6px 24px #0b3b3426;cursor:pointer}'
    + '#nq-btn[data-st=sync]{color:#b26a00}#nq-btn[data-st=err]{color:#c0392b}'
    + '#nq-btn i{width:8px;height:8px;border-radius:50%;background:#0e7c6b;display:inline-block}'
    + '#nq-btn[data-st=sync] i{background:#e0a800}#nq-btn[data-st=err] i{background:#c0392b}'
    + '#nq{position:fixed;inset:0;z-index:9001;background:#0b3b3440;display:flex;align-items:center;justify-content:center;padding:16px}'
    + '#nq .box{position:relative;background:#fff;border-radius:16px;padding:22px;max-width:420px;width:100%;font:14px/1.7 system-ui,"Segoe UI",Tahoma,sans-serif;color:#0b3b34}'
    + '#nq h3{margin:0 0 6px;font-size:17px}'
    + '#nq p{margin:0 0 12px;font-size:13px;color:#5d6c7a}'
    + '#nq label{display:block;font-size:12.5px;margin:8px 0 4px;color:#5d6c7a}'
    + '#nq input{width:100%;box-sizing:border-box;padding:10px 12px;border:1px solid #cfd8e0;border-radius:10px;font:inherit;direction:ltr}'
    + '#nq .row{display:flex;gap:8px;margin-top:14px}'
    + '#nq button{flex:1;padding:11px 12px;border-radius:10px;border:1px solid #0e7c6b;background:#0e7c6b;color:#fff;font:600 14px system-ui,sans-serif;cursor:pointer}'
    + '#nq button.ghost{background:#fff;color:#0e7c6b}'
    + '#nq .msg{margin-top:12px;font-size:12.5px;min-height:18px}'
    + '#nq .msg.bad{color:#c0392b}#nq .msg.ok{color:#0e7c6b}'
    + '#nq .close{position:absolute;top:10px;right:14px;background:none;border:0;font-size:22px;color:#8b98a4;cursor:pointer;padding:4px}'
    + 'html.nitaq-cloud-in [data-cloud-hide]{display:none!important}'
    + '[data-cloud-show]{display:none}html.nitaq-cloud-in [data-cloud-show]{display:inline}';

  function ensureUI() {
    if (!document.getElementById('nq-style')) {
      var st = document.createElement('style');
      st.id = 'nq-style'; st.textContent = CSS;
      document.head.appendChild(st);
    }
    if (!document.getElementById('nq-btn')) {
      var b = document.createElement('button');
      b.id = 'nq-btn'; b.type = 'button';
      b.innerHTML = '<i></i><span id="nq-label">مزامنة قنواتي</span>';
      b.addEventListener('click', openPanel);
      var host = document.getElementById('channel-sync-slot') || document.body;
      host.appendChild(b);
    }
  }
  function setBtn(state) {
    var b = document.getElementById('nq-btn'), l = document.getElementById('nq-label');
    if (!b || !l) return;
    b.setAttribute('data-st', dead ? 'err' : (state || (lastErr ? 'err' : 'ok')));
    l.textContent = state === 'sync' ? 'جارٍ المزامنة…' : (!s ? 'مزامنة قنواتي' : dead ? 'سجّل دخولك مرة أخرى' : (lastErr ? 'المزامنة فيها مشكلة' : 'متزامن'));
  }
  function paint(state) {
    try { document.documentElement.classList.toggle('nitaq-cloud-in', !!s && !dead); } catch (e) {}
    setBtn(state || (lastErr ? 'err' : 'ok'));
  }
  function signInHTML() {
    return '<div class="box"><h3>احفظ قنواتك على حسابك</h3>'
      + '<p>سجّل دخولك بالبريد وكلمة السر، وقنواتك المتابَعة بتتحفظ في حسابك وتفتح على أي جهاز. من غير تسجيل دخول، القنوات بتفضل في المتصفح ده بس.</p>'
      + '<label>البريد</label><input id="nq-email" type="email" autocomplete="email">'
      + '<label>كلمة السر (٦ حروف على الأقل)</label><input id="nq-pass" type="password" autocomplete="current-password">'
      + '<div class="row"><button type="button" id="nq-in">دخول</button>'
      + '<button type="button" class="ghost" id="nq-up">حساب جديد</button></div>'
      + '<div class="msg" id="nq-msg"></div></div>';
  }
  function signedInHTML() {
    var at = '';
    try { at = localStorage.getItem(AT) || ''; } catch (e) {}
    return '<div class="box"><h3>قنواتك متزامنة</h3>'
      + '<p dir="ltr" style="text-align:start">' + (s.email || '') + '</p>'
      + '<div style="font-size:12.5px;color:#5d6c7a">آخر مزامنة: ' + (at ? at.replace('T', ' ').slice(0, 16) : 'الآن') + '</div>'
      + '<div class="row"><button type="button" id="nq-now">زامن الآن</button>'
      + '<button type="button" class="ghost" id="nq-out">خروج</button></div>'
      + '<div class="msg" id="nq-msg"></div></div>';
  }
  function msg(text, kind) {
    var m = document.getElementById('nq-msg');
    if (m) { m.textContent = text; m.className = 'msg ' + (kind || ''); }
  }
  function wire(d) {
    var inB = d.querySelector('#nq-in'), upB = d.querySelector('#nq-up');
    var nowB = d.querySelector('#nq-now'), outB = d.querySelector('#nq-out');
    function creds() {
      return {
        email: ((d.querySelector('#nq-email') || {}).value || '').trim(),
        password: (d.querySelector('#nq-pass') || {}).value || ''
      };
    }
    if (inB) inB.addEventListener('click', function () {
      var c = creds();
      if (!c.email || !c.password) { msg('اكتب البريد وكلمة السر', 'bad'); return; }
      msg('جارٍ الدخول…', '');
      authReq('token?grant_type=password', c).then(function (j) {
        adopt(j, c.email);
        return pull().then(function () { return push(); });
      }).then(function () {
        sessionStorage.setItem('nitaq.cloud.reload', '1');
        location.reload();
      }).catch(function (e) { msg(e.message, 'bad'); });
    });
    if (upB) upB.addEventListener('click', function () {
      var c = creds();
      if (!c.email || c.password.length < 6) { msg('اكتب بريد وكلمة سر ٦ حروف على الأقل', 'bad'); return; }
      msg('بيعمل الحساب…', '');
      authReq('signup', c).then(function (j) {
        adopt(j, c.email);
        return pull().then(function () { return push(); });
      }).then(function () {
        sessionStorage.setItem('nitaq.cloud.reload', '1');
        location.reload();
      }).catch(function (e) { msg(e.message, 'bad'); });
    });
    if (nowB) nowB.addEventListener('click', function () {
      msg('جارٍ المزامنة…', '');
      push().then(function () { msg(lastErr ? lastErr : 'تم', lastErr ? 'bad' : 'ok'); paint(); });
    });
    if (outB) outB.addEventListener('click', function () { s = null; writeSession(null); d.remove(); paint(); });
  }
  function openPanel() {
    var old = document.getElementById('nq');
    if (old) old.remove();
    var d = document.createElement('div');
    d.id = 'nq';
    d.innerHTML = s ? signedInHTML() : signInHTML();
    d.addEventListener('click', function (e) { if (e.target === d) d.remove(); });
    document.body.appendChild(d);
    var box = d.querySelector('.box');
    var x = document.createElement('button');
    x.className = 'close'; x.type = 'button'; x.textContent = '×';
    x.addEventListener('click', function () { d.remove(); });
    box.appendChild(x);
    wire(d);
  }
  function boot() {
    ensureUI();
    paint();
    /* the page keeps its store() private: watch the list itself and push after it changes */
    ['click', 'change'].forEach(function (ev) {
      document.addEventListener(ev, function (e) {
        var t = e.target;
        if (!s || !t) return;
        if (t.closest && t.closest('#wlist')) { soon(); return; }
        if (t.closest && t.closest('[data-watch], .watch, button')) { soon(); }
      }, true);
    });
    if (s) verifySession().then(function () {
      paint();
      if (dead) return;
      if (sessionStorage.getItem('nitaq.cloud.reload')) sessionStorage.removeItem('nitaq.cloud.reload');
      pull().then(function (changed) {
        paint();
        if (changed) { location.reload(); return; }
        /* the list may have been built on another page while signed out of this one */
        var mine = localDoc();
        if (mine && Object.keys(mine).length) push();
      }).catch(function (e) { lastErr = e.message; paint('err'); });
    });
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot);
  else boot();
})();
