// The page and its button: proof/worlds/bring.mjs says at its top what a check can rely on (names, states, order of writing).
// Settled here:
// - An empty "myhouse-next" still gets the plain copy of PLAT-051: the same versions, no joined one and no ref "present".
// - The joined version is a record of the table commits as app/src/store/versioned.ts writes it ({ id, parent, branch, message, at,
//   tree, changed }; the id is "v" and 20 hex digits); its parent is the version "main" stood on. "present" is the old "main".
// - All old versions and their objects are copied, also those of projects left out or deleted: they are the history.
// - A waiting file (table blobs) or draft is copied only when "myhouse-next" has none under its key; a draft only for an added project.
//   Helpers: app/src/store/yaml.ts, app/src/store/schema.ts, app/src/store/bytes.ts. mergeManifest is not exported: write it here.
// - Nothing to add: no new version, no change at all.
// - blobs/manifest.yaml, form in bring.mjs: "blobs" is joined by path (sorted with localeCompare), "sources" by id; also when the
//   new version has none. Header 'my-house blob manifest (myhouse.blobs/1) – canonical file written by the app.'
//   When it gains no entry its stored text stays as it is.
// - A new object stands under "sha256:" and sha256Hex of its text. Before the first parseYaml: await yamlReady().
export const PROVES = ["app/src/store/bringProjects.js"];
import { report, same } from '../../../../proof/worlds/cases.mjs';
import { differences, newest, projects, treeOf } from '../../../../docs/dev/e2e/browser.mjs';
import { NEW, OLD, spoil, withBring } from '../../../../proof/worlds/bring.mjs';

const both = async (b) => ({ old: await b.dump(OLD), now: await b.dump(NEW) });
const seen = await withBring(async (fresh) => {
  const run = async (own, steps) => { try { const b = await fresh(); await b.app('present', OLD); if (own) await b.app('own', NEW, own); return await steps(b, await both(b)); } catch (e) { return e; } };
  const entries = async (b) => ({ old: await b.app('entries', OLD), now: await b.app('entries', NEW) });
  const press = async (b, was) => ({ was, said: await b.press(), ...(await both(b)), entries: await entries(b) });
  return {
    beside: await run({ photos: ['own'] }, press),
    bare: await run({ photos: [] }, press),
    clash: await run({ photos: ['clash'] }, press),
    again: await run(null, async (b) => { await b.press(); await b.app('change', NEW); return press(b, await both(b)); }),
    mixed: await run(null, async (b) => { await b.press(); await b.app('change', NEW, 'lato'); return press(b, await both(b)); }),
    broken: await run({ photos: ['own'] }, async (b, was) => ({ was, said: await b.press(spoil(`if (table === 'commits') throw new DOMException('full', 'QuotaExceededError'); return value;`)), ...(await both(b)) })),
  };
}).catch((e) => e);

const look = (name, test) => () => { if (seen instanceof Error) throw seen; if (seen[name] instanceof Error) throw seen[name]; return test(seen[name]); };
const part = (db, id) => Object.fromEntries(Object.entries(newest(db)).filter(([p]) => p.startsWith(`workspaces/${id}/`)));
const main = (db) => JSON.parse(db.tables.refs.main);
const states = (c) => Object.fromEntries(Object.entries(c.said.projects).map(([k, v]) => [k, v.state]));
const taken = (s) => ['added', 'copied'].includes(s); // PLAT-058 says "copied" for a project that was added
await report([
  ['S-PLAT-057-1', 'projects 3', look('beside', (c) => same([projects(c.now).length, projects(c.now)], [3, ['anna', 'lato', 'own']]))],
  ['S-PLAT-057-1', 'projects replaced 0: each has the files it had', look('beside', (c) => same([part(c.now, 'own'), part(c.now, 'anna'), part(c.now, 'lato')], [part(c.was.now, 'own'), part(c.old, 'anna'), part(c.old, 'lato')]))],
  ['S-PLAT-057-1', 'the versions, texts and files of both sides are all there', look('beside', (c) => same([...differences(c.was.now, c.now, (t) => t === 'refs'), ...differences(c.old, c.now, (t) => t === 'refs' || t === 'drafts')], []))],
  ['S-PLAT-057-1', 'one joined version on the old one; "present" is the old newest version', look('beside', (c) => {
    const id = main(c.now), v = JSON.parse(c.now.tables.commits[id] ?? '{}');
    return same([/^v[0-9a-f]{20}$/.test(id), v.id === id, v.parent, v.branch, c.now.tables.refs.present, Object.keys(c.now.tables.commits).length], [true, true, main(c.was.now), 'main', c.old.tables.refs.main, 6]);
  })],
  ['S-PLAT-057-1', 'the unsaved drafts came along, on the joined version', look('beside', (c) => same(c.now.tables.drafts, Object.fromEntries(Object.entries(c.old.tables.drafts).map(([k, v]) => [k, JSON.stringify({ ...JSON.parse(v), baseVersion: main(c.now) })]))))],
  ['S-PLAT-057-1', 'both are named as added; the file of the same name stays and is named', look('beside', (c) => same([taken(states(c).anna), taken(states(c).lato), c.said.files, newest(c.now)['tenant.yaml']], [true, true, { 'tenant.yaml': 'left-out' }, newest(c.was.now)['tenant.yaml']]))],
  ['S-PLAT-057-1', 'the old database is as it was and was only read', look('beside', (c) => same([differences(c.was.old, c.old), differences(c.old, c.was.old), c.said.touched], [[], [], []]))],
  ['S-PLAT-057-1', 'a copy that breaks off changes nothing people see', look('broken', (c) => same([c.said.state, differences(c.was.now, c.now), treeOf(c.now, 'present')], ['failed', [], {}]))],
  ['S-PLAT-057-2', 'projects replaced 0: nothing at all is changed by the second press', look('again', (c) => same([differences(c.was.now, c.now), differences(c.now, c.was.now), /changed here/.test(newest(c.now)['workspaces/anna/components/photos/files.yaml'])], [[], [], true]))],
  ['S-PLAT-057-2', 'named: that project, by its name', look('again', (c) => same([states(c), /Dom Anny/.test(c.said.projects.anna?.text)], [{ anna: 'left-out', lato: 'left-out' }, true]))],
  ['S-PLAT-057-2', 'one changed here, one missing: only the missing one is added, the draft of the other stays', look('mixed', (c) => same([part(c.now, 'anna'), part(c.now, 'lato'), c.now.tables.drafts['anna@main#tab-1'], states(c).anna], [part(c.was.now, 'anna'), part(c.old, 'lato'), c.was.now.tables.drafts['anna@main#tab-1'], 'left-out']))],
  ['S-PLAT-057-3', 'entries of the old projects missing from blobs/manifest.yaml: 0', look('beside', (c) => same([Object.keys(c.now.tables.objects).filter((k) => !/^sha256:[0-9a-f]{64}$/.test(k)).length, Object.keys(c.entries.old).length, Object.keys(c.entries.now).length, Object.entries(c.entries.old).filter(([p, e]) => same(c.entries.now[p], e) !== true).length], [0, 2, 3, 0]))],
  ['S-PLAT-057-3', 'the same when the new version has no list of files yet', look('bare', (c) => same(c.entries.now, c.entries.old))],
  ['S-PLAT-057-3', 'the same picture on both sides keeps the name it has in the new version', look('clash', (c) => same(Object.values(c.entries.now).map((e) => e.name).sort(), ['moja nazwa.jpg', 'umowa działki.pdf']))],
]);
