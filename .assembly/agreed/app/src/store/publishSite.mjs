// Agreed names of app/src/store/publishSite.mjs (31 December 2026, a decision of Claude).
//
// npm run publish-site --prefix app -- <present> <new> <site>
// <present>: built folder of the present version (from the branch "today"). <new>: built folder of the new version (from main).
// <site>: the folder to make; when it exists it is emptied first. Relative paths count from where npm was started (INIT_CWD).
//
// <site>/ and <site>/app/ are <present>, byte for byte, with nothing added but the folder next. <site>/next/ is <new>, with
// namespace.js as the first script in the head of every .html page; then bring.html, without namespace.js, and
// bringProjects.js bundled as one module (esbuild comes with vite). Neither <present> nor <new> is changed.
// Then isolationCheck.mjs runs on <site>, from the main folder of the product. When it fails, its lines are printed,
// <site>/next is removed and the exit is 1, so that app.yml can publish the present version and still show the fault.
// Exit 0 otherwise. A failure before that (a folder without index.html) also ends with 1 and leaves / as far as it was made.
