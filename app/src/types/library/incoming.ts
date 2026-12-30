// What an import, a "Load…" button or "Clear the catalog" may do to entries the person already has: nothing without
// being told. Pure; the editor asks here first and then sends the ordinary library.import with only the new entries,
// so no command and no stored format changes (stored drafts and history replay as before).
//   file import   an entry that is already there (same content) is left alone; one whose id belongs to a different entry
//                 comes in under a free id, and the links inside the file follow it
//   basic/sample  only ids the catalog does not have
import type { ProjectState } from '../../sdk';
import { DEFAULT_PATTERNS, type Collection, type LibraryPart } from './model';
import { shareable } from './sources/licence';
import { usedIn } from './usage';

type Entries = Partial<Pick<LibraryPart, Collection>>;
/** `library`: the payload of library.import (mode 'merge'); no id in it exists in the catalog. `renamed` ⊆ `added`. */
export interface Incoming { library: Entries; added: number; already: number; renamed: number }

const KEYS: Collection[] = ['products', 'materials', 'assemblies', 'openingTypes', 'symbols', 'templates', 'patterns'];
const count = (l: Entries) => KEYS.reduce((n, k) => n + (l[k]?.length ?? 0), 0);

/** Text of a value that does not depend on the order of its keys. */
const canon = (v: unknown): string => JSON.stringify(v, (_k, x: unknown) =>
  (x && typeof x === 'object' && !Array.isArray(x) ? Object.fromEntries(Object.entries(x).sort(([a], [b]) => (a < b ? -1 : a > b ? 1 : 0))) : x));
const isDefaultPattern = (p: LibraryPart['patterns'][number]) => DEFAULT_PATTERNS.some(d => canon(d) === canon(p));

/** `base` with a number, cut so that the whole id keeps the allowed length. */
const numbered = (base: string, suffix: string, max: number) => base.slice(0, max - suffix.length) + suffix;
/** Is `id` the base itself, or a name an earlier import gave it? */
const fromBase = (id: string, base: string, max: number) => {
  const suffix = /-\d+$/.exec(id)?.[0];
  return id === base || (!!suffix && id === numbered(base, suffix, max));
};

/** The entries of a catalog file that are new here, with free ids and links that follow them. */
export function planImport(own: LibraryPart, inc: LibraryPart): Incoming {
  let already = 0, renamed = 0;
  /** One collection: which incoming entries to add, and the id each incoming entry has in this catalog. */
  const resolve = <T extends { id: string }>(mine: T[], theirs: T[], o: { link?: (x: T) => T; base?: (x: T) => string; same?: (x: T, m: T) => boolean; max?: number } = {}) => {
    const max = o.max ?? 64, add: T[] = [], ids = new Map<string, string>(), claimed = new Set<string>();
    const mineIds = new Set(mine.map(m => m.id)), used = new Set([...mineIds, ...theirs.map(x => x.id)]);
    for (const raw of theirs) {
      const x = o.link ? o.link(raw) : raw, base = o.base ? o.base(raw) : raw.id;
      const there = mine.find(m => !claimed.has(m.id) && fromBase(m.id, base, max) && (canon({ ...x, id: m.id }) === canon(m) || o.same?.({ ...x, id: m.id }, m)));
      if (there) { claimed.add(there.id); ids.set(raw.id, there.id); already++; continue; }
      let id = base;
      if (base === raw.id ? mineIds.has(id) : used.has(id)) for (let i = 2; used.has(id); i++) id = numbered(base, `-${i}`, max);
      if (mineIds.has(raw.id)) renamed++;
      used.add(id); ids.set(raw.id, id); add.push({ ...x, id });
    }
    return { add, ids };
  };
  // a file made by Export lacks the files whose licence forbids sharing: the full entry here is still the same product
  const products = resolve(own.products, inc.products, { same: (x, m) => canon(x) === canon(shareable(m).product) });
  const p = (id: string) => products.ids.get(id) ?? id;
  const product = <T extends { product?: string }>(x: T): T => (x.product ? { ...x, product: p(x.product) } : x);
  const materials = resolve(own.materials, inc.materials, { link: product });
  const library: Entries = {
    products: products.add, materials: materials.add,
    assemblies: resolve(own.assemblies, inc.assemblies, { link: a => ({ ...a, layers: a.layers.map(l => ({ ...l, material: materials.ids.get(l.material) ?? l.material })) }) }).add,
    openingTypes: resolve(own.openingTypes, inc.openingTypes, { link: product }).add,
    // the plan symbol of a product is found by the product's id (footprint.ts), so it is renamed with the product
    symbols: resolve(own.symbols, inc.symbols, { link: product, base: s => (s.product && s.id === symbolId(s.product) ? symbolId(p(s.product)) : s.id) }).add,
    templates: resolve(own.templates, inc.templates, { link: t => ({ ...t, products: t.products.map(p) }) }).add,
    patterns: resolve(own.patterns, inc.patterns.filter(x => !(isDefaultPattern(x) && own.patterns.some(m => canon(m) === canon(x)))), { max: 40 }).add,
  };
  return { library, added: count(library), already, renamed };
}
const symbolId = (productId: string) => `sym-${productId}`.slice(0, 64);

/** The entries of a built-in set (basic catalog, sample products) whose ids the catalog does not have. */
export function planMissing(own: LibraryPart, set: LibraryPart): Incoming {
  const missing = <K extends Collection>(k: K) => (set[k] as { id: string }[]).filter(x => !own[k].some(m => m.id === x.id)) as LibraryPart[K];
  const library: Entries = { products: missing('products'), materials: missing('materials'), assemblies: missing('assemblies'), openingTypes: missing('openingTypes'),
    symbols: missing('symbols'), templates: missing('templates'), patterns: missing('patterns') };
  return { library, added: count(library), already: count(set) - count(library), renamed: 0 };
}

/** What the person reads afterwards. */
export function importMessage(p: Incoming, from: string): string {
  const already = p.already ? ` Already in your catalog and left as they are: ${p.already}.` : '';
  if (!p.added) return `Nothing new in ${from}.${already}`;
  return `Added from ${from}: ${p.added}.${already}${p.renamed ? ` Kept next to a different entry of yours: ${p.renamed}.` : ''}`;
}

/** What "Clear the catalog" takes away: the number of entries (the default laying patterns stay) and the names of the
 *  products and wall, slab and opening types that other items of the project use. */
export function clearFacts(project: ProjectState, libId: string, lib: LibraryPart): { total: number; used: string[] } {
  const names = [lib.products, lib.assemblies, lib.openingTypes].flatMap(list => {
    const uses = usedIn(project, libId, { products: list as LibraryPart['products'] });
    return list.filter(x => uses.get(x.id)?.length).map(x => x.name);
  });
  return { total: count({ ...lib, patterns: lib.patterns.filter(x => !isDefaultPattern(x)) }), used: names };
}
