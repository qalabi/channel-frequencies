const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');

const source = fs.readFileSync(path.join(__dirname, '..', 'live-freqs.js'), 'utf8');

async function renderNote(position, data) {
  const note = { innerHTML: '' };
  const window = { fetch: true };
  const document = {
    readyState: 'complete',
    querySelector(selector) {
      return selector === 'p.note' ? note : null;
    },
    querySelectorAll() { return []; },
    documentElement: { setAttribute() {} },
  };
  const context = {
    document,
    location: { pathname: `/${position}.html` },
    window,
    fetch: () => Promise.resolve({ ok: true, json: () => Promise.resolve(data) }),
    Promise,
  };
  vm.runInNewContext(source, context, { filename: 'live-freqs.js' });
  await new Promise(resolve => setImmediate(resolve));
  return { note: note.innerHTML, live: window.__fqLive };
}

(async () => {
  const base = {
    generated: '2026-12-28',
    positions: [{ key: 'nilesat-7w', transponders: [] }],
  };
  const generic = await renderNote('nilesat-7w', base);
  assert.equal(generic.note, 'آخر تحديث لبيانات الترددات على KingOfSat هو <b>28 ديسمبر 2026</b>.');
  assert.equal(generic.live.generated, '2026-12-28');

  const held = await renderNote('badr-26e', {
    ...base,
    positions: [{ key: 'badr-26e', transponders: [] }],
    quarantined_positions: { 'badr-26e': { status: 'quarantined' } },
  });
  assert.equal(held.note, 'آخر تحديث لبيانات الترددات على KingOfSat هو <b>28 ديسمبر 2026</b>، ونُبقي بيانات بدر من اللقطة السابقة لأن تغييرات تردداته لم تتأكد بعد.');

  const released = await renderNote('badr-26e', {
    generated: base.generated,
    positions: [{ key: 'badr-26e', transponders: [] }],
  });
  assert.equal(released.note, 'آخر تحديث لبيانات الترددات على KingOfSat هو <b>28 ديسمبر 2026</b>.');
  console.log('live-freqs banner copy tests passed');
})().catch(error => {
  console.error(error);
  process.exitCode = 1;
});
