// Three ways unsaved or saved work was lost (synthetic data).
import { describe, expect, it } from 'vitest';
import { createRuntime, type RuntimeDeps } from './runtime';
import { fakeRegistry } from './fakes';
import { MemoryStore } from '../store/versioned';
import { MemoryBlobStore } from '../store/browser';
import { MemoryDraftStore, TabDraftStore } from '../commands/drafts';
import { createEngine } from '../engine/engine';

const shared = () => ({ store: new MemoryStore(), idb: new MemoryDraftStore(), open: new Set<string>() });
type Shared = ReturnType<typeof shared>;
async function tab(s: Shared, id: string) {
  s.open.add(id);
  const rt = createRuntime({ store: s.store, blobs: new MemoryBlobStore(), registry: fakeRegistry(), engine: createEngine({ purityCheck: false }), drafts: new TabDraftStore(s.idb, id, async t => s.open.has(t)) } as RuntimeDeps);
  await rt.ready;
  return rt;
}
async function reopen(s: Shared, id: string, ws: string) { const rt = await tab(s, id); await rt.openWorkspace(ws); await rt.idle(); return rt; }
async function setup(s: Shared) {
  const rt = await tab(s, 'tab1');
  const ws = await rt.createWorkspace({ name: 'House' });
  const item = rt.createComponent({ type: 'test.source', name: 'Plan' });
  await rt.idle(); await rt.save('created');
  return { rt, ws, item };
}

describe('a reopened draft keeps changes outside the item data', () => {
  it('an unsaved rename, settings and project name survive a save in another project', async () => {
    const s = shared(), { rt, ws, item } = await setup(s);
    rt.renameComponent(item, 'Ground floor');
    rt.dispatch({ type: 'core.updateSettings', target: `${ws}/${item}`, payload: { settings: { scale: 50 } } });
    rt.updateWorkspace(ws, { name: 'Our house' });
    await rt.idle();
    await (await tab(s, 'tab2')).createWorkspace({ name: 'Other' });

    const again = await reopen(s, 'tab1', ws);
    const state = again.getSnapshot().current!;
    expect(state.components[item].component.name).toBe('Ground floor');
    expect(state.components[item].component.settings).toEqual({ scale: 50 });
    expect(state.workspace.name).toBe('Our house');
    expect(again.getSnapshot().dirty).toBe(true);
    expect(again.conflicts()).toEqual([]);
  });
});

describe('an unsaved undo of a saved step, then another tab saves', () => {
  async function scenario(theirs: (rt: Awaited<ReturnType<typeof tab>>, ws: string, item: string) => void) {
    const s = shared(), { rt, ws, item } = await setup(s);
    for (const text of ['a', 'b']) { rt.dispatch({ type: 'source.addNote', target: `${ws}/${item}`, payload: { text } }); await rt.idle(); await rt.save(text); }
    rt.undo(); await rt.idle();
    const other = await reopen(s, 'tab2', ws);
    theirs(other, ws, item); await other.idle(); await other.save('theirs');
    const again = await reopen(s, 'tab1', ws);
    return { again, notes: (again.getSnapshot().current!.components[item].parts['notes.yaml'] as { notes: string[] }).notes };
  }

  it('the other tab\'s entry is kept and the undo is reported as not applied', async () => {
    const { again, notes } = await scenario((rt, ws, item) => rt.dispatch({ type: 'source.addNote', target: `${ws}/${item}`, payload: { text: 'c' } }));
    expect(notes).toEqual(['a', 'b', 'c']);
    expect(again.conflicts()).toHaveLength(1);
    expect(again.getSnapshot().dirty).toBe(true);
  });

  it('a save that did not touch what was undone leaves the undo in place', async () => {
    const { again, notes } = await scenario((rt, _ws, item) => rt.renameComponent(item, 'Renamed'));
    expect(notes).toEqual(['a']);
    expect(again.conflicts()).toEqual([]);
  });
});

describe('importing a damaged file', () => {
  const bad = (files: Record<string, string>) => new File([JSON.stringify({ format: 'myhouse.bundle/1', exportedAt: 'x', files, blobs: {} })], 'bad.myhouse.json');

  it.each([
    ['an unknown format', (ws: string) => ({ [`workspaces/${ws}/workspace.yaml`]: 'schema: nope\n' })],
    ['item files without their project', (ws: string) => ({ [`workspaces/${ws}/components/plan/component.yaml`]: 'schema: nope\n' })],
  ])('%s is refused and the project stays as it was', async (_what, files) => {
    const s = shared(), { rt, ws } = await setup(s);
    const head = await s.store.head('main');
    await expect(rt.importBundle(bad(files(ws)))).rejects.toThrow(/could not be read, so nothing was changed/);
    expect(await s.store.head('main')).toBe(head);
    expect((await rt.listWorkspaces()).map(w => w.id)).toEqual([ws]);
  });

  it('a good export brings back a project a damaged one had replaced', async () => {
    const s = shared(), { rt, ws } = await setup(s);
    const good = await (await rt.exportBundle({ workspace: ws })).text();
    await s.store.commit('main', await s.store.head('main'), { [`workspaces/${ws}/workspace.yaml`]: 'schema: nope\n' }, 'damaged');
    expect(await rt.listWorkspaces()).toEqual([]);
    await rt.importBundle(new File([good], 'good.myhouse.json'));
    expect((await rt.listWorkspaces()).map(w => w.id)).toEqual([ws]);
  });
});
