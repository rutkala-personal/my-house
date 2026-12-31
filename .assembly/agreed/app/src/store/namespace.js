// Agreed names of app/src/store/namespace.js (31 December 2026, a decision of Claude). A plain script without import or export:
// <script src="namespace.js"></script> stands first in the head and runs before anything else of the page.
//
// What the page sees keeps its old name, what the browser stores gets the new one ("mhn." in front):
// - localStorage, sessionStorage: getItem, setItem, removeItem, key(i), length and clear() know only entries that start with
//   "mhn." and speak of them without it. (Entries as properties, localStorage["x"], are not used by the program.)
// - indexedDB.open and deleteDatabase: "myhouse-store" is "myhouse-next", every other name gets "mhn." in front;
//   databases() lists only the databases of the new version, under the names the page uses.
// - caches: open, has, delete, keys and match, the same way; match looks only into caches that start with "mhn.".
// - navigator.locks: request (with and without options) and query(): held and pending list only names that start with "mhn.",
//   without it. The program compares these names to see whether another tab is open (app/src/runtime/tab.ts).
// - BroadcastChannel: the constructor; "name" gives the old name back.
//
// The notice: <p data-testid="bring-notice">, first in the body, Polish and English in one line, with two links: "bring.html"
// and "../" (the present version). Shown only when the newest version of "main" in "myhouse-store" has a file under
// workspaces/ and that of "myhouse-next" has none. A database that does not exist, or has no tables, holds no project.
// To look, both databases are opened without a version number, read in a "readonly" transaction and closed. When one does not
// exist, its opening is aborted in onupgradeneeded: also "myhouse-next", or the program would find it without its tables.
// When the look has ended, with or without a notice or an error: document.documentElement.dataset.mhn = "ready".
//
// A web worker does not run this script. No worker of the program stores anything today, and none may start to.
