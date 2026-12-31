// Copies the projects of "myhouse-store" into "myhouse-next". It reads the old database only and never creates it.
import { parseYaml, toCanonicalYaml, yamlReady } from './yaml';
import { sha256Hex } from './bytes';
import { copyBeside, newIds, renamer } from './copyBeside';

const OLD = 'myhouse-store';
const NEW = 'myhouse-next';
// The five tables of app/src/store/idb.ts; version 1 as there.
const STORES = ['objects', 'commits', 'refs', 'blobs', 'drafts'];
// Texts and files first, in their own step; versions, refs, drafts and waiting files last, in one transaction.
const FIRST = ['objects'];
const LAST = ['commits', 'refs', 'blobs', 'drafts'];
const MANIFEST = 'blobs/manifest.yaml';
const HEADER = 'my-house blob manifest (myhouse.blobs/1) – canonical file written by the app.';

const TEXT = {
  nothing: 'Nie ma projektów do skopiowania. There is no project to copy, so nothing was done.',
  have: 'Nowa wersja już ma projekt, więc nic nowego nie dodano. The new version already has a project, so nothing new was added.',
  copied: 'Projekty skopiowane do nowej wersji. Projects copied to the new version.',
  added: 'Projekty dodane do nowej wersji. Projects added to the new version.',
  failed: 'Kopiowanie nie zostało dokończone; stare projekty są nietknięte. The copy was not finished; the old projects are untouched.',
};

// Sets the answer: one sentence, then one element per project and per file left out; the state is set last.
function setResult(state, text, items = []) {
  const el = document.querySelector('[data-testid="bring-result"]');
  el.textContent = text;
  if (items.length > 0) {
    const ul = document.createElement('ul');
    for (const item of items) {
      const li = document.createElement('li');
      for (const [k, v] of Object.entries(item.attrs)) li.setAttribute(k, v);
      li.textContent = item.text;
      ul.appendChild(li);
    }
    el.appendChild(ul);
  }
  el.dataset.state = state;
}

// Read all records of the five tables in one read-only transaction.
function readAll(db) {
  return new Promise((resolve, reject) => {
    const tx = db.transaction(STORES, 'readonly');
    const out = {};
    for (const name of STORES) {
      const rows = [];
      out[name] = rows;
      const req = tx.objectStore(name).openCursor();
      req.onsuccess = () => {
        const c = req.result;
        if (c) {
          rows.push([c.key, c.value]);
          c.continue();
        }
      };
    }
    tx.oncomplete = () => resolve(out);
    tx.onerror = () => reject(tx.error);
    tx.onabort = () => reject(tx.error || new Error('aborted'));
  });
}

// Opens the old database without creating it: an upgrade from nothing is aborted.
function readOld() {
  return new Promise((resolve, reject) => {
    let missing = false;
    const req = indexedDB.open(OLD);
    req.onupgradeneeded = (e) => {
      if (e.oldVersion === 0) {
        missing = true;
        req.transaction.abort();
      }
    };
    req.onsuccess = async () => {
      const db = req.result;
      try {
        resolve(await readAll(db));
      } catch (e) {
        reject(e);
      } finally {
        db.close();
      }
    };
    req.onerror = () => {
      if (missing) resolve(null);
      else reject(req.error);
    };
  });
}

function openNew() {
  return new Promise((resolve, reject) => {
    const req = indexedDB.open(NEW, 1);
    req.onupgradeneeded = () => {
      for (const n of STORES) {
        if (!req.result.objectStoreNames.contains(n)) req.result.createObjectStore(n);
      }
    };
    req.onsuccess = () => resolve(req.result);
    req.onerror = () => reject(req.error);
  });
}

// The project names: folders under workspaces/ in the newest version of "main", deleted ones included.
function projectsIn(rows) {
  const refs = new Map(rows.refs);
  const commits = new Map(rows.commits);
  const head = refs.get('main');
  const commit = head === undefined ? undefined : commits.get(head);
  const names = new Set();
  for (const path of Object.keys(commit?.tree ?? {})) {
    const m = /^workspaces\/([^/]+)\//.exec(path);
    if (m) names.add(m[1]);
  }
  return names;
}

// The blob manifest of both sides, merged entry by entry; an entry already in the new version wins.
// Returns the new text, or null when the new version gains no entry and already has a manifest.
function mergeBlobManifest(oldText, newText) {
  if (oldText === undefined) return null;
  const from = parseYaml(oldText) ?? {};
  const into = newText === undefined ? {} : parseYaml(newText) ?? {};
  const intoBlobs = into.blobs ?? [];
  const intoSources = into.sources ?? {};
  const byPath = new Map();
  for (const e of from.blobs ?? []) byPath.set(e.path, e);
  for (const e of intoBlobs) byPath.set(e.path, e);
  const sources = { ...(from.sources ?? {}), ...intoSources };
  const gained =
    byPath.size - new Set(intoBlobs.map((e) => e.path)).size +
    Object.keys(sources).length - Object.keys(intoSources).length;
  if (gained === 0 && newText !== undefined) return null;
  const blobs = [...byPath.values()].sort((a, b) => a.path.localeCompare(b.path));
  return toCanonicalYaml({ schema: 'myhouse.blobs/1', blobs, sources }, { header: HEADER });
}

// The name of a project from its workspace.yaml; the id when there is none.
function nameFrom(yamlText, id) {
  if (yamlText !== undefined) {
    try {
      const w = parseYaml(yamlText);
      if (typeof w?.name === 'string' && w.name !== '') return w.name;
    } catch (e) {
      // no readable name
    }
  }
  return id;
}

// The command targets of a draft ("ws/item") that name a renamed workspace get its new id; the renamer leaves some out.
function retarget(s, renamed) {
  const i = s.indexOf('/');
  if (i < 0) return s;
  const to = renamed.get(s.slice(0, i));
  return to === undefined ? s : to + s.slice(i);
}
function retargetAll(v, renamed) {
  if (Array.isArray(v)) return v.map((x) => retargetAll(x, renamed));
  if (v && typeof v === 'object') {
    return Object.fromEntries(Object.entries(v).map(([k, x]) => [
      k,
      k === 'target' && typeof x === 'string' ? retarget(x, renamed) : retargetAll(x, renamed),
    ]));
  }
  return v;
}

function randomHex(bytes) {
  return [...crypto.getRandomValues(new Uint8Array(bytes))].map((b) => b.toString(16).padStart(2, '0')).join('');
}

// The folder of one project in a version, as text; null when the version does not hold it.
function folderOf(tree, id) {
  const prefix = `workspaces/${id}/`;
  const out = {};
  for (const p of Object.keys(tree ?? {}).sort()) {
    if (p.startsWith(prefix)) out[p] = tree[p];
  }
  return Object.keys(out).length === 0 ? null : JSON.stringify(out);
}

// Whether an old project was brought before: the ref "brought/<id>" is in "myhouse-next", or the oldest version on
// "main" of the old database that holds its folder has exactly the folder that some version of "myhouse-next" holds.
function broughtBefore(id, old, now) {
  if (new Map(now.refs).has(`brought/${id}`)) return true;
  const oldCommits = new Map(old.commits);
  const nowFolders = new Set();
  for (const [, c] of now.commits) {
    const f = folderOf(c?.tree, id);
    if (f !== null) nowFolders.add(f);
  }
  let first = null;
  const seen = new Set();
  let v = oldCommits.get(new Map(old.refs).get('main'));
  while (v !== undefined && !seen.has(v)) {
    seen.add(v);
    const f = folderOf(v.tree, id);
    if (f !== null) first = f;
    v = oldCommits.get(v.parent);
  }
  return first !== null && nowFolders.has(first);
}

// Plans the one new version on "main" that adds what "myhouse-next" does not hold; nothing is replaced.
async function join(old, now) {
  const oldCommits = new Map(old.commits);
  const newCommits = new Map(now.commits);
  const oldRefs = new Map(old.refs);
  const newRefs = new Map(now.refs);
  const oldMain = oldRefs.get('main');
  const newMain = newRefs.get('main');
  const oldTree = oldCommits.get(oldMain).tree;
  const newTree = newCommits.get(newMain).tree;
  const objs = new Map([...old.objects, ...now.objects]);
  const textAt = (tree, path) => {
    const id = tree[path];
    return id === undefined ? undefined : objs.get(id)?.text;
  };

  const held = projectsIn(now);
  const oldNames = [...projectsIn(old)].sort();
  const added = new Set(oldNames.filter((id) => !held.has(id)));
  // Held in both and not brought before: a different project, copied beside the one that is there.
  const renamedIds = oldNames.filter((id) => held.has(id) && !broughtBefore(id, old, now));

  // Files of added projects, other files the new version does not hold, and files it holds differently.
  const files = {};
  const leftFiles = [];
  for (const path of Object.keys(oldTree)) {
    const m = /^workspaces\/([^/]+)\//.exec(path);
    if (m) {
      if (added.has(m[1])) files[path] = oldTree[path];
    } else if (path !== MANIFEST) {
      if (newTree[path] === undefined) files[path] = oldTree[path];
      else if (newTree[path] !== oldTree[path]) leftFiles.push(path);
    }
  }

  // The list of stored files is one file for all projects.
  const manifest = mergeBlobManifest(textAt(oldTree, MANIFEST), textAt(newTree, MANIFEST));
  const haveObj = new Set(now.objects.map(([k]) => k));
  const objects = new Map(old.objects.filter(([k]) => !haveObj.has(k)));
  // The different projects, copied under new ids: their folders and versions file go into the joined version.
  const renamed = new Map();
  const copies = new Map();
  if (renamedIds.length > 0) {
    const bundle = {};
    for (const path of Object.keys(oldTree)) {
      if (/^workspaces\/[^/]+\//.test(path) || /^versions\/[^/]+\.yaml$/.test(path)) {
        const text = textAt(oldTree, path);
        if (text !== undefined) bundle[path] = text;
      }
    }
    const here = [...held].map((id) => ({ id, name: nameFrom(textAt(newTree, `workspaces/${id}/workspace.yaml`), id) }));
    const copy = await copyBeside({ files: bundle }, here, renamedIds);
    const ids = newIds(here, oldNames, renamedIds);
    for (const id of renamedIds) {
      const to = ids.get(id);
      renamed.set(id, to);
      const texts = new Map();
      for (const [path, text] of Object.entries(copy.files)) {
        if (path.startsWith(`workspaces/${to}/`) || path === `versions/${to}.yaml`) {
          const oid = 'sha256:' + (await sha256Hex(text));
          objects.set(oid, { text });
          files[path] = oid;
          texts.set(path, text);
        }
      }
      copies.set(id, { texts, drafts: new Map() });
    }
    // The drafts of a renamed project under their new keys, with the addresses of their changes rewritten.
    const walk = renamer(bundle, renamed);
    for (const [key, v] of old.drafts) {
      const id = key.split('@')[0];
      if (renamed.has(id)) copies.get(id).drafts.set(renamed.get(id) + key.slice(id.length), retargetAll(walk(v), renamed));
    }
  }
  if (manifest !== null) {
    const id = 'sha256:' + (await sha256Hex(manifest));
    if (!haveObj.has(id)) objects.set(id, { text: manifest });
    files[MANIFEST] = id;
  }

  const items = [];
  for (const id of oldNames) {
    const wsPath = `workspaces/${id}/workspace.yaml`;
    const yamlText = textAt(newTree, wsPath) ?? textAt(oldTree, wsPath);
    items.push({
      attrs: { 'data-project': id, 'data-state': added.has(id) ? 'added' : 'left-out' },
      text: nameFrom(yamlText, id),
    });
  }
  for (const path of leftFiles) {
    items.push({ attrs: { 'data-file': path, 'data-state': 'left-out' }, text: path });
  }

  if (Object.keys(files).length === 0) return { moved: false, items, added, renamed, copies };

  const joinedId = 'v' + randomHex(10);
  const haveBlob = new Set(now.blobs.map(([k]) => k));
  const haveDraft = new Set(now.drafts.map(([k]) => k));
  const writes = {
    objects: [...objects],
    commits: old.commits.filter(([k]) => !newCommits.has(k)),
    refs: [],
    blobs: old.blobs.filter(([k]) => !haveBlob.has(k)),
    drafts: [],
  };
  writes.commits.push([joinedId, {
    id: joinedId,
    parent: newMain,
    branch: 'main',
    message: 'Projects brought from myhouse-store',
    at: new Date().toISOString(),
    tree: { ...newTree, ...files },
    changed: Object.keys(files).sort(),
  }]);
  writes.refs.push(['main', joinedId]);
  for (const [id, to] of renamed) writes.refs.push([`brought/${id}`, to]);
  if (!newRefs.has('present')) writes.refs.push(['present', oldMain]);
  for (const [k, v] of old.drafts) {
    if (!haveDraft.has(k) && added.has(k.split('@')[0])) {
      writes.drafts.push([k, { ...v, baseVersion: joinedId }]);
    }
  }
  for (const { drafts } of copies.values()) {
    for (const [k, v] of drafts) {
      if (!haveDraft.has(k)) writes.drafts.push([k, { ...v, baseVersion: joinedId }]);
    }
  }
  return { moved: true, writes, items, added, renamed, copies };
}

function writeAll(db, names, rows) {
  return new Promise((resolve, reject) => {
    const tx = db.transaction(names, 'readwrite');
    tx.oncomplete = () => resolve();
    tx.onerror = () => reject(tx.error);
    tx.onabort = () => reject(tx.error || new Error('aborted'));
    try {
      for (const name of names) {
        const store = tx.objectStore(name);
        for (const [key, value] of rows[name]) {
          if (store.keyPath === null) store.put(value, key);
          else store.put(value);
        }
      }
    } catch (e) {
      try {
        tx.abort();
      } catch (_) {
        // the transaction has already ended
      }
      reject(e);
    }
  });
}

// The records that count for one project, read from the old database: its texts in every version, its drafts, the files
// and waiting files its texts and drafts name, and every version. Also the paths of its files.
const HEX = /blobs\/([0-9a-f]{64})/g;
function ownedBy(id, old) {
  const objs = new Map(old.objects);
  const texts = new Set();
  for (const [, c] of old.commits) {
    for (const [path, oid] of Object.entries(c?.tree ?? {})) {
      if (path.startsWith(`workspaces/${id}/`)) texts.add(oid);
    }
  }
  const drafts = old.drafts.filter(([k]) => k.split('@')[0] === id);
  let named = '';
  for (const oid of texts) named += objs.get(oid)?.text ?? '';
  for (const [, v] of drafts) named += JSON.stringify(v);
  const hexes = new Set([...named.matchAll(HEX)].map((m) => m[1]));
  const paths = new Set([...hexes].map((h) => `blobs/${h}`));
  const files = new Set();
  for (const [, c] of old.commits) {
    for (const [path, oid] of Object.entries(c?.tree ?? {})) {
      if (paths.has(path)) files.add(oid);
    }
  }
  const waiting = old.blobs
    .filter(([k, v]) => {
      const h = k.match(/[0-9a-f]{64}/);
      return (h !== null && hexes.has(h[0])) || JSON.stringify(v?.ref ?? null).includes(id);
    })
    .map(([k]) => k);
  return {
    keys: {
      commits: old.commits.map(([k]) => k),
      objects: [...new Set([...texts, ...files])],
      drafts: drafts.map(([k]) => k),
      blobs: waiting,
    },
    paths,
  };
}

// SHA-256 of a record with its keys in sorted order; Blobs and bytes count with their content, type and name.
async function canon(v) {
  if (v instanceof Blob) {
    return { $blob: await sha256Hex(new Uint8Array(await v.arrayBuffer())), type: v.type, name: v.name ?? null };
  }
  if (v instanceof Uint8Array) return { $bytes: await sha256Hex(v) };
  if (Array.isArray(v)) return Promise.all(v.map(canon));
  if (v !== null && typeof v === 'object') {
    const out = {};
    for (const k of Object.keys(v).sort()) {
      if (v[k] !== undefined) out[k] = await canon(v[k]);
    }
    return out;
  }
  return v;
}
async function digest(v) {
  return sha256Hex(JSON.stringify(await canon(v)) ?? 'null');
}

// The content of a text or file record.
async function contentOf(v) {
  if (typeof v?.text === 'string') return v.text;
  if (v?.bytes instanceof Blob) return new Uint8Array(await v.bytes.arrayBuffer());
  if (v?.bytes instanceof Uint8Array) return v.bytes;
  return undefined;
}

// A text or file must fit its own name, "sha256:" and the SHA-256 of its content.
async function nameFits(key, value) {
  const m = /^sha256:([0-9a-f]{64})$/.exec(key);
  if (m === null) return true;
  const content = await contentOf(value);
  return content !== undefined && (await sha256Hex(content)) === m[1];
}

// A draft's base changed by the join is left out of the comparison.
const withoutBase = (table, v) => (table === 'drafts' && v ? { ...v, baseVersion: undefined } : v);

// The text of a file in the newest version of "main" of one read of the databases.
function textOfMain(rows, path) {
  const refs = new Map(rows.refs);
  const commits = new Map(rows.commits);
  const objs = new Map(rows.objects);
  const tree = commits.get(refs.get('main'))?.tree ?? {};
  const id = tree[path];
  return id === undefined ? undefined : objs.get(id)?.text;
}

// The entries of blobs/manifest.yaml in the newest version, by path.
function manifestOf(rows) {
  try {
    const text = textOfMain(rows, MANIFEST);
    const blobs = text === undefined ? [] : (parseYaml(text)?.blobs ?? []);
    return new Map(blobs.map((e) => [e.path, e]));
  } catch (e) {
    return new Map();
  }
}

function indexOf(rows) {
  return {
    commits: new Map(rows.commits),
    objects: new Map(rows.objects),
    drafts: new Map(rows.drafts),
    blobs: new Map(rows.blobs),
  };
}

// The records of one project that differ between the old database and the new one, named. For a renamed project (copy
// given) its folder texts and drafts are compared under their new names; its drafts under the old names are not.
async function differencesOf(id, old, back, oldMaps, backMaps, oldManifest, backManifest, copy) {
  const diffs = [];
  const owned = ownedBy(id, old);
  for (const [table, keys] of Object.entries(owned.keys)) {
    if (copy && table === 'drafts') continue;
    for (const key of keys) {
      if (copy && table === 'objects' && oldMaps.objects.get(key)?.text !== undefined) continue;
      const label = `${table}/${key}`;
      const was = oldMaps[table].get(key);
      const now = backMaps[table].get(key);
      if (now === undefined) {
        diffs.push(label);
        continue;
      }
      if (table === 'objects' && !(await nameFits(key, now))) {
        diffs.push(label);
        continue;
      }
      if ((await digest(withoutBase(table, was))) !== (await digest(withoutBase(table, now)))) diffs.push(label);
    }
  }
  if (copy) {
    for (const [path, text] of copy.texts) {
      const oid = 'sha256:' + (await sha256Hex(text));
      if (textOfMain(back, path) !== text) diffs.push(`objects/${oid}`);
    }
    for (const [key, value] of copy.drafts) {
      const now = backMaps.drafts.get(key);
      if (now === undefined || (await digest(withoutBase('drafts', value))) !== (await digest(withoutBase('drafts', now)))) {
        diffs.push(`drafts/${key}`);
      }
    }
  }
  for (const path of owned.paths) {
    const was = oldManifest.get(path);
    if (was === undefined) continue;
    const now = backManifest.get(path);
    if (now === undefined || (await digest(was)) !== (await digest(now))) {
      diffs.push(`blobs/manifest.yaml: ${path}`);
    }
  }
  return diffs;
}

// Reads the projects back and sets, per project, "copied" or "differs" with the records that differ; the file items stay.
async function check(old, back, added, renamed, copies, items) {
  await yamlReady();
  const oldMaps = indexOf(old);
  const backMaps = indexOf(back);
  const oldManifest = manifestOf(old);
  const backManifest = manifestOf(back);
  const out = [];
  for (const id of [...projectsIn(old)].sort()) {
    const wsPath = `workspaces/${id}/workspace.yaml`;
    const name = nameFrom(textOfMain(back, wsPath) ?? textOfMain(old, wsPath), id);
    if (renamed.has(id)) {
      const to = renamed.get(id);
      const diffs = await differencesOf(id, old, back, oldMaps, backMaps, oldManifest, backManifest, copies.get(id));
      const label = nameFrom(textOfMain(back, `workspaces/${to}/workspace.yaml`), to);
      out.push({
        attrs: { 'data-project': id, 'data-state': diffs.length === 0 ? 'copied' : 'differs' },
        text: diffs.length === 0 ? `${label}: copied` : `${label}: differs: ${diffs.join(', ')}`,
      });
      continue;
    }
    if (!added.has(id)) {
      out.push({ attrs: { 'data-project': id, 'data-state': 'left-out' }, text: name });
      continue;
    }
    const diffs = await differencesOf(id, old, back, oldMaps, backMaps, oldManifest, backManifest, null);
    out.push({
      attrs: { 'data-project': id, 'data-state': diffs.length === 0 ? 'copied' : 'differs' },
      text: diffs.length === 0 ? `${name}: copied` : `${name}: differs: ${diffs.join(', ')}`,
    });
  }
  for (const item of items) {
    if (item.attrs['data-file'] !== undefined) out.push(item);
  }
  return out;
}

async function bring() {
  let old;
  try {
    old = await readOld();
  } catch (e) {
    setResult('failed', TEXT.failed);
    return;
  }
  if (old === null || projectsIn(old).size === 0) {
    setResult('nothing', TEXT.nothing);
    return;
  }
  let next;
  try {
    next = await openNew();
    const now = await readAll(next);
    if (projectsIn(now).size === 0) {
      await writeAll(next, FIRST, old);
      await writeAll(next, LAST, old);
      const back = await readAll(next);
      const items = await check(old, back, projectsIn(old), new Map(), new Map(), []);
      next.close();
      setResult('done', TEXT.copied, items);
      return;
    }
    await yamlReady();
    const joined = await join(old, now);
    if (joined.moved) {
      await writeAll(next, FIRST, joined.writes);
      await writeAll(next, LAST, joined.writes);
    }
    const back = await readAll(next);
    const items = await check(old, back, joined.added, joined.renamed, joined.copies, joined.items);
    next.close();
    setResult('done', joined.moved ? TEXT.added : TEXT.have, items);
  } catch (e) {
    if (next) next.close();
    setResult('failed', TEXT.failed);
  }
}

document.querySelector('[data-testid="bring"]').addEventListener('click', () => {
  bring();
});
