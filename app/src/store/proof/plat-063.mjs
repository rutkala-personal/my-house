// A project that was renamed on its way: its unsaved drafts, and the word "copied" or "differs".
// The page and its button: proof/worlds/bring.mjs says at its top what a check can rely on.
export const PROVES = ["app/src/store/bringProjects.js"];
import { report, same } from '../../../../proof/worlds/cases.mjs';
import { treeOf } from '../../../../docs/dev/e2e/browser.mjs';
import { NEW, OLD, spoil, withBring } from '../../../../proof/worlds/bring.mjs';

const seen = await withBring(async (fresh) => {
  const run = async (broken) => {
    try {
      const b = await fresh();
      await b.app('present', OLD);
      await b.app('adding', OLD);
      await b.app('twin', NEW);
      const old = await b.dump(OLD), was = await b.dump(NEW);
      const text = treeOf(old)['workspaces/anna/components/photos/files.yaml'];
      // the text of the old "anna" that says "second" arrives cut: its name and its content no longer agree
      const said = await b.press(broken ? spoil(`if (table === 'objects' && value.text && value.text.includes('second')) return { text: value.text.slice(0, -3) }; return value;`) : '');
      return { old, was, said, text, now: await b.dump(NEW) };
    } catch (e) { return e; }
  };
  return { whole: await run(false), broken: await run(true) };
}).catch((e) => e);

const look = (name, test) => () => { if (seen instanceof Error) throw seen; if (seen[name] instanceof Error) throw seen[name]; return test(seen[name]); };
const drafts = (db) => Object.fromEntries(Object.entries(db.tables.drafts).map(([k, v]) => [k, JSON.parse(v)]));
const commands = (d) => (d?.changesets ?? []).flatMap((c) => c.commands);
await report([
  ['S-PLAT-063-1', 'drafts of the old project missing: 0', look('whole', (s) => {
    const d = drafts(s.now), main = JSON.parse(s.now.tables.refs.main);
    return same(['anna-2@main#tab-1', 'anna-2@main#tab-2'].map((k) => [d[k]?.workspace, d[k]?.baseVersion === main, d[k]?.changesets.length]), [['anna-2', true, 1], ['anna-2', true, 1]]);
  })],
  ['S-PLAT-063-1', 'commands that still name "anna/": 0', look('whole', (s) => {
    const d = drafts(s.now);
    return same([...commands(d['anna-2@main#tab-1']), ...commands(d['anna-2@main#tab-2'])].map((c) => [c.target, c.payload.workspace ?? '', c.payload.from ?? '']), [['anna-2/photos', '', ''], ['anna-2/plan', 'anna-2', 'anna-2/photos']]);
  })],
  ['S-PLAT-063-1', 'the draft of the new "anna" is as it was', look('whole', (s) => same(s.now.tables.drafts['anna@main#tab-1'], s.was.tables.drafts['anna@main#tab-1']))],
  ['S-PLAT-063-2', 'state when nothing is damaged: "copied"', look('whole', (s) => same([s.said.projects.anna?.state, s.said.projects.lato?.state], ['copied', 'copied']))],
  ['S-PLAT-063-2', 'state of the project: "differs", and it names a record', look('broken', (s) => same([s.said.projects.anna?.state, /(objects\/|workspaces\/)/.test(s.said.projects.anna?.text)], ['differs', true]))],
]);
