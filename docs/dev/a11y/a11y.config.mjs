// my-house settings of the shared accessibility check (rutkala-lab/spec-engine-template, folder accessibility/): one synthetic
// project made through the UI, then every shell page and editor state at 1440 and 390 px. Run by hand: docs/dev/PERF.md.
// Env: E2E_LOCALE=en|pl (UI locale set explicitly before the app loads; default en).
import { LOCALE, floorPlanId, seedSynthetic } from '../perf/lib.mjs';

/** perf/lib.mjs speaks to puppeteer; this gives it a Playwright page with the same words. */
const asPuppeteer = page => new Proxy(page, { get(p, name) {
  if (name === 'goto') return (url, o) => p.goto(url, { ...o, waitUntil: 'networkidle' });
  if (name === 'waitForFunction') return (fn, o) => p.waitForFunction(fn, null, o);
  if (name === 'evaluateOnNewDocument') return (fn, ...args) => p.addInitScript(([text, list]) => { (0, eval)(`(${text})`)(...list); }, [String(fn), args]);
  const v = p[name]; return typeof v === 'function' ? v.bind(p) : v;
} });
const wait = ms => new Promise(r => setTimeout(r, ms));
const AUTOSAVE = 2500;

/** Makes one synthetic project with every kind of part. Returns the ids that the addresses below need. */
async function setup({ page, origin }) {
  const base = `${origin}/`;
  // items open in Edit and autosave (shell/editMode.ts automation switch)
  await page.addInitScript(() => localStorage.setItem('myhouse.itemMode', 'edit'));
  const p = asPuppeteer(page);
  const ws = await seedSynthetic(p, base);
  const plan = await floorPlanId(p, base, ws);
  // ids are slugs of the localised names – read them from the project's links
  const links = await page.$$eval('a[href*="/c/"]', as => as.map(a => decodeURIComponent(a.getAttribute('href').split('/c/')[1].split(/[?/]/)[0])));
  const made = { ws, plan, model: links.find(id => /model/.test(id)) };
  const press = selector => page.evaluate(s => document.querySelector(s)?.click(), selector);
  const create = async () => {
    await page.evaluate(() => [...document.querySelectorAll('[data-testid="new-create-open"]')].filter(x => !x.disabled).at(-1)?.click());
    await page.waitForFunction(() => /\/c\//.test(location.hash), null, { timeout: 15000 });
    return page.evaluate(() => decodeURIComponent(location.hash.split('/c/')[1].split(/[?/]/)[0]));
  };
  const addPart = async type => {
    await p.goto(`${base}#/create?ws=${encodeURIComponent(ws)}`);
    await page.waitForSelector(`[data-testid="type-${type}"]`, { timeout: 15000 });
    await press(`[data-testid="type-${type}"]`);
    await wait(800);
    const id = await create();
    await page.waitForSelector('.sh-editor', { timeout: 15000 });
    await wait(800);
    return id;
  };
  // Sheets for print, with one sheet
  await p.goto(`${base}#/create?ws=${encodeURIComponent(ws)}&type=myhouse.sheet`);
  await page.waitForSelector('[data-testid="new-create-open"]', { timeout: 15000 });
  made.sheet = await create();
  await page.waitForSelector('[data-testid="sh-place-all"], [data-testid="sh-new-sheet"]', { timeout: 15000 });
  await page.evaluate(() => (document.querySelector('[data-testid="sh-place-all"]') ?? document.querySelector('[data-testid="sh-new-sheet"]')).click());
  await wait(AUTOSAVE);
  // Finishes with a room typed by hand and tiles laid
  made.fin = await addPart('myhouse.cladding');
  await press('[data-testid="cl-empty-room"]');
  await wait(600);
  if (await page.locator('[data-testid="pane-props"][aria-expanded="false"]').count()) await press('[data-testid="pane-props"]');
  await wait(400);
  await press('[data-testid="cl-lay-tiles"]');
  await wait(AUTOSAVE);
  made.room = await addPart('myhouse.room');
  await wait(AUTOSAVE);
  if (!(await page.locator('.rm').count())) throw new Error('could not create the room card');
  made.site = await addPart('myhouse.site');
  await wait(AUTOSAVE);
  // a bathroom (choose its room when asked, then create the set) and a kitchen
  made.bath = await addPart('myhouse.bathroom');
  await press('[data-testid^="ba-room-"]');
  await wait(800);
  await press('[data-testid="ba-fitout"]');
  await wait(AUTOSAVE);
  made.kitchen = await addPart('myhouse.kitchen');
  await wait(AUTOSAVE);
  made.section = await addPart('myhouse.section');
  await press('[data-testid="se-auto-line"]');
  await wait(1500);
  for (const [name, type] of Object.entries({ schedule: 'schedule', render: 'render', docs: 'documents', ul: 'underlay', ph: 'photos', sv: 'survey', lib: 'library' })) made[name] = await addPart(`myhouse.${type}`);
  await wait(AUTOSAVE);
  // the project's catalog part starts with the basic catalog; its first product is the selected one
  const card = await page.waitForSelector('[data-testid^="lib-card-"]', { timeout: 10000 });
  made.libsel = `${ws}/${made.lib}#${await card.evaluate(e => e.dataset.id)}`;
  const missing = Object.entries(made).filter(([, id]) => !id).map(([name]) => name);
  if (missing.length) throw new Error(`could not create: ${missing.join(', ')}`);
  return made;
}

const pages = [
  { name: 'home', path: '/#/home', reflow: true }, { name: 'projects', path: '/#/projects', reflow: true }, { name: 'list', path: '/#/w/{ws}', reflow: true },
  // ux-v2 S5: Project › Dependencies (Diagram, Table) replace the connections canvas; the canvas is "Edit connections"
  { name: 'deps', path: '/#/w/{ws}/deps', reflow: true }, { name: 'deps-table', path: '/#/w/{ws}/deps?view=table', reflow: true }, { name: 'canvas', path: '/#/w/{ws}/deps?view=edit' },
  { name: 'editor', path: '/#/w/{ws}/c/{plan}' }, { name: 'history', path: '/#/w/{ws}/history', reflow: true }, { name: 'settings', path: '/#/settings', reflow: true },
  { name: 'kit', path: '/#/settings/ds' },
  // ux-v2 S1b: new shell pages
  { name: 'catalog', path: '/#/catalog', reflow: true }, { name: 'sources', path: '/#/settings/sources' },
  // ux-v2 S6e: the Catalog page with an entry open, the add-product dialog; the catalog part editor (Properties of a
  // product in Basic and Pro, List)
  { name: 'catalog-detail', path: '/#/catalog', reflow: true, open: async page => { await page.click('[data-testid^="cat-card-product-"]').catch(() => undefined); await new Promise(r => setTimeout(r, 300)); } },
  { name: 'catalog-add', path: '/#/catalog', open: async page => { await page.click('[data-testid="cat-add"]').catch(() => undefined); await new Promise(r => setTimeout(r, 300)); } },
  { name: 'library-props', path: '/#/w/{ws}/c/{lib}?sel={libsel}', editor: { mode: 'basic', pane: 'props', type: 'myhouse.library' } },
  { name: 'library-pro', path: '/#/w/{ws}/c/{lib}?sel={libsel}', editor: { mode: 'pro', pane: 'props', type: 'myhouse.library' } },
  { name: 'library-list', path: '/#/w/{ws}/c/{lib}', editor: { mode: 'basic', pane: 'list', type: 'myhouse.library' } },
  // ux-v2 S2: editor frame states – each host pane, Basic and Pro (the floor plan, v2 chrome since S3), then the
  // demo editor that declares its chrome (shell-demo.html; it shares this origin's storage, restored after it)
  { name: 'editor-check', path: '/#/w/{ws}/c/{plan}', editor: { mode: 'basic', pane: 'check' } },
  { name: 'editor-comments', path: '/#/w/{ws}/c/{plan}', editor: { mode: 'basic', pane: 'comments' } },
  { name: 'editor-pro', path: '/#/w/{ws}/c/{plan}', editor: { mode: 'pro', pane: 'props' } },
  // ux-v2 S3: the floor plan declares its chrome – its own List and Catalog panes (Basic and Pro)
  { name: 'plan-list', path: '/#/w/{ws}/c/{plan}', editor: { mode: 'basic', pane: 'list' } },
  { name: 'plan-catalog-pro', path: '/#/w/{ws}/c/{plan}', editor: { mode: 'pro', pane: 'catalog' } },
  // ux-v2 S4a: the building model declares its chrome – Properties (Basic, Pro), List and Check panes
  { name: 'model-props', path: '/#/w/{ws}/c/{model}', editor: { mode: 'basic', pane: 'props', type: 'myhouse.model' } },
  { name: 'model-list-pro', path: '/#/w/{ws}/c/{model}', editor: { mode: 'pro', pane: 'list', type: 'myhouse.model' } },
  { name: 'model-check', path: '/#/w/{ws}/c/{model}', editor: { mode: 'basic', pane: 'check', type: 'myhouse.model' } },
  { name: 'demo-props', path: '/shell-demo.html#/w/dom-demo/c/model?sel=dom-demo%2Fmodel%23P03', editor: { mode: 'basic', pane: 'props', type: 'myhouse.model' } },
  { name: 'demo-list-pro', path: '/shell-demo.html#/w/dom-demo/c/model?sel=dom-demo%2Fmodel%23P03', editor: { mode: 'pro', pane: 'list', type: 'myhouse.model' } },
  // ux-v2 S6p: phone destinations (on the desktop viewport #/walk opens the 3D model, #/comments shows the page)
  { name: 'measure', path: '/#/capture', reflow: true }, { name: 'comments', path: '/#/comments', reflow: true }, { name: 'walk', path: '/#/walk' },
  // ux-v2 S4c: Sheets for print – the sheet with its Properties (Basic), Pro (technical data), Check
  { name: 'sheet-props', path: '/#/w/{ws}/c/{sheet}', editor: { mode: 'basic', pane: 'props', type: 'myhouse.sheet' }, reflow: true },
  { name: 'sheet-pro', path: '/#/w/{ws}/c/{sheet}', editor: { mode: 'pro', pane: 'props', type: 'myhouse.sheet' } },
  { name: 'sheet-check', path: '/#/w/{ws}/c/{sheet}', editor: { mode: 'basic', pane: 'check', type: 'myhouse.sheet' } },
  // ux-v2 S6b: the tile layout (Finishes) – drawing with Properties (Basic, Pro), List, Catalog; the Variants view;
  // the room card
  { name: 'finishes-props', path: '/#/w/{ws}/c/{fin}', editor: { mode: 'basic', pane: 'props', type: 'myhouse.cladding' } },
  { name: 'finishes-pro', path: '/#/w/{ws}/c/{fin}', editor: { mode: 'pro', pane: 'props', type: 'myhouse.cladding' } },
  { name: 'finishes-list', path: '/#/w/{ws}/c/{fin}', editor: { mode: 'basic', pane: 'list', type: 'myhouse.cladding' } },
  { name: 'finishes-catalog', path: '/#/w/{ws}/c/{fin}', editor: { mode: 'basic', pane: 'catalog', type: 'myhouse.cladding' } },
  { name: 'finishes-variants', path: '/#/w/{ws}/c/{fin}', editor: { mode: 'basic', pane: 'props', type: 'myhouse.cladding' }, open: async page => {
    await page.click('[data-testid="rtab-check"]').catch(() => undefined); await new Promise(r => setTimeout(r, 200));
    await page.click('[data-testid="rcmd-compare"]').catch(() => undefined); await new Promise(r => setTimeout(r, 400)); } },
  { name: 'room-props', path: '/#/w/{ws}/c/{room}', editor: { mode: 'basic', pane: 'props', type: 'myhouse.room' } },
  // ux-v2 S4b: the site editor on the contract – Properties (plot balance), List, Check in Pro
  { name: 'site-props', path: '/#/w/{ws}/c/{site}', editor: { mode: 'basic', pane: 'props', type: 'myhouse.site' } },
  { name: 'site-list', path: '/#/w/{ws}/c/{site}', editor: { mode: 'basic', pane: 'list', type: 'myhouse.site' } },
  { name: 'site-props-pro', path: '/#/w/{ws}/c/{site}', editor: { mode: 'pro', pane: 'props', type: 'myhouse.site' } },
  // ux-v2 S6a: the shared interiors editor – a bathroom (set created through its canvas action) with every pane, Pro,
  // and a kitchen part with its Catalog
  { name: 'bath-props', path: '/#/w/{ws}/c/{bath}', editor: { mode: 'basic', pane: 'props', type: 'myhouse.bathroom' }, reflow: true },
  { name: 'bath-catalog', path: '/#/w/{ws}/c/{bath}', editor: { mode: 'basic', pane: 'catalog', type: 'myhouse.bathroom' } },
  { name: 'bath-list-pro', path: '/#/w/{ws}/c/{bath}', editor: { mode: 'pro', pane: 'list', type: 'myhouse.bathroom' } },
  { name: 'bath-check', path: '/#/w/{ws}/c/{bath}', editor: { mode: 'basic', pane: 'check', type: 'myhouse.bathroom' } },
  { name: 'kitchen-catalog', path: '/#/w/{ws}/c/{kitchen}', editor: { mode: 'basic', pane: 'catalog', type: 'myhouse.kitchen' } },
  { name: 'kitchen-props-pro', path: '/#/w/{ws}/c/{kitchen}', editor: { mode: 'pro', pane: 'props', type: 'myhouse.kitchen' } },
  // ux-v2 S6d: section (line through the building), schedule (data grid canvas), render
  { name: 'section-props', path: '/#/w/{ws}/c/{section}', editor: { mode: 'basic', pane: 'props', type: 'myhouse.section' }, reflow: true },
  { name: 'section-pro', path: '/#/w/{ws}/c/{section}', editor: { mode: 'pro', pane: 'props', type: 'myhouse.section' } },
  { name: 'schedule-props', path: '/#/w/{ws}/c/{schedule}', editor: { mode: 'basic', pane: 'props', type: 'myhouse.schedule' }, reflow: true },
  { name: 'schedule-pro', path: '/#/w/{ws}/c/{schedule}', editor: { mode: 'pro', pane: 'props', type: 'myhouse.schedule' } },
  { name: 'render-props', path: '/#/w/{ws}/c/{render}', editor: { mode: 'basic', pane: 'props', type: 'myhouse.render' } },
  // ux-v2 S5: #/create redirects to the project page with the "New part" sheet open – last, because the modal sheet
  // stays open across the hash navigations of this loop
  // ux-v2 S6c: source editors (documents, underlay, photos, survey) – empty parts made through the UI
  { name: 'docs-props', path: '/#/w/{ws}/c/{docs}', editor: { mode: 'basic', pane: 'props', type: 'myhouse.documents' } },
  { name: 'docs-list', path: '/#/w/{ws}/c/{docs}', editor: { mode: 'basic', pane: 'list', type: 'myhouse.documents' } },
  { name: 'underlay-props', path: '/#/w/{ws}/c/{ul}', editor: { mode: 'basic', pane: 'props', type: 'myhouse.underlay' } },
  { name: 'underlay-list-pro', path: '/#/w/{ws}/c/{ul}', editor: { mode: 'pro', pane: 'list', type: 'myhouse.underlay' } },
  { name: 'photos-props', path: '/#/w/{ws}/c/{ph}', editor: { mode: 'basic', pane: 'props', type: 'myhouse.photos' } },
  { name: 'survey-props', path: '/#/w/{ws}/c/{sv}', editor: { mode: 'basic', pane: 'props', type: 'myhouse.survey' } },
  { name: 'survey-list-pro', path: '/#/w/{ws}/c/{sv}', editor: { mode: 'pro', pane: 'list', type: 'myhouse.survey' } },
  { name: 'create', path: '/#/create', reflow: true },
];

const DRAWING = 'a drawing with its toolbars needs two dimensions (WCAG 1.4.10, exception)';
// a phone shows a viewer in place of the editor
const EDITOR = '.sh-editor, [data-testid="phone-viewer"]';
/** An address with the ids that `setup` made, and the editor's pane and Basic / Pro as stored preferences. */
const page = made => ({ name, path, editor, reflow, open }) => ({
  name,
  path: path.replace(/\{(\w+)\}/g, (_m, key) => encodeURIComponent(made[key])),
  ...(open && { open }),
  ...(editor && { ready: EDITOR, init: {
    'myhouse.editor.v2': { pane: { [editor.type ?? 'myhouse.floorplan']: editor.pane } },
    'myhouse.shell.prefs': { locale: LOCALE, mode: editor.mode },
  } }),
  ...(!reflow && { off: { reflow: DRAWING } }),
});

export default {
  root: 'app/dist',
  widths: [1440, 390],
  context: width => (width < 500 ? { isMobile: true, hasTouch: true } : {}),
  ready: 'body > div',
  init: { 'myhouse.itemMode': 'edit' },
  // ux-v2 §12: every field has an edge of 3:1 or more (--control-border)
  blocking: ['serious', 'critical', 'control-boundary'],
  setup,
  // transient toasts (seeding, autosave) are not part of the page under test
  prepare: async page => {
    await wait(900);
    await page.evaluate(() => document.querySelectorAll('.ds-toast__x, .sh-message__x').forEach(b => b.click()));
  },
  pages: made => pages.map(page(made)),
};
