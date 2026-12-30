// An edit session on the real runtime (in-memory stores, invented data): what "Don't save" and the Undo of "Discard
// changes" do to work that is already saved or was just discarded.
import { afterEach, describe, expect, it } from 'vitest';
import { createRuntime, type RuntimeDeps } from '../runtime/runtime';
import { fakeRegistry } from '../runtime/fakes';
import { MemoryStore } from '../store/versioned';
import { MemoryBlobStore } from '../store/browser';
import { MemoryDraftStore, TabDraftStore } from '../commands/drafts';
import { createEngine } from '../engine/engine';
import { editMode, hasUnsaved, revertSession, saveSession } from './editMode';
import { notifier } from './notify/notify';
import { discardWithUndo } from './undoBind';

const t = ((k: string) => k) as never;
async function setup() {
  const store = new MemoryStore(), draftStore = new MemoryDraftStore();
  const start = () => createRuntime({ store, blobs: new MemoryBlobStore(), registry: fakeRegistry(), engine: createEngine({ purityCheck: false }), drafts: new TabDraftStore(draftStore, 't1', async () => true) } as RuntimeDeps);
  const rt = start();
  await rt.ready;
  const ws = await rt.createWorkspace({ name: 'House' });
  const a = rt.createComponent({ type: 'test.source', name: 'Plan' });
  await rt.idle(); await rt.save('created');
  const add = (text: string) => { rt.dispatch({ type: 'source.addNote', target: `${ws}/${a}`, payload: { text } } as never); };
  const notes = (r = rt) => (r.getSnapshot().current!.components[a].parts['notes.yaml'] as { notes?: string[] } | undefined)?.notes ?? [];
  const begin = () => editMode.begin(ws, a, rt.getSnapshot().undo.map(c => c.id));
  /** The workspace as a page opened afterwards shows it. */
  const reopened = async () => { await rt.idle(); const r = start(); await r.ready; await r.openWorkspace(ws); return notes(r); };
  begin();
  return { rt, store, add, notes, begin, reopened };
}
afterEach(() => editMode.end());

describe("Don't save after a named version", () => {
  it('keeps what the named version saved, also after reopening', async () => {
    const { rt, add, notes, reopened } = await setup();
    add('one');
    await saveSession(rt, () => rt.nameVersion('Milestone'));
    expect(hasUnsaved(rt)).toBe(false);
    add('two');
    expect(hasUnsaved(rt)).toBe(true);
    revertSession(rt);
    expect(notes()).toEqual(['one']);
    await rt.save();
    expect(await reopened()).toEqual(['one']);
  });

  it('an edit made while the save runs is not counted as saved', async () => {
    const { rt, store, add, notes } = await setup();
    add('one');
    const commit = store.commit.bind(store);
    store.commit = async (...a: Parameters<typeof commit>) => { add('two'); store.commit = commit; return commit(...a); };
    await saveSession(rt, () => rt.nameVersion('Milestone'));
    expect(notes()).toEqual(['one', 'two']);
    expect(hasUnsaved(rt)).toBe(true);
    revertSession(rt);
    expect(notes()).toEqual(['one']);
  });

  it('a failed save moves nothing', async () => {
    const { rt, add, notes } = await setup();
    add('one');
    await expect(saveSession(rt, () => Promise.reject(new Error('full')))).rejects.toThrow('full');
    revertSession(rt);
    expect(notes()).toEqual([]);
  });
});

describe('Undo after Discard changes', () => {
  it('brings back the changes, the undo history and the stored draft', async () => {
    const { rt, add, notes, reopened } = await setup();
    add('one'); add('two');
    const before = rt.getSnapshot().undo.map(c => c.id);
    const undo = discardWithUndo(rt, t)!;
    expect(notes()).toEqual([]);
    expect(rt.getSnapshot().dirty).toBe(false);
    undo();
    expect(notes()).toEqual(['one', 'two']);
    expect(rt.getSnapshot().undo.map(c => c.id)).toEqual(before);
    expect(hasUnsaved(rt)).toBe(true);
    expect(await reopened()).toEqual(['one', 'two']);
    rt.undo();
    expect(notes()).toEqual(['one']);
  });

  it('never overwrites work done or saved after the discard, and says so', async () => {
    const { rt, add, notes } = await setup();
    add('one');
    const undo = discardWithUndo(rt, t)!;
    add('later');
    undo();
    expect(notes()).toEqual(['later']);
    await rt.save();
    undo();
    expect(notes()).toEqual(['later']);
    expect(String(notifier.get().status?.text)).toBe('save.discardKept');
  });

  it("in a session begun after the discard, Don't save leaves the restored and the saved work alone", async () => {
    const { rt, add, notes, begin } = await setup();
    add('saved');
    await saveSession(rt, () => rt.save());
    add('one');
    const undo = discardWithUndo(rt, t)!;
    editMode.end(); begin();
    undo();
    add('two');
    revertSession(rt);
    expect(notes()).toEqual(['saved', 'one']);
  });
});
