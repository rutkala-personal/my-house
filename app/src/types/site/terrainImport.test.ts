import { describe, expect, it, vi } from 'vitest';
import { terrainImport, type TerrainImportDeps } from './terrainImport';

const setup = (has: boolean, answer: boolean) => {
  const run = vi.fn(() => true), ask = vi.fn(async () => answer), elevation = vi.fn(async (_id: string, q: { points: unknown[] }) => ({ heights: q.points.map(() => 100) }));
  const deps = { hasTerrain: () => has, source: () => ({ id: 's', name: 'Heights', connector: 'x' }), svc: { elevation }, crs: 'EPSG:2180', area: () => [0, 0, 30, 30],
    run, report: vi.fn(), guard: (_w: string, fn: () => Promise<void>) => fn(), now: () => '2026-01-01T00:00:00.000Z' } as unknown as TerrainImportDeps;
  return { t: terrainImport(deps, ask), run, ask, elevation };
};

describe('fetched terrain and the terrain that is there (LAND-015)', () => {
  it('the first terrain is fetched without a question', async () => {
    const { t, run, ask } = setup(false, false);
    await t.fetchTerrain(10);
    expect(ask).not.toHaveBeenCalled();
    expect(run).toHaveBeenCalledTimes(1);
  });
  it('"No" changes nothing and fetches nothing', async () => {
    const { t, run, ask, elevation } = setup(true, false);
    await t.fetchTerrain(10);
    expect(ask).toHaveBeenCalledTimes(1);
    expect(elevation).not.toHaveBeenCalled();
    expect(run).not.toHaveBeenCalled();
    expect(await t.mayReplace()).toBe(false);
  });
  it('"Yes" replaces it in one step', async () => {
    const { t, run } = setup(true, true);
    await t.fetchTerrain(10);
    expect(run).toHaveBeenCalledTimes(1);
  });
});
