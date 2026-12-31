/*
What a person does in the program, as short words for the check of two versions beside each other (PLAT-053, PLAT-054)
and for the workflow stored-projects.yml. `base` is the address of one version and ends with "/". The projects are
invented. Nothing is put into the storage by hand: every entry comes from the program itself. Computer screen, 1440 x 900.
Use one page in each profile: a page behind another one stands still, and a word that waits in it never ends
(or call page.bringToFront() before).
*/
import { dump } from './browser.mjs';

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
// 17 m², 17.00 m² and 17,0 m² are the same room
const AREA = (w, l) => new RegExp(`(^|[^\\d.,])${String(Number((w * l).toFixed(2))).replace('.', '[.,]')}([.,]?0*) ?m²`);
const areaThere = async (page, w, l) => page.waitForFunction((s) => new RegExp(s).test(document.body.innerText), { timeout: 30000 }, AREA(w, l).source).catch(() => { throw new Error(`the plan does not show the room of ${(w * l).toFixed(2)} m²`); });

/** A new page of 1440 x 900; `errors` collects what the program throws in it. */
export async function person(profile) {
  const page = await profile.newPage(), errors = [];
  page.on('pageerror', (e) => errors.push(e.message));
  page.on('dialog', (d) => d.accept().catch(() => {})); // the browser's own "leave this page?"
  await page.setViewport({ width: 1440, height: 900 });
  return { page, errors };
}
/** Presses Save in an open item and waits until everything is saved. */
export async function save(page) {
  await page.waitForSelector('[data-testid="mode-save"]:not([aria-disabled="true"])', { timeout: 30000 });
  await page.click('[data-testid="mode-save"]');
  await page.waitForFunction(() => { const s = document.querySelector('[data-testid="save-state"]'); return s && !/unsaved|niezapisan/i.test(s.textContent); }, { timeout: 30000 });
  await sleep(500);
}
/** Home, start card "One room", a room of w x l metres, Save (or not: { save: false }). Gives the id of the project. */
export async function makeProject(page, base, w, l, { save: toSave = true } = {}) {
  await page.goto('about:blank');
  await page.goto(`${base}#/home`);
  // Home moves the card down while it opens the last project: a press before that misses the card, or the last project
  // opens over the new one. So the card must have stood still for half a second.
  const card = await page.waitForSelector('.sh-startcard[data-template="one-room"]', { visible: true, timeout: 30000 });
  await page.waitForFunction((e) => { const y = e.getBoundingClientRect().y, now = performance.now(); if (e.lastY !== y) { e.lastY = y; e.since = now; } return now - e.since > 500; }, { timeout: 30000 }, card);
  await card.click();
  await page.waitForFunction(() => /^#\/w\/[^/?]+/.test(location.hash), { timeout: 30000 });
  const ws = await page.evaluate(() => decodeURIComponent(location.hash.split('/')[2].split('?')[0]));
  await page.goto(`${base}#/w/${encodeURIComponent(ws)}/c/room-plan`);
  await page.waitForSelector('[data-testid="fp-room-by-size"]', { visible: true, timeout: 30000 });
  for (const [side, size] of [['w', w], ['l', l]]) { await page.click(`[data-testid="fp-roomsize-${side}"]`); await page.keyboard.type(String(size)); }
  await page.click('[data-testid="fp-roomsize-create"]');
  await areaThere(page, w, l);
  if (!toSave) { await sleep(1500); return ws; }
  await save(page);
  return ws;
}
/** Loads the version anew, opens the project and waits until its plan shows the room of w x l metres. */
export async function openProject(page, base, ws, w, l) {
  await page.goto('about:blank');
  await page.goto(`${base}#/w/${encodeURIComponent(ws)}/c/room-plan`);
  await areaThere(page, w, l);
}
/** Presses the button of bring.html (`base` is the new version) and gives the data-state of the answer. */
export async function bringProjects(page, base) {
  await page.goto(`${base}bring.html`);
  await (await page.waitForSelector('[data-testid="bring"]', { timeout: 30000 })).click();
  await page.waitForSelector('[data-testid="bring-result"]:not([data-state=""])[data-state]', { timeout: 30000 });
  return page.$eval('[data-testid="bring-result"]', (e) => e.dataset.state);
}
/** Everything the browser holds for this address: { "myhouse-store/refs/main": value, "localStorage/key": value, "cache/name": "" }.
 *  It looks from an address without any page, because in the new version the names are not the real ones. */
export async function everything(page) {
  const side = await page.browserContext().newPage(), out = {};
  try {
    await side.goto(`${new URL(page.url()).origin}/no-such-page`);
    for (const name of await side.evaluate(async () => (await indexedDB.databases()).map((d) => d.name))) {
      out[name] = '';
      for (const [t, rows] of Object.entries((await dump(side, name)).tables)) for (const [k, v] of Object.entries(rows)) out[`${name}/${t}/${k}`] = v;
    }
    return { ...out, ...await side.evaluate(async () => Object.fromEntries([...Object.keys(localStorage).map((k) => [`localStorage/${k}`, localStorage[k]]), ...(await caches.keys()).map((k) => [`cache/${k}`, ''])])) };
  } finally { await side.close(); }
}
