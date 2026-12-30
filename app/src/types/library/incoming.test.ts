// Nothing a person made in the catalog disappears because of an import, a "Load…" button or "Clear the catalog".
// Invented data only.
import { describe, expect, it } from 'vitest';
import { applyCommand, type LoadedComponent, type ProjectState } from '../../sdk';
import library from './index';
import { DEMO_LIBRARY, libraryComponent } from './fixtures';
import { LibraryPart, type Product } from './model';
import { starterLibrary } from './starter';
import { shareable } from './sources/licence';
import { clearFacts, importMessage, planImport, planMissing, type Incoming } from './incoming';

const file = (x: unknown) => LibraryPart.parse(x);
const product = (id: string, name: string, more: Partial<Product> = {}) => ({ id, name, category: 'other', prices: [], assets: [], tags: [], status: 'project', ...more }) as Product;
/** What the editor does with a plan: the ordinary library.import command. */
const run = (own: LibraryPart, p: Incoming): LibraryPart => {
  const c: LoadedComponent = libraryComponent(library, 'lib', own);
  return LibraryPart.parse(applyCommand(library, c, 'library.import', { library: p.library, mode: 'merge' } as never)['library.yaml']);
};
const names = (l: LibraryPart) => l.products.map(p => `${p.id}: ${p.name}`);

describe('importing a catalog file (PD1)', () => {
  const mine = file({ products: [product('new-product', 'Oak table')] });
  const friend = file({ products: [product('new-product', 'Bathroom mirror')] });

  it('keeps your product and adds the clashing one under a new id', () => {
    const p = planImport(mine, friend);
    expect(names(run(mine, p))).toEqual(['new-product: Oak table', 'new-product-2: Bathroom mirror']);
    expect(p).toMatchObject({ added: 1, already: 0, renamed: 1 });
  });
  it('a new id is never one that another entry of the file has', () => {
    const two = file({ products: [product('new-product', 'Bathroom mirror'), product('new-product-2', 'Lamp')] });
    expect(names(run(mine, planImport(mine, two)))).toEqual(['new-product: Oak table', 'new-product-3: Bathroom mirror', 'new-product-2: Lamp']);
  });
  it('a new id stays within the allowed length', () => {
    const id = 'x'.repeat(64), own = file({ products: [product(id, 'Mine')] }), inc = file({ products: [product(id, 'Theirs')] });
    const once = run(own, planImport(own, inc));
    expect(once.products.map(p => p.id)).toEqual([id, 'x'.repeat(62) + '-2']);
    expect(planImport(once, inc)).toMatchObject({ added: 0, already: 1 });
  });

  const wall = (material: string) => ({ id: 'wall-1', kind: 'wall', name: 'Wall', layers: [{ material, thickness_mm: 100 }] });
  const linked = (name: string, lambda: number) => file({
    products: [product('p', name)],
    materials: [{ id: 'm', name: 'Block', kind: 'masonry', lambda, product: 'p' }],
    assemblies: [wall('m')],
    openingTypes: [{ id: 'o', kind: 'door', name: 'Door', nominal: { width_mm: 800, height_mm: 2000 }, product: 'p' }],
    symbols: [{ id: 'sym-p', name, footprint_mm: [[0, 0], [100, 0], [100, 100]], product: 'p' }],
    templates: [{ id: 't', name: 'Set', kind: 'room', products: ['p'] }],
    patterns: [{ id: 'own-pattern', name, kind: 'brick', offset: 0.25 }],
  });
  it('keeps every kind of entry, and links in the file follow to the right product and material', () => {
    const own = linked('Mine', 0.2), out = run(own, planImport(own, linked('Theirs', 0.5)));
    for (const k of ['products', 'materials', 'assemblies', 'openingTypes', 'symbols', 'templates', 'patterns'] as const) {
      expect(out[k], k).toHaveLength(2);
      expect(out[k][0], k).toEqual(own[k][0]);
    }
    expect(out.products[1]).toMatchObject({ id: 'p-2', name: 'Theirs' });
    expect(out.materials[1]).toMatchObject({ id: 'm-2', lambda: 0.5, product: 'p-2' });
    expect(out.assemblies[1].layers[0].material).toBe('m-2');
    expect(out.openingTypes[1].product).toBe('p-2');
    expect(out.symbols[1]).toMatchObject({ id: 'sym-p-2', product: 'p-2' });
    expect(out.templates[1].products).toEqual(['p-2']);
  });
  it('the same file again adds nothing and says so', () => {
    const own = linked('Mine', 0.2), theirs = linked('Theirs', 0.5);
    const again = planImport(run(own, planImport(own, theirs)), theirs);
    expect(again).toMatchObject({ added: 0, already: 7, renamed: 0 });
    expect(importMessage(again, 'friend.json')).toBe('Nothing new in friend.json. Already in your catalog and left as they are: 7.');
  });
  it('a file exported from this catalog adds nothing, also when protected files were left out of it', () => {
    const shop = product('tap', 'Tap', { assets: [{ kind: 'image', blob: 'blobs/tap.jpg' }], source: { kind: 'external', channel: 'link' } });
    const own = file({ products: [shop, product('table', 'Oak table')] });
    const exported = file({ ...own, products: own.products.map(p => shareable(p).product) });
    expect(exported.products[0].assets).toEqual([]);
    expect(planImport(own, exported)).toMatchObject({ added: 0, already: 2 });
  });
  it('a file without clashes goes in as it is; the message gives the counts', () => {
    const p = planImport(mine, file({ products: [product('lamp', 'Lamp')] }));
    expect(names(run(mine, p))).toEqual(['new-product: Oak table', 'lamp: Lamp']);
    expect(importMessage(p, 'a.json')).toBe('Added from a.json: 1.');
    expect(importMessage({ library: {}, added: 3, already: 2, renamed: 1 }, 'a.json'))
      .toBe('Added from a.json: 3. Already in your catalog and left as they are: 2. Kept next to a different entry of yours: 1.');
  });
});

describe('"Load the basic catalog" and "Load sample products" (PD2)', () => {
  it.each([['basic', starterLibrary()], ['sample', DEMO_LIBRARY]] as const)('%s: changed entries stay, only missing ones are added', (_n, set) => {
    const [first, second, ...rest] = set.products;
    const own = file({ ...set, products: [{ ...first, name: 'Our bathroom tile', prices: [] }, ...rest],
      assemblies: set.assemblies.map((a, i) => (i ? a : { ...a, name: 'Our wall', layers: a.layers.slice(0, 1) })) });
    const p = planMissing(own, file(set)), out = run(own, p);
    expect(out.products.find(x => x.id === first.id)).toEqual(own.products[0]);
    expect(out.assemblies[0]).toEqual(own.assemblies[0]);
    expect(out.products.map(x => x.id)).toContain(second.id);
    expect(out.products).toHaveLength(set.products.length);
    expect(p).toMatchObject({ added: 1, renamed: 0 });
  });
});

describe('"Clear the catalog" (PD3)', () => {
  it('counts what goes away and names what the project uses, wall types included', () => {
    const own = file({ products: [product('table', 'Oak table'), product('lamp', 'Lamp')], assemblies: [{ id: 'wall-1', kind: 'wall', name: 'Our wall', layers: [{ material: 'm', thickness_mm: 100 }] }] });
    const c = libraryComponent(library, 'lib', own);
    const user = (id: string, parts: unknown, source: string) => ({ ...c, component: { ...c.component, id, connectors: [{ id: 'k', target: { port: 'x' }, source: { component: source, port: 'products' }, policy: 'live' }] }, parts }) as unknown as LoadedComponent;
    const project = { components: { lib: c, plan: user('plan', { a: { wallType: 'wall-1' } }, 'lib'), furniture: user('furniture', { a: { product: 'demo/lib#table' } }, 'lib'), other: user('other', { a: 'lamp' }, 'plan-of-another') } } as unknown as ProjectState;
    expect(clearFacts(project, 'lib', own)).toEqual({ total: 3, used: ['Oak table', 'Our wall'] });
  });
  it('the default laying patterns stay, so they are not counted; an own pattern is', () => {
    const own = file({ ...starterLibrary(), patterns: [...starterLibrary().patterns, { id: 'mine', name: 'Mine', kind: 'grid' }] });
    const s = starterLibrary();
    expect(clearFacts({ components: {} } as ProjectState, 'lib', own).total)
      .toBe(s.products.length + s.materials.length + s.assemblies.length + s.openingTypes.length + s.templates.length + 1);
  });
});
