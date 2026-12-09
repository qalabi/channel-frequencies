/* عدّاد زيارات بدون كوكيز ولا معرّف زائر: سطر واحد لكل فتح صفحة.
   مفيش IP متخزّن، ومفيش أي قراءة للبيانات من المتصفح (الصلاحية إدخال بس).
   لو الشبكة أو Supabase وقعوا، الصفحة مكمّلة عادي — الكود كله في try/catch. */
(function () {
  'use strict';
  var SB = 'https://looepytttvyowhtenmnp.supabase.co/rest/v1/pageviews';
  var KEY = 'sb_publishable_plh7kOsXIUyhygzfOLwrGA_udznt6Df';
  var SITE = document.documentElement.getAttribute('data-site') ||
             (location.pathname.split('/')[1] || location.hostname);

  function country() {
    var l = (navigator.languages && navigator.languages[0]) || navigator.language || '';
    var m = /[-_]([A-Za-z]{2})$/.exec(l);
    if (m) return m[1].toUpperCase();
    try {
      var tz = (Intl.DateTimeFormat().resolvedOptions().timeZone || '').split('/');
      if (tz[1]) return tz[1].replace(/_/g, ' ').slice(0, 40);
    } catch (e) {}
    return '';
  }
  function ref() {
    try { return document.referrer ? new URL(document.referrer).hostname.slice(0, 120) : ''; } catch (e) { return ''; }
  }
  function send() {
    try {
      var body = [{
        site: SITE,
        path: (location.pathname + location.search).slice(0, 200),
        country: country(),
        device: (window.matchMedia && matchMedia('(max-width: 640px)').matches) ? 'mobile' : 'desktop',
        referrer: ref()
      }];
      fetch(SB, {
        method: 'POST',
        keepalive: true,
        headers: { apikey: KEY, Authorization: 'Bearer ' + KEY, 'Content-Type': 'application/json', Prefer: 'return=minimal' },
        body: JSON.stringify(body)
      }).catch(function () {});
    } catch (e) { /* العداد عمره ما يوقف الصفحة */ }
  }
  if (document.readyState === 'complete') setTimeout(send, 1200);
  else window.addEventListener('load', function () { setTimeout(send, 1200); }, { once: true });
})();
