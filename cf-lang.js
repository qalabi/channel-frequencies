/* تردد / Taraddud — طبقة اللغات: تقرأ ?lang، تحوّل نصوص الواجهة من الكتالوج،
   وتضيف قائمة اللغات في الهيدر. النصوص اللي مش في الكتالوج (أسماء أقمار وقنوات
   وأي رقم جاي من البيانات) تفضل زي ما هي. */
(function(){
  var KEY = 'cf:lang';
  var NAMES = {ar:'العربية',en:'English',fr:'Français',es:'Español',de:'Deutsch',pt:'Português',ru:'Русский',zh:'中文',hi:'हिन्दी',id:'Bahasa Indonesia',tr:'Türkçe',ur:'اردو'};
  var q = null;
  try { q = new URLSearchParams(location.search).get('lang'); } catch(e) {}
  var stored = null;
  try { stored = localStorage.getItem(KEY); } catch(e) {}
  var lang = q || stored || 'ar';
  if (window.CF_LANGS.indexOf(lang) < 0) lang = 'ar';
  if (q) { try { localStorage.setItem(KEY, lang); } catch(e) {} }
  window.CF_LANG = lang;
  /* canonical self-referencing: العربي على رابطه، وكل لغة على رابطها ?lang=xx */
  try {
    var u = new URL(location.href);
    u.hash = '';
    if (lang === 'ar') { u.searchParams.delete('lang'); } else { u.searchParams.set('lang', lang); }
    var c = document.querySelector('link[rel="canonical"]');
    if (c) c.setAttribute('href', u.toString());
    var og = document.querySelector('meta[property="og:url"]');
    if (og) og.setAttribute('content', u.toString());
    var ol = document.querySelector('meta[property="og:locale"]');
    if (ol) ol.setAttribute('content', lang + '_' + lang.toUpperCase());
  } catch(e) {}
  function setDir(){
    document.documentElement.lang = lang;
    document.documentElement.dir = window.CF_RTL(lang) ? 'rtl' : 'ltr';
  }
  function isBrand(el){
    try { return !!(el && el.closest && el.closest('a.brand, .brand')); } catch(e) { return false; }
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
  function apply(){
    setDir();
    if (lang === 'ar') return;
    joinInline();
    applyMarkedTerms();
    var w = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT, {acceptNode:function(n){
      var p = n.parentNode && n.parentNode.nodeName;
      if (SKIP[p]) return NodeFilter.FILTER_REJECT;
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
      var o = document.createElement('option');
      o.value = l; o.textContent = NAMES[l] || l;
      if (l === lang) o.selected = true;
      sel.appendChild(o);
    });
    sel.addEventListener('change', function(){
      var u = new URL(location.href);
      u.searchParams.set('lang', sel.value);
      location.href = u.toString();
    });
    nav.appendChild(sel);
  }
  function boot(){
    buildSwitch();
    apply();
    [700,1800,3200].forEach(function(t){ setTimeout(apply, t); });
    if (window.MutationObserver){
      var mo = new MutationObserver(function(){ apply(); });
      mo.observe(document.body, {childList:true, subtree:true});
    }
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot);
  else boot();
})();
