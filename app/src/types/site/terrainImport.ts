// The terrain of the plot from outside: heights fetched from a map service, or the terrain of an imported file.
import { useRef, useState } from 'react';
import type { ExternalSources, SourceInfo } from '../../contracts/external';
import type { GridCrs } from '../../contracts/geo';
import type { SitePart } from './model';
import { planGrid, stampFor, terrainFromHeights } from './plan';

type Terrain = NonNullable<SitePart['terrain']>;
export interface TerrainImportDeps {
  /** The plot has a terrain now. */
  hasTerrain(): boolean;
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

/** `ask` answers whether the terrain that is there may be replaced; it is asked before anything is fetched or written. */
export function terrainImport({ hasTerrain, source, svc, crs, area, run, report, guard, now }: TerrainImportDeps, ask: () => Promise<boolean>) {
  const mayReplace = async () => !hasTerrain() || ask();
  const fetchTerrain = async (margin: number) => {
    if (!(await mayReplace())) return;
    await guard('Fetching terrain heights…', async () => {
      const s = source();
      if (!svc || !s) throw new Error('No terrain height source is set up – add one in Settings › Data sources.');
      const g = planGrid(area(margin), 1681, 1);
      const r = await svc.elevation(s.id, { crs, points: g.nodes });
      run('site.setTerrain', { terrain: terrainFromHeights(crs, g, r.heights, stampFor(s, now(), 'import', `grid ${g.cols}×${g.rows}, step ${g.step} m`)) }, `Terrain from ${s.name}`);
      report(`Terrain: ${g.cols} × ${g.rows} points every ${g.step} m.`, true);
    });
  };
  const importTerrain = (terrain: Terrain, fileName: string) => { run('site.setTerrain', { terrain }, `Terrain from ${fileName}`); };
  return { mayReplace, fetchTerrain, importTerrain };
}

/** `asking` is true while "Replace the terrain?" is open; `answer` closes it. */
export function useTerrainImport(deps: TerrainImportDeps) {
  const [asking, setAsking] = useState(false);
  const waiting = useRef<((yes: boolean) => void) | null>(null);
  const answer = (yes: boolean) => { setAsking(false); waiting.current?.(yes); waiting.current = null; };
  const ask = () => new Promise<boolean>(done => { waiting.current?.(false); waiting.current = done; setAsking(true); });
  return { ...terrainImport(deps, ask), asking, answer };
}
