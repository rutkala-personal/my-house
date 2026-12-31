// All names, the words of docs/dev/e2e with their parameters, the two browsers and the lines of the output: .assembly/agreed/app/src/store/isolationCheck.mjs. The check builds
// the real program, puts it at / and under /next/ with namespace.js (PLAT-050) and bring.html (PLAT-051), and starts
// isolationCheck.mjs on that site and on sites with one fault each.
export const PROVES = ["app/src/store/isolationCheck.mjs"];
import { report, same } from '../../../../proof/worlds/cases.mjs';
import { STORE, first, missing, site, start, withBuild } from '../../../../proof/worlds/site.mjs';

const lacks = missing(['isolationCheck.mjs', 'namespace.js', 'bring.html', 'bringProjects.js']);
const inPage = (t, code) => { t.index = first(t.index, `<script>${code}</script>`); };
const SITES = {
  good: () => {},
  // the new version without its naming script
  bare: (t) => { t.index = t.present; },
  // looks for the old projects without aborting: an empty myhouse-store is left behind, and / cannot store anything
  shell: (t) => inPage(t, `indexedDB.open('myhouse-store', 1);`),
  // the new version marks the old projects as moved
  marks: (t) => { t.program += `
{ const r = indexedDB.open('myhouse-store', 1); r.onupgradeneeded = () => r.transaction.abort(); r.onsuccess = () => { const c = r.result, s = c.transaction('refs', 'readwrite').objectStore('refs'), g = s.get('main'); g.onsuccess = () => { if (g.result) s.put(g.result + ' ', 'main'); }; }; }`; },
  // the present version writes under a name of the new one
  back: (t) => { t.present = first(t.present, `<script>localStorage.setItem('mhn.myhouse.shell.prefs', '{}');</script>`); },
  // the copy says "done" and brings nothing
  empty: (t) => { t.program = `document.querySelector('[data-testid="bring"]').onclick = () => { document.querySelector('[data-testid="bring-result"]').dataset.state = 'done'; };`; },
};
const seen = lacks.length ? new Error(`not there: ${lacks.join(', ')}`) : await withBuild(async (folder) => {
  const out = {}, left = Object.entries(SITES);
  await Promise.all([1, 2, 3].map(async () => { for (let s; (s = left.shift());) out[s[0]] = await start('node', [`${STORE}isolationCheck.mjs`, await site(folder, s[0], s[1])]); }));
  return out;
}).catch((e) => e);

const look = (name, test) => () => { if (seen instanceof Error) throw seen; return test(seen[name]); };
const says = (r, words) => (r.exit === 1 && words.test(r.out)) || `exit ${r.exit}, it says: ${r.out}`;
await report([
  ['S-PLAT-053-1', 'exit 0, entries of / changed: 0', look('good', (r) => same([r.exit, r.out.trim().split('\n').at(-1), /^changed/m.test(r.out)], [0, '0 faults', false]))],
  ['S-PLAT-053-1', 'an old entry that changed is named', look('marks', (r) => says(r, /^changed myhouse-store\/refs\/main$/m))],
  ['S-PLAT-053-1', 'the other way: / changes an entry of the new version', look('back', (r) => says(r, /^changed localStorage\/mhn\.myhouse\.shell\.prefs$/m))],
  ['S-PLAT-053-2', 'exit 1 without the naming script, and the output names myhouse-store', look('bare', (r) => says(r, /^(changed|new without a name of its own:) myhouse-store/m))],
  ['S-PLAT-053-3', 'the new version first, then /: errors at / 0, exit 0', look('good', (r) => same([r.exit, /error at/.test(r.out)], [0, false]))],
  ['S-PLAT-053-3', 'an empty myhouse-store that the new version left behind is found', look('shell', (r) => says(r, /^(error at \/|step failed|new without)/m))],
  ['S-PLAT-053-3', 'a copy that brings nothing is found', look('empty', (r) => says(r, /^step failed: .*28/m))],
]);
