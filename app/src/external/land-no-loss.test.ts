// Importing a file, finding a plot or fetching the surroundings again never replaces what is already in the Land
// (review faults LA1 to LA5). Real parsers and real commands; every place, name and number is invented.
import { beforeAll, describe, expect, it } from 'vitest';
import { applyCommand } from '../sdk';
import type { ParcelRecord } from '../contracts/external';
import { importGeoFile } from './index';
import { bodies } from '../types/site/commands';
import { sitePart } from '../types/site/compute';
import { SAMPLE, siteComponent } from '../types/site/fixtures';
import site from '../types/site/index';
import { SitePartSchema, freeId, type SitePart } from '../types/site/model';
import { fetchedFeatures, foundParcels, importedToPayloads } from '../types/site/plan';

const CRS = 'EPSG:2180' as const, E = 500000, N = 459300;
const at = '2026-01-01T00:00:00Z';
const osm = { connector: 'osm.overpass', source: 'OpenStreetMap', at, policy: 'import' as const };
const sq = (x: number, y: number, w = 8, h = 8): [number, number][] => [[x, y], [x + w, y], [x + w, y + h], [x, y + h]];
const run = (p: SitePart, type: string, payload: unknown): SitePart => sitePart(applyCommand(site, siteComponent(site, 'site', p), type, payload as never) as never);
const bytes = (s: string) => new TextEncoder().encode(s);
const empty = () => SitePartSchema.parse({});

/** A file opened in the Land editor: the same steps as "Import all". */
async function importFile(p: SitePart, name: string, text: string): Promise<{ p: SitePart; kept: number }> {
  const f = await importGeoFile({ name, bytes: bytes(text) });
  const r = importedToPayloads({ ...f, crs: f.crs === 'unknown' ? CRS : f.crs }, CRS, { connector: 'file.geo', source: name, at, policy: 'file' }, { into: p, parcelsAsOwn: !p.parcels.some(x => x.role === 'own') });
  if (r.parcels.length) p = run(p, 'site.importParcels', { parcels: r.parcels });
  if (r.features.length) p = run(p, 'site.importFeatures', { features: r.features });
  return { p, kept: (r.kept?.features ?? 0) + (r.kept?.parcels ?? 0) };
}
const geojson = (name: string, x: number) => JSON.stringify({ type: 'FeatureCollection', crs: { type: 'name', properties: { name: 'urn:ogc:def:crs:EPSG::2180' } }, features: [0, 1].map(k => ({ type: 'Feature', properties: { name: `${name} ${k}`, building: 'yes' }, geometry: { type: 'Polygon', coordinates: [[...sq(x + k * 20, N), [x + k * 20, N]]] } })) });
const dxf = (x: number) => ['0', 'SECTION', '2', 'ENTITIES', '0', 'LINE', '8', 'A', '10', x, '20', N, '11', x + 5, '21', N, '0', 'ENDSEC', '0', 'EOF'].join('\n');
const kml = (lon: number, name = 'Działka', extra = '') => `<?xml version="1.0"?><kml xmlns="http://www.opengis.net/kml/2.2"><Document><Placemark><name>${name}</name>${extra}<Polygon><outerBoundaryIs><LinearRing><coordinates>${[[lon, 52], [lon + .0005, 52], [lon + .0005, 52.0003], [lon, 52.0003], [lon, 52]].map(q => q.join(',')).join(' ')}</coordinates></LinearRing></outerBoundaryIs></Polygon></Placemark></Document></kml>`;

beforeAll(() => bodies.load());

describe('LA1: a second map file', () => {
  it('adds its objects beside those of the first (GeoJSON without ids)', async () => {
    const a = await importFile(empty(), 'north.geojson', geojson('north', E + 60));
    const b = await importFile(a.p, 'south.geojson', geojson('south', E - 80));
    expect(b.p.features.map(f => f.name)).toEqual(['north 0', 'north 1', 'south 0', 'south 1']);
    expect(b.kept).toBe(0);
  });
  it('adds its objects beside those of the first (DXF)', async () => {
    const a = await importFile(empty(), 'a.dxf', dxf(E));
    expect((await importFile(a.p, 'b.dxf', dxf(E + 50))).p.features).toHaveLength(2);
  });
  it('the same file again adds nothing, keeps a typed height and counts what was already there', async () => {
    let { p } = await importFile(empty(), 'north.geojson', geojson('north', E + 60));
    p = run(p, 'site.setFeatureHeight', { id: p.features[0].id, height_m: 9.2 });
    const again = await importFile(p, 'north.geojson', geojson('north', E + 60));
    expect(again.p.features).toEqual(p.features);
    expect(again.p.features[0].height_m).toBe(9.2);
    expect(again.kept).toBe(2);
  });
});

describe('LA2: plots from files', () => {
  it('two plots with the same name are both kept, the own plot stays the own plot', async () => {
    const a = await importFile(empty(), 'a.kml', kml(19));
    const b = await importFile(a.p, 'b.kml', kml(19.01));
    expect(b.p.parcels.map(x => x.role)).toEqual(['own', 'neighbour']);
    expect(b.p.parcels[0]).toEqual(a.p.parcels[0]);
    // the second file once more: its plot is known by its place, although it got another id
    const c = await importFile(b.p, 'b.kml', kml(19.01));
    expect(c.p.parcels).toEqual(b.p.parcels);
    expect(c.kept).toBe(1);
  });
});

describe('LA3: map images', () => {
  it('a new image never takes the id of a remaining one', () => {
    let p = empty();
    const add = (t: string) => { p = run(p, 'site.addLayer', { id: freeId('img-1', p.layers), title: t, kind: 'raster', connector: 'file.geo', policy: 'file', image: { blob: `b/${t}`, crs: CRS, corners: [[0, 1], [1, 1], [0, 0]] } }); };
    add('A'); add('B'); p = run(p, 'site.removeLayer', { id: p.layers[0].id }); add('C'); add('D');
    expect(p.layers.map(l => l.title)).toEqual(['B', 'C', 'D']);
  });
});

describe('LA4: fetching the surroundings again', () => {
  const b = (id: string, x: number, height_m?: number, attrs: Record<string, string> = {}) => ({ id, kind: 'building' as const, attrs, geometry: { type: 'polygon' as const, coords: sq(x, N) }, ...(height_m !== undefined ? { height_m } : {}) });
  const fetchInto = (p: SitePart, fs: ReturnType<typeof b>[]) => { const r = fetchedFeatures(p.features, fs, CRS, osm); return { p: run(p, 'site.importFeatures', { features: r.features, replaceFrom: osm.connector }), heights: r.heightsKept }; };
  const h = (p: SitePart) => Object.fromEntries(p.features.map(f => [f.id, f.height_m]));

  it('keeps a height typed by hand and updates the others', () => {
    let { p } = fetchInto(empty(), [b('osm-w1', E, 7.5, { height: '7.5' }), b('osm-w2', E + 20, 6, { height: '6' })]);
    p = run(p, 'site.setFeatureHeight', { id: 'osm-w1', height_m: 9.2 });
    const r = fetchInto(p, [b('osm-w1', E, 7.5, { height: '7.5' }), b('osm-w2', E + 20, 7, { height: '7' })]);
    expect(h(r.p)).toEqual({ 'osm-w1': 9.2, 'osm-w2': 7 });
    expect(r.heights).toBe(1);
  });
  it('keeps a building with a typed height that is outside the new area, drops the others', () => {
    let { p } = fetchInto(empty(), [b('osm-w1', E, 7.5, { height: '7.5' }), b('osm-w2', E + 20, 7.5, { 'building:levels': '2.5' })]);
    p = run(p, 'site.setFeatureHeight', { id: 'osm-w1', height_m: 9.2 });
    expect(h(fetchInto(p, []).p)).toEqual({ 'osm-w1': 9.2 });
  });
  it('the typed height stays with its building when the source numbers its answer differently', () => {
    let { p } = fetchInto(empty(), [b('g1', E), b('g2', E + 20)]);
    p = run(p, 'site.setFeatureHeight', { id: 'g1', height_m: 9.2 });
    const r = fetchInto(p, [b('g1', E + 20), b('g2', E)]).p;
    expect(r.features).toHaveLength(2);
    expect(r.features.find(f => (f.geometry.coords as number[][])[0][0] === E)!.height_m).toBe(9.2);
    expect(r.features.find(f => (f.geometry.coords as number[][])[0][0] === E + 20)!.height_m).toBeUndefined();
  });
  it('a building whose outline was corrected a little keeps its typed height', () => {
    let { p } = fetchInto(empty(), [b('osm-w1', E)]);
    p = run(p, 'site.setFeatureHeight', { id: 'osm-w1', height_m: 9.2 });
    expect(h(fetchInto(p, [b('osm-w1', E + 0.5)]).p)).toEqual({ 'osm-w1': 9.2 });
  });
  it('never replaces an object from a file that has the same id', async () => {
    const { p } = await importFile(empty(), 'north.geojson', geojson('north', E + 60));
    const r = fetchInto(p, [b(p.features[0].id, E)]).p;
    expect(r.features.map(f => f.name)).toEqual(['north 0', 'north 1', undefined]);
  });
});

describe('LA5: finding a plot that is already there', () => {
  const rec = (outline = SAMPLE.parcels[0].outline): ParcelRecord => ({ id: SAMPLE.parcels[0].id, crs: CRS, outline, number: '1' } as ParcelRecord);
  const find = (p: SitePart, rs: ParcelRecord[]) => { const r = foundParcels(p.parcels, rs, CRS); return { r, p: r.parcels.length ? run(p, 'site.importParcels', { parcels: r.parcels }) : p }; };
  it('leaves the own plot, its road sides and its setback lines as they are', () => {
    const own = run(SAMPLE, 'site.setEdgeRole', { parcel: SAMPLE.parcels[0].id, edge: 0, role: 'road' });
    const { p, r } = find(own, [rec()]);
    expect(p).toEqual(own);
    expect([r.known, r.changed]).toEqual([1, 0]);
  });
  it('says so when the source now draws the plot differently', () => {
    const { p, r } = find(SAMPLE, [rec(sq(E, N, 41, 35))]);
    expect(p).toEqual(SAMPLE);
    expect(r.changed).toBe(1);
  });
  it('still adds a new plot: the first one is ours, the next one a neighbour', () => {
    const one = find(empty(), [rec()]).p;
    const two = find(one, [rec(), { ...rec(sq(E + 40, N, 20, 35)), id: '000000_0.0000.2' }]).p;
    expect(two.parcels.map(x => [x.id, x.role])).toEqual([['000000_0.0000.1', 'own'], ['000000_0.0000.2', 'neighbour']]);
  });
});
