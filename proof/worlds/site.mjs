/*
Builds the program once into a temporary folder and puts sites together from it: the present version at / and the same
program as the new version under /next/, for the checks of PLAT-053 and PLAT-054. Nothing is written into the product.
*/
import { spawnSync, spawn } from 'node:child_process';
import { cpSync, existsSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join, resolve } from 'node:path';
import { CHROME, PUPPETEER, bundle } from '../../docs/dev/e2e/browser.mjs';

export const STORE = 'app/src/store/';
export const missing = (names) => names.map((n) => STORE + n).filter((f) => !existsSync(f));
/** Gives `steps` a temporary folder with the built program in "build"; it goes afterwards. */
export async function withBuild(steps) {
  const folder = mkdtempSync(join(tmpdir(), 'site-'));
  try {
    const r = spawnSync('node_modules/.bin/vite', ['build', '--outDir', join(folder, 'build'), '--emptyOutDir', '--sourcemap', 'false', '--logLevel', 'error'], { cwd: 'app', encoding: 'utf8', timeout: 180_000 });
    if (r.status) throw new Error(`the program does not build: ${r.stderr.slice(-300)}`);
    return await steps(folder);
  } finally { rmSync(folder, { recursive: true, force: true }); }
}
export const first = (html, text) => html.replace(/<head>/i, (h) => h + text);
/** A site; `change` gets { index, bring, program } of the new version and { present } and may change these texts. */
export async function site(folder, name, change = () => {}) {
  const at = join(folder, name), build = join(folder, 'build');
  cpSync(build, at, { recursive: true }); cpSync(build, join(at, 'next'), { recursive: true });
  const html = readFileSync(join(build, 'index.html'), 'utf8'), read = (f) => readFileSync(STORE + f, 'utf8');
  const t = { index: first(html, '<script src="namespace.js"></script>'), present: html, bring: read('bring.html'), program: await bundle(read('bringProjects.js'), STORE) };
  change(t);
  writeFileSync(join(at, 'index.html'), t.present); writeFileSync(join(at, 'next/index.html'), t.index);
  writeFileSync(join(at, 'next/bring.html'), t.bring); writeFileSync(join(at, 'next/bringProjects.js'), t.program);
  cpSync(STORE + 'namespace.js', join(at, 'next/namespace.js'));
  return at;
}
/** Starts a program of the product: { exit, out }. It finds the browser of the check. */
export const start = (command, args, seconds = 120) => new Promise((ok) => {
  const p = spawn(command, args, { env: { ...process.env, CHROME, PUPPETEER_CORE: resolve(PUPPETEER) } });
  let out = '';
  p.stdout.on('data', (d) => { out += d; }); p.stderr.on('data', (d) => { out += d; });
  const clock = setTimeout(() => p.kill('SIGKILL'), seconds * 1000);
  p.on('close', (exit) => { clearTimeout(clock); ok({ exit, out }); });
});
