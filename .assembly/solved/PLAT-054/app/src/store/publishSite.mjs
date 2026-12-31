// Puts the present version and the new one into one site: the present one at / and /app/, the new one under /next/.
// Its names and behaviour: .assembly/agreed/app/src/store/publishSite.mjs.
import { spawnSync } from 'node:child_process';
import { cpSync, existsSync, readFileSync, readdirSync, rmSync, writeFileSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { build } from 'esbuild';

const here = dirname(fileURLToPath(import.meta.url));
const root = resolve(here, '../../..');
const [present, fresh, site] = process.argv.slice(2).map((p) => resolve(process.env.INIT_CWD ?? '.', p));
for (const folder of [present, fresh]) {
  if (!existsSync(join(folder, 'index.html'))) {
    console.error(`${folder} holds no index.html`);
    process.exit(1);
  }
}

rmSync(site, { recursive: true, force: true });
cpSync(present, site, { recursive: true });
cpSync(present, join(site, 'app'), { recursive: true });

const next = join(site, 'next');
cpSync(fresh, next, { recursive: true });
// every page of the new version gets its own storage names before anything else runs; bring.html is added after,
// because it has to see both real names
for (const name of readdirSync(next, { recursive: true }).filter((f) => f.endsWith('.html'))) {
  const path = join(next, name), up = '../'.repeat(name.split(/[\\/]/).length - 1);
  const page = readFileSync(path, 'utf8');
  if (!/<head[^>]*>/i.test(page)) {
    console.error(`${name} has no <head>, so it would run without names of its own`);
    rmSync(next, { recursive: true, force: true });
    process.exit(1);
  }
  writeFileSync(path, page.replace(/<head[^>]*>/i, (head) => `${head}<script src="${up}namespace.js"></script>`));
}
cpSync(join(here, 'namespace.js'), join(next, 'namespace.js'));
cpSync(join(here, 'bring.html'), join(next, 'bring.html'));
await build({ entryPoints: [join(here, 'bringProjects.js')], bundle: true, format: 'esm', target: 'chrome98', outfile: join(next, 'bringProjects.js'), logLevel: 'error' });

const check = spawnSync(process.execPath, [join(here, 'isolationCheck.mjs'), site], { cwd: root, stdio: 'inherit' });
if (check.status !== 0) {
  rmSync(next, { recursive: true, force: true });
  process.exit(1);
}
