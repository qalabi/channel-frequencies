const assert = require('assert');
const fs = require('fs');
const vm = require('vm');
const path = require('path');

const root = path.resolve(__dirname, '..');
function localeContext(extras = {}) {
  const window = {};
  const context = vm.createContext({ window, ...extras });
  vm.runInContext(fs.readFileSync(path.join(root, 'cf-i18n.js'), 'utf8'), context, { filename: 'cf-i18n.js' });
  return { window, context };
}

// Catalog and composite-format regression checks.
{
  const { window } = localeContext();
  assert.strictEqual(window.CF_TERM('frequency-unit', 'es'), 'Frecuencias');
  assert.strictEqual(window.CF_TERM('frequency-unit', 'de'), 'Frequenzen');
  assert.strictEqual(window.CF_TERM('frequency-unit', 'zh'), '频率');
  assert.strictEqual(window.CF_TERM('channel-count', 'es'), 'Canales');
  assert.strictEqual(window.CF_TERM('channel-count', 'de'), 'Sender');
  assert.strictEqual(window.CF_TERM('channel-count', 'zh'), '频道');
  assert.strictEqual(window.CF_T('ابحث باسم القناة…', 'es'), 'Buscar canal…');
  assert.strictEqual(window.CF_T('ابحث باسم القناة…', 'de'), 'Sendernamen suchen…');
  const englishPlaceholder = window.CF_T('ابحث باسم القناة…', 'en');
  for (const lang of ['fr', 'es', 'de', 'pt', 'ru', 'zh', 'hi', 'id', 'tr', 'ur']) {
    const translatedPlaceholder = window.CF_T('ابحث باسم القناة…', lang);
    assert.ok([...translatedPlaceholder].length < [...englishPlaceholder].length,
      `${lang} placeholder must be shorter than English`);
  }
  assert.strictEqual(window.CF_T('ابحث داخل النتائج', 'de'), 'In den Ergebnissen suchen');
  assert.strictEqual(window.CF_NUMBER(2579, 'es'), '2.579');
  assert.strictEqual(window.CF_NUMBER(1536, 'es'), '1.536');
  assert.strictEqual(window.CF_NUMBER(2579, 'de'), '2.579');
  assert.strictEqual(window.CF_NUMBER(2579, 'zh'), '2,579');
  assert.strictEqual(window.CF_NUMBER(2579, 'ar'), '2,579');
  assert.strictEqual(window.CF_T('الكل', 'es'), 'Todos');
  assert.strictEqual(window.CF_T('كل الأقمار', 'es'), 'Todos los satélites');
  const hiddenAttributeTranslations = {
    en: ['Copy frequency', 'Encrypted channel'],
    fr: ['Copier la fréquence', 'Chaîne cryptée'],
    es: ['Copiar frecuencia', 'Canal cifrado'],
    de: ['Frequenz kopieren', 'Verschlüsselter Sender'],
    pt: ['Copiar frequência', 'Canal criptografado'],
    ru: ['Скопировать частоту', 'Зашифрованный канал'],
    zh: ['复制频率', '加密频道'],
    hi: ['आवृत्ति कॉपी करें', 'एन्क्रिप्टेड चैनल'],
    id: ['Salin frekuensi', 'Saluran terenkripsi'],
    tr: ['Frekansı kopyala', 'Şifreli kanal'],
    ur: ['فریکوئنسی کاپی کریں', 'انکرپٹڈ چینل']
  };
  for (const [lang, expected] of Object.entries(hiddenAttributeTranslations)) {
    assert.strictEqual(window.CF_T('انسخ التردد', lang), expected[0], `${lang} copy-frequency accessibility text`);
    assert.strictEqual(window.CF_T('قناة مشفّرة', lang), expected[1], `${lang} encrypted-channel tooltip`);
  }
  assert.strictEqual(window.CF_T('انسخ التردد', 'ar'), 'انسخ التردد');
  assert.strictEqual(window.CF_T('قناة مشفّرة', 'ar'), 'قناة مشفّرة');
  assert.strictEqual(window.CF_FMT_APPLY('178 تردد · 943 قناة', 'es'), '178 frecuencias · 943 canales');
  assert.strictEqual(window.CF_FMT_APPLY('178 تردد · 943 قناة', 'de'), '178 Frequenzen · 943 Sender');
  assert.strictEqual(window.CF_FMT_APPLY('178 تردد · 943 قناة', 'zh'), '178 个频率 · 943 个频道');
  assert.strictEqual(window.CF_FMT_APPLY('614 قناة · 178 تردد', 'es'), '614 canales · 178 frecuencias');
  assert.strictEqual(window.CF_FMT_APPLY('614 قناة · 2.579 تردد', 'es'), '614 canales · 2.579 frecuencias');
  const { window: categoryWindow } = localeContext();
  const hotbirdHtml = fs.readFileSync(path.join(root, 'hotbird-13e.html'), 'utf8');
  const localSub = [...hotbirdHtml.matchAll(/class="sub">([^<]+)</g)]
    .find(match => /[\u0600-\u06FF]/.test(match[1]));
  assert.ok(localSub, 'find an Arabic category label followed by non-label data in a Hotbird subline');
  const sourceSub = localSub[1].trim();
  const sourceSuffix = sourceSub.slice(sourceSub.indexOf(' · '));
  for (const lang of categoryWindow.CF_LANGS.filter(code => code !== 'ar')) {
    const localizedSub = categoryWindow.CF_FMT_APPLY(sourceSub, lang);
    assert.ok(localizedSub, `Hotbird category label should format in ${lang}`);
    const localizedPrefix = localizedSub.split(' · ')[0];
    assert.notStrictEqual(localizedPrefix, sourceSub.split(' · ')[0], `category label should change in ${lang}`);
    if (lang !== 'ur') assert.ok(!/[\u0600-\u06FF]/.test(localizedPrefix), `category label should use the locale script in ${lang}`);
    assert.ok(localizedSub.endsWith(sourceSuffix), `channel metadata should be preserved in ${lang}`);
  }
  assert.strictEqual(categoryWindow.CF_FMT_APPLY(sourceSub, 'ar'), null, 'Arabic locale keeps the original label');
  const eutelsatHtml = fs.readFileSync(path.join(root, 'eutelsat-8w.html'), 'utf8');
  const summaryMatch = eutelsatHtml.match(/<p class="psub">([\s\S]*?)<\/p>/);
  assert.ok(summaryMatch, 'find the Eutelsat page subtitle source');
  const eutelsatSummary = summaryMatch[1].replace(/<[^>]+>/g, '').trim();
  const summaryParts = eutelsatSummary.split(/\s*·\s*/);
  assert.ok(summaryParts.length >= 2 && /Eutelsat/i.test(summaryParts[1]), 'the source contains a Latin Eutelsat alias');
  const dishHtml = fs.readFileSync(path.join(root, 'dish.html'), 'utf8');
  const dishSatMatch = dishHtml.match(/\[\s*'([^']+)'\s*,\s*-8\.0\s*\]/);
  assert.ok(dishSatMatch, 'find the Eutelsat option source in the dish calculator');
  const dishSat = dishSatMatch[1];
  const dishSatParts = dishSat.split(/\s*·\s*/);
  for (const lang of window.CF_LANGS.filter(code => !['ar','ur'].includes(code))) {
    const summary = window.CF_FMT_APPLY(eutelsatSummary, lang);
    assert.ok(summary, `Eutelsat subtitle should format in ${lang}`);
    assert.ok(summary.startsWith(summaryParts[1]), `stored Eutelsat alias should lead in ${lang}`);
    assert.ok(!/[\u0600-\u06FF]/.test(summary.split(' · ')[0]), `Eutelsat name should be Latin in ${lang}`);
    assert.ok(summary.endsWith(summaryParts.slice(2).join(' · ')), `Eutelsat subtitle remainder should be preserved in ${lang}`);
    assert.strictEqual(window.CF_FMT_APPLY(dishSat, lang), dishSatParts[1], `dish option should prefer the stored alias in ${lang}`);
  }
  for (const lang of ['ar','ur']) {
    assert.strictEqual(window.CF_FMT_APPLY(eutelsatSummary, lang), null, `${lang} keeps the original Eutelsat text`);
    assert.strictEqual(window.CF_FMT_APPLY(dishSat, lang), null, `${lang} keeps the original dish option`);
  }
  const dynamicCountKey = Object.keys(window.CF_CAT.en).find(key => /\(\d+\)$/.test(key) &&
    window.CF_LANGS.filter(code => code !== 'ar').every(code => window.CF_CAT[code][key]));
  assert.ok(dynamicCountKey, 'find a catalog entry with a parenthetical dynamic count');
  const dynamicCountSource = dynamicCountKey.replace(/\d+(?=\))/, '1083');
  for (const lang of window.CF_LANGS.filter(code => code !== 'ar')) {
    const expected = window.CF_CAT[lang][dynamicCountKey].replace(/\d+(?=\))/, '1083');
    assert.strictEqual(window.CF_FMT_APPLY(dynamicCountSource, lang), expected,
      `dynamic parenthetical count should be translated for ${lang}`);
    assert.strictEqual(window.CF_T(dynamicCountSource, lang), expected,
      `CF_T should translate dynamic parenthetical count for ${lang}`);
  }
  assert.strictEqual(window.CF_FMT_APPLY('614 تردد و2.579 قناة على 12 أقمار: نايل سات، هوت بيرد', 'es'), '614 frecuencias y 2.579 canales en 12 satélites: Nilesat y Hotbird.');
  assert.strictEqual(window.CF_FMT_APPLY('178 تردد و943 قناة على 12 أقمار: نايل سات، هوت بيرد', 'es'), '178 frecuencias y 943 canales en 12 satélites: Nilesat y Hotbird.');
  assert.strictEqual(window.CF_FMT_APPLY('178 تردد و943 قناة على 12 أقمار: نايل سات، هوت بيرد', 'de'), '178 Frequenzen und 943 Sender auf 12 Satelliten: Nilesat und Hotbird.');
  assert.strictEqual(window.CF_FMT_APPLY('178 تردد و943 قناة على 12 أقمار: نايل سات، هوت بيرد', 'zh'), '178 个频率和 943 个频道，覆盖 12 颗卫星：Nilesat、Hotbird。');
  assert.strictEqual(window.CF_FMT_APPLY('614 قناة · 178 تردد · آخر تحديث للبيانات: 27 ديسمبر 2026', 'es'), '614 canales · 178 frecuencias · datos actualizados: 27 diciembre 2026');
  assert.strictEqual(window.CF_FMT_APPLY('614 قناة · 178 تردد · آخر تحديث للبيانات: 27 ديسمبر 2026', 'de'), '614 Sender · 178 Frequenzen · Seitendaten aktualisiert: 27. Dezember 2026');
  for (const lang of window.CF_LANGS.filter(code => code !== 'ar')) {
    const summary = window.CF_FMT_APPLY('178 تردد و943 قناة على 12 أقمار: نايل سات، هوت بيرد', lang);
    assert.ok(summary, `missing summary format for ${lang}`);
    assert.ok(summary.indexOf('178') < summary.indexOf('943'), `frequency/channel count order changed in ${lang}: ${summary}`);
    assert.ok(!/[{](?:x|f|c)[}]/.test(summary), `unresolved placeholder in ${lang}: ${summary}`);
    const pair = window.CF_FMT_APPLY('614 قناة · 178 تردد', lang);
    assert.ok(pair, `missing count pair for ${lang}`);
    assert.ok(pair.indexOf('614') < pair.indexOf('178'), `channel/frequency count order changed in ${lang}: ${pair}`);
  }
}

// Exercise the real language layer with a tiny DOM model. It must translate option text,
// preserve option values, translate marked common-word units, and leave the brand alone.
{
  const { window, context } = localeContext();
  const makeParent = (nodeName, value, classes = [], attrs = {}) => ({
    nodeName,
    value,
    textContent: '',
    getAttribute(name) { return attrs[name] ?? null; },
    setAttribute(name, next) { attrs[name] = next; },
    closest(selector) {
      if (selector === 'a.brand, .brand' && classes.includes('brand')) return this;
      if (selector === '[data-cf-term]' && attrs['data-cf-term']) return this;
      return null;
    }
  });
  const brandParent = makeParent('A', undefined, ['brand']);
  const frequencyParent = makeParent('SPAN', undefined, [], { 'data-cf-term': 'frequency-unit' });
  const channelParent = makeParent('SPAN', undefined, [], { 'data-cf-term': 'channel-count' });
  const channelOption = makeParent('OPTION', 'all');
  const qualityOption = makeParent('OPTION', 'all');
  const satelliteOption = makeParent('OPTION', 'all-sats');
  const searchInput = makeParent('INPUT', undefined, [], { placeholder: 'ابحث باسم القناة…', 'aria-label': 'ابحث داخل النتائج' });
  const copyButton = makeParent('BUTTON', undefined, [], { 'aria-label': 'انسخ التردد' });
  const encryptedTitle = makeParent('SPAN', undefined, [], { title: 'قناة مشفّرة' });
  const nodes = [
    { nodeName: '#text', nodeValue: 'نطاق', parentNode: brandParent },
    { nodeName: '#text', nodeValue: 'تردد', parentNode: frequencyParent },
    { nodeName: '#text', nodeValue: 'قناة', parentNode: channelParent },
    { nodeName: '#text', nodeValue: 'الكل', parentNode: channelOption },
    { nodeName: '#text', nodeValue: 'الكل', parentNode: qualityOption },
    { nodeName: '#text', nodeValue: 'كل الأقمار', parentNode: satelliteOption }
  ];
  Object.defineProperty(frequencyParent, 'textContent', {
    get() { return nodes[1].nodeValue; },
    set(value) { nodes[1].nodeValue = value; }
  });
  Object.defineProperty(channelParent, 'textContent', {
    get() { return nodes[2].nodeValue; },
    set(value) { nodes[2].nodeValue = value; }
  });
  const document = {
    readyState: 'complete',
    body: {},
    documentElement: {},
    querySelector() { return null; },
    querySelectorAll(selector) {
      if (selector === '[data-cf-term]') return [frequencyParent, channelParent];
      if (selector === '[placeholder]') return [searchInput];
      if (selector === '[aria-label]') return [searchInput, copyButton];
      if (selector === '[title]') return [encryptedTitle];
      return [];
    },
    createTreeWalker(_root, _whatToShow, filter) {
      let index = -1;
      return {
        currentNode: null,
        nextNode() {
          while (++index < nodes.length) {
            const candidate = nodes[index];
            if (filter.acceptNode(candidate) === context.NodeFilter.FILTER_ACCEPT) {
              this.currentNode = candidate;
              return true;
            }
          }
          return false;
        }
      };
    }
  };
  context.document = document;
  context.location = { search: '?lang=es', pathname: '/', href: 'https://example.test/?lang=es' };
  context.localStorage = { getItem() { return null; }, setItem() {} };
  context.URL = URL;
  context.URLSearchParams = URLSearchParams;
  context.NodeFilter = { SHOW_TEXT: 4, FILTER_REJECT: 2, FILTER_ACCEPT: 1 };
  context.setTimeout = function() {};
  vm.runInContext(fs.readFileSync(path.join(root, 'cf-lang.js'), 'utf8'), context, { filename: 'cf-lang.js' });

  assert.strictEqual(window.CF_LANG, 'es');
  assert.strictEqual(nodes[0].nodeValue, 'نطاق', 'brand text in .brand must stay Arabic');
  assert.strictEqual(nodes[1].nodeValue, 'Frecuencias', 'marked ordinary frequency unit must use the catalog');
  assert.strictEqual(nodes[2].nodeValue, 'Canales', 'marked channel count must use the locale plural');
  assert.strictEqual(nodes[3].nodeValue, 'Todos', 'visible option text must translate');
  assert.strictEqual(nodes[4].nodeValue, 'Todos', 'visible option text must translate in every filter');
  assert.strictEqual(nodes[5].nodeValue, 'Todos los satélites', 'all-satellites option must translate');
  assert.strictEqual(searchInput.getAttribute('placeholder'), 'Buscar canal…');
  assert.strictEqual(searchInput.getAttribute('aria-label'), 'Buscar en los resultados');
  assert.strictEqual(copyButton.getAttribute('aria-label'), 'Copiar frecuencia');
  assert.strictEqual(encryptedTitle.getAttribute('title'), 'Canal cifrado');
  assert.strictEqual(channelOption.value, 'all', 'option value must remain unchanged');
  assert.strictEqual(qualityOption.value, 'all', 'option value must remain unchanged');
  assert.strictEqual(satelliteOption.value, 'all-sats', 'option value must remain unchanged');
  assert.strictEqual(document.documentElement.dir, 'ltr');
}

// Dish presets: Latin-script routes show only the Latin alias; Arabic and Urdu routes keep the Arabic source.
{
  const langs = ['ar','en','fr','es','de','pt','ru','zh','hi','id','tr','ur'];
  const dishHtml = fs.readFileSync(path.join(root, 'dish.html'), 'utf8');
  const citiesBlock = dishHtml.match(/var CITIES = \[([\s\S]*?)\n  \];/);
  const satellitesBlock = dishHtml.match(/var SATS = \[([\s\S]*?)\n  \];/);
  assert.ok(citiesBlock && satellitesBlock, 'find the dish preset source arrays');
  const cityLabels = [...citiesBlock[1].matchAll(/\['([^']+)',\s*-?\d+\.\d+,\s*-?\d+\.\d+\]/g)].map(match => match[1]);
  const satelliteLabels = [...satellitesBlock[1].matchAll(/\['([^']+)',\s*-?\d+\.\d+\]/g)].map(match => match[1]);
  assert.strictEqual(cityLabels.length, 19, 'all preset cities are covered');
  assert.strictEqual(satelliteLabels.length, 5, 'all dish satellites are covered');
  for (const lang of langs) {
    const { window, context } = localeContext();
    const nodes = [];
    function makeOption(text, value) {
      const option = { nodeName: 'OPTION', value, __cfFixedSelectLabel: false };
      const node = { nodeName: '#text', nodeValue: text, parentNode: option };
      Object.defineProperty(option, 'textContent', {
        get() { return node.nodeValue; },
        set(next) { node.nodeValue = next; }
      });
      nodes.push(node);
      return option;
    }
    const cities = cityLabels.map((text, i) => makeOption(text, String(i)));
    const satellites = satelliteLabels.map(text => makeOption(text, text.split(' · ')[0]));
    const citySelect = { id: 'city', options: cities };
    const satelliteSelect = { id: 'sat', options: satellites };
    const document = {
      readyState: 'complete', body: {}, documentElement: {},
      querySelector() { return null; },
      querySelectorAll(selector) {
        return selector === 'select#city, select#sat' ? [citySelect, satelliteSelect] : [];
      },
      createTreeWalker(_root, _whatToShow, filter) {
        let index = -1;
        return {
          currentNode: null,
          nextNode() {
            while (++index < nodes.length) {
              const candidate = nodes[index];
              if (filter.acceptNode(candidate) === context.NodeFilter.FILTER_ACCEPT) {
                this.currentNode = candidate;
                return true;
              }
            }
            return false;
          }
        };
      }
    };
    context.document = document;
    context.location = {
      search: '', pathname: `/channel-frequencies/${lang}/dish/`,
      href: `https://example.test/channel-frequencies/${lang}/dish/`, origin: 'https://example.test'
    };
    context.history = { replaceState() {} };
    context.URL = URL;
    context.URLSearchParams = URLSearchParams;
    context.NodeFilter = { SHOW_TEXT: 4, FILTER_REJECT: 2, FILTER_ACCEPT: 1 };
    context.setTimeout = function() {};
    vm.runInContext(fs.readFileSync(path.join(root, 'cf-lang.js'), 'utf8'), context, { filename: 'cf-lang.js' });
    const keepArabic = lang === 'ar' || lang === 'ur';
    cityLabels.forEach((source, i) => {
      const [arabic, latin] = source.split(' · ');
      assert.strictEqual(cities[i].textContent, keepArabic ? arabic : latin, `${lang} city option ${i} should use one name only`);
      assert.strictEqual(cities[i].value, String(i), `${lang} city option value ${i} must not change`);
      if (!keepArabic) assert.ok(!/[\u0600-\u06FF]/.test(cities[i].textContent), `${lang} city option ${i} should not leak Arabic`);
    });
    satelliteLabels.forEach((source, i) => {
      const [arabic, latin] = source.split(' · ');
      assert.strictEqual(satellites[i].textContent, keepArabic ? arabic : latin, `${lang} satellite option ${i} should use one name only`);
      assert.strictEqual(satellites[i].value, arabic, `${lang} satellite option value ${i} must not change`);
      if (!keepArabic) assert.ok(!/[\u0600-\u06FF]/.test(satellites[i].textContent), `${lang} satellite option ${i} should not leak Arabic`);
    });
  }
}

console.log('cf-lang catalog, format, option, and brand-boundary checks passed');
