// View and Edit modes for items (owner request 2026-12-12, "like the Power BI service"). Every item opens in View:
// navigate, zoom, select and inspect, no editing tools. Edit switches the item to editing; changes are possible only
// there. Leaving the item, closing it or going back to View with unsaved changes asks Save / Don't save / Cancel.
//
// There is no second store: an edit session is the runtime's own draft (runtime.ts, undo / redo, the draft persisted
// for recovery). Once the user changes something in a session, autosave stops committing versions (overlays.tsx
// useAutosave asks `hasUnsaved()`), so the draft holds the session's changes:
//   · Save          = runtime.save() – one version, undo history kept;
//   · Don't save    = undo the open item's own changesets made in the session (each as a whole, also what it changed
//                     elsewhere), then redo its saved entries the session had undone. Changes made in other items
//                     stay, and so does a change that a later one of them stands on: it is returned, never forced;
//   · entering Edit with an unsaved draft (left by an earlier crash or another page) saves it first.
// Pure module (no React): EditorHost drives it, main.tsx (Ctrl S / Ctrl Z), context.tsx (leave guard), chrome.tsx (save
// state) and the autosave read it. Tested in editMode.test.ts.
import type { Changeset, ComponentId } from '../core/model';
import type { ProjectRuntime } from '../core/runtime';
import type { Runtime } from '../runtime/runtime';

export interface EditSession {
  ws: string;
  id: string;
  /** Undo changeset ids present when the session began (or at its last Save). */
  entry: ReadonlySet<string>;
}

let session: EditSession | null = null;
const subs = new Set<() => void>();
const emit = () => subs.forEach(f => f());

/** localStorage key: 'edit' = automation (the e2e suite, which edits right away and moves between items with the
 *  address bar): items open in Edit and changes are autosaved as before modes existed, with no Save question. Read
 *  once at start. */
export const ITEM_MODE_KEY = 'myhouse.itemMode';
const automation = (() => { try { return typeof localStorage !== 'undefined' && localStorage.getItem(ITEM_MODE_KEY) === 'edit'; } catch { return false; } })();

/** Items open in View unless automation asked for Edit (ITEM_MODE_KEY). */
export const opensInEdit = (): boolean => automation;

type SaveRuntime = Pick<ProjectRuntime, 'getSnapshot' | 'undo' | 'redo' | 'discardDraft' | 'transact'>
  & Partial<Pick<Runtime, 'undoStep' | 'redoStep' | 'canUndo' | 'ownsChangeset' | 'discardDraftUndoable'>>;

export const editMode = {
  subscribe(f: () => void) { subs.add(f); return () => { subs.delete(f); }; },
  get: (): EditSession | null => session,
  isEditing: (ws: string, id: string) => !!session && session.ws === ws && session.id === id,
  begin(ws: string, id: string, undoIds: readonly string[]) {
    session = { ws, id, entry: new Set(undoIds) };
    emit();
  },
  /** After ANY save inside the session (Save, a named version): Don't save reverts only what came after it. Pass the
   *  changesets the saved version contains, not today's undo list: an edit made while the save ran is not saved. */
  rebase(undoIds: readonly string[]) {
    if (!session) return;
    session = { ...session, entry: new Set(undoIds) };
    emit();
  },
  /** A change the app made by itself (a connection added on first open, a type upgrade) joins the session's starting
   *  point: it is not the user's unsaved work, and Don't save leaves it (#1021). */
  adopt(changeset: string) {
    if (!session || !changeset) return;
    session = { ...session, entry: new Set([...session.entry, changeset]) };
    emit();
  },
  end() {
    if (!session) return;
    session = null;
    emit();
  },
  /** Set by the item being edited while it has unsaved changes: called with the hash the user is going to; false =
   *  stay (the item asks Save / Don't save / Cancel and navigates itself afterwards). context.tsx calls it. */
  leaveGuard: null as null | ((toHash: string) => boolean),
  /** Items (ws/id) already opened in this page: a just-created item opens in Edit only the first time. */
  opened: new Set<string>(),
  /** Ctrl S while editing: the open item's Save (set by EditorHost). */
  saveHandler: null as null | (() => void),
};

/** Changes made in the session that are not saved yet: the draft is dirty AND the session changed something (a change
 *  of its own on the undo list, or a change from before it undone). A draft left dirty by the app itself (a new item's
 *  setup still being saved) is not the user's to answer for. */
export function hasUnsaved(rt: Pick<ProjectRuntime, 'getSnapshot'>): boolean {
  if (!session || automation) return false;
  const sn = rt.getSnapshot(), entry = session.entry;
  return sn.dirty && (sn.undo.some(c => !entry.has(c.id)) || sn.redo.some(c => entry.has(c.id)));
}

/** Every save the user asks for (Save, a named version) goes through here, so the session's starting point follows it. */
export async function saveSession<R extends { version: string; changesets?: string[] }>(rt: Pick<ProjectRuntime, 'getSnapshot'>, run: () => Promise<R>): Promise<R> {
  const saved = await run();
  editMode.rebase(saved.changesets ?? rt.getSnapshot().undo.map(c => c.id));   // the demo's runtime does not name them
  return saved;
}

/** A change of the open item that "Don't save" could not take back: `part` was changed on top of it later. */
export interface KeptStep { step?: Changeset; part?: ComponentId }

/** Don't save: take back what the session changed in the open item and leave every other change alone (SH-015).
 *  Returns what had to stay. The caller saves afterwards to mark the draft clean. */
export function revertSession(rt: SaveRuntime, s: EditSession | null = session): KeptStep[] {
  if (!s) return [];
  const { undoStep, redoStep, canUndo, ownsChangeset } = rt;
  if (!undoStep || !redoStep || !canUndo || !ownsChangeset) { revertAll(rt, s); return []; }
  const kept: KeptStep[] = [], own = (cs: Changeset) => ownsChangeset(cs.id, s.id);
  // 1. the session's own changesets, newest first
  for (const step of [...rt.getSnapshot().undo].reverse()) {
    if (s.entry.has(step.id) || !own(step)) continue;
    const r = undoStep({ changeset: step.id, separate: true });
    if (!r.ok) kept.push({ step, part: (r.blockedBy ?? canUndo({ changeset: step.id }).blockedBy)?.part });
  }
  // 2. the item's saved changes that the session had undone
  for (const step of [...rt.getSnapshot().redo].reverse()) if (s.entry.has(step.id) && own(step)) redoStep({ changeset: step.id });
  // 3. a new change drops undone ones from the redo list (runtime clearRedoFor): then the item comes from the saved
  //    version, and the changes made in other items are put back on it
  const now = rt.getSnapshot(), here = new Set([...now.undo, ...now.redo].map(c => c.id));
  if (kept.length || [...s.entry].every(id => here.has(id))) return kept;
  const item = () => { const c = rt.getSnapshot().current?.components[s.id]; return JSON.stringify(c && [c.parts, { ...c.component, state: null }]); };
  const mine = item(), others = now.undo.filter(c => !s.entry.has(c.id)), restore = rt.discardDraftUndoable?.();
  if (!restore) return kept;
  if (item() === mine) { restore(); return kept; }   // what was dropped belongs to another item
  try { for (const c of others) rt.transact(c.label, c.commands.map(({ type, target, payload }) => ({ type, target, payload }))); return kept; }
  catch { rt.discardDraft(); restore(); return [{}]; }
}

/** A runtime with one undo stack only (the demo's): back to where the session began, or to the last saved version. */
function revertAll(rt: SaveRuntime, s: EditSession): void {
  const top = <T,>(xs: readonly T[]) => xs[xs.length - 1];
  let guard = 10000;
  // 1. undo the session's own changesets, newest first
  for (let cs = top(rt.getSnapshot().undo); cs && !s.entry.has(cs.id) && guard-- > 0; cs = top(rt.getSnapshot().undo)) {
    const before = rt.getSnapshot().undo.length;
    rt.undo();
    if (rt.getSnapshot().undo.length >= before) { rt.discardDraft(); return; }
  }
  // 2. redo entries that existed at the start and were undone in the session
  for (let cs = top(rt.getSnapshot().redo); cs && s.entry.has(cs.id) && guard-- > 0; cs = top(rt.getSnapshot().redo)) {
    const before = rt.getSnapshot().redo.length;
    rt.redo();
    if (rt.getSnapshot().redo.length >= before) { rt.discardDraft(); return; }
  }
  // a new change in the session can drop a saved change it had undone from the redo list (runtime clearRedoFor):
  // only an undo list equal to the one at the start is "back where the session began"
  const now = rt.getSnapshot().undo.map(c => c.id);
  if (guard <= 0 || now.length !== s.entry.size || now.some(id => !s.entry.has(id))) rt.discardDraft();
}
