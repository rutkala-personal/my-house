// The page and its button: proof/worlds/bring.mjs says at its top what a check can rely on, also which records belong to a
// project and how a record that differs is named. Settled here:
// - What is compared is read from both databases again after the copy ended, never taken from what the page still holds.
// - A Blob, a File or a Uint8Array counts with its content, type and name; the keys of a record count in any order.
// - A text or file of the table objects must also fit its own name, "sha256:" and the SHA-256 of its text or bytes. One that was
//   damaged in "myhouse-store" already is copied as it is and named.
// - Hashes: sha256Hex in app/src/store/bytes.ts; the entries are read with app/src/store/yaml.ts.
// - Projects left out are not compared.
export const PROVES = ["app/src/store/bringProjects.js", "app/src/store/bring.html"];
import { report, same } from '../../../../proof/worlds/cases.mjs';
import { treeOf } from '../../../../docs/dev/e2e/browser.mjs';
import { NEW, OLD, spoil, withBring } from '../../../../proof/worlds/bring.mjs';

const PHOTOS = 'components/photos/files.yaml', CUT = `if (value.text) return { text: value.text.slice(0, -3) }; if (value.bytes) return { bytes: value.bytes.slice(0, -1) };`;
const seen = await withBring(async (fresh) => {
  // `fault` gets the old database and says what is damaged on its way into the new one
  const run = async (fault, { own, before } = {}) => {
    try {
      const b = await fresh();
      await b.app('present', OLD);
      if (own) await b.app('own', NEW);
      if (before) await b.app(before, OLD);
      const old = await b.dump(OLD), tree = treeOf(old), [key, body] = fault?.(old, tree) ?? [];
      const waiting = Object.keys(old.tables.blobs)[0];
      return { key, waiting, tree, said: await b.press(body ? spoil(`${body} return value;`) : '') };
    } catch (e) { return e; }
  };
  const object = (path) => (old, tree) => [`objects/${tree[path]}`, `if (key === ${JSON.stringify(tree[path])}) { ${CUT} }`];
  const file = (id) => (old, tree) => object(JSON.parse(old.tables.objects[tree[`workspaces/${id}/${PHOTOS}`]]).text.match(/blobs\/[0-9a-f]{64}/)[0])(old, tree);
  return {
    whole: await run(), joined: await run(null, { own: true }),
    text: await run(object(`workspaces/anna/${PHOTOS}`)), file: await run(file('lato')), joinedText: await run(object(`workspaces/lato/${PHOTOS}`), { own: true }),
    draft: await run(() => ['drafts/anna@main#tab-1', `if (table === 'drafts' && value.workspace === 'anna') return { ...value, changesets: [] };`]),
    waiting: await run((old) => [`blobs/${Object.keys(old.tables.blobs)[0]}`, `if (table === 'blobs') return { ...value, bytes: value.bytes.slice(0, 1, value.bytes.type) };`]),
    version: await run((old) => [`commits/${JSON.parse(old.tables.refs.main)}`, `if (table === 'commits' && value.message === 'Create Domek letni') return { ...value, message: '' };`]),
    // the joined list of files loses the entry of the document of "lato"
    entry: await run((old, tree) => { const p = JSON.parse(old.tables.objects[tree[`workspaces/lato/${PHOTOS}`]]).text.match(/blobs\/[0-9a-f]{64}/)[0]; return [`blobs/manifest.yaml: ${p}`, `if (value.text?.includes('salon.png')) return { text: value.text.replace(/(.*)umowa działki\\.pdf/, '$1x.pdf') };`]; }, { own: true }),
    earlier: await run((old, tree) => [file('lato')(old, tree)[0], ''], { before: 'damage' }),
  };
}).catch((e) => e);

const look = (name, test) => () => { if (seen instanceof Error) throw seen; if (seen[name] instanceof Error) throw seen[name]; return test(seen[name]); };
const states = (c) => Object.fromEntries(Object.entries(c.said.projects).map(([k, v]) => [k, v.state]));
const copied = (c) => Object.values(states(c)).filter((s) => s === 'copied').length;
const damaged = (id, count = 1) => (c) => same([copied(c), states(c)[id], c.said.projects[id].text.includes(c.key)], [count, 'differs', true]);
await report([
  ['S-PLAT-058-1', 'reported copied 2, each with its name', look('whole', (c) => same([copied(c), states(c), /Dom Anny/.test(c.said.projects.anna?.text), /Domek letni/.test(c.said.projects.lato?.text)], [2, { anna: 'copied', lato: 'copied' }, true, true]))],
  ['S-PLAT-058-1', 'file entries missing or different 0, beside a project of the new version', look('joined', (c) => same([copied(c), states(c), /blobs\/manifest/.test(c.said.text)], [2, { anna: 'copied', lato: 'copied' }, false]))],
  ['S-PLAT-058-2', 'a text cut short: reported copied 1, named the damaged record', look('text', damaged('anna'))],
  ['S-PLAT-058-2', 'the same beside a project of the new version', look('joinedText', damaged('lato'))],
  ['S-PLAT-058-2', 'a file cut short', look('file', damaged('lato'))],
  ['S-PLAT-058-2', 'an unsaved draft without its changes', look('draft', damaged('anna'))],
  ['S-PLAT-058-2', 'a waiting file cut short', look('waiting', damaged('anna'))],
  ['S-PLAT-058-2', 'a version counts for every project', look('version', damaged('lato', 0))],
  ['S-PLAT-058-2', 'an entry of blobs/manifest.yaml with another name', look('entry', damaged('lato'))],
  ['S-PLAT-058-2', 'a file that was damaged before the copy', look('earlier', damaged('lato'))],
]);
