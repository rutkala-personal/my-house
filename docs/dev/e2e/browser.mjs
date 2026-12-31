/*
Shared by the checks of stored projects: a real browser on pages served from memory, and what its storage holds.
Nothing is written into the product. Chrome comes from the runner, puppeteer-core from commands.install.
*/
import { createServer } from 'node:http';
import { existsSync, readFileSync, statSync } from 'node:fs';
import { createRequire } from 'node:module';
import { join, resolve, sep } from 'node:path';

const first = (...paths) => paths.find((p) => p && existsSync(p));
export const PUPPETEER = first(process.env.PUPPETEER_CORE, `${process.env.HOME}/pt/node_modules/puppeteer-core`, '/tmp/pt/node_modules/puppeteer-core');
export const CHROME = first(process.env.CHROME, '/usr/bin/google-chrome', '/opt/pw-browsers/chromium');
const fromApp = createRequire(resolve('app/package.json'));

/** Bundles program text (TypeScript or JavaScript that stands in `folder`) into one script; the result stays in memory. */
export async function bundle(contents, folder, globalName) {
  const out = await fromApp('esbuild').build({ stdin: { contents, resolveDir: resolve(folder), loader: 'ts' }, bundle: true, write: false, format: globalName ? 'iife' : 'esm', globalName, target: 'chrome120', logLevel: 'silent' });
  return out.outputFiles[0].text;
}

/** `files` is { '/path': text } or a function path → text | undefined. Every `fresh()` is a browser nobody has used.
 *  With `folder` there is one browser instead that keeps what it stores in that folder; `port` must then stay the same,
 *  because a browser keeps the data of each address apart. */
export async function withBrowser(files, steps, { folder, port = 0 } = {}) {
  const get = typeof files === 'function' ? files : (p) => files[p];
  const types = { js: 'text/javascript', css: 'text/css', svg: 'image/svg+xml', json: 'application/json' };
  const server = createServer((req, res) => {
    const path = decodeURIComponent(new URL(req.url, 'http://x').pathname), body = get(path);
    res.writeHead(body === undefined ? 404 : 200, { 'content-type': types[path.split('.').pop()] ?? 'text/html; charset=utf-8' });
    res.end(body ?? 'not found');
  });
  await new Promise((r, no) => { server.on('error', no); server.listen(port, '127.0.0.1', r); });
  const base = `http://127.0.0.1:${server.address().port}`;
  const browser = await createRequire(import.meta.url)(PUPPETEER).launch({ executablePath: CHROME, env: { ...process.env, LC_ALL: 'C.UTF-8' }, // else files with Polish letters cannot be chosen
    ...(folder ? { userDataDir: folder } : {}), args: ['--no-sandbox', '--use-angle=swiftshader', '--enable-unsafe-swiftshader'] });
  try {
    return await steps({ base, fresh: () => (folder ? browser.defaultBrowserContext() : browser.createBrowserContext()) });
  } finally {
    await browser.close();
    server.close();
  }
}

/** The files of a built folder for withBrowser; "/" means index.html, nothing outside the folder is given. */
export const filesOf = (folder) => (path) => {
  const root = resolve(folder), at = join(root, path.endsWith('/') ? `${path}index.html` : path);
  return at.startsWith(root + sep) && existsSync(at) && statSync(at).isFile() ? readFileSync(at) : undefined;
};

/** A database as { version, tables: { table: { key: value as text } } }, or null when there is none (it is not created). */
export const dump = (page, name) => page.evaluate(async (db) => {
  const there = (await indexedDB.databases()).find((d) => d.name === db);
  if (!there) return null;
  const ask = (r) => new Promise((ok, no) => { r.onsuccess = () => ok(r.result); r.onerror = () => no(r.error); });
  const con = await ask(indexedDB.open(db)), tables = {};
  const hex = (b) => [...b].map((x) => x.toString(16).padStart(2, '0')).join('');
  const plain = async (v) => {
    if (v instanceof Blob) return { blob: v.type, name: v.name, hex: hex(new Uint8Array(await v.arrayBuffer())) };
    if (ArrayBuffer.isView(v)) return { bytes: v.constructor.name, hex: hex(new Uint8Array(v.buffer, v.byteOffset, v.byteLength)) };
    if (Array.isArray(v)) return Promise.all(v.map(plain));
    if (v && typeof v === 'object') return Object.fromEntries(await Promise.all(Object.keys(v).sort().map(async (k) => [k, await plain(v[k])])));
    return v;
  };
  for (const t of con.objectStoreNames) {
    const s = con.transaction(t).objectStore(t), [keys, values] = await Promise.all([ask(s.getAllKeys()), ask(s.getAll())]);
    tables[t] = Object.fromEntries(await Promise.all(keys.map(async (k, i) => [k, JSON.stringify(await plain(values[i]))])));
  }
  con.close();
  return { version: there.version, tables };
}, name);

/** Records of `was` that `now` lacks or holds differently, as "table/key"; `skip` says which ones do not count. */
export function differences(was, now, skip = () => false) {
  if (!was) return now ? ['a database that was not there'] : [];
  const out = was.version === now?.version ? [] : [`version ${was.version} became ${now?.version}`];
  for (const [t, rows] of Object.entries(was.tables)) for (const [k, v] of Object.entries(rows)) if (now?.tables[t]?.[k] !== v && !skip(t, k)) out.push(`${t}/${k}`);
  return out;
}
/** The files of the newest version: { path: id of the object }, and { path: object as text }. */
export const treeOf = (db, ref = 'main') => { const id = JSON.parse(db?.tables.refs?.[ref] ?? 'null'); return id ? JSON.parse(db.tables.commits[id]).tree : {}; };
export const newest = (db, ref) => Object.fromEntries(Object.entries(treeOf(db, ref)).map(([p, o]) => [p, db.tables.objects[o]]));
export const projects = (db) => [...new Set(Object.keys(newest(db)).filter((p) => p.startsWith('workspaces/')).map((p) => p.split('/')[1]))].sort();
