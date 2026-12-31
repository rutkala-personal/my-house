// All names and answers: .assembly/agreed/app/src/store/namespace.js. The page of the new version is served at /next/ with
// the script first in its head; a frame of the present version, at /old.html, shows what the browser really holds.
export const PROVES = ["app/src/store/namespace.js"];
import { existsSync, readFileSync } from 'node:fs';
import { report, same } from '../../../../proof/worlds/cases.mjs';
import { differences, dump, withBrowser } from '../../../../docs/dev/e2e/browser.mjs';
import { NEW, OLD, WATCH, storeProgram } from '../../../../proof/worlds/bring.mjs';
import { lookAtNames } from '../../../../proof/worlds/names.mjs';

const FILE = 'app/src/store/namespace.js', head = '<!doctype html><html><head><meta charset="utf-8">';
const files = { '/store.js': await storeProgram(), '/old.html': `${head}<script src="/store.js"></script></head><body></body></html>`,
  '/next/': `${head}<script src="namespace.js"></script><script src="/store.js"></script></head><body><div id="root"></div></body></html>`,
  '/next/namespace.js': existsSync(FILE) ? readFileSync(FILE, 'utf8') : undefined };

const seen = existsSync(FILE) && await withBrowser(files, async ({ base, fresh }) => {
  const open = async (prepare = async () => {}) => {
    const profile = await fresh(), old = await profile.newPage(), page = await profile.newPage(), errors = [];
    await old.goto(`${base}/old.html`);
    await prepare((word, ...a) => old.evaluate((w, x) => App[w](...x), word, a));
    const was = await dump(old, OLD);
    page.on('pageerror', (e) => errors.push(e.message));
    await page.evaluateOnNewDocument(WATCH);
    await page.goto(`${base}/next/`);
    await page.waitForFunction(() => document.documentElement.dataset.mhn === 'ready', { timeout: 5000 }).catch(() => { throw new Error(`the script never says that it is ready ${errors.join('; ')}`); });
    const names = () => old.evaluate(async () => (await indexedDB.databases()).map((d) => d.name).sort());
    const notice = await page.evaluate(() => { const n = document.querySelector('[data-testid="bring-notice"]'); return n && { text: n.textContent, links: [...n.querySelectorAll('a')].map((a) => new URL(a.href).pathname).sort(), first: document.body.firstElementChild === n }; });
    const log = await page.evaluate(() => window.__log);
    return { page, old, notice, names, log, was, now: await dump(old, OLD) };
  };
  const run = async (steps) => { try { return await steps(); } catch (e) { return e; } };
  return {
    stored: await run(async () => {
      const w = await open();
      const seen = await w.page.evaluate(lookAtNames);
      await w.page.evaluate(async () => { await App.own('myhouse-store'); await new Promise((r) => { const q = indexedDB.open('myhouse-underlay-tiles', 1); q.onsuccess = () => { q.result.close(); r(); }; }); });
      return { ...seen, names: await w.names(), listed: await w.page.evaluate(async () => (await indexedDB.databases()).map((d) => d.name).sort()), next: await dump(w.old, NEW) };
    }),
    two: await run(async () => {
      const w = await open((app) => app('present', OLD));
      // "remove everything" in the new version: its own database only
      await w.page.evaluate(() => new Promise((r) => { const q = indexedDB.deleteDatabase('myhouse-store'); q.onsuccess = q.onerror = q.onblocked = r; }));
      return { ...w, after: await w.names() };
    }),
    used: await run(() => open(async (app) => { await app('present', OLD); await app('own', NEW, { deleted: true }); })),
    bare: await run(() => open((app) => app('entries', OLD))),
    none: await run(async () => { const w = await open(); return { ...w, list: await w.names() }; }),
  };
}).catch((e) => e);

const look = (name, test) => () => { if (!existsSync(FILE)) return `${FILE} is not there`; if (seen instanceof Error) throw seen; if (seen[name] instanceof Error) throw seen[name]; return test(seen[name]); };
const store = [['mhn.myhouse.x', 'mhn.y', 'myhouse.x'], ['next', 'present', 2, ['myhouse.x', 'y'], null, null], ['mhn.myhouse.x', 'myhouse.x'], ['myhouse.x']];
await report([
  ['S-PLAT-050-1', 'key mhn.myhouse.x in localStorage; the present entry stays', look('stored', (s) => same(s.localStorage, store))],
  ['S-PLAT-050-1', 'the same in sessionStorage', look('stored', (s) => same(s.sessionStorage, store))],
  ['S-PLAT-050-1', 'databases: myhouse-next and mhn.myhouse-underlay-tiles', look('stored', (s) => same([s.names.reverse().join(' and '), s.listed], ['myhouse-next and mhn.myhouse-underlay-tiles', ['myhouse-store', 'myhouse-underlay-tiles']]))],
  ['S-PLAT-050-1', 'the store of the program works in it on its first use', look('stored', (s) => same(Object.keys(s.next.tables).length + Object.keys(s.next.tables.commits).length, 6))],
  ['S-PLAT-050-1', 'caches', look('stored', (s) => same(s.caches, [['mhn.tiles', 'tiles'], ['tiles'], true, 'next', null, true, ['tiles']]))],
  ['S-PLAT-050-1', 'locks: another tab of the new version is seen, one of the present version is not', look('stored', (s) => same(s.locks, [null, ['tab'], ['mhn.tab', 'present-tab']]))],
  ['S-PLAT-050-1', 'channels', look('stored', (s) => same(s.channel, [['hello'], 'c']))],
  ['S-PLAT-050-2', 'links: bring.html and the present version', look('two', (s) => same([s.notice?.links, s.notice?.first, /[ąćęłńóśźż].*[a-z]/i.test(s.notice?.text)], [['/', '/next/bring.html'], true, true]))],
  ['S-PLAT-050-2', 'the present database is only read', look('two', (s) => same([s.log.filter((l) => l.endsWith(OLD)), differences(s.was, s.now), differences(s.now, s.was)], [[], [], []]))],
  ['S-PLAT-050-2', 'removing the database in the new version leaves the present one', look('two', (s) => same(s.after, [OLD]))],
  ['S-PLAT-050-2', 'no line once the new version has a project, also one in its bin', look('used', (s) => same(s.notice, null))],
  ['S-PLAT-050-2', 'no line when the present version has no project', look('bare', (s) => same(s.notice, null))],
  ['S-PLAT-050-3', 'databases named myhouse-store: 0, and no empty myhouse-next either', look('none', (s) => same([s.list.filter((n) => n === OLD).length, s.list, s.notice], [0, [], null]))],
]);
