// The page and its button: proof/worlds/bring.mjs says at its top what a check can rely on (names, states, order of writing).
// "myhouse-next" gets the same five tables and version 1 as in app/src/store/idb.ts. All records of the old database are
// read in one read-only transaction over its five tables, so that a save in another tab cannot fall in between.
// A Blob, a File and a Uint8Array arrive as what they were, with type and name.
// A project's versions, as app/src/store/versioned.ts keeps them: refs "main" -> commit id -> its tree { path: object id }.
// When "myhouse-next" already holds a project, PLAT-051 copies nothing yet and says so ("done"); PLAT-057 adds the rest.
export const PROVES = ["app/src/store/bringProjects.js", "app/src/store/bring.html"];
import { report, same } from '../../../../proof/worlds/cases.mjs';
import { differences, projects } from '../../../../docs/dev/e2e/browser.mjs';
import { NEW, OLD, spoil, withBring } from '../../../../proof/worlds/bring.mjs';

const seen = await withBring(async (fresh) => {
  const run = async (steps, fault) => { try { return await steps(await fresh(fault)); } catch (e) { return e; } };
  const copy = await run(async (b) => {
    await b.app('present', OLD);
    const was = await b.dump(OLD), said = await b.press();
    return { was, said, old: await b.dump(OLD), now: await b.dump(NEW), works: await b.app('read', NEW, 'anna') };
  });
  const empty = await run(async (b) => ({ said: await b.press(), names: await b.names() }));
  // the new version keeps a project whose deletion can still be taken back
  const bin = await run(async (b) => {
    await b.app('present', OLD); await b.app('own', NEW, { deleted: true });
    const was = await b.dump(NEW); await b.press();
    return { was, now: await b.dump(NEW) };
  });
  // the browser refuses to write the versions: nothing may look like a project, and the next press does it all
  const broken = await run(async (b) => {
    await b.app('present', OLD);
    const was = await b.dump(OLD), said = await b.press(spoil(`if (table === 'commits') throw new DOMException('full', 'QuotaExceededError'); return value;`));
    const half = projects(await b.dump(NEW)), again = await b.press();
    return { was, said, half, again, old: await b.dump(OLD), now: await b.dump(NEW) };
  });
  // opened once and never used: tables, but no project
  const bare = await run(async (b) => { await b.app('read', OLD, 'anna'); return { said: await b.press(), now: projects(await b.dump(NEW)) }; });
  return { copy, empty, bin, broken, bare };
}).catch((e) => e);

const look = (name, test) => () => { if (seen instanceof Error) throw seen; if (seen[name] instanceof Error) throw seen[name]; return test(seen[name]); };
const both = (t) => (/[ąćęłńóśźż]/i.test(t) && / /.test(t)) || `the answer is not in Polish and English: ${t}`;
await report([
  ['S-PLAT-051-1', 'records missing 0: texts, files, versions, refs, drafts, waiting files', look('copy', (c) => same(differences(c.was, c.now), []))],
  ['S-PLAT-051-1', 'nothing is made up in the new database', look('copy', (c) => same(differences(c.now, c.was), []))],
  ['S-PLAT-051-1', 'records changed in myhouse-store 0', look('copy', (c) => same([...differences(c.was, c.old), ...differences(c.old, c.was)], []))],
  ['S-PLAT-051-1', 'myhouse-store is never opened for writing or removed', look('copy', (c) => same(c.said.touched, []))],
  ['S-PLAT-051-1', 'nothing is said or done before the button; then "done"', look('copy', (c) => same([c.said.before, c.said.state], ['', 'done']))],
  ['S-PLAT-051-1', 'the store of the program opens the copy with its 4 versions', look('copy', (c) => same([c.works.log, /second/.test(c.works.text)], [4, true]))],
  ['S-PLAT-051-1', 'a project in the bin of the new version stays', look('bin', (c) => same([differences(c.was, c.now, (t) => t === 'refs'), projects(c.now).includes('own')], [[], true]))],
  ['S-PLAT-051-1', 'a copy that breaks off says "failed" and leaves no project', look('broken', (c) => same([c.said.state, c.half], ['failed', []]))],
  ['S-PLAT-051-1', 'after that the button copies everything', look('broken', (c) => same([c.again.state, differences(c.was, c.now), differences(c.was, c.old)], ['done', [], []]))],
  ['S-PLAT-051-2', 'the page says there is nothing to copy', look('empty', (c) => (c.said.state === 'nothing' ? both(c.said.text) : `it says ${c.said.state}`))],
  ['S-PLAT-051-2', 'databases named myhouse-store: 0', look('empty', (c) => same(c.names.filter((n) => n === OLD).length, 0))],
  ['S-PLAT-051-2', 'a present version without any project: nothing to copy', look('bare', (c) => same([c.said.state, c.now], ['nothing', []]))],
]);
