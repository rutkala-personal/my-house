// Renaming of a copied workspace ("Keep both") for programs without a runtime: the names are agreed in
// .assembly/agreed/app/src/store/copyBeside.ts. Imports nothing from runtime, sdk or engine: fingerprints come from a
// function the caller passes.
import type { Component, ProjectState } from '../core/model';
import type { ProjectBundle } from './types';
import { deserializeState, serializeState, workspaceDir } from './layout';
import { bundleWorkspaces } from './bundle';
import { parseYaml, toCanonicalYaml, yamlReady } from './yaml';

export type Named = { id: string; name: string };

const VERSIONS_HEADER = 'my-house named versions (myhouse.versions/1) – canonical file written by the app.';

/** Every string of a value, object keys included. */
function mapStrings(v: unknown, f: (s: string) => string): unknown {
  if (typeof v === 'string') return f(v);
  if (Array.isArray(v)) return v.map(x => mapStrings(x, f));
  if (v && typeof v === 'object') return Object.fromEntries(Object.entries(v).map(([k, x]) => [f(k), mapStrings(x, f)]));
  return v;
}

/** Old workspace id → the new id it gets beside the ones already there. `all` are the ids in the bundle. */
export function newIds(here: readonly Named[], all: readonly string[], taken: readonly string[]): Map<string, string> {
  const ids = new Set([...here.map(w => w.id), ...all]);
  const out = new Map<string, string>();
  for (const ws of taken) {
    let n = 2; while (ids.has(`${ws}-${n}`)) n++;
    ids.add(`${ws}-${n}`); out.set(ws, `${ws}-${n}`);
  }
  return out;
}

/** Rewrites every address in a value (strings, arrays, objects and their keys) of the renamed workspaces, and a
 *  `workspace` field equal to an old id. `files` hold the old workspaces, `renamed` is old id → new id. */
export function renamer(files: Record<string, string>, renamed: ReadonlyMap<string, string>): (value: unknown) => unknown {
  // an address: `ws/item#element` anywhere in a text (not inside a web address), or exactly `ws/item`
  const rules = [...renamed].map(([ws, to]) => ({ to, items: deserializeState(ws, files).components, own: `${ws}/`,
    inText: new RegExp(`(^|[^A-Za-z0-9._/-])${ws.replace(/\./g, '\\.')}/(?=[a-z0-9][a-z0-9._-]*#)`, 'g') }));
  const address = (s: string) => {
    for (const r of rules) {
      if (s.startsWith(r.own) && Object.hasOwn(r.items, s.slice(r.own.length))) return `${r.to}/${s.slice(r.own.length)}`;
      s = s.replace(r.inText, `$1${r.to}/`);
    }
    return s;
  };
  const walk = (v: unknown): unknown => {
    if (typeof v === 'string') return address(v);
    if (Array.isArray(v)) return v.map(walk);
    if (v && typeof v === 'object') return Object.fromEntries(Object.entries(v).map(([k, x]) => [
      address(k), k === 'workspace' && typeof x === 'string' && renamed.has(x) ? renamed.get(x) : walk(x)]));
    return v;
  };
  return walk;
}

/** The bundle with the workspaces `taken` under new internal names, to be added beside the ones that are here.
 *  Items hold full addresses and fingerprints; both change with the internal name, so they are rewritten. Files that
 *  the state does not write keep their text under the new folder. `prints` maps old fingerprint text → new text. */
export async function copyBeside(
  b: ProjectBundle,
  here: readonly Named[],
  taken: readonly string[],
  prints?: (was: ProjectState, now: ProjectState) => Promise<Map<string, string>>,
): Promise<ProjectBundle> {
  await yamlReady();
  const all = bundleWorkspaces(b);
  const renamed = newIds(here, all, taken);
  const names = new Set(here.map(w => w.name));
  for (const ws of all) if (!renamed.has(ws)) names.add(deserializeState(ws, b.files).workspace.name);
  const free = (name: string) => {
    if (!names.has(name)) { names.add(name); return name; }
    const stem = name.replace(/ \(\d+\)$/, '');
    let n = 2; while (names.has(`${stem} (${n})`)) n++;
    names.add(`${stem} (${n})`); return `${stem} (${n})`;
  };
  const address = renamer(b.files, renamed);
  const source = (ref: string) => { const i = ref.indexOf('/'), to = i < 0 ? undefined : renamed.get(ref.slice(0, i)); return to ? to + ref.slice(i) : ref; };

  const isOld = (p: string) => [...renamed.keys()].some(ws => p.startsWith(workspaceDir(ws)) || p === `versions/${ws}.yaml`);
  const files: Record<string, string> = {};
  for (const [p, t] of Object.entries(b.files)) if (!isOld(p)) files[p] = t;

  for (const [ws, to] of renamed) {
    const st = deserializeState(ws, b.files);
    let next: ProjectState = {
      workspace: { ...(address(st.workspace) as ProjectState['workspace']), id: to, name: free(st.workspace.name) },
      components: Object.fromEntries(Object.entries(st.components).map(([cid, lc]) => {
        const { state: _cache, ...component } = address(lc.component) as Component;   // the cache belongs to the old name
        return [cid, { parts: address(lc.parts) as typeof lc.parts, component: { ...component, workspace: to,
          connectors: component.connectors.map(k => ({ ...k, source: { ...k.source, component: source(k.source.component) } })) } }];
      })),
    };
    if (prints) {
      const map = await prints(st, next);
      next = { ...next, components: mapStrings(next.components, s => map.get(s) ?? s) as ProjectState['components'] };
    }
    const written = serializeState(next);
    Object.assign(files, written);
    // files the state does not write (such as deleted.yaml) keep their text under the new folder
    const dir = workspaceDir(ws);
    for (const [p, t] of Object.entries(b.files)) {
      if (!p.startsWith(dir)) continue;
      const q = workspaceDir(to) + p.slice(dir.length);
      if (!(q in written)) files[q] = t;
    }
    const versions = b.files[`versions/${ws}.yaml`];
    if (versions) files[`versions/${to}.yaml`] = toCanonicalYaml({ ...(parseYaml(versions) as object), workspace: to }, { header: VERSIONS_HEADER });
  }
  return { ...b, files };
}
