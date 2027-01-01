/* نطاق / Nitaq — language layer reads the locale path or legacy ?lang query,
   translates interface text from the catalog, and adds the language switcher. */
(function(){
  var NAMES = {ar:'العربية',en:'English',fr:'Français',es:'Español',pt:'Português',ru:'Русский',zh:'中文',hi:'हिन्दी',id:'Bahasa Indonesia',tr:'Türkçe',ur:'اردو'}; /* de مخفي: صفحته أقل من ١٠٠٪ */
  var ROUTE_SLUGS = {
    'index.html':'', 'nilesat-7w.html':'nilesat-7w', 'eutelsat-8w.html':'eutelsat-8w',
    'badr-26e.html':'badr-26e', 'hotbird-13e.html':'hotbird-13e', 'turksat-42e.html':'turksat-42e',
    'guide.html':'guide', 'changes.html':'changes', 'alerts.html':'alerts', 'dish.html':'dish'
  };
  var SLUG_TO_PAGE = {};
  Object.keys(ROUTE_SLUGS).forEach(function(page){ if (ROUTE_SLUGS[page]) SLUG_TO_PAGE[ROUTE_SLUGS[page]] = page; });
  function getBasePath(){
    try {
      var m = document.querySelector('link[rel="manifest"]');
      if (m && m.href) {
        var p = new URL(m.href, location.href).pathname;
        return p.slice(0, p.lastIndexOf('/') + 1);
      }
    } catch(e) {}
    return '/channel-frequencies/';
  }
  var BASE_PATH = getBasePath();
  function validLang(value){ return !!value && window.CF_LANGS.indexOf(value) >= 0; }
  function pageAtRootPath(path){
    if (path === BASE_PATH || path === BASE_PATH + 'index.html') return 'index.html';
    if (path.indexOf(BASE_PATH) !== 0) return null;
    var rel = path.slice(BASE_PATH.length);
    return Object.prototype.hasOwnProperty.call(ROUTE_SLUGS, rel) ? rel : null;
  }
  function routeAtPath(path){
    if (path.indexOf(BASE_PATH) !== 0) return null;
    var parts = path.slice(BASE_PATH.length).split('/').filter(Boolean);
    var routeLang = parts[0];
    if (!validLang(routeLang) || routeLang === 'ar') return null;
    var page = null;
    if (parts.length === 1 || (parts.length === 2 && parts[1] === 'index.html')) page = 'index.html';
    else if (parts.length === 2 || (parts.length === 3 && parts[2] === 'index.html')) page = SLUG_TO_PAGE[parts[1]] || null;
    if (!page) return null;
    return {page:page, lang:routeLang};
  }
  function routePath(page, routeLang){
    if (routeLang === 'ar') return BASE_PATH + (page === 'index.html' ? '' : page);
    var slug = ROUTE_SLUGS[page];
    if (typeof slug === 'undefined') return null;
    return BASE_PATH + routeLang + '/' + (slug ? slug + '/' : '');
  }
  function cleanLangQuery(){
    try {
      var u = new URL(location.href);
      u.searchParams.delete('lang');
      history.replaceState(null, '', u.pathname + u.search + u.hash);
    } catch(e) {}
  }
  var q = null;
  try { q = new URLSearchParams(location.search).get('lang'); } catch(e) {}
  var validQ = validLang(q) ? q : null;
  var route = routeAtPath(location.pathname);
  var rootPage = pageAtRootPath(location.pathname);
  function goToRoute(page, routeLang){
    var target = routePath(page, routeLang);
    if (!target) return false;
    if (location.pathname !== target) {
      location.replace(target + location.hash);
      return true;
    }
    cleanLangQuery();
    return false;
  }
  if (route && validQ && validQ !== route.lang) { goToRoute(route.page, validQ); return; }
  if (rootPage && validQ && goToRoute(rootPage, validQ)) return;
  if (route && validQ === route.lang) cleanLangQuery();
  var lang = route ? route.lang : (validQ || 'ar');
  if (!validLang(lang)) lang = 'ar';
  window.CF_LANG = lang;
  /* Main pages use clean locale routes; channel-detail pages keep ?lang=xx. */
  try {
    var canonicalUrl;
    if (route) canonicalUrl = new URL(routePath(route.page, route.lang), location.origin).toString();
    else {
      var u = new URL(location.href);
      u.hash = '';
      if (lang === 'ar') u.searchParams.delete('lang'); else u.searchParams.set('lang', lang);
      canonicalUrl = u.toString();
    }
    var c = document.querySelector('link[rel="canonical"]');
    if (c) c.setAttribute('href', canonicalUrl);
    var og = document.querySelector('meta[property="og:url"]');
    if (og) og.setAttribute('content', canonicalUrl);
    var ol = document.querySelector('meta[property="og:locale"]');
    if (ol) ol.setAttribute('content', (window.CF_OG_LOCALES && window.CF_OG_LOCALES[lang]) || (lang + '_' + lang.toUpperCase()));
    var os = document.querySelector('meta[property="og:site_name"]');
    if (os) os.setAttribute('content', lang === 'ar' ? 'نطاق' : 'Nitaq');
    var appTitle = document.querySelector('meta[name="apple-mobile-web-app-title"]');
    if (appTitle) appTitle.setAttribute('content', lang === 'ar' ? 'نطاق' : 'Nitaq');
  } catch(e) {}
  function setDir(){
    document.documentElement.lang = lang;
    document.documentElement.dir = window.CF_RTL(lang) ? 'rtl' : 'ltr';
  }
  /* عنوان التبويب والبحث: «تردد <قناة> — <قمر>». في غير العربي بيتحوّل لصيغة
     البحث نفسها بالحروف اللاتينية — العنوان هو اللي بيجيب الزائر، فما يتغيّرش شكله. */
  /* بعض النصوص بتتغيّر بعد الترجمة (حالة زر المتابعة: «متابَع ✓»). المراقب ده
     بيترجم النص العربي لحظة تغيّره بدل ما يفضل عربي في واجهة إنجليزية. */
  function watchText(){
    if (lang === 'ar' || !window.CF_T || !window.MutationObserver) return;
    if (document.__cfTextObserver) return;
    var busy = false;
    var mo = new MutationObserver(function(recs){
      if (busy) return;
      busy = true;
      try {
        for (var i = 0; i < recs.length; i++){
          var n = recs[i].target;
          if (!n || n.nodeType !== 3) continue;
          var k = String(n.nodeValue || '').replace(/\s+/g, ' ').trim();
          if (!k || !/[\u0600-\u06FF]/.test(k)) continue;
          var v = window.CF_T(k, lang);
          if (v && v !== k) n.nodeValue = v;
        }
      } finally { busy = false; }
    });
    document.__cfTextObserver = mo;
    mo.observe(document.body, {characterData: true, subtree: true});
  }

  var titleOriginal = null;
  function applyTitle(){
    if (document.title && titleOriginal === null) titleOriginal = document.title;
    if (!titleOriginal) return;
    if (lang === 'ar') { if (document.title !== titleOriginal) document.title = titleOriginal; return; }
    var m = titleOriginal.match(/^تردد\s+(.+?)\s+—\s+(.+)$/);
    var out = titleOriginal;
    if (m){
      var sat = window.CF_SATLATIN ? window.CF_SATLATIN(m[2]) : m[2];
      out = (lang === 'en') ? (m[1] + ' frequency — ' + sat) : (m[1] + ' — ' + sat);
    } else if (window.CF_T){
      var tr = window.CF_T(titleOriginal, lang);
      if (tr && tr !== titleOriginal) out = tr;
    }
    if (document.title !== out) document.title = out;
    var og = document.querySelector('meta[property="og:title"]');
    if (og) og.setAttribute('content', out);
  }

  function isBrand(el){
    try { return !!(el && el.closest && el.closest('a.brand, .brand')); } catch(e) { return false; }
  }
  var activeObserver = null;
  function applyBrand(){
    var brand = lang === 'ar' ? 'نطاق' : 'Nitaq';
    var labels = document.querySelectorAll('.brand .brand-name');
    var changed = false;
    for (var i=0;i<labels.length;i++) if (labels[i].textContent !== brand) { changed = true; break; }
    if (!changed) return;
    var shouldObserve = !!activeObserver;
    if (shouldObserve) activeObserver.disconnect();
    try {
      for (var j=0;j<labels.length;j++) if (labels[j].textContent !== brand) labels[j].textContent = brand;
    } finally {
      if (shouldObserve && activeObserver) activeObserver.observe(document.body, {childList:true, subtree:true});
    }
  }
  function applyChannelAliases(){
    var latin = lang !== 'ar' && lang !== 'ur';
    var aliases = document.querySelectorAll('a .alias, a .lat');
    for (var i=0;i<aliases.length;i++){
      var alias = aliases[i];
      var link = alias.closest && alias.closest('a');
      var arabic = link && link.querySelector ? link.querySelector('b') : null;
      if (!arabic) continue;
      arabic.hidden = latin;
      alias.hidden = !latin;
    }
  }
  function applyDishOptionNames(){
    var selects = document.querySelectorAll('select#city, select#sat');
    var keepArabic = lang === 'ar' || lang === 'ur';
    for (var i=0;i<selects.length;i++){
      var options = selects[i].options || [];
      for (var j=0;j<options.length;j++){
        var option = options[j];
        if (!Object.prototype.hasOwnProperty.call(option, '__cfOriginalDishOption')) {
          option.__cfOriginalDishOption = option.textContent;
        }
        option.__cfFixedSelectLabel = true;
        var pair = String(option.__cfOriginalDishOption || '').match(/^(.+?)\s+·\s+(.+)$/);
        if (!pair) continue;
        var label = keepArabic ? pair[1] : pair[2];
        if (option.textContent !== label) option.textContent = label;
      }
    }
  }
  function applyMarkedTerms(){
    if (!window.CF_TERM) return;
    var els = document.querySelectorAll('[data-cf-term]');
    for (var i=0;i<els.length;i++){
      var el = els[i];
      if (isBrand(el)) continue;
      if (!el.__cfTermKey) el.__cfTermKey = el.getAttribute('data-cf-term');
      var v = window.CF_TERM(el.__cfTermKey, lang);
      if (typeof v === 'string' && el.textContent !== v) el.textContent = v;
    }
  }
  /* OPTION is intentionally included: translate its visible text, never its value. */
  var store = new Map();
  var SKIP = {SCRIPT:1,STYLE:1,NOSCRIPT:1,TEMPLATE:1};
  /* جُمل الواجهة اللي متقطّعة على <b> أو <i> جوّه نفس العنصر: بنطابق الجملة كلها
     مرة واحدة ونحطّ الترجمة، عشان القواعد تفضل سليمة. اللينكات ما بتتلمسش. */
  var INLINE = {B:1, STRONG:1, I:1, EM:1};
  function joinInline(){
    var els = document.querySelectorAll('li, p, h1, h2, h3, .lede, .sub');
    for (var i=0;i<els.length;i++){
      var el = els[i];
      if (el.__cfj) continue;
      if (el.querySelector('a, input, select, button')) continue;
      var kids = el.children, ok = true;
      for (var j=0;j<kids.length;j++) if (!INLINE[kids[j].tagName]) { ok = false; break; }
      if (!ok) continue;
      var key = (el.textContent||'').replace(/\s+/g,' ').trim();
      if (!key) continue;
      var v = window.CF_FMT_APPLY ? window.CF_FMT_APPLY(key, lang) : null;
      if (!v) v = window.CF_T(key, lang);
      if (v && v !== key){ el.textContent = v; }
      el.__cfj = 1;
    }
  }
  function rewriteInternalLinks(){
    if (lang === 'ar') return;
    var currentPage = route ? route.page : rootPage;
    var anchors = document.querySelectorAll('a[href]');
    for (var i=0;i<anchors.length;i++){
      var a = anchors[i], raw = a.getAttribute('href');
      if (!raw || /^(?:mailto:|tel:|javascript:|data:)/i.test(raw)) continue;
      var next = null;
      if (raw.charAt(0) === '#' && currentPage){
        next = routePath(currentPage, lang) + raw;
      } else {
        var u;
        try { u = new URL(raw, document.baseURI || location.href); } catch(e) { continue; }
        if (u.origin !== location.origin || u.pathname.indexOf(BASE_PATH) !== 0) continue;
        var mainPage = pageAtRootPath(u.pathname);
        if (mainPage){
          var path = routePath(mainPage, lang);
          var extra = new URLSearchParams(u.search);
          extra.delete('lang');
          var query = extra.toString();
          next = path + (query ? '?' + query : '') + u.hash;
        } else if (u.pathname.indexOf(BASE_PATH + 'channels/') === 0){
          if (lang === 'ar') u.searchParams.delete('lang');
          else u.searchParams.set('lang', lang);
          next = u.pathname + u.search + u.hash;
        }
      }
      if (next && next !== raw) a.setAttribute('href', next);
    }
  }
  function apply(){
    setDir();
    applyTitle();
    watchText();
    applyBrand();
    rewriteInternalLinks();
    applyChannelAliases();
    applyDishOptionNames();
    if (lang === 'ar') return;
    joinInline();
    applyMarkedTerms();
    var w = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT, {acceptNode:function(n){
      var p = n.parentNode && n.parentNode.nodeName;
      if (SKIP[p]) return NodeFilter.FILTER_REJECT;
      if (n.parentNode && n.parentNode.__cfFixedSelectLabel) return NodeFilter.FILTER_REJECT;
      if (isBrand(n.parentNode)) return NodeFilter.FILTER_REJECT;
      if (n.parentNode && n.parentNode.closest && n.parentNode.closest('[data-cf-term]')) return NodeFilter.FILTER_REJECT;
      return n.nodeValue.trim() ? NodeFilter.FILTER_ACCEPT : NodeFilter.FILTER_REJECT;
    }});
    while (w.nextNode()){
      var n = w.currentNode;
      if (!store.has(n)) store.set(n, n.nodeValue);
      var o = store.get(n);
      var k = o.replace(/\s+/g,' ').trim();
      if (!k) continue;
      var v = window.CF_FMT_APPLY ? window.CF_FMT_APPLY(k, lang) : null;
      if (!v) v = window.CF_T(k, lang);
      if (v === k) { if (n.nodeValue !== o) n.nodeValue = o; continue; }
      var lead = o.match(/^\s*/)[0], trail = o.match(/\s*$/)[0];
      n.nodeValue = lead + v + trail;
    }
    ['placeholder','aria-label','title','alt'].forEach(function(a){
      var els = document.querySelectorAll('[' + a + ']');
      for (var i=0;i<els.length;i++){
        var el = els[i];
        if (isBrand(el)) continue;
        if (!el.__cf) el.__cf = {};
        if (!(a in el.__cf)) el.__cf[a] = el.getAttribute(a);
        var o = el.__cf[a];
        if (!o) continue;
        var kk = o.replace(/\s+/g,' ').trim();
        var v = window.CF_T(kk, lang);
        el.setAttribute(a, v === kk ? o : v);
      }
    });
  }
  function buildSwitch(){
    var nav = document.querySelector('.topbar .nav') || document.querySelector('.nav') || document.querySelector('header .wrap');
    if (!nav || document.getElementById('cf-lang')) return;
    var sel = document.createElement('select');
    sel.id = 'cf-lang';
    sel.setAttribute('aria-label','اللغة / Language');
    sel.style.cssText = 'font:inherit;font-size:14px;padding:4px 8px;border:1px solid #e6e8ec;border-radius:8px;background:#fff;color:inherit;max-width:150px';
    window.CF_LANGS.forEach(function(l){
      /* اللغة اللي مالهاش اسم في NAMES مخفيّة: صفحتها أقل من ١٠٠٪، فما تتقدّمش.
         (المسار نفسه بيفضل شغال — إخفاء المفتاح مش حذف الصفحة.) */
      if (!NAMES[l]) return;
      var o = document.createElement('option');
      o.value = l; o.textContent = NAMES[l] || l;
      if (l === lang) o.selected = true;
      sel.appendChild(o);
    });
    sel.addEventListener('change', function(){
      var page = route ? route.page : rootPage;
      if (page){ location.href = routePath(page, sel.value); return; }
      var u = new URL(location.href);
      if (sel.value === 'ar') u.searchParams.delete('lang');
      else u.searchParams.set('lang', sel.value);
      location.href = u.toString();
    });
    nav.appendChild(sel);
  }
  function boot(){
    buildSwitch();
    apply();
    [700,1800,3200].forEach(function(t){ setTimeout(apply, t); });
    if (window.MutationObserver){
      var observerPasses = 0;
      var resetPassesTimer = null;
      activeObserver = new MutationObserver(function(){
        if (observerPasses >= 20){
          activeObserver.disconnect();
          activeObserver = null;
          return;
        }
        observerPasses++;
        apply();
        if (resetPassesTimer) clearTimeout(resetPassesTimer);
        resetPassesTimer = setTimeout(function(){ observerPasses = 0; resetPassesTimer = null; }, 1000);
      });
      activeObserver.observe(document.body, {childList:true, subtree:true});
    }
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot);
  else boot();
})();
