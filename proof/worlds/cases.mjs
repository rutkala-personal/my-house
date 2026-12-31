// Prints a check's cases in the line's format: `ok|FAILED <scenario> <words>`, then `<n> cases, <m> failed`.
export async function report(cases) {
  let failed = 0;
  for (const [scenario, words, found] of cases) {
    let why = '';
    try { const r = await found(); if (r !== true) why = String(r); } catch (e) { why = String(e?.message ?? e); }
    if (why) failed++;
    console.log(`${why ? 'FAILED' : 'ok'} ${scenario} ${words}${why ? `: ${why.replace(/\s+/g, ' ').slice(0, 200)}` : ''}`);
  }
  console.log(`${cases.length} cases, ${failed} failed`);
  process.exit(failed ? 1 : 0);
}
/** true, or the words that say what was found instead */
export const same = (got, want) => JSON.stringify(got) === JSON.stringify(want) || `expected ${JSON.stringify(want)}, got ${JSON.stringify(got)}`;
