/*
The page "Bring my projects" (app/src/store/bring.html with bringProjects.js) in a real browser, for the checks of
PLAT-051, PLAT-057 and PLAT-058. All projects are invented.

What the page promises to a check (agreed on 31 December 2026, a decision of Claude):
- bring.html loads its program with <script type="module" src="bringProjects.js"></script>; that file imports what it
  needs from the store with relative paths. It is bundled here and by PLAT-054.
- The button has data-testid="bring".
- The answer stands in an element with data-testid="bring-result". Its data-state is empty until the button is pressed
  and is set last, when all work has ended:
  "nothing"  the browser holds no myhouse-store, or no project in it; "done"  the copy ran;
  "failed"   the copy could not be finished; the text says so and that the old projects are untouched.
  Its text is one sentence in Polish and one in English.
- From PLAT-057 on it holds one element per old project, data-project="<id>", with the project's name (from its
  workspace.yaml) in its text and data-state "added" or "left-out", and one element per other file left out,
  data-file="<path>" data-state="left-out". A file with the same content on both sides is not left out.
- From PLAT-058 on an added project says data-state="copied" when every record agrees, else "differs", and its text then
  names each record that differs as "<table>/<key>", or as "blobs/manifest.yaml: <path of the file>" for an entry.
  To a project belong the texts of its folder in every version, its drafts, and the files (table objects or blobs) whose
  path "blobs/<64 hex digits>" stands in those texts or drafts. A record that belongs to no project in this sense, such as
  a version, counts for every project.
- A project is every folder under workspaces/ in the newest version of "main", also one marked as deleted.
- Texts and files (table objects) may be written first, in several steps. Versions, refs, drafts and waiting files are
  written last, in one transaction, so that a copy that breaks off leaves no project and the button can be pressed again.

The records: objects "sha256:<hex of its text or bytes>" -> { text } or { bytes }; commits id -> the version; refs name -> id;
drafts "<project>@<branch>" -> { workspace, branch, baseVersion, updatedAt, changesets }; blobs path -> { bytes: Blob, ref }.
blobs/manifest.yaml: { schema: 'myhouse.blobs/1', blobs: [{ sha256, path, size, mime, name }], sources: { id: entry } }.
*/
import { existsSync, readFileSync } from 'node:fs';
import { bundle, dump, withBrowser } from '../../docs/dev/e2e/browser.mjs';

export const OLD = 'myhouse-store', NEW = 'myhouse-next';
const PAGE = 'app/src/store/bring.html', PROGRAM = 'app/src/store/bringProjects.js';

// The store of the present program itself writes the invented projects.
const STORE = `
import { BrowserStore, BrowserBlobStore } from './browser';
import { idbPut, openDb } from './idb';
import { IdbDraftStore } from '../commands/drafts';
import { serializeComponent, serializeWorkspace } from './layout';
import { parseYaml, toCanonicalYaml } from './yaml';
import { sha256Hex } from './bytes';
const by = { at: '2026-05-01T10:00:00.000Z', by: 'owner' };
const PHOTOS = {
  anna: { name: 'Kuchnia – widok łąki.jpg', mime: 'image/jpeg', bytes: new Uint8Array([255, 216, 0, 1, 2, 250]) },
  lato: { name: 'umowa działki.pdf', mime: 'application/pdf', bytes: new Uint8Array([37, 80, 68, 70, 0, 200]) },
  own: { name: 'salon.png', mime: 'image/png', bytes: new Uint8Array([137, 80, 78, 71, 0, 9]) },
  clash: { name: 'moja nazwa.jpg', mime: 'image/jpeg', bytes: new Uint8Array([255, 216, 0, 1, 2, 250]) },
  other: { name: 'ogród.jpg', mime: 'image/jpeg', bytes: new Uint8Array([255, 216, 7, 7]) },
};
const entry = async (p) => { const sha256 = await sha256Hex(p.bytes); return { sha256, path: 'blobs/' + sha256, size: p.bytes.length, mime: p.mime, name: p.name }; };
const text = (ws, note, blob) => toCanonicalYaml({ note, ...(blob ? { photo: blob } : {}) });
const project = (id, name, note, blob) => ({
  ['workspaces/' + id + '/workspace.yaml']: serializeWorkspace({ schema: 'myhouse.workspace/1', id, name, kind: 'house', units: { length: 'mm', area: 'm2', currency: 'PLN' }, stage: 'concept', folders: [], settings: {}, roles: [] }),
  ['workspaces/' + id + '/components/photos/component.yaml']: serializeComponent({ schema: 'myhouse.component/1', id: 'photos', workspace: id, type: { id: 'myhouse.documents', version: '1.0.0' }, name: 'Photos', parts: [{ path: 'files.yaml', schema: 'files/1' }], settings: {}, connectors: [], lifecycle: { created: by, modified: by } }),
  ['workspaces/' + id + '/components/photos/files.yaml']: text(id, note, blob),
});
async function save(db, files, message, photos = []) {
  let t = 0;
  const store = new BrowserStore({ dbName: db, clock: () => new Date(Date.UTC(2026, 4, 1, 0, t++)).toISOString() });
  const head = await store.head('main'), out = { ...files };
  if (photos.length) {
    const was = parseYaml((await store.read(head, ['blobs/manifest.yaml']))['blobs/manifest.yaml'] ?? 'blobs: []');
    const more = await Promise.all(photos.map((p) => entry(PHOTOS[p])));
    out['blobs/manifest.yaml'] = toCanonicalYaml({ schema: 'myhouse.blobs/1', blobs: [...was.blobs, ...more].sort((a, b) => a.path.localeCompare(b.path)), sources: was.sources ?? {} });
    photos.forEach((p, i) => { out[more[i].path] = PHOTOS[p].bytes; });
  }
  return store.commit('main', head, out, message);
}
const photo = async (p) => (await entry(PHOTOS[p])).path;
const draft = async (db, workspace, tab, baseVersion, name = 'Zdjęcia') => new IdbDraftStore({ dbName: db }).save({ workspace, branch: 'main' + tab, baseVersion, updatedAt: '2026-05-02T08:00:00.000Z',
  changesets: [{ id: 'c1', label: 'Rename', author: 'owner', at: by.at, commands: [{ id: 'k1', type: 'core.rename', target: workspace + '/photos', payload: { name, ...(workspace === 'anna' ? { file: await photo('other') } : {}) }, author: 'owner', at: by.at }] }] });
const waiting = async (db) => new BrowserBlobStore({ dbName: db }).put(new File([PHOTOS.other.bytes], PHOTOS.other.name, { type: 'image/jpeg' }), await photo('other'));
/** Two projects, "anna" with three versions, a photo, an unsaved draft and a waiting file, "lato" with one document;
 *  a third one, "stary", was deleted and lives only in the history. */
export async function present(db) {
  await save(db, { 'tenant.yaml': toCanonicalYaml({ name: 'present' }), ...project('stary', 'Stary dom', 'gone') }, 'Create Stary dom');
  await save(db, { ...Object.fromEntries(Object.keys(project('stary', '', '')).map((p) => [p, null])), ...project('anna', 'Dom Anny', 'first') }, 'Create Dom Anny');
  await save(db, project('anna', 'Dom Anny', 'second', await photo('anna')), 'Photo', ['anna']);
  const head = await save(db, project('lato', 'Domek letni', 'one', await photo('lato')), 'Create Domek letni', ['lato']);
  await draft(db, 'anna', '#tab-1', head); await draft(db, 'lato', '', head); await waiting(db);
}
/** The new version's own project "own" with the photos named, or the same marked as deleted and still in the bin.
 *  The photo "clash" is the same picture as the one of "anna", under another name. */
export const own = async (db, { deleted, photos = ['own'] } = {}) => save(db, { 'tenant.yaml': toCanonicalYaml({ name: 'next' }), ...project('own', 'Nowy dom', 'mine'),
  ...(deleted ? { 'workspaces/own/deleted.yaml': toCanonicalYaml({ at: '2026-12-30' }) } : {}) }, 'Create Nowy dom', photos);
/** Another project with the id "anna", made in the new version from the same start card: its own content, photo and draft. */
export async function twin(db) {
  const head = await save(db, project('anna', 'Dom Anny', 'made in the new version', await photo('own')), 'Create Dom Anny', ['own']);
  await new IdbDraftStore({ dbName: db }).save({ workspace: 'anna', branch: 'main#tab-1', baseVersion: head, updatedAt: '2026-05-03T08:00:00.000Z',
    changesets: [{ id: 'c2', label: 'Rename', author: 'owner', at: by.at, commands: [{ id: 'k2', type: 'core.rename', target: 'anna/photos', payload: { name: 'Nowe' }, author: 'owner', at: by.at }] }] });
}
/** A second unsaved draft of "anna" in the present version: it adds an item that no saved version holds. */
export async function adding(db) {
  const head = await new BrowserStore({ dbName: db }).head('main');
  await new IdbDraftStore({ dbName: db }).save({ workspace: 'anna', branch: 'main#tab-2', baseVersion: head, updatedAt: '2026-05-04T08:00:00.000Z',
    changesets: [{ id: 'c3', label: 'Add', author: 'owner', at: by.at, commands: [{ id: 'k3', type: 'core.create', target: 'anna/plan', payload: { workspace: 'anna', from: 'anna/photos' }, author: 'owner', at: by.at }] }] });
}
/** Work in the new version on "anna" after it was copied: a saved change and another unsaved draft;
 *  "without" names a project that is removed for good before. */
export async function change(db, without) {
  if (without) await save(db, Object.fromEntries(Object.keys(project(without, '', '')).map((p) => [p, null])), 'Removed for good');
   await draft(db, 'anna', '#tab-1', await save(db, { 'workspaces/anna/components/photos/files.yaml': text('anna', 'changed here') }, 'Changed here'), 'Changed draft');
}
/** The document of "lato" was already damaged in the old database: its content no longer fits its name. */
export async function damage(db) {
  const con = await openDb(db), id = 'sha256:' + (await entry(PHOTOS.lato)).sha256;
  await idbPut(con, 'objects', id, { bytes: new Uint8Array([1]) });
  return id;
}
/** The entries of the newest blobs/manifest.yaml, by path. */
export async function entries(db) {
  const store = new BrowserStore({ dbName: db }), m = (await store.read(await store.head('main'), ['blobs/manifest.yaml']))['blobs/manifest.yaml'];
  return Object.fromEntries((m ? parseYaml(m).blobs : []).map((b) => [b.path, b]));
}
/** What the store of the program reads from the newest version. */
export async function read(db, id) {
  const store = new BrowserStore({ dbName: db }), head = await store.head('main');
  return { log: (await store.log('main')).length, text: (await store.read(head, ['workspaces/' + id + '/components/photos/files.yaml']))['workspaces/' + id + '/components/photos/files.yaml'] };
}`;

// Written down before any program runs: every opening for writing, every removal of a database.
export const WATCH = `window.__log = [];
const t = IDBDatabase.prototype.transaction, d = IDBFactory.prototype.deleteDatabase;
IDBDatabase.prototype.transaction = function (s, m = 'readonly', ...r) { if (m !== 'readonly') window.__log.push(m + ' ' + this.name); return t.call(this, s, m, ...r); };
IDBFactory.prototype.deleteDatabase = function (n) { window.__log.push('deleteDatabase ' + n); return d.call(this, n); };`;

/** The store above as a script that makes the global object App. */
export const storeProgram = () => bundle(STORE, 'app/src/store', 'App');

/** `steps` gets the browser with these words; each call of `fresh()` in it is a new, empty browser profile. */
export async function withBring(steps) {
  const store = await storeProgram();
  let program = '';
  const files = (p) => ({ '/store.html': '<!doctype html><meta charset="utf-8"><script src="store.js"></script>', '/store.js': store, '/bring.html': existsSync(PAGE) ? readFileSync(PAGE, 'utf8') : undefined, '/bringProjects.js': program })[p];
  if (existsSync(PROGRAM)) program = await bundle(readFileSync(PROGRAM, 'utf8'), 'app/src/store');
  return withBrowser(files, async ({ base, fresh }) => steps(async (fault = '') => {
    if (!existsSync(PAGE) || !existsSync(PROGRAM)) throw new Error(`${PAGE} and ${PROGRAM} are not there`);
    const profile = await fresh(), side = await profile.newPage();
    await side.goto(`${base}/store.html`);
    return {
      /** Calls a word of the store above, such as app('present', OLD). */
      app: (word, ...args) => side.evaluate((w, a) => App[w](...a), word, args),
      dump: (db) => dump(side, db),
      names: () => side.evaluate(async () => (await indexedDB.databases()).map((d) => d.name).sort()),
      /** Opens the page, presses the button and waits for the answer. `fault` is program text that runs before the page. */
      async press(broken = fault) {
        const page = await profile.newPage(), errors = [];
        page.on('pageerror', (e) => errors.push(e.message));
        await page.evaluateOnNewDocument(WATCH + broken);
        await page.goto(`${base}/bring.html`);
        const button = await page.waitForSelector('[data-testid="bring"]', { timeout: 5000 });
        const before = await page.$eval('[data-testid="bring-result"]', (e) => e.dataset.state ?? '').catch(() => '');
        await button.click();
        await page.waitForSelector('[data-testid="bring-result"]:not([data-state=""])[data-state]', { timeout: 15000 }).catch(() => { throw new Error(`no answer after the button was pressed ${errors.join('; ')}`); });
        const said = await page.$eval('[data-testid="bring-result"]', (e) => ({
          state: e.dataset.state, text: e.textContent,
          projects: Object.fromEntries([...e.querySelectorAll('[data-project]')].map((x) => [x.dataset.project, { state: x.dataset.state, text: x.textContent }])),
          files: Object.fromEntries([...e.querySelectorAll('[data-file]')].map((x) => [x.dataset.file, x.dataset.state])),
        }));
        const log = await page.evaluate(() => window.__log);
        await page.close();
        return { ...said, before, touched: log.filter((l) => l.endsWith(` ${OLD}`)) };
      },
    };
  }));
}

/** Program text for \`press\`: changes what is written into the new database. `body` gets table, key, value and gives the value to write. */
export const spoil = (body) => `{ const change = (table, key, value) => { ${body} }; for (const n of ['put', 'add']) { const f = IDBObjectStore.prototype[n];
IDBObjectStore.prototype[n] = function (v, ...k) { return f.call(this, this.transaction.db.name === 'myhouse-next' ? change(this.name, k[0], v) : v, ...k); }; } }`;
