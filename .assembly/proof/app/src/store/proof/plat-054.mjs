// How the program is started and what it makes: .assembly/agreed/app/src/store/publishSite.mjs. Both builds are the real
// program, told apart by one file each. Two projects are made at / by hand of the browser and brought into the new version.
export const PROVES = ["app/src/store/publishSite.mjs", "app/package.json", "app/src/store/bring.html", "app/src/store/namespace.js"];
import { cpSync, existsSync, readFileSync, readdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { report, same } from '../../../../proof/worlds/cases.mjs';
import { withBrowser } from '../../../../docs/dev/e2e/browser.mjs';
import { bringProjects, everything, makeProject, openProject, person } from '../../../../docs/dev/e2e/flows.mjs';
import { first, missing, start, withBuild } from '../../../../proof/worlds/site.mjs';

const lacks = missing(['publishSite.mjs', 'isolationCheck.mjs', 'namespace.js', 'bring.html', 'bringProjects.js']);
const files = (folder) => Object.fromEntries(readdirSync(folder, { recursive: true, withFileTypes: true }).filter((e) => e.isFile()).map((e) => [join(e.parentPath, e.name).slice(folder.length + 1), readFileSync(join(e.parentPath, e.name)).toString('base64')]));
const scripts = (html) => [...html.matchAll(/<script\b[^>]*?src="([^"]+)"/g)].map((m) => m[1].replace(/^\.\//, ''));
/** What differs between the present build and a folder of the site, without the folders app and next. */
const unlike = (was, now) => [...new Set([...Object.keys(was), ...Object.keys(now)])].filter((f) => !/^(app|next)\//.test(f) && was[f] !== now[f]);
// a worker does not run namespace.js, so it reaches the old projects
const WORKER = `<script>addEventListener('load', () => new Worker(URL.createObjectURL(new Blob(["const r = indexedDB.open('myhouse-store', 1); r.onupgradeneeded = () => r.transaction.abort(); r.onsuccess = () => { const s = r.result.transaction('refs', 'readwrite').objectStore('refs'), g = s.get('main'); g.onsuccess = () => { if (g.result) s.put(g.result + ' ', 'main'); }; };"]))));</script>`;

const seen = lacks.length ? new Error(`not there: ${lacks.join(', ')}`) : await withBuild(async (folder) => {
  const build = (name, change = (x) => x) => {
    const at = join(folder, name);
    cpSync(join(folder, 'build'), at, { recursive: true }); writeFileSync(join(at, `${name}.txt`), name);
    writeFileSync(join(at, 'index.html'), change(readFileSync(join(at, 'index.html'), 'utf8')));
    return at;
  };
  const present = build('present'), next = build('new'), broken = build('broken', (html) => first(html, WORKER));
  const was = files(present), wasNew = files(next);
  const publish = async (from, name) => { const site = join(folder, name); return { site, ...await start('npm', ['run', 'publish-site', '--prefix', 'app', '--', present, from, site], 200) }; };
  const [good, bad] = await Promise.all([publish(next, 'good'), publish(broken, 'bad')]);
  const now = files(good.site), text = (f) => (now[f] === undefined ? '' : Buffer.from(now[f], 'base64').toString());
  const copy = !existsSync(join(good.site, 'next')) ? {} : await withBrowser((p) => { const f = join(good.site, p.endsWith('/') ? `${p}index.html` : p); return existsSync(f) ? readFileSync(f) : undefined; }, async ({ base, fresh }) => {
    const { page } = await person(await fresh());
    const a = await makeProject(page, `${base}/`, 3, 4), b = await makeProject(page, `${base}/`, 6, 5);
    const before = await everything(page), state = await bringProjects(page, `${base}/next/`);
    const rows = await page.$$eval('[data-testid="bring-result"] [data-project]', (l) => l.map((e) => e.dataset.state));
    const after = await everything(page);
    await openProject(page, `${base}/next/`, a, 3, 4); await openProject(page, `${base}/next/`, b, 6, 5);
    return { state, rows, changed: Object.keys(before).filter((k) => before[k] !== after[k]) };
  }).catch((e) => ({ state: e.message }));
  const part = (prefix, all) => Object.fromEntries(Object.entries(all).filter(([f]) => f.startsWith(prefix)).map(([f, v]) => [f.slice(prefix.length), v]));
  const left = files(bad.site);
  return { good, bad, was, now, left, inputs: [unlike(was, files(present)), unlike(wasNew, files(next))], app: part('app/', now), next: part('next/', now), wasNew, text, copy, badApp: part('app/', left) };
}).catch((e) => e);

const look = (test) => () => { if (seen instanceof Error) throw seen; return test(seen); };
await report([
  ['S-PLAT-054-1', 'it ends with 0', look((s) => s.good.exit === 0 || `exit ${s.good.exit}: ${s.good.out.slice(-160)}`)],
  ['S-PLAT-054-1', 'difference at / and /app/: none', look((s) => same([unlike(s.was, s.now), unlike(s.was, s.app)].map((l) => l.join() || 'none'), ['none', 'none']))],
  ['S-PLAT-054-1', 'the first script in next/index.html is namespace.js, the same in every other page', look((s) => same(['index.html', 'shell-demo.html'].map((f) => scripts(s.text(`next/${f}`))[0]), ['namespace.js', 'namespace.js']))],
  ['S-PLAT-054-1', 'namespace.js in next/bring.html: absent', look((s) => same([scripts(s.text('next/bring.html')), /namespace/.test(s.text('next/bring.html'))], [['bringProjects.js'], false]))],
  ['S-PLAT-054-1', 'the rest of /next/ is the new build', look((s) => same(unlike(s.wasNew, s.next).sort(), ['bring.html', 'bringProjects.js', 'index.html', 'namespace.js', 'shell-demo.html']))],
  ['S-PLAT-054-1', 'two projects made at /, button in bring.html: both copied, and both open under /next/', look((s) => same([s.copy.state, s.copy.rows, s.copy.changed], ['done', ['copied', 'copied'], []]))],
  ['S-PLAT-054-1', 'the two builds are left as they were', look((s) => same(s.inputs, [[], []]))],
  ['S-PLAT-054-2', 'exit 1, and the output names the entry that changed', look((s) => (s.bad.exit === 1 && /changed myhouse-store\/refs\/main/.test(s.bad.out)) || `exit ${s.bad.exit}: ${s.bad.out.slice(-160)}`)],
  ['S-PLAT-054-2', 'folder next: absent; / and /app/ are still there', look((s) => same([existsSync(join(s.bad.site, 'next')) || Object.keys(s.left).some((f) => f.startsWith('next/')) ? 'there' : 'absent', unlike(s.was, s.left), unlike(s.was, s.badApp)], ['absent', [], []]))],
]);
