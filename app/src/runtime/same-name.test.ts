// Opening a workspace file while another workspace already has the same internal name (every "New house from scratch"
// starts as `new-house`). It used to replace the existing one without a question. Synthetic data.
import { describe, expect, it } from 'vitest';
import { createRuntime } from './runtime';
import { fakePlugins, fakeRegistry } from './fakes';
import { MemoryStore } from '../store/versioned';
import { MemoryBlobStore } from '../store/browser';
import { MemoryDraftStore } from '../commands/drafts';
import { createEngine } from '../engine/engine';
import { digestOf } from '../sdk/drawing';
import { parseBundle, stringifyBundle } from '../store/bundle';
import type { ComponentTypePlugin } from '../sdk/plugin';

/** A source whose output names its own elements by full address, as floor plans, kitchens and lighting do. */
function addressed(): ComponentTypePlugin {
  const src = fakePlugins()[0];
  return { ...src, manifest: { ...src.manifest, id: 'test.addressed' }, commands: [],
    outputs: { values: { dependsOn: { parts: ['values.yaml'] }, compute: ctx => ({ [`${ctx.workspace}/${ctx.componentId}#R1`]: 1 }) } } };
}
async function device() {
  const store = new MemoryStore();
  const rt = createRuntime({ store, blobs: new MemoryBlobStore(), registry: fakeRegistry([...fakePlugins(), addressed()]), engine: createEngine({ purityCheck: false }), drafts: new MemoryDraftStore() });
  await rt.ready;
  return { rt, store };
}
type Device = Awaited<ReturnType<typeof device>>;
const picture = (text: string) => new File([text], `${text}.png`, { type: 'image/png' });

/** "New house" with one named item and one picture. */
async function house(item: string, pic: string) {
  const d = await device(), { rt } = d;
  const ws = await rt.createWorkspace({ name: 'New house' });
  const id = rt.createComponent({ type: 'test.source', name: item });
  const { path } = await rt.stageFile(id, picture(pic));
  // the list form a real item uses: one string that is the picture's path
  rt.dispatch({ type: 'source.addNote', target: `${ws}/${id}`, payload: { text: path } });
  await rt.idle(); await rt.save('made');
  return { ...d, ws, id, path };
}
/** The other person's house: also connections that were accepted and pinned, addresses, and an item in the bin. */
async function theirHouse() {
  const o = await house('Lighting', 'lamp'), { rt, ws, id } = o;
  const plan = rt.createComponent({ type: 'test.addressed', name: 'Plan' });
  const sum = rt.createComponent({ type: 'test.sink', name: 'Sum' });
  await rt.idle();
  rt.connect({ source: { component: plan, port: 'values' }, target: { component: sum, port: 'one' } });
  await rt.idle(); rt.refresh(sum); await rt.idle();
  const pinned = rt.connect({ source: { component: plan, port: 'values' }, target: { component: sum, port: 'values' }, policy: 'review' });
  await rt.idle(); rt.pin(sum, pinned); await rt.idle();
  rt.dispatch({ type: 'source.addNote', target: `${ws}/${id}`, payload: { text: `${ws}/${plan}#R1` } });
  rt.dispatch({ type: 'source.addNote', target: `${ws}/${id}`, payload: { text: `see https://example.com/${ws}/${plan}` } });
  // a sheet keeps a digest of what it shows, to report a drawing that changed since
  rt.dispatch({ type: 'source.addNote', target: `${ws}/${id}`, payload: { text: digestOf(rt.getSnapshot().outputs[plan].values) } });
  const old = rt.createComponent({ type: 'test.source', name: 'Old idea' });
  rt.deleteComponent(old);
  await rt.idle(); await rt.save('their work');
  return { ...o, plan, sum, old, file: new File([await (await rt.exportBundle({ workspace: ws })).text()], 'their.myhouse.json') };
}
const filesOf = async ({ store }: Device, ws: string) => { const h = await store.head('main'); return store.read(h, await store.list(h, `workspaces/${ws}/`)); };

describe('opening a file whose workspace has the same internal name as mine', () => {
  it('asks: nothing is written, and the answer names the workspace that is in the way', async () => {
    const mine = await house('Garden', 'tree'), theirs = await theirHouse();
    expect(theirs.ws).toBe(mine.ws);
    const head = await mine.store.head('main');
    const r = await mine.rt.importBundle(theirs.file, { existing: 'ask' });
    expect(await mine.store.head('main')).toBe(head);
    expect(r).toEqual({ workspaces: [], existing: [{ id: 'new-house', name: 'New house' }] });
  });

  it('asks nothing when no workspace is in the way', async () => {
    const d = await device(), theirs = await theirHouse();
    expect(await d.rt.importBundle(theirs.file, { existing: 'ask' })).toEqual({ workspaces: ['new-house'] });
  });

  it('a damaged file is refused before the question', async () => {
    const mine = await house('Garden', 'tree'), theirs = await theirHouse();
    const b = parseBundle(await theirs.file.text());
    b.files[`workspaces/new-house/components/${theirs.id}/notes.yaml`] = '';
    await expect(mine.rt.importBundle(new File([stringifyBundle(b)], 'x.myhouse.json'), { existing: 'ask' })).rejects.toThrow(/could not be read, so nothing was changed/);
  });

  it('keep both: mine is untouched, unsaved work included', async () => {
    const mine = await house('Garden', 'tree'), theirs = await theirHouse();
    const before = await filesOf(mine, mine.ws);
    mine.rt.renameComponent(mine.id, 'Unsaved name');
    const r = await mine.rt.importBundle(theirs.file, { existing: 'copy' });
    expect(r.workspaces).toEqual(['new-house-2']);
    expect(await filesOf(mine, mine.ws)).toEqual(before);
    expect(mine.rt.getSnapshot().current!.components[mine.id].component.name).toBe('Unsaved name');
    await mine.rt.save('after');
    await mine.rt.openWorkspace(mine.ws);
    expect(mine.rt.getSnapshot().current!.components[mine.id].component.name).toBe('Unsaved name');
    expect(mine.rt.conflicts()).toEqual([]);
  });

  it('keep both: the copy is complete, and its addresses point into the copy', async () => {
    const mine = await house('Garden', 'tree'), theirs = await theirHouse();
    const [copy] = (await mine.rt.importBundle(theirs.file, { existing: 'copy' })).workspaces;
    expect(mine.rt.getSnapshot().workspaces.map(w => w.name).sort()).toEqual(['New house', 'New house (2)']);
    await mine.rt.openWorkspace(copy); await mine.rt.idle();
    const st = mine.rt.getSnapshot().current!;
    expect(Object.keys(st.components).sort()).toEqual([theirs.id, theirs.plan, theirs.sum, theirs.old].sort());
    expect(st.components[theirs.old].component.lifecycle.deleted).toBeTruthy();
    expect(st.components[theirs.id].parts['notes.yaml']).toEqual({ notes: [theirs.path, `${copy}/${theirs.plan}#R1`, `see https://example.com/new-house/${theirs.plan}`, digestOf({ [`${copy}/${theirs.plan}#R1`]: 1 })] });
    expect(mine.rt.getSnapshot().dirty).toBe(false);
  });

  it('keep both: connections work and do not ask for an update that is not there', async () => {
    const mine = await house('Garden', 'tree'), theirs = await theirHouse();
    const was = theirs.rt.getSnapshot();
    expect(was.statuses[theirs.sum].freshness).toBe('fresh');
    const [copy] = (await mine.rt.importBundle(theirs.file, { existing: 'copy' })).workspaces;
    await mine.rt.openWorkspace(copy); await mine.rt.idle();
    const now = mine.rt.getSnapshot();
    expect(now.current!.components[theirs.sum].component.connectors).toHaveLength(2);
    expect(now.outputs[theirs.sum]).toEqual(was.outputs[theirs.sum]);
    expect(now.statuses[theirs.sum].freshness).toBe('fresh');
    expect(now.problems.filter(p => !p.id.includes('unknown-contract'))).toEqual([]);   // the fake types use an unregistered contract
  });

  it('keep both of my own backup: the copy shows its own elements, not those of the workspace open before it', async () => {
    const o = await theirHouse();
    const [copy] = (await o.rt.importBundle(o.file, { existing: 'copy' })).workspaces;
    await o.rt.openWorkspace(copy); await o.rt.idle();
    expect(o.rt.getSnapshot().outputs[o.plan].values).toEqual({ [`${copy}/${o.plan}#R1`]: 1 });
    expect(o.rt.getSnapshot().statuses[o.sum].freshness).toBe('fresh');
  });

  it('keep both: the pictures of both workspaces open, and keep their names', async () => {
    const mine = await house('Garden', 'tree'), theirs = await theirHouse();
    await mine.rt.importBundle(theirs.file, { existing: 'copy' });
    const h = await mine.store.head('main');
    const text = async (p: string) => new TextDecoder().decode(await mine.store.readBinary(h, p));
    expect([await text(mine.path), await text(theirs.path)]).toEqual(['tree', 'lamp']);
    const manifest = (await mine.store.read(h, ['blobs/manifest.yaml']))['blobs/manifest.yaml'];
    expect(manifest).toContain('tree.png');
    expect(manifest).toContain('lamp.png');
  });

  it('something is saved while the file is being read: the import looks again and both stay', async () => {
    const mine = await house('Garden', 'tree'), theirs = await theirHouse(), commit = mine.store.commit.bind(mine.store);
    mine.store.commit = async (branch, base, files, message) => {
      mine.store.commit = commit;
      const other = parseBundle(await theirs.file.text()).files;   // another tab adds the same house a moment earlier
      await commit(branch, base, Object.fromEntries(Object.entries(other).filter(([p]) => p.startsWith('workspaces/')).map(([p, t]) => [p.replace('/new-house/', '/new-house-2/'), t.replaceAll('new-house', 'new-house-2')])), 'other tab');
      return commit(branch, base, files, message);
    };
    expect((await mine.rt.importBundle(theirs.file, { existing: 'copy' })).workspaces).toEqual(['new-house-3']);
  });

  it('keep both, twice: three workspaces', async () => {
    const mine = await house('Garden', 'tree'), theirs = await theirHouse();
    await mine.rt.importBundle(theirs.file, { existing: 'copy' });
    expect((await mine.rt.importBundle(theirs.file, { existing: 'copy' })).workspaces).toEqual(['new-house-3']);
    expect(mine.rt.getSnapshot().workspaces.map(w => w.name).sort()).toEqual(['New house', 'New house (2)', 'New house (3)']);
  });

  it('replace still replaces when the person chose it, and keeps the picture names of the other workspaces', async () => {
    const mine = await house('Garden', 'tree'), theirs = await theirHouse();
    const other = await mine.rt.createWorkspace({ name: 'Other' });
    const c = mine.rt.createComponent({ type: 'test.source', name: 'Shed' });
    const { path } = await mine.rt.stageFile(c, picture('shed'));
    mine.rt.dispatch({ type: 'source.addNote', target: `${other}/${c}`, payload: { text: path } });
    await mine.rt.idle(); await mine.rt.save('shed');
    expect((await mine.rt.importBundle(theirs.file, { existing: 'replace' })).workspaces).toEqual(['new-house']);
    const h = await mine.store.head('main');
    expect(await mine.store.list(h, `workspaces/new-house/components/${mine.id}/`)).toEqual([]);
    expect((await mine.store.read(h, ['blobs/manifest.yaml']))['blobs/manifest.yaml']).toContain('shed.png');
  });
});

describe('a backup with several workspaces', () => {
  it('keep both copies only those in the way, and links between them follow the copy', async () => {
    const theirs = await theirHouse(), { rt } = theirs;
    await rt.createWorkspace({ name: 'Second' });
    const s = rt.createComponent({ type: 'test.sink', name: 'Uses the house' });
    await rt.idle();
    rt.dispatch({ type: 'core.connect', target: `second/${s}`, payload: { connector: { id: 'c1', target: { port: 'values' }, source: { component: `new-house/${theirs.plan}`, port: 'values' }, policy: 'review' } } });
    await rt.idle(); await rt.save('second');
    const mine = await house('Garden', 'tree');
    const r = await mine.rt.importBundle(new File([await (await rt.exportBundle()).text()], 'all.myhouse.json'), { existing: 'copy' });
    expect(r.workspaces.sort()).toEqual(['new-house-2', 'second']);
    await mine.rt.openWorkspace('second');
    expect(mine.rt.getSnapshot().current!.components[s].component.connectors[0].source.component).toBe(`new-house-2/${theirs.plan}`);
  });
});
