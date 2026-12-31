// Copies the projects of "myhouse-store" into "myhouse-next". It reads the old database only and never creates it.
const OLD = 'myhouse-store';
const NEW = 'myhouse-next';
// The five tables of app/src/store/idb.ts; version 1 as there.
const STORES = ['objects', 'commits', 'refs', 'blobs', 'drafts'];
// Texts and files first, in their own step; versions, refs, drafts and waiting files last, in one transaction.
const FIRST = ['objects'];
const LAST = ['commits', 'refs', 'blobs', 'drafts'];

const TEXT = {
  nothing: 'Nie ma projektów do skopiowania. There is no project to copy, so nothing was done.',
  have: 'Nowa wersja już ma projekt, więc nic nie skopiowano. The new version already has a project, so nothing was copied.',
  copied: 'Projekty skopiowane do nowej wersji. Projects copied to the new version.',
  failed: 'Kopiowanie nie zostało dokończone; stare projekty są nietknięte. The copy was not finished; the old projects are untouched.',
};

function setResult(state, text) {
  const el = document.querySelector('[data-testid="bring-result"]');
  el.textContent = text;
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
    if (projectsIn(now).size > 0) {
      next.close();
      setResult('done', TEXT.have);
      return;
    }
    await writeAll(next, FIRST, old);
    await writeAll(next, LAST, old);
    next.close();
    setResult('done', TEXT.copied);
  } catch (e) {
    if (next) next.close();
    setResult('failed', TEXT.failed);
  }
}

document.querySelector('[data-testid="bring"]').addEventListener('click', () => {
  bring();
});
