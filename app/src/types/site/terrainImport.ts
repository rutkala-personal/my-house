// The terrain of the plot from outside: heights fetched from a map service, or the terrain of an imported file.
import type { ExternalSources, SourceInfo } from '../../contracts/external';
import type { GridCrs } from '../../contracts/geo';
import type { SitePart } from './model';
import { planGrid, stampFor, terrainFromHeights } from './plan';

type Terrain = NonNullable<SitePart['terrain']>;
export interface TerrainImportDeps {
  /** The first height source that is ready. */
  source(): SourceInfo | undefined;
  svc: ExternalSources | undefined;
  crs: GridCrs;
  /** The area to fetch, `margin` metres around the plot and the building. */
  area(margin: number): [number, number, number, number];
  run(type: string, payload: unknown, label?: string): boolean;
  report(text: string, undo?: boolean): void;
  guard(what: string, fn: () => Promise<void>): Promise<void>;
  now(): string;
}

export function useTerrainImport({ source, svc, crs, area, run, report, guard, now }: TerrainImportDeps) {
  const fetchTerrain = (margin: number) => guard('Fetching terrain heights…', async () => {
    const s = source();
    if (!svc || !s) throw new Error('No terrain height source is set up – add one in Settings › Data sources.');
    const g = planGrid(area(margin), 1681, 1);
    const r = await svc.elevation(s.id, { crs, points: g.nodes });
    run('site.setTerrain', { terrain: terrainFromHeights(crs, g, r.heights, stampFor(s, now(), 'import', `grid ${g.cols}×${g.rows}, step ${g.step} m`)) }, `Terrain from ${s.name}`);
    report(`Terrain: ${g.cols} × ${g.rows} points every ${g.step} m.`, true);
  });
  const importTerrain = (terrain: Terrain, fileName: string) => { run('site.setTerrain', { terrain }, `Terrain from ${fileName}`); };
  return { fetchTerrain, importTerrain };
}
