// Copies the projects of "myhouse-store" into "myhouse-next". It reads the old database only and never creates it.
import { parseYaml, toCanonicalYaml, yamlReady } from './yaml';
import { sha256Hex } from './bytes';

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

function randomHex(bytes) {
  return [...crypto.getRandomValues(new Uint8Array(bytes))].map((b) => b.toString(16).padStart(2, '0')).join('');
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

  if (Object.keys(files).length === 0) return { moved: false, items };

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
  if (!newRefs.has('present')) writes.refs.push(['present', oldMain]);
  for (const [k, v] of old.drafts) {
    if (!haveDraft.has(k) && added.has(k.split('@')[0])) {
      writes.drafts.push([k, { ...v, baseVersion: joinedId }]);
    }
  }
  return { moved: true, writes, items };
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
      next.close();
      setResult('done', TEXT.copied);
      return;
    }
    await yamlReady();
    const joined = await join(old, now);
    if (joined.moved) {
      await writeAll(next, FIRST, joined.writes);
      await writeAll(next, LAST, joined.writes);
    }
    next.close();
    setResult('done', joined.moved ? TEXT.added : TEXT.have, joined.items);
  } catch (e) {
    if (next) next.close();
    setResult('failed', TEXT.failed);
  }
}

document.querySelector('[data-testid="bring"]').addEventListener('click', () => {
  bring();
});
