const assert = require('assert');
const fs = require('fs');
const vm = require('vm');

const code = fs.readFileSync(require('path').join(__dirname, '..', 'cf-lang.js'), 'utf8');
const base = 'https://qalabi.github.io/channel-frequencies/';

function load(path, search = '', stored = null, options = {}) {
  const pageUrl = new URL(base.replace(/\/$/, '') + path + search);
  let redirected = null;
  const local = { value: stored };
  const canonical = { value: '', setAttribute(name, value) { if (name === 'href') this.value = value; } };
  const ogUrl = { value: '', setAttribute(name, value) { if (name === 'content') this.value = value; } };
  const ogLocale = { value: '', setAttribute(name, value) { if (name === 'content') this.value = value; } };
  const ogSiteName = { value: '', setAttribute(name, value) { if (name === 'content') this.value = value; } };
  const appTitle = { value: '', setAttribute(name, value) { if (name === 'content') this.value = value; } };
  const observerStats = {instance: null, observes: 0, disconnects: 0};
  class TestMutationObserver {
    constructor(callback) { this.callback = callback; this.active = false; observerStats.instance = this; }
    observe() { this.active = true; observerStats.observes++; }
    disconnect() { this.active = false; observerStats.disconnects++; }
  }
  const document = {
    readyState: 'loading',
    baseURI: options.baseURI || base,
    body: {},
    documentElement: { lang: 'ar', dir: 'rtl' },
    querySelector(selector) {
      if (selector === 'link[rel="manifest"]') return { href: base + 'manifest.webmanifest' };
      if (selector === 'link[rel="canonical"]') return canonical;
      if (selector === 'meta[property="og:url"]') return ogUrl;
      if (selector === 'meta[property="og:locale"]') return ogLocale;
      if (selector === 'meta[property="og:site_name"]') return ogSiteName;
      if (selector === 'meta[name="apple-mobile-web-app-title"]') return appTitle;
      return null;
    },
    querySelectorAll(selector) {
      if (selector === '.brand .brand-name') return options.brandLabels || [];
      if (selector === 'a .alias, a .lat') return [...(options.aliasNodes || []), ...(options.latinNodes || [])];
      return selector === 'a[href]' ? (options.anchors || []) : [];
    },
    getElementById() { return null; },
    createTreeWalker() { return {nextNode() { return false; }}; },
    addEventListener(_name, callback) { document.domReady = callback; },
  };
  const location = {
    href: pageUrl.href,
    origin: pageUrl.origin,
    pathname: pageUrl.pathname,
    search: pageUrl.search,
    hash: pageUrl.hash,
    replace(url) { redirected = url; },
  };
  const window = {
    CF_LANGS: ['ar','en','fr','es','de','pt','ru','zh','hi','id','tr','ur'],
    CF_RTL(lang) { return lang === 'ar' || lang === 'ur'; },
  };
  const context = {
    window, document, location, URL, URLSearchParams,
    MutationObserver: options.withObserver ? TestMutationObserver : undefined,
    localStorage: { getItem() { return local.value; }, setItem(_k, value) { local.value = value; } },
    history: { replaceState(_a, _b, url) { location.href = new URL(url, location.href).href; location.pathname = new URL(url, location.href).pathname; location.search = new URL(url, location.href).search; } },
    setTimeout() {},
    NodeFilter: { SHOW_TEXT: 4, FILTER_REJECT: 2, FILTER_ACCEPT: 1 },
  };
  if (options.withObserver) window.MutationObserver = TestMutationObserver;
  vm.runInNewContext(code, context, { filename: 'cf-lang.js' });
  if (options.boot && document.domReady) document.domReady();
  return {window, location, redirected, canonical, local, ogSiteName, appTitle, observerStats};
}

{
  const page = load('/index.html', '?lang=fr');
  assert.strictEqual(page.redirected, '/channel-frequencies/fr/');
}
{
  const page = load('/', '', 'fr');
  assert.strictEqual(page.redirected, null, 'a stored locale must not auto-redirect the Arabic root');
  assert.strictEqual(page.window.CF_LANG, 'ar', 'the root stays Arabic until the visitor selects a locale');
  assert.strictEqual(page.local.value, 'fr', 'the obsolete stored value is ignored without being overwritten');
}
{
  const page = load('/hotbird-13e.html', '?lang=de');
  assert.strictEqual(page.redirected, '/channel-frequencies/de/hotbird-13e/');
}
{
  const page = load('/fr/');
  assert.strictEqual(page.redirected, null);
  assert.strictEqual(page.window.CF_LANG, 'fr');
  assert.strictEqual(page.canonical.value, base + 'fr/');
  assert.strictEqual(page.local.value, null);
}
{
  const page = load('/channels/al-mayadeen.html', '?lang=fr');
  assert.strictEqual(page.redirected, null, 'channel detail URLs stay query-based');
  assert.strictEqual(page.window.CF_LANG, 'fr');
  assert.strictEqual(page.canonical.value, base + 'channels/al-mayadeen.html?lang=fr');
}
{
  const page = load('/de/', '?lang=de');
  assert.strictEqual(page.redirected, null);
  assert.strictEqual(new URL(page.location.href).searchParams.has('lang'), false);
  assert.strictEqual(page.window.CF_LANG, 'de');
}

{
  const makeAliasPair = () => {
    const arabic = {hidden: false};
    const alias = {hidden: false};
    const latin = {hidden: false};
    const link = {querySelector(selector) { return selector === 'b' ? arabic : null; }};
    alias.closest = latin.closest = (selector) => selector === 'a' ? link : null;
    return {arabic, alias, latin};
  };
  for (const lang of ['en','fr','es','de','pt','ru','zh','hi','id','tr']) {
    const pair = makeAliasPair();
    load('/' + lang + '/', '', null, {boot: true, aliasNodes: [pair.alias], latinNodes: [pair.latin]});
    assert.strictEqual(pair.arabic.hidden, true, `${lang} should prefer the stored Latin form`);
    assert.strictEqual(pair.alias.hidden, false, `${lang} should show static aliases`);
    assert.strictEqual(pair.latin.hidden, false, `${lang} should show generated Latin aliases`);
  }
  for (const path of ['/', '/ur/']) {
    const pair = makeAliasPair();
    load(path, '', null, {boot: true, aliasNodes: [pair.alias], latinNodes: [pair.latin]});
    assert.strictEqual(pair.arabic.hidden, false, `${path} should keep the Arabic name`);
    assert.strictEqual(pair.alias.hidden, true, `${path} should hide static aliases`);
    assert.strictEqual(pair.latin.hidden, true, `${path} should hide generated Latin aliases`);
  }
  const noAlias = {hidden: false};
  load('/fr/', '', null, {boot: true, latinNodes: []});
  assert.strictEqual(noAlias.hidden, false, 'names without a stored alias remain unchanged');
}

{
  const anchor = (href) => ({ attrs: { href }, getAttribute(name) { return this.attrs[name] || null; }, setAttribute(name, value) { this.attrs[name] = value; } });
  const links = [
    anchor('nilesat-7w.html'),
    anchor('channels/al-mayadeen.html'),
    anchor('#faq'),
    anchor('https://qalabi.github.io/channel-frequencies/dish.html'),
    anchor('https://example.com/receiver'),
  ];
  let brandText = 'نطاق';
  const brandLabel = {
    writes: 0,
    get textContent() { return brandText; },
    set textContent(value) { this.writes++; brandText = value; },
  };
  const page = load('/fr/', '', null, {boot: true, anchors: links, brandLabels: [brandLabel], withObserver: true});
  assert.strictEqual(links[0].getAttribute('href'), '/channel-frequencies/fr/nilesat-7w/');
  assert.strictEqual(links[1].getAttribute('href'), '/channel-frequencies/channels/al-mayadeen.html?lang=fr');
  assert.strictEqual(links[2].getAttribute('href'), '/channel-frequencies/fr/#faq');
  assert.strictEqual(links[3].getAttribute('href'), '/channel-frequencies/fr/dish/');
  assert.strictEqual(links[4].getAttribute('href'), 'https://example.com/receiver');
  assert.strictEqual(brandLabel.textContent, 'Nitaq');
  assert.strictEqual(page.ogSiteName.value, 'Nitaq');
  assert.strictEqual(page.appTitle.value, 'Nitaq');
  assert.strictEqual(brandLabel.writes, 1, 'initial brand update writes once');
  page.observerStats.instance.callback();
  assert.strictEqual(brandLabel.writes, 1, 'a repeated observer pass does not rewrite the same brand');
  brandText = 'wrong label';
  page.observerStats.instance.callback();
  assert.strictEqual(brandLabel.textContent, 'Nitaq');
  assert.strictEqual(page.observerStats.disconnects, 1, 'brand changes disconnect the observer');
  assert.strictEqual(page.observerStats.observes, 2, 'observer resumes after the brand update');
  assert.strictEqual(brandLabel.writes, 2);
  for (let i = 0; i < 18; i++) page.observerStats.instance.callback();
  assert.strictEqual(page.observerStats.instance.active, true, 'observer allows up to 20 passes');
  page.observerStats.instance.callback();
  assert.strictEqual(page.observerStats.instance.active, false, 'observer disconnects after the 20-pass limit');
}

console.log('locale path, query redirect, canonical, channel-query, and link routing checks passed');
