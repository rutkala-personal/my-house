// Project bundle (.myhouse.json): every text file and binary of a store at one version, for export/import
// between devices and as the hand-over format of the legacy migration. House data travels only in bundles
// the owner holds – never in the repository or on the public site.
import type { CommitId, ProjectBundle, ProjectStore } from './types';
import { BundleSchema, BlobManifestSchema } from './schema';
import { BLOB_MANIFEST, deserializeState, isBlobPath, WS_PREFIX } from './layout';
import { canReadBinary, checkPath } from './versioned';
import { fromBase64, mimeOf, toBase64 } from './bytes';
import { parseYaml, toCanonicalYaml, yamlReady } from './yaml';

export const BUNDLE_EXT = '.myhouse.json';

/** `<name>.myhouse.json` with a filesystem-safe name. */
export function bundleFileName(name: string): string {
  const s = name.normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/[łŁ]/g, 'l').toLowerCase()
    .replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '').slice(0, 60) || 'project';
  return s + BUNDLE_EXT;
}

export async function exportBundle(store: ProjectStore, commit: CommitId, at = new Date().toISOString()): Promise<ProjectBundle> {
  const paths = await store.list(commit, '');
  const textPaths = paths.filter(p => !isBlobPath(p)), binPaths = paths.filter(isBlobPath);
  const files = await store.read(commit, textPaths);
  const blobs: ProjectBundle['blobs'] = {};
  if (binPaths.length) {
    if (!canReadBinary(store)) throw new Error(`${store.label}: cannot read binary files for export`);
    const manifest = files[BLOB_MANIFEST] ? BlobManifestSchema.parse(parseYaml(files[BLOB_MANIFEST])) : undefined;
    const mimes = new Map(manifest?.blobs.map(b => [b.path, b.mime ?? (b.name ? mimeOf(b.name) : undefined)]) ?? []);
    for (const p of binPaths) {
      const bytes = await store.readBinary(commit, p);
      if (bytes) blobs[p] = { base64: toBase64(bytes), ...(mimes.get(p) ? { mime: mimes.get(p)! } : {}) };
    }
  }
  return sortBundle({ format: 'myhouse.bundle/1', exportedAt: at, files, blobs });
}

const sortObj = <T>(o: Record<string, T>) => Object.fromEntries(Object.keys(o).sort().map(k => [k, o[k]]));
const sortBundle = (b: ProjectBundle): ProjectBundle => ({ ...b, files: sortObj(b.files), blobs: sortObj(b.blobs) });

/** Serialize a bundle (stable key order; one file per line for readability of small bundles). */
export function stringifyBundle(b: ProjectBundle): string {
  return JSON.stringify(sortBundle(b), null, 1) + '\n';
}

export function parseBundle(text: string): ProjectBundle {
  let raw: unknown;
  try { raw = JSON.parse(text); } catch { throw new Error('Not a my-house bundle: the file is not JSON'); }
  const parsed = BundleSchema.safeParse(raw);
  if (!parsed.success) throw new Error(`Not a my-house bundle: ${parsed.error.issues[0]?.path.join('.')} ${parsed.error.issues[0]?.message}`);
  const b = parsed.data as ProjectBundle;
  for (const p of [...Object.keys(b.files), ...Object.keys(b.blobs)]) checkPath(p);
  for (const p of Object.keys(b.files)) if (isBlobPath(p)) throw new Error(`Bundle: ${p} must be in blobs, not files`);
  for (const p of Object.keys(b.blobs)) if (!isBlobPath(p)) throw new Error(`Bundle: binary ${p} must live under blobs/`);
  return b;
}

export const bundleWorkspaces = (b: ProjectBundle) =>
  [...new Set(Object.keys(b.files).filter(p => /^workspaces\/[^/]+\/workspace\.yaml$/.test(p)).map(p => p.split('/')[1]))].sort();

export interface ImportOptions {
  /** 'replace-workspaces' (default): workspaces in the bundle replace same-id workspaces in the store; others stay. */
  mode?: 'replace-workspaces' | 'merge';
  message?: string;
  /** The version the caller looked at: the import is refused when the store has moved on since. Default: the head. */
  base?: CommitId;
}

/** The list of files (names, types, sizes) covers every workspace: an import adds to it and never drops the entries
 *  of the workspaces that stay. For the same file the imported entry counts. */
function mergeManifest(here: string | undefined, incoming: string): string {
  if (!here) return incoming;
  const cur = BlobManifestSchema.safeParse(parseYaml(here));
  if (!cur.success) return incoming;
  const inc = BlobManifestSchema.parse(parseYaml(incoming)), has = new Set(inc.blobs.map(b => b.path));
  return toCanonicalYaml({ ...inc, blobs: [...inc.blobs, ...cur.data.blobs.filter(b => !has.has(b.path))].sort((a, b) => a.path.localeCompare(b.path)), sources: { ...cur.data.sources, ...inc.sources } },
    { header: 'my-house blob manifest (myhouse.blobs/1) – canonical file written by the app.' });
}

/** Everything an import would write must open again. Throws before anything is replaced: a damaged or incompatible
 *  file used to overwrite a good workspace, which then dropped out of the list. */
export function checkBundle(bundle: ProjectBundle): void {
  const workspaces = bundleWorkspaces(bundle);
  try {
    for (const p of Object.keys(bundle.files)) {
      const ws = p.startsWith(WS_PREFIX) ? p.split('/')[1] : undefined;
      if (ws !== undefined && !workspaces.includes(ws)) throw new Error(`${p}: workspace.yaml of ${ws} is missing`);
    }
    for (const ws of workspaces) {
      for (const { component, parts } of Object.values(deserializeState(ws, bundle.files).components)) {
        // item data is always a map or a list: an emptied or overwritten file reads as nothing or as plain text
        const bad = Object.entries(parts).find(([, v]) => v === null || typeof v !== 'object');
        if (bad) throw new Error(`${component.id}: ${bad[0]} is empty or damaged`);
      }
    }
    if (bundle.files[BLOB_MANIFEST]) BlobManifestSchema.parse(parseYaml(bundle.files[BLOB_MANIFEST]));
    for (const b of Object.values(bundle.blobs)) fromBase64(b.base64);
  } catch (e) {
    throw new Error(`This file could not be read, so nothing was changed. (${(e as Error).message.slice(0, 300)})`);
  }
}

/** Import a bundle as one commit on `branch`. Returns the new commit and the imported workspace ids. */
export async function importBundle(store: ProjectStore, branch: string, bundle: ProjectBundle, opts: ImportOptions = {}): Promise<{ commit: CommitId; workspaces: string[] }> {
  await yamlReady();   // a hand-edited file needs the full YAML reader
  checkBundle(bundle);
  const workspaces = bundleWorkspaces(bundle);
  const base = opts.base ?? await store.head(branch);
  const files: Record<string, string | Uint8Array | null> = {};
  if ((opts.mode ?? 'replace-workspaces') === 'replace-workspaces')
    for (const ws of workspaces) for (const p of await store.list(base, `${WS_PREFIX}${ws}/`)) files[p] = null;
  for (const [p, t] of Object.entries(bundle.files)) files[p] = t;
  if (bundle.files[BLOB_MANIFEST]) files[BLOB_MANIFEST] = mergeManifest((await store.read(base, [BLOB_MANIFEST]))[BLOB_MANIFEST], bundle.files[BLOB_MANIFEST]);
  for (const [p, b] of Object.entries(bundle.blobs)) files[p] = fromBase64(b.base64);
  const commit = await store.commit(branch, base, files, opts.message ?? `Import bundle (${workspaces.join(', ') || 'no workspaces'})`);
  return { commit, workspaces };
}
