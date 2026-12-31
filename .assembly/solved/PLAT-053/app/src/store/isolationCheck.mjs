// Checks that the present version at / and the new one under /next/ never touch each other's data.
// What it does and what it prints: .assembly/agreed/app/src/store/isolationCheck.mjs.
// node app/src/store/isolationCheck.mjs <folder of a finished site>, started in the main folder of the product.
import { filesOf, withBrowser } from '../../../docs/dev/e2e/browser.mjs';
import { bringProjects, everything, makeProject, openProject, person } from '../../../docs/dev/e2e/flows.mjs';

const faults = [];
/** Does the entry have a name of the new version? */
const isNew = (entry) => /^myhouse-next(\/|$)/.test(entry) || /^((localStorage|cache)\/)?mhn\./.test(entry);

/** Entries of `was` that `now` lacks or holds differently; `which` says which ones count. */
function unchanged(was, now, which = () => true) {
  for (const entry of Object.keys(was).filter(which)) {
    if (!(entry in now)) faults.push(`gone ${entry}`);
    else if (now[entry] !== was[entry]) faults.push(`changed ${entry}`);
  }
}
const added = (was, now) => Object.keys(now).filter((entry) => !(entry in was));

/** Runs steps of the new version, then looks at the entries of the present one, also when a step failed. */
async function besidePresent(page, steps) {
  const was = await everything(page);
  try {
    await steps();
  } finally {
    const now = await everything(page);
    unchanged(was, now);
    for (const entry of added(was, now)) if (!isNew(entry)) faults.push(`new without a name of its own: ${entry}`);
  }
}

async function bring(page, next) {
  const answer = await bringProjects(page, next);
  if (answer !== 'done') throw new Error(`bring.html answers "${answer}"`);
}

/** The present version first. */
async function presentFirst(page, present, next) {
  await makeProject(page, present, 3, 4);
  await besidePresent(page, async () => {
    const id = await makeProject(page, next, 5, 6);
    await openProject(page, next, id, 5, 6);
    await bring(page, next);
  });
  // the other way: / leaves the entries of the new version alone
  const was = await everything(page);
  await makeProject(page, present, 2, 3);
  const now = await everything(page);
  unchanged(was, now, isNew);
  for (const entry of added(was, now)) if (isNew(entry)) faults.push(`changed ${entry}`);
}

/** The new version first, with nothing made in it. */
async function newFirst(page, present, next, errors) {
  await page.goto(next);
  // it has stored what it stores at the start when its start cards are there
  await page.waitForSelector('.sh-startcard', { visible: true, timeout: 30000 });
  errors.length = 0; // only what is thrown at / counts here
  let id;
  try {
    id = await makeProject(page, present, 7, 4);
  } finally {
    for (const message of errors) faults.push(`error at /: ${message}`);
  }
  await besidePresent(page, async () => {
    await bring(page, next);
    await openProject(page, next, id, 7, 4);
  });
}

await withBrowser(filesOf(process.argv[2]), async ({ base, fresh }) => {
  // One page in each browser: a page behind another one stands still, and a step in it never ends.
  const inBrowser = async (steps) => {
    const { page, errors } = await person(await fresh());
    await steps(page, `${base}/`, `${base}/next/`, errors);
  };
  await Promise.all([presentFirst, newFirst].map((steps) => inBrowser(steps).catch((e) => faults.push(`step failed: ${e.message}`))));
}).catch((e) => faults.push(`step failed: ${e.message}`));

for (const line of new Set(faults)) console.log(line);
console.log(`${new Set(faults).size} faults`);
process.exitCode = faults.length ? 1 : 0;
