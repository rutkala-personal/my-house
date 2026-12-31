// Agreed names of app/src/store/isolationCheck.mjs (31 December 2026, a decision of Claude).
//
// node app/src/store/isolationCheck.mjs <folder>     started in the main folder of the product
// The folder is a finished site: the present version at /, the new one under /next/ with next/bring.html.
// It takes its words from two files of the product, imported as '../../../docs/dev/e2e/...': docs/dev/e2e/browser.mjs
// and docs/dev/e2e/flows.mjs. It writes nothing. Their words, all async except filesOf:
//   withBrowser(filesOf(folder), async ({ base, fresh }) => { ... })   base has no "/" at its end
//   fresh() -> a profile nobody has used;   person(profile) -> { page, errors }, errors is a list of texts that keeps growing
//   makeProject(page, address, w, l) -> the id of the project;   openProject(page, address, id, w, l), the id comes before the size
//   bringProjects(page, address) -> "done", "nothing" or "failed"
//   everything(page) -> { "<entry>": value }, all that the profile of this page holds. It takes a page, not a profile, and the
//   page must have opened an address of the site before.
// An address is the one of a version and ends with "/": `${base}/` or `${base}/next/`.
//
// Two browsers that nobody has used, at the same time:
// A. makeProject at / with 3 x 4 m; everything() is the state before. Then under /next/: makeProject with 5 x 6 m, openProject,
//    bringProjects ("done"). Every entry of before is still the same, and every new one has a name of the new version.
//    Then makeProject at / with 2 x 3 m: no entry of the new version changed, and none was added under its names.
// B. The new version is opened first, nothing is made in it. Then makeProject at / with 7 x 4 m and no error on that page;
//    everything() now, after this project, is what the later state is compared with. Then bringProjects gives "done",
//    and openProject shows this project with 7 x 4 m under /next/. The entries of / are unchanged.
//    (A project made in both versions gets the same id, "renovation", so only an empty new version shows the copied one.)
// A name of the new version: the database "myhouse-next", or a database, localStorage key or cache that starts with "mhn.".
//
// Output, one line for each fault: "changed <entry>", "gone <entry>", "new without a name of its own: <entry>",
// "error at /: <message>", "step failed: <message>" (a word of flows.mjs that threw, or an answer that is not "done").
// An entry is written as everything() names it, such as "myhouse-store/refs/main". The last line is "0 faults" or "<n> faults".
// Exit 0 without a fault, else 1. A step that fails ends its browser, not the other one.
