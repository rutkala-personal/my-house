// "Used in" (E31-F01-S05): downstream lineage of a library product – components connected (directly or through
// further connectors) to this library whose parts mention the product id or URN. Pure; reads ProjectState.
import type { ProjectState } from '../../sdk';
import type { LibraryPart, Product } from './model';

export interface Use { component: string; name: string; type: string; direct: boolean }

/** Components downstream of `libId` (BFS over connectors), with whether they connect directly. */
export function downstream(project: ProjectState, libId: string): Map<string, boolean> {
  const out = new Map<string, boolean>(), queue = [libId];
  const srcId = (s: string) => String(s).split('/').pop()!;
  while (queue.length) {
    const cur = queue.shift()!;
    for (const lc of Object.values(project.components)) {
      const c = lc.component;
      if (c.lifecycle.deleted || out.has(c.id) || c.id === libId) continue;
      if (c.connectors.some(k => srcId(k.source.component) === cur)) { out.set(c.id, cur === libId); queue.push(c.id); }
    }
  }
  return out;
}

/** A regular expression that finds `id` as a whole word. */
const mention = (id: string) => new RegExp(`(^|[^A-Za-z0-9._-])${id.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}($|[^A-Za-z0-9._-])`);

/** Product id → components whose parts reference it (by id with word boundaries or by URN). */
export function usedIn(project: ProjectState, libId: string, lib: Pick<LibraryPart, 'products'>): Map<string, Use[]> {
  const res = new Map<string, Use[]>(lib.products.map(p => [p.id, []]));
  const down = downstream(project, libId);
  for (const [id, direct] of down) {
    const lc = project.components[id];
    const text = JSON.stringify(lc.parts);
    for (const p of lib.products) {
      if (mention(p.id).test(text)) res.get(p.id)!.push({ component: id, name: lc.component.name, type: lc.component.type.id, direct });
    }
  }
  return res;
}

/** Names of what uses a wall or slab type, material or opening type of the catalog: the connected items whose parts
 *  mention it, and for a material the wall and slab types with a layer of it. Empty = it can be removed. */
export function usedElsewhere(project: ProjectState, libId: string, lib: Pick<LibraryPart, 'assemblies' | 'materials'>, id: string): string[] {
  const material = lib.materials.find(m => m.id === id), re = mention(id);
  const types = material ? lib.assemblies.filter(a => a.layers.some(l => l.material === id || l.material === material.name)).map(a => a.name) : [];
  const items = [...downstream(project, libId).keys()].map(k => project.components[k]).filter(lc => re.test(JSON.stringify(lc.parts))).map(lc => lc.component.name);
  return [...types, ...items];
}

export interface ProductFilter { text?: string; category?: string; supplier?: string; size?: string; priceMin?: number; priceMax?: number; usedOnly?: boolean; tag?: string }

export function filterProducts(products: Product[], f: ProductFilter, uses?: Map<string, Use[]>, priceOf?: (p: Product) => number | undefined): Product[] {
  const q = (f.text ?? '').trim().toLowerCase();
  return products.filter(p => {
    if (q && ![p.name, p.sku, p.manufacturer, p.collection, p.supplier, p.colour, p.finish, ...p.tags].some(s => s?.toLowerCase().includes(q))) return false;
    if (f.category && p.category !== f.category) return false;
    if (f.supplier && p.supplier !== f.supplier && p.manufacturer !== f.supplier) return false;
    if (f.size && p.nominal !== f.size) return false;
    if (f.tag && !p.tags.includes(f.tag)) return false;
    if (f.priceMin !== undefined || f.priceMax !== undefined) {
      const v = priceOf?.(p);
      if (v === undefined) return false;
      if (f.priceMin !== undefined && v < f.priceMin) return false;
      if (f.priceMax !== undefined && v > f.priceMax) return false;
    }
    if (f.usedOnly && !(uses?.get(p.id)?.length)) return false;
    return true;
  });
}
