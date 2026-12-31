// The page "Bring my projects" when the new version already has another project with the id of an old one.
// The page and its button: proof/worlds/bring.mjs says at its top what a check can rely on.
export const PROVES = ["app/src/store/bringProjects.js"];
import { report, same } from '../../../../proof/worlds/cases.mjs';
import { differences, newest, projects } from '../../../../docs/dev/e2e/browser.mjs';
import { NEW, OLD, withBring } from '../../../../proof/worlds/bring.mjs';

const seen = await withBring(async (fresh) => {
  const b = await fresh();
  await b.app('present', OLD);
  await b.app('twin', NEW);
  const was = await b.dump(NEW), first = await b.press(), now = await b.dump(NEW);
  const second = await b.press();
  return { was, first, now, second, after: await b.dump(NEW), old: await b.dump(OLD) };
}).catch((e) => e);

const look = (test) => () => { if (seen instanceof Error) throw seen; return test(seen); };
const part = (db, id) => Object.fromEntries(Object.entries(newest(db)).filter(([p]) => p.startsWith(`workspaces/${id}/`)).map(([p, t]) => [p.slice(`workspaces/${id}/`.length), t]));
const taken = (s) => ['added', 'copied'].includes(s);
await report([
  ['S-PLAT-062-1', 'both are there, the old one as "anna-2"', look((s) => same(projects(s.now).sort(), ['anna', 'anna-2', 'lato']))],
  ['S-PLAT-062-1', 'projects replaced 0: the new "anna" is as it was', look((s) => same(part(s.now, 'anna'), part(s.was, 'anna')))],
  ['S-PLAT-062-1', 'files of the old "anna" missing under workspaces/anna-2/: 0', look((s) => same([Object.keys(part(s.now, 'anna-2')).sort(), /second/.test(part(s.now, 'anna-2')['components/photos/files.yaml'])], [Object.keys(part(s.old, 'anna')).sort(), true]))],
  ['S-PLAT-062-1', 'the element keeps the old id and names the new name', look((s) => same([taken(s.first.projects.anna?.state), /Dom Anny \(2\)/.test(s.first.projects.anna?.text), s.first.state], [true, true, 'done']))],
  ['S-PLAT-062-1', 'the old database is as it was and was only read', look((s) => same(s.first.touched, []))],
  ['S-PLAT-062-2', 'a project "anna-3": none', look((s) => same(projects(s.after).sort(), ['anna', 'anna-2', 'lato']))],
  ['S-PLAT-062-2', 'records changed 0, and it is named as left out', look((s) => same([differences(s.now, s.after), differences(s.after, s.now), s.second.projects.anna?.state], [[], [], 'left-out']))],
]);
