// Exports that leave the project, and the workspace ZIP import (a lazy chunk, off the boot chunk).
// LIB-SRC-007: a full workspace export (.myhouse.json) and a workspace ZIP follow the same licence rule as a catalog
// file: every component type may rewrite its parts for export (ComponentTypePlugin.forExport), and files that no
// exported text refers to any more – and that only the rewritten parts referred to – are left out.
import type { Component, ProjectState } from '../core/model';
import type { BlobStore, ProjectBundle, ProjectStore } from '../store/types';
import type { TypeRegistry } from '../sdk/plugin';
import type { EngineResultEx } from '../engine/engine';
import { digestOf } from '../sdk/drawing';
import { BLOB_MANIFEST, deserializeState, listWorkspaceIds, serializePart, serializeState, componentDir, isBlobPath, referencedBlobs, workspaceDir, workspaceFile } from '../store/layout';
import { bundleWorkspaces, checkBundle } from '../store/bundle';
import { BlobManifestSchema, type BlobManifest } from '../store/schema';
import { parseYaml, toCanonicalYaml, yamlReady } from '../store/yaml';
import { canReadBinary } from '../store/versioned';
import { formatCommitMessage } from './history';
import { entryText, readZip, textEntry, writeZip, type ZipEntry } from '../store/zip';

const MANIFEST_HEADER = 'my-house blob manifest (myhouse.blobs/1) – canonical file written by the app.';

const BLOB_REF = /blobs\/[0-9a-f]{64}/g;
const refsIn = (texts: Iterable<string>) => { const s = new Set<string>(); for (const t of texts) for (const m of t.match(BLOB_REF) ?? []) s.add(m); return s; };

/** Only the given workspaces of a bundle (#857): their files, their named versions, the files (blobs) their texts
 *  refer to and those files' manifest entries. Nothing of any other workspace – and no other workspace's files – goes. */
export function workspaceBundle(b: ProjectBundle, ids: readonly string[]): ProjectBundle {
  const keep = (p: string) => ids.some(ws => p.startsWith(workspaceDir(ws)) || p === `versions/${ws}.yaml`);
  const files: Record<string, string> = Object.fromEntries(Object.entries(b.files).filter(([p]) => keep(p)));
  for (const ws of ids) if (!files[`${workspaceDir(ws)}workspace.yaml`]) throw new Error(`Workspace ${ws} is not in this file.`);
  const used = refsIn(Object.values(files));
  const blobs = Object.fromEntries(Object.entries(b.blobs).filter(([p]) => used.has(p)));
  if (b.files[BLOB_MANIFEST] && used.size) {
    const m = BlobManifestSchema.parse(parseYaml(b.files[BLOB_MANIFEST]));
    const src = Object.fromEntries(Object.entries(m.sources).filter(([k, v]) => used.has(k) || (!!v.path && used.has(v.path))));
    files[BLOB_MANIFEST] = toCanonicalYaml({ ...m, blobs: m.blobs.filter(x => used.has(x.path)), sources: src }, { header: MANIFEST_HEADER });
  }
  return { ...b, files, blobs };
}

type Named = { id: string; name: string };

/** The workspaces of the store, and those of them that have the internal name of a workspace in the bundle. Throws
 *  when the bundle is damaged, so nobody is asked about a file that cannot be opened anyway. */
export async function inTheWay(store: ProjectStore, base: string, bundle: ProjectBundle): Promise<{ here: Named[]; taken: Named[] }> {
  await yamlReady();
  checkBundle(bundle);
  const here: Named[] = [];
  for (const id of await listWorkspaceIds(store, base)) {
    let name: unknown;
    try { name = (parseYaml((await store.read(base, [workspaceFile(id)]))[workspaceFile(id)]) as { name?: unknown } | null)?.name; } catch { /* unreadable, but still there: it counts */ }
    here.push({ id, name: typeof name === 'string' && name ? name : id });
  }
  const ids = new Set(bundleWorkspaces(bundle));
  return { here, taken: here.filter(w => ids.has(w.id)) };
}

/** Every string of a value, object keys included. */
function mapStrings(v: unknown, f: (s: string) => string): unknown {
  if (typeof v === 'string') return f(v);
  if (Array.isArray(v)) return v.map(x => mapStrings(x, f));
  if (v && typeof v === 'object') return Object.fromEntries(Object.entries(v).map(([k, x]) => [f(k), mapStrings(x, f)]));
  return v;
}

/** The bundle with the workspaces `taken` under new internal names, to be added beside the ones that are here.
 *  Items hold full addresses (`new-house/plan#R01`) and fingerprints of what a connection last delivered; both change
 *  with the internal name, so they are rewritten. Otherwise the copy would point into the other workspace, and every
 *  reviewed connection and issued sheet would report a change that nobody made. */
export async function copyBeside(b: ProjectBundle, here: readonly Named[], taken: readonly string[], evaluate: (s: ProjectState) => Promise<EngineResultEx>): Promise<ProjectBundle> {
  const all = bundleWorkspaces(b), states = new Map(all.map(ws => [ws, deserializeState(ws, b.files)]));
  const ids = new Set([...here.map(w => w.id), ...all]), names = new Set(here.map(w => w.name)), renamed = new Map<string, string>();
  for (const ws of all) if (!taken.includes(ws)) names.add(states.get(ws)!.workspace.name);
  for (const ws of taken) {
    let n = 2; while (ids.has(`${ws}-${n}`)) n++;
    ids.add(`${ws}-${n}`); renamed.set(ws, `${ws}-${n}`);
  }
  const free = (name: string) => {
    if (!names.has(name)) { names.add(name); return name; }
    const stem = name.replace(/ \(\d+\)$/, '');
    let n = 2; while (names.has(`${stem} (${n})`)) n++;
    names.add(`${stem} (${n})`); return `${stem} (${n})`;
  };

  // an address: `ws/item#element` anywhere in a text (not inside a web address), or exactly `ws/item`
  const rules = [...renamed].map(([ws, to]) => ({ to, items: states.get(ws)!.components, own: `${ws}/`,
    inText: new RegExp(`(^|[^A-Za-z0-9._/-])${ws.replace(/\./g, '\\.')}/(?=[a-z0-9][a-z0-9._-]*#)`, 'g') }));
  const address = (s: string) => {
    for (const r of rules) {
      if (s.startsWith(r.own) && Object.hasOwn(r.items, s.slice(r.own.length))) return `${r.to}/${s.slice(r.own.length)}`;
      s = s.replace(r.inText, `$1${r.to}/`);
    }
    return s;
  };
  const source = (ref: string) => { const i = ref.indexOf('/'), to = i < 0 ? undefined : renamed.get(ref.slice(0, i)); return to ? to + ref.slice(i) : ref; };

  const files = Object.fromEntries(Object.entries(b.files).filter(([p]) => !all.some(ws => p.startsWith(workspaceDir(ws)) || p === `versions/${ws}.yaml`)));
  for (const ws of all) {
    const st = states.get(ws)!, id = renamed.get(ws) ?? ws;
    let next: ProjectState = {
      workspace: { ...(mapStrings(st.workspace, address) as ProjectState['workspace']), id, name: renamed.has(ws) ? free(st.workspace.name) : st.workspace.name },
      components: Object.fromEntries(Object.entries(st.components).map(([cid, lc]) => {
        const { state: cache, ...component } = mapStrings(lc.component, address) as Component;   // the cache belongs to the old name
        return [cid, { parts: mapStrings(lc.parts, address) as typeof lc.parts, component: { ...component, ...(id === ws && cache ? { state: cache } : {}), workspace: id,
          connectors: component.connectors.map(k => ({ ...k, source: { ...k.source, component: source(k.source.component) } })) } }];
      })),
    };
    if (id !== ws) {
      const prints = await fingerprints(st, next, evaluate);
      next = { ...next, components: mapStrings(next.components, s => prints.get(s) ?? s) as ProjectState['components'] };
    }
    Object.assign(files, serializeState(next));
    const versions = b.files[`versions/${ws}.yaml`];
    if (versions) files[`versions/${id}.yaml`] = id === ws ? versions : toCanonicalYaml({ ...(parseYaml(versions) as object), workspace: id }, { header: 'my-house named versions (myhouse.versions/1) – canonical file written by the app.' });
  }
  return { ...b, files };
}

/** Fingerprint under the old internal name → the same thing under the new one: outputs, connections, and the short
 *  digests that sheets keep of what they show. */
async function fingerprints(was: ProjectState, now: ProjectState, evaluate: (s: ProjectState) => Promise<EngineResultEx>): Promise<Map<string, string>> {
  const out = new Map<string, string>();
  const add = (a?: string, b?: string) => { if (a && b && a !== b) out.set(a, b); };
  let a: EngineResultEx, b: EngineResultEx;
  // without them the copy is still complete: its connections then offer an update
  try { a = await evaluate(was); b = await evaluate(now); } catch { return out; }
  const digest = (x: unknown, y: unknown) => { if (x && y && typeof x === 'object' && typeof y === 'object') add(digestOf(x), digestOf(y)); };
  for (const id of Object.keys(a.hashes)) {
    for (const p of Object.keys(a.hashes[id].outputs)) {
      add(a.hashes[id].outputs[p], b.hashes[id]?.outputs[p]);
      const x = a.outputs[id]?.[p], y = b.outputs[id]?.[p];
      digest(x, y);
      for (const [k, list] of Object.entries((x ?? {}) as Record<string, unknown>)) {
        const other = (y as Record<string, unknown> | undefined)?.[k];
        if (Array.isArray(list) && Array.isArray(other)) list.forEach((e, i) => digest(e, other[i]));
      }
    }
    for (const k of Object.keys(a.inputHashes[id] ?? {})) add(a.inputHashes[id][k], b.inputHashes[id]?.[k]);
  }
  return out;
}

export async function shareableBundle(b: ProjectBundle, registry: TypeRegistry): Promise<{ bundle: ProjectBundle; withheld: number }> {
  const files = { ...b.files }, rewritten = new Set<string>();
  let withheld = 0;
  for (const ws of bundleWorkspaces(b)) {
    const state = deserializeState(ws, b.files);
    for (const { component, parts } of Object.values(state.components)) {
      const out = await registry.get(component.type.id)?.forExport?.(parts);
      if (!out?.withheld) continue;
      withheld += out.withheld;
      const dir = componentDir(ws, component.id, !!component.lifecycle.deleted);
      for (const ref of component.parts) {
        const text = serializePart(ref.schema, out.parts[ref.path]);
        if (text !== files[dir + ref.path]) { files[dir + ref.path] = text; rewritten.add(dir + ref.path); }
      }
    }
  }
  if (!withheld) return { bundle: b, withheld: 0 };
  const before = refsIn([...rewritten].map(p => b.files[p]!));
  const still = refsIn(Object.entries(files).filter(([p]) => p !== BLOB_MANIFEST).map(([, t]) => t));
  const drop = new Set([...before].filter(p => !still.has(p)));
  const blobs = Object.fromEntries(Object.entries(b.blobs).filter(([p]) => !drop.has(p)));
  if (files[BLOB_MANIFEST] && drop.size) {
    const m = BlobManifestSchema.parse(parseYaml(files[BLOB_MANIFEST]));
    files[BLOB_MANIFEST] = toCanonicalYaml({ ...m, blobs: m.blobs.filter(x => !drop.has(x.path)) }, { header: MANIFEST_HEADER });
  }
  return { bundle: { ...b, files, blobs }, withheld };
}

/** Parts of each component as they may leave the project (forExport); the same state when nothing has to go. */
async function forExport(state: ProjectState, registry: TypeRegistry): Promise<ProjectState> {
  const components = { ...state.components };
  for (const [id, lc] of Object.entries(components)) {
    const out = await registry.get(lc.component.type.id)?.forExport?.(lc.parts);
    if (out?.withheld) components[id] = { ...lc, parts: out.parts };
  }
  return { ...state, components };
}

/** One workspace as a ZIP: canonical YAML without the engine cache, the files it uses and their manifest entries. */
export async function workspaceZip(state: ProjectState, d: { store: ProjectStore; branch: string; blobs: BlobStore; registry: TypeRegistry }): Promise<Blob> {
  const { store, branch, blobs } = d;
  const clean = await forExport({ ...state, components: Object.fromEntries(Object.entries(state.components).map(([id, lc]) => {
    const { state: _s, ...component } = lc.component;
    return [id, { ...lc, component: component as Component }];
  })) }, d.registry);
  const entries: ZipEntry[] = Object.entries(serializeState(clean)).map(([p, t]) => textEntry(p, t));
  const used = referencedBlobs(clean);
  if (used.length) {
    const head = await store.head(branch);
    const manifestText = (await store.read(head, [BLOB_MANIFEST]))[BLOB_MANIFEST];
    const manifest: BlobManifest = manifestText ? BlobManifestSchema.parse(parseYaml(manifestText)) : { schema: 'myhouse.blobs/1', blobs: [], sources: {} };
    const sub: BlobManifest = { ...manifest, blobs: manifest.blobs.filter(b => used.includes(b.path)), sources: {} };
    for (const p of used) {
      const staged = await blobs.get(p);
      const bytes = staged ? new Uint8Array(await staged.arrayBuffer()) : canReadBinary(store) ? await store.readBinary(head, p) : undefined;
      if (!bytes) continue;
      entries.push({ path: p, bytes });
      if (!sub.blobs.some(b => b.path === p)) sub.blobs.push({ sha256: p.slice(6), path: p, size: bytes.length, ...(staged?.type ? { mime: staged.type } : {}) });
    }
    sub.blobs.sort((a, b) => a.path.localeCompare(b.path));
    entries.push(textEntry(BLOB_MANIFEST, toCanonicalYaml(sub, { header: MANIFEST_HEADER })));
  }
  return new Blob([writeZip(entries) as Uint8Array<ArrayBuffer>], { type: 'application/zip' });
}

/** Import a workspace ZIP into an empty workspace id (one commit); returns the workspace id. */
export async function importZip(file: Blob, d: { store: ProjectStore; branch: string; user: string }): Promise<string> {
  const { store, branch } = d;
  const entries = readZip(new Uint8Array(await file.arrayBuffer()));
  const ids = [...new Set(entries.map(e => e.path.match(/^workspaces\/([^/]+)\/workspace\.yaml$/)?.[1]).filter((x): x is string => !!x))];
  if (ids.length !== 1) throw new Error(`Plik ZIP powinien zawierać dokładnie jeden obszar roboczy (znaleziono: ${ids.length}).`);
  const ws = ids[0];
  const texts: Record<string, string> = {}, files: Record<string, string | Uint8Array | null> = {};
  for (const e of entries) {
    if (e.path.startsWith(workspaceDir(ws))) { texts[e.path] = entryText(e); files[e.path] = texts[e.path]; }
    else if (isBlobPath(e.path)) files[e.path] = e.bytes;
    else if (e.path !== BLOB_MANIFEST) throw new Error(`Nieoczekiwany plik w archiwum: ${e.path}`);
  }
  deserializeState(ws, texts);                       // validates every envelope before anything is written
  const head = await store.head(branch);
  const existing = (await store.list(head, workspaceDir(ws))).filter(p => p.endsWith('/component.yaml'));
  if (existing.length) throw new Error(`Obszar roboczy „${ws}” już istnieje i ma składniki – usuń go albo importuj do pustej instalacji.`);
  const manifestEntry = entries.find(e => e.path === BLOB_MANIFEST);
  if (manifestEntry) {
    const incoming = BlobManifestSchema.parse(parseYaml(entryText(manifestEntry)));
    const curText = (await store.read(head, [BLOB_MANIFEST]))[BLOB_MANIFEST];
    const cur: BlobManifest = curText ? BlobManifestSchema.parse(parseYaml(curText)) : { schema: 'myhouse.blobs/1', blobs: [], sources: {} };
    for (const b of incoming.blobs) if (!cur.blobs.some(x => x.path === b.path)) cur.blobs.push(b);
    cur.blobs.sort((a, b) => a.path.localeCompare(b.path));
    files[BLOB_MANIFEST] = toCanonicalYaml(cur, { header: MANIFEST_HEADER });
  }
  await store.commit(branch, head, files, formatCommitMessage({ title: `Import ZIP ${ws}`, body: [], author: d.user }));
  return ws;
}
