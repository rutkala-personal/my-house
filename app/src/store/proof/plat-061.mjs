// The renaming of the store: an invented workspace whose id and name are taken, put under a new one without a runtime.
// Names: .assembly/agreed/app/src/store/copyBeside.ts.
export const PROVES = ["app/src/store/copyBeside.ts"];
import { existsSync } from 'node:fs';
import { report, same } from '../../../../proof/worlds/cases.mjs';
import { bundle } from '../../../../docs/dev/e2e/browser.mjs';

const PROGRAM = 'app/src/store/copyBeside.ts';
const PROBE = `
import { copyBeside } from './copyBeside';
import { serializeComponent, serializeWorkspace } from './layout';
import { parseYaml, toCanonicalYaml, yamlReady } from './yaml';
const by = { at: '2026-05-01T10:00:00.000Z', by: 'owner' };
const comp = (id, connectors) => serializeComponent({ schema: 'myhouse.component/1', id, workspace: 'anna', type: { id: 'myhouse.documents', version: '1.0.0' }, name: id, parts: [{ path: 'files.yaml', schema: 'files/1' }], settings: {}, connectors, lifecycle: { created: by, modified: by } });
export async function run() {
  await yamlReady();
  const dir = 'workspaces/anna/', files = {
    [dir + 'workspace.yaml']: serializeWorkspace({ schema: 'myhouse.workspace/1', id: 'anna', name: 'Dom Anny', kind: 'house', units: { length: 'mm', area: 'm2', currency: 'PLN' }, stage: 'concept', folders: [], settings: {}, roles: [] }),
    [dir + 'components/photos/component.yaml']: comp('photos', []),
    [dir + 'components/photos/files.yaml']: toCanonicalYaml({ note: 'first' }),
    [dir + 'components/list/component.yaml']: comp('list', [{ id: 'k1', target: { port: 'files' }, source: { component: 'anna/photos', port: 'files' }, policy: 'live' }]),
    [dir + 'components/list/files.yaml']: toCanonicalYaml({ shows: 'anna/photos#first', link: 'https://example.org/anna/x' }),
    [dir + 'deleted.yaml']: toCanonicalYaml({ at: '2026-12-30' }),
  };
  const out = await copyBeside({ format: 'myhouse.bundle/1', exportedAt: by.at, files, blobs: {} }, [{ id: 'anna', name: 'Dom Anny' }], ['anna']);
  return { files, out: out.files, read: Object.fromEntries(Object.entries(out.files).map(([p, t]) => [p, parseYaml(t)])) };
}`;
const seen = await (async () => {
  if (!existsSync(PROGRAM)) throw new Error(`${PROGRAM} is not there`);
  const text = await bundle(PROBE, 'app/src/store');
  return (await import('data:text/javascript;base64,' + Buffer.from(text).toString('base64'))).run();
})().catch((e) => e);

const look = (test) => () => { if (seen instanceof Error) throw seen; return test(seen); };
const NEW = 'workspaces/anna-2/', old = (s) => Object.keys(s.files).map((p) => p.replace('workspaces/anna/', NEW)).sort();
await report([
  ['S-PLAT-061-1', 'files of the old folder missing under workspaces/anna-2/: 0', look((s) => same(Object.keys(s.out).filter((p) => p.startsWith(NEW)).sort(), old(s)))],
  ['S-PLAT-061-1', 'its id and a free name', look((s) => same([s.read[NEW + 'workspace.yaml'].id, s.read[NEW + 'workspace.yaml'].name, s.read[NEW + 'components/list/component.yaml'].workspace], ['anna-2', 'Dom Anny (2)', 'anna-2']))],
  ['S-PLAT-061-1', 'addresses that start with "anna/": 0; a web address stays', look((s) => same([s.read[NEW + 'components/list/component.yaml'].connectors[0].source.component, s.read[NEW + 'components/list/files.yaml'].shows, s.read[NEW + 'components/list/files.yaml'].link], ['anna-2/photos', 'anna-2/photos#first', 'https://example.org/anna/x']))],
  ['S-PLAT-061-2', 'deleted.yaml under workspaces/anna-2/: same text', look((s) => same(s.out[NEW + 'deleted.yaml'], s.files['workspaces/anna/deleted.yaml']))],
  ['S-PLAT-061-2', 'files left under workspaces/anna/: 0', look((s) => same(Object.keys(s.out).filter((p) => p.startsWith('workspaces/anna/')), []))],
]);
