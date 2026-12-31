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

describe('A change the app makes by itself (#1021)', () => {
  it("is not the user's unsaved work, and Don't save leaves it", async () => {
    const { rt, add, notes } = await setup();
    const [ws, a] = [rt.getSnapshot().current!.workspace.id, editMode.get()!.id];
    const own = rt.transact('Show the stairs', [{ type: 'source.addNote', target: `${ws}/${a}`, payload: { text: 'by the app' } } as never]);
    editMode.adopt(own);
    expect(hasUnsaved(rt)).toBe(false);
    add('by the user');
    expect(hasUnsaved(rt)).toBe(true);
    revertSession(rt);
    expect(notes()).toEqual(['by the app']);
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

describe("Don't save takes back only the open item's own changes (S3)", () => {
  async function two() {
    const x = await setup(), { rt } = x, { workspace, components } = rt.getSnapshot().current!;
    const a = Object.keys(components)[0], ws = workspace.id;
    editMode.end();
    const b = rt.createComponent({ type: 'test.source', name: 'Kitchen' });
    await rt.idle(); await rt.save('created'); x.begin();
    const note = (id: string, text: string) => ({ type: 'source.addNote', target: `${ws}/${id}`, payload: { text } });
    const value = (id: string, key: string, v: number) => ({ type: 'source.setValue', target: `${ws}/${id}`, payload: { key, value: v } });
    const make = (label: string, ...cmds: unknown[]) => { rt.transact(label, cmds as never); };
    const text = (id: string) => JSON.stringify(rt.component(id)!.parts);
    const nameOf = (id: string) => rt.component(id)!.component.name;
    return { ...x, a, b, note, value, make, text, nameOf };
  }

  it('a change made in another item stays, also after saving and reopening', async () => {
    const { rt, a, b, add, notes, make, value, text, nameOf, reopened } = await two();
    const before = text(a);
    add('wall'); rt.renameComponent(b, 'Our kitchen'); make('Worktop', value(b, 'worktop', 900)); add('second wall');
    const kept = revertSession(rt);
    expect(text(a)).toBe(before);
    expect(notes()).toEqual([]);
    expect(nameOf(b)).toBe('Our kitchen');
    expect(text(b)).toContain('900');
    await rt.save();
    expect(await reopened()).toEqual([]);
    expect(text(b)).toContain('900');
    expect(kept).toEqual([]);
  });

  it('a step that changed both items goes back in both; a separate later change stays', async () => {
    const { rt, a, b, make, note, text, nameOf } = await two();
    const was = [text(a), text(b)];
    make('Both', note(a, 'both'), note(b, 'both'));
    rt.renameComponent(b, 'Our kitchen');
    const kept = revertSession(rt);
    expect([text(a), text(b)]).toEqual(was);
    expect(nameOf(b)).toBe('Our kitchen');
    expect(kept).toEqual([]);
  });

  it('a step with a later kept change on it stays with that change and is reported; other steps go back', async () => {
    const { rt, a, b, make, note, add, notes, text } = await two();
    make('Both', note(a, 'both'), note(b, 'both'));
    make('On top', note(b, 'on top'));
    add('later');
    const kept = revertSession(rt);
    expect(kept.map(k => [k.step?.label, k.part])).toEqual([['Both', b]]);
    expect(notes()).toEqual(['both']);
    expect(text(b)).toContain('on top');
    expect(text(a)).not.toContain('later');
  });

  it("brings back the open item's saved change that was undone and then overwritten, and keeps the other item's work", async () => {
    const { rt, b, add, notes, begin, make, value, text } = await two();
    add('saved'); await saveSession(rt, () => rt.save()); editMode.end(); begin();
    rt.undo(); add('instead'); make('Worktop', value(b, 'worktop', 900));
    const kept = revertSession(rt);
    expect(notes()).toEqual(['saved']);
    expect(text(b)).toContain('900');
    expect(kept).toEqual([]);
  });

  it("does not bring back what was undone in the other item", async () => {
    const { rt, b, begin, make, value, add, notes, text } = await two();
    make('Worktop', value(b, 'worktop', 900)); await rt.save(); editMode.end(); begin();
    rt.undoStep({ part: b }); make('Worktop', value(b, 'worktop', 850)); add('wall');
    const kept = revertSession(rt);
    expect(notes()).toEqual([]);
    expect(text(b)).toContain('850');
    expect(kept).toEqual([]);
  });
});
