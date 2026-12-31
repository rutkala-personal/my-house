// Does a change of the program keep the projects people have saved? For .github/workflows/stored-projects.yml (PF-063).
//   node docs/dev/stored/stored-projects.mjs make <built program> <folder>   makes invented projects by hand of the browser
//                                                                            and keeps the browser's own storage in <folder>
//   node docs/dev/stored/stored-projects.mjs open <built program> <folder>   opens them with a program and compares; exit 1
//                                                                            on a fault. <folder> then holds what it left.
// The projects: a saved room, a room with unsaved changes, and one from a PDF file. After `open` every text, file and version
// that was stored is still there and unchanged, the files keep their names, and each plan shows its room, twice: today's
// program turns unsaved changes into a version when it opens them, so the second time they must come from there.
// What a program may do is add: versions, objects, a copy.
import { existsSync, mkdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { differences, dump, filesOf, treeOf, withBrowser } from '../e2e/browser.mjs';
import { makeProject, openProject, person, save } from '../e2e/flows.mjs';

const [action, program, folder] = process.argv.slice(2), DB = 'myhouse-store';
const PORT = 41731; // the stored projects belong to this address, so it never changes
const PDF = 'Rzut – próba.pdf';
if (!['make', 'open'].includes(action) || !folder || !existsSync(join(program, 'index.html'))) throw new Error('usage: make|open <built program> <folder>');
const note = join(folder, 'made.json'), browser = join(folder, 'browser');

function pdf() {
  const draw = '2 w 120 300 m 470 300 l S 120 300 m 120 620 l S';
  const objects = ['<< /Type /Catalog /Pages 2 0 R >>', '<< /Type /Pages /Kids [3 0 R] /Count 1 >>', '<< /Type /Page /Parent 2 0 R /MediaBox [0 0 595 842] /Contents 4 0 R >>', `<< /Length ${draw.length} >>\nstream\n${draw}\nendstream`];
  let body = '%PDF-1.4\n'; const at = objects.map((o, i) => { const n = body.length; body += `${i + 1} 0 obj\n${o}\nendobj\n`; return n; }), end = body.length;
  return `${body}xref\n0 5\n0000000000 65535 f \n${at.map((n) => `${String(n).padStart(10, '0')} 00000 n \n`).join('')}trailer\n<< /Size 5 /Root 1 0 R >>\nstartxref\n${end}\n%%EOF\n`;
}
/** The database, read from an address without a page, so that no program runs meanwhile. */
async function stored(profile, base) {
  const side = await profile.newPage();
  try { await side.goto(`${base}/no-such-page`); return await dump(side, DB); } finally { await side.close(); }
}
const run = (steps) => withBrowser(filesOf(program), async ({ base, fresh }) => { const profile = await fresh(); return steps({ base, profile, ...await person(profile) }); }, { folder: browser, port: PORT });
const drafts = (db) => Object.values(db?.tables.drafts ?? {}).map((d) => JSON.parse(d)).filter((d) => d.changesets.length || d.revert?.length || d.conflicted?.length);
/** What was stored and is no longer there, or not the same. `refs` and `drafts` move on by themselves. */
const lost = (was, now) => differences({ ...was, version: now?.version }, now, (t) => t === 'refs' || t === 'drafts').map((d) => `gone or changed: ${d}`);
const names = (db) => (JSON.parse(db.tables.objects[treeOf(db)['blobs/manifest.yaml']] ?? '{}').text ?? '').split('\n').filter((l) => /\bname: /.test(l)).map((l) => l.trim());

if (action === 'make') {
  rmSync(folder, { recursive: true, force: true }); mkdirSync(folder, { recursive: true });
  const made = await run(async ({ page, base, profile }) => {
    const rooms = [{ size: [3.4, 5], ws: await makeProject(page, `${base}/`, 3.4, 5) }];
    await page.goto('about:blank'); await page.goto(`${base}/#/home`);
    const card = await page.waitForSelector('.sh-startcard[data-template="existing-pdf"]', { visible: true, timeout: 12000 });
    writeFileSync(join(folder, PDF), pdf());
    const [chooser] = await Promise.all([page.waitForFileChooser({ timeout: 10000 }), card.click()]);
    await chooser.accept([join(folder, PDF)]);
    // the program asks to save the file before it goes on to the underlay made from it
    await (await page.waitForSelector('[data-testid="unsaved-save"]', { visible: true, timeout: 20000 })).click();
    await page.waitForFunction(() => !document.querySelector('[data-testid="unsaved-save"]'), { timeout: 12000 });
    await page.waitForFunction(() => /\/c\/pdf-underlay/.test(location.hash), { timeout: 20000 });
    await new Promise((r) => setTimeout(r, 1500));
    await save(page);
    rooms.push({ size: [6, 7], ws: await makeProject(page, `${base}/`, 6, 7, { save: false }) });
    await page.goto('about:blank');
    return { rooms, db: await stored(profile, base) };
  });
  if (!names(made.db).some((n) => n.includes(PDF))) throw new Error('the PDF file was not saved under its name');
  if (!drafts(made.db).some((d) => d.workspace === made.rooms[1].ws)) throw new Error('no unsaved change was stored, so nothing would be proven about it');
  writeFileSync(note, JSON.stringify(made));
  console.log(`made ${[...new Set(Object.keys(treeOf(made.db)).filter((p) => /^workspaces\//.test(p)).map((p) => p.split('/')[1]))].join(', ')}: ${Object.keys(made.db.tables.objects).length} texts and files, ${Object.keys(made.db.tables.commits).length} versions, ${drafts(made.db).length} with unsaved changes`);
} else {
  const { rooms, db: was } = JSON.parse(readFileSync(note, 'utf8')), faults = [];
  await run(async ({ page, base, profile, errors }) => {
    if (lost(was, await stored(profile, base)).length) throw new Error('the kept storage is not what was made, so nothing can be compared');
    for (const time of ['first', 'second']) for (const { ws, size } of rooms) {
      await openProject(page, `${base}/`, ws, ...size).catch((e) => faults.push(`${ws} does not show its room the ${time} time: ${e.message}`));
      await new Promise((r) => setTimeout(r, 1000)); // time to store what it changes by itself
    }
    await page.goto('about:blank');
    faults.push(...errors.map((e) => `error in the program: ${e}`));
    const now = await stored(profile, base);
    faults.push(...lost(was, now));
    let id = JSON.parse(now?.tables.refs.main ?? 'null'); const before = JSON.parse(was.tables.refs.main);
    while (id && id !== before) id = JSON.parse(now.tables.commits[id] ?? '{}').parent;
    if (!id) faults.push('the newest version no longer goes back to the one that was saved');
    else faults.push(...Object.keys(treeOf(was)).filter((p) => !(p in treeOf(now))).map((p) => `missing in the newest version: ${p}`), ...names(was).filter((n) => !names(now).includes(n)).map((n) => `a file lost its name: ${n}`));
  });
  for (const f of faults) console.log(f);
  console.log(faults.length ? `${faults.length} faults` : `all ${rooms.length} plans open and every stored record is as it was`);
  process.exitCode = faults.length ? 1 : 0;
}
