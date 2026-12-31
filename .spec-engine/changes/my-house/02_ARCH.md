# Architecture and design: my-house

31 December 2026. Step 6 of `LIFECYCLE.md`, from [01_SRS.md](01_SRS.md) (646 requirements), [feasibility.md](feasibility.md) and [risk-trial.md](risk-trial.md). It replaces the design of 29 December. Every choice here is Claude's decision under the owner's standing rule; the owner has not read or approved it, except where "owner" stands. What was not tried is listed in section 12.

## 1. Goals
The goals are the requirements. Four shape the design: work is never lost, two people work on one house at the same time, everything works on a phone, and each fact is stored once.

## 2. Constraints
A browser application, installable, no native application. Cloudflare for hosting (owner), one account shared with the owner's other projects, today on the free plan. AI costs the owner at most $5 a month (owner). Public repository: no personal data and no keys. No budget for anything paid is set, so nothing paid is started. A licensed designer signs the permit design.

## 3. Context
People (owner, editor, viewer, visitor with a link) use the application in the browser. It works alone on the device. With an account it talks to our server. The server talks to the AI models of Cloudflare, later to the payment service, the e-mail service and Google sign-in. The browser itself reads the state's map services, OpenStreetMap and shop pages the person pastes (the pages through the link reader, `worker/link-proxy`).

Utility lines (LD-068): **a browser can read them.** Tried on 31 December from a browser in Poland on a public square in Warsaw: the national register (KIUT, a WMS of GUGiK) answered another site with water, sewer, gas and power lines as a picture, in 0.6 seconds, and allows that site to read it. The same server refuses our cloud machine, so the browser asks it directly and never through our server. It is a picture: the app shows it as a layer with its source and date, measures nothing from it, and offers "Draw the line yourself", also when the service does not answer.

## 4. Solution
| Part | Choice | Why |
|---|---|---|
| Application | The present React and TypeScript application, continued | 216 requirements are built in it |
| Server | One Cloudflare Worker for the application and its API | One address, no cross-site setup |
| Live work | One Durable Object with SQLite for each workspace | It puts the changes of all people in one order; tried |
| Accounts | D1, with better-auth | Tried on the free plan |
| Files | R2, private | Uploads, pictures, copies |
| AI assistant | Cloudflare Workers AI, Gemma 4 26B, behind one adapter | No new key, costs nothing on the free plan, stops at its limit; 7 of 8 requests right |
| AI pictures | Not decided. First candidate: FLUX.2 klein on Workers AI | Not tried. The feature stays closed until the trial of section 12 |
| Payments | Paddle | Legal seller, handles VAT (owner) |
| On the device | IndexedDB, first place every change is written | Drawing without an account and without a connection |

### 4.1 Where work is stored
**Without an account** the browser store is the only store. **With an account** the same store is the copy on the device, and every change also goes to the workspace object on the server.

**The new version beside the present one (PF-060, PF-061).** It is published under `/next/` at the same address. It uses a database of its own, `myhouse-next`, and names of its own that start with `mhn.` for every other stored value. It opens `myhouse-store` for reading only. "Bring my projects" copies each project from there, joins its items into the new form (4.4) and shows both side by side with their counts of rooms, walls, products and files. The present version and its data stay as they are, so the way back is to open the present version.

**A new form of stored data (PF-063).** Each workspace carries a form number. Before a step to a new form the program writes a complete copy, `before-<form>`, tested by reading it back; it goes only after 30 days and three successful openings. Every step has a test with a project of each earlier form: forward, back, and compared. A program that meets a higher number opens the project for reading and says that it is too old.

**Moving to another address (PF-057).** Browser storage belongs to one address. A small page on the old address reads the store and hands it to the new one with `postMessage` between the two known addresses; the new one counts and compares hashes before it says "done". The old copy stays. A file is the fallback.

### 4.2 Commands and live work
These are the thirteen points of the trial; `trial.md` is older and `risk-trial.md` wins where they differ.

1. **A command names what the person means to change**: `means: [{element, property}]`. Everything else it writes is a follow-up, worked out again by whoever runs it. Only a meant property can raise a question. A command that names nothing counts with all it writes.
2. **Differences go by element id**, never by place in a list. A value and its history of claims are one unit.
3. **The device chooses the id of a new element** (a ULID) and sends it in the command. Readable numbers (W12, room 3) are labels. The commands of floor plan, furnishing, kitchen, library, lighting, sheet and site that take "the next free number" today are changed before live work starts.
4. **A drag is sent as the final position.** `floorplan.moveWall`, `moveOpening` and `transform` get an end position in place of "move by".
5. **Everything goes through the stored list of things to send** (the outbox), also the answer to a question. It lives in its own store, apart from drafts.
6. **The value that was not chosen is kept** with author and time, and history shows it.
7. **The server decides, the device guesses.** The object runs the command on its newest state, writes the log entry, the applied id and the new state in one transaction, and sends the differences with a checksum. The device takes them over and runs its own unsent commands on top. A command id counts once.
8. **Undo is a new command** made from the before and after values by element id. It is refused with the reason when somebody changed the same thing since or built on it. It never touches another person's change.
9. **Delete against change asks first.** Who deletes something the other has just changed is asked. Who changes something the other deleted finds the change in the list "No longer fits".
10. **Questions that belong together are one question**, grouped by the element that caused them.
11. **Removal closes the connection at once**, as do a change of role and signing out. A device that was away deletes its copy at its next connection.
12. **Unsent commands run again only when an incoming difference touches something they read or wrote.** The check of WS-047 includes 50 unsent walls in a house of 48 rooms.
13. The rules run in the server unchanged. An entry point without screen code (`sdk/scaffold.ts`) is good housekeeping, not a condition.

The rule at a clash is WS-049: the first change the server accepts stays, the second person sees both values and chooses, and until then the first counts. In a shared workspace there is no Save button and no "Don't save" (SH-015); in one that is not shared both stay.

Device and server first exchange protocol and form numbers; an old tab is told to reload, and its outbox waits. The object sleeps between messages (WebSocket hibernation) and is created in the EU jurisdiction. Presence goes over the same connection and is not stored. One row holds at most 8 MB in such an object, and one item is one row for each of its parts, not one for the workspace.

### 4.3 Rights and links
The server takes the person from the session and the role from its own table on every request; the `agent:` way around in today's command bus does not exist there. Rights on single items (WS-045) are compared with every part a command's differences touch. A view-only link is a random secret of 128 bits, stored only as a hash, with an end date and a switch; the short code of WS-017 is the same secret in 26 letters, not a shorter one. It serves drawings; files and comments only when the owner switched them on. Pictures of others are left out (ID-006).

### 4.4 Items: what is stored and what is only shown
One fact, one owner. Everything below "derived" is worked out and never saved.

| Card in the gallery | Stored as | Joins today's items | What it owns |
|---|---|---|---|
| Building | `building` (new) | floor plans and 3D model | Storeys with walls, openings, room points and separators; levels, slabs, roof, stairs, structure. Plan, 3D, dollhouse and walk are views of it |
| (no card) | `walltypes` (new) | types inside plans | Wall, opening, slab and roof types, once for the project |
| Exterior design | `site` | plot, map, terrain, surroundings, garden | Given: boundaries, map, terrain, neighbours, local plan, placement of each building; added: garden, drive, fences, once for each variant |
| Interior design | `interior` (new) | furniture, kitchen, bathroom, finishes, room | For one space: layers furniture, wall coverings, fittings, equipment |
| Electrical; Water and sewage; Heating; Ventilation | `lighting`, `plumbing`, `heating`, `ventilation` | the first two exist | Connection points, routes, circuits |
| Project products | `library` | item library | Products used here with price, source and state |
| Files | `documents` | documents, underlays, photos, measurements | Each file once, with versions; pins, scales, readings |
| Drawing set | `sheet` | sheets, sections, renders | Pages, camera places, issued revisions with their PDF |
| Schedule; Cost estimate | `schedule`, `costs` | the same | Columns and filters; own lines, VAT, state of each line |
| Sketch notebook; Brief; Mood board | `notebook`, `brief`, `mood` | none | Strokes and shapes; wishes of each partner; pins |
| Neighbourhood plan | `neighbourhood` | none | Which plots are compared; hidden until switched on (NB-001) |

Derived: rooms and areas, spaces that are always there, the count of purchases, costs, checks, legends, the list of what is missing for a permit. The order list, "All documents", room sheets and the bathroom list are views.

**Joining today's items** happens once, at "Bring my projects" or when a file of an earlier form is opened: floor plans and models of one house become one Building; the parts of the plot become one Exterior design; furniture, kitchen, bathroom and finishes of one room become one Interior design. Two items of one kind are both kept (LD-002): a second terrain or garden becomes a second layer or variant. An element keeps its id, history and comments; an id that exists twice gets a new one and every reference is rewritten in the same step. What cannot be joined opens in a list with the reason and is kept as it was.

**How one item is made of several editors.** Item types may not import each other. The kit (`sdk`) gets view modes and layers as slots: the floor plan and the 3D editor register themselves as views of `building`, the furniture, kitchen, bathroom and finishes editors as layers of `interior`, section and render as pages of `sheet`. Only the registry knows all of them.

### 4.5 The derived layer
Items publish contracts, others read contracts. New contracts, each with version 1: `purchases`, `check-result`, `storey-outline`, `connection-points`, `brief`, `sketch`, `given-land`, `page`. Changed ones get a new minor version, or a new major with a reader for the old.

**One count (AN-044 to AN-046).** `types/count` reads finishes, furniture, kitchens and products and gives one list `purchases`: product and colour, net need, waste, whole packs, price of a pack, cost, and the share of each place. The key is product id and colour for the whole home. Rounding to whole packs happens there and nowhere else; the shares of the rooms are split by net need, and the largest takes the rest, so they add up. Estimate, order list, schedules, sheets and price totals read `purchases` and may not count. A boundary test refuses a second multiplication by a price. A product without a price stays in the list with "no price".

**Checks (AN-007, AN-010, AN-042).** `types/checks` holds one file for each rule in `rules/<set>/`: rule id, set, paragraph, law or advice, text in both languages, state of comparison with the official text, facts it needs, test. The answer is `passed`, `remark` with place and fix, or `not judged` with the missing fact. A missing fact can never give `passed`: the runner looks for the facts before it calls the test. The set is chosen once for the project; the set of 2002 cannot be chosen until its whole text has been compared (BL-151). Rules hold for new work only (AN-048). While the outline of a storey is open, rules marked "needs a finished plan" wait (AN-018).

**Drawings (DC-039, DC-040).** Every placed page keeps the hash of what it was drawn from; the status is up to date, changed, source missing or not known. Issuing stores the PDF file and closes the revision. DXF, IFC 4 and PDF are our own writers; GLB and OBJ come from three.js. A script reads each kind back in the tests.

### 4.6 AI
The assistant gets the open item in short form, the person's words and the list of commands of that item. It answers with commands or a question. The program checks the commands with the same schemas as the editors, runs them on a copy, shows the differences on the drawing and changes nothing until the person accepts; one undo takes all back. Nothing it reads in a file or a name can start a command by itself, because every result is only a proposal.

`worker/api/ai` holds one adapter for each task with the name of the model, its price and its limits. Before a call the ledger reserves the highest possible cost and refuses a call whose cost is not known; afterwards it books the real cost. Two ledgers: the owner's budget ($5 a month for the whole service, warning at 80 %) and the credit of each person. Today's keys of persons are deleted (PF-031) and `@anthropic-ai/sdk` leaves the application. fal.ai goes too: a picture costs $0.08 there.

### 4.7 What is free and what is paid (PF-025, PF-058, PF-059)
Set from measured or published cost. Nothing is sold until the owner has settled who sells (Q-66), and prices are looked at again then.

| Use | Costs us | The person pays |
|---|---|---|
| Drawing, checks, permit drawings, sharing, live work | part of the plan | nothing |
| Trial of the assistant | about $0.0008 a request on the paid plan, nothing on the free plan | 20 requests once for each account, while the owner's budget lasts |
| A request to the assistant | about $0.0008 | $0.01 from the credit |
| Files | [$0.0185 a GB and month](https://developers.cloudflare.com/r2/pricing/) from January 2027, 10 GB free for the whole account | 0.5 GB free for each account, then $0.10 a GB and month from the credit |
| A picture of a room | not known before the trial | no price, not offered |

A pack of $5 leaves us about $3.30 after 23 % VAT and Paddle's 5 % + $0.50. 500 requests cost about $0.40, so credit never costs more than it brings. When credit ends, more files cannot be added; nothing stored is deleted or locked.

### 4.8 Files
A file is stored once under the hash of its content, on the device and in R2. The server looks at the first bytes and refuses what does not match its kind, serves files from a path that never runs scripts, and tells the limit before an upload: 100 MB a file, 500 MB a project. DWG is not read; the app says "save it as DXF". Bimstore (PR-022) stays out: its interface needs a sign-up and its terms are not checked.

### 4.9 Drawing kit shared by all editors
Selection of several objects, copy and paste, groups, alignment, grid, snapping, the menu at an object, the touch cursor and the pen live once in `sdk`. Each item type says which objects take part. A drawing is prepared off the main thread when it takes longer than 50 ms. The largest project the program promises: 3 storeys, 60 rooms, 300 walls, 2,000 placed things, 500 MB of files. It warns at 80 % of any of these. The nightly script measures it, and a number that is not reached is corrected in the specification, not hidden.

Text exists as a pair of English and Polish under one key; the type refuses a key with one language. All typed numbers go through one reader (`sdk/parseLength.ts` becomes the reader for all numbers) with the rule of SH-051.

## 5. Modules
The modules are those of the specification; folders are in [design.json](design.json). Core: Workspace, Shell, Platform. A module imports only what `mayImport` names, and no module imports another module; they meet in contracts. Places that belong to no module because they join all of them: the entry files, the server entry (`worker/api/index.ts`) and the registry (`sdk/catalog.ts`, `pipeline.ts`, `scaffold.ts`).

New folders: `types/building`, `walltypes`, `interior`, `heating`, `ventilation`, `count`, `checks`, `permit`, `roomsheet`, `brief`, `notebook`, `mood`, `neighbourhood`; `worker/api/*`; `app/src/sync` (outbox, connection, questions). Room sheets belong to Documents (`types/roomsheet`), so their code leaves `types/room`. The checks in `kernel/rules` move to `types/checks`; the kernel keeps geometry.

Today's code breaks the borders in a few places, to be cleaned up as issues: `flows` (Workspace) imports `shell/canvas/graph.ts`; Shell imports from the room, furnishing and floor plan types; `migrate/synthetic.ts` imports the runtime, the drafts and a Shell template; `sdk/fuzz.ts` imports the command bus.

## 6. Data on the server
| Where | Tables |
|---|---|
| D1, one database, data in the EU | `user`, `account`, `session`, `verification` (better-auth); `workspace`, `member`, `item_right`, `share_link`, `invitation`; `ai_usage`, `credit_ledger`, `owner_budget`, `subscription`, `webhook_event`; `security_event`, `deletion`, `report` |
| Each workspace object (SQLite) | `command_log`, `applied_command`, `item_part`, `clash`, `comment`, `upload` |
| R2 | files by hash, `copy/` daily copies, `issued/` PDFs |

`product` and `snapshot` of the earlier design are gone: products are items of the workspace, and the daily copy is a file. Comments are in the object so that they travel with live work, the bin and the history. Database changes are numbered migrations with a copy before each. The settings the Worker is given are named in `design.json`; the AI models, D1, R2, the objects and e-mail are bindings and need no key.

## 7. Runtime
- **Open a shared workspace:** load the parts, then the log after them, compare the checksum, then listen.
- **First sign-in:** the app offers to move the browser's projects into the account, one line for each. New ids on the server with all references rewritten, files sent by hash and checked, history and named versions included. The browser copy stays, read-only, with a delete button (PF-055).
- **Deleting an account:** asks what happens to shared projects first (PF-034); sessions end at once; personal data goes, copies end after 35 days; shared history says "former member".
- **Payment:** only a signed message of Paddle changes the credit; it is stored by its event id, so a repeat does nothing; a refund takes credit back.
- **The daily limit of the free plan is reached:** the server says so, the device goes on by itself, the state reads "Not yet sent", and the outbox goes when the server answers again.

## 8. Deployment
Until accounts open: GitHub Pages, the present version at its address and the new one under `/next/`. With accounts: the Worker, `myhouse-` before every name of a resource, a domain of our own, and the $5 plan (the owner's money, so it waits for him). A merge goes live; a script opens the main pages on the live address; on a failure the version before is put back in one step. A copy of every workspace and of D1 is made each night, and bringing one back is tried before the release and every quarter. An outside check looks every 5 minutes and writes to the operator. Sign-up stays closed until the site can name who runs it (PF-064).

## 9. Rules that apply everywhere
1. The server checks the right on every request and every input with the schemas the browser uses.
2. No personal data, names of projects or contents in logs.
3. Every change is a command. Nothing is dropped without a word: what is refused, left out or not judged is named on the screen.
4. Every text in English and Polish, professional words with a plain name beside them.
5. Every screen has an empty, a loading and an error state on a computer, a tablet and a phone.
6. Sign-up, sign-in, sharing, links, uploads and AI are limited by account and by address.

## 10. Decisions
1. **Our own order of commands** in an object, not a merge library (Yjs): it would settle a clash silently and replace the command model.
2. **One Worker** for application and API.
3. **Browser first, server second:** keeps use without an account.
4. **Workers AI with Gemma 4 26B, not Claude Haiku** (which the design of 29 December named): no key, no first purchase, a limit that cannot be passed. Haiku is the second candidate; 50 real requests decide before the release with AI.
5. **A database of its own for the new version**, not a changed one: the way back is then always there.
6. **Fewer, bigger items** (Building, Exterior design, Interior design, Files, Drawing set), as the specification asks; the old editors become views, layers and pages, so their code is kept.
7. **The stored names of types that exist stay** (`lighting` is shown as "Electrical"), so that fewer data have to change.
8. **Utility lines come straight from the state's server to the browser** and are only shown.
9. **Rules are files**, one for each rule.
10. **Prices as in 4.7.**

## 11. Screens
Pictures are mock-ups with invented data; limits and prices in them are examples. Each shows the same moment on a computer, a tablet and a phone. Built screens that do not change are not listed.

**The three sizes.** Nothing is left out on a smaller one (SH-032).
- *Computer, from 1100 px:* rail on the left, ribbon above, drawing, one pane on the right, state line below.
- *Tablet, 600 to 1099 px, both ways up:* the same ribbon with larger buttons; the pane lies over the drawing and closes with one tap; the pen draws and a finger moves the sheet (SH-047).
- *Phone, under 600 px:* drawing on the whole screen; tools in one row at the bottom, the rest under "More" in the order of the ribbon; the pane is a sheet from below in two heights; the field being typed in stays above the keyboard. A point is set with a cursor beside the finger and the button "Set point"; every drag has "Move by" with typed numbers. A table shows one line as one card.

**The three states.** *Empty* says what belongs here and has one button for the first step. *Loading* shows the shape of what comes, after 300 ms, and after 10 seconds says what it waits for and offers to stop. *Error* says what happened, what is safe and what to do next, and never only a code. Picture: [states](screens/states.png).

| Screen | On a phone | Empty | Loading | Error |
|---|---|---|---|---|
| Home, Workspaces, shared with me | Cards in one column | "Draw a room", "Start from an example house", "Start with your wishes" | Grey cards | Server away: projects on this device open |
| Bring my projects ([picture](screens/bring.png)) | One project a card | No earlier project found, "Open a file" | One bar for each project | Which one failed and why; the earlier version stays untouched |
| Move projects into the account | The same | Nothing on this device | One bar for each project, can be stopped | Which one failed; the copy on the device stays |
| Workspace page with Project phase and Next step | Next step first | New item with the usual ones on top | Grey tiles | The tile that failed says so, the others work |
| New item gallery | Full screen, search on top | No match: nearest word and "Ask for help" | None, on the device | A card that cannot be used says what is missing |
| Search over all projects | Full screen | "Nothing found", three examples | Results of the open project first | Projects that could not be searched are named |
| Building: plan ([picture](screens/plan-editor.png)) | Cursor, "Set point", tools below | "Draw the first wall", "Type the room size", example houses | Grey outline of the last picture | "This storey could not be opened", open an earlier version |
| Building: 3D, dollhouse, walk | Two thumbs or buttons for walking | "Draw walls first", button to the plan | Boxes first, details after | No 3D on this device: the plan opens |
| Roof question after the first storey | Sheet from below | - | - | A roof that cannot be made says which corner |
| Example houses | One a page, swipe or arrows | - | Picture, then the model | The house could not be loaded; "Draw your own" |
| Start a flat | Same as plan | "Draw the outline of the flat" | - | As plan |
| Join a room to a house | Place with arrows | No house yet: "Make one from this room" | Preview | Why it does not fit, or "already joined" |
| Exterior design with parts as tabs ([picture](screens/exterior.png)) | Tabs in one row that slides | "Find the plot", "Draw it", "From a file" | Map squares one by one | Service away: its name, "Try again", "Draw it yourself"; the rest works |
| Parcels found | List above the map | No parcel here | Searching, can be stopped | State service away, plot from a file |
| Local plan | Form | "Not known yet", what to ask the office | - | A value without source or date is named |
| Interior design ([picture](screens/interior.png)) | Layers under one button; wall by wall with arrows | Choose a room or a blank floor | Room first, furniture after | A thing without a place is in the list "Without a place" |
| Installations | Point first, then its place | "Place the first socket" or "Offer usual points" | - | A point that cannot be placed says why, the old one stays |
| Sketch notebook ([picture](screens/sketch.png)) | Finger draws, two fingers move | White sheet, "Draw anything" | Grey sheet | The picture below is missing; the strokes stay |
| Brief | One question a page | First question | - | Not stored: the text stays in the field |
| Wishes of both partners | One wish a card | "Your partner has not answered yet" | Waiting for the partner | As Brief |
| Mood board | Two columns | "Add a picture, colour or product" | Grey pictures | Picture not readable, with its name |
| Project products, Catalog | List with filter sheet | "Choose from the Catalog" | Grey lines | The shop page could not be read: type it in |
| Import of products: new, equal, different | One product a card | Nothing new | Counting | Line of the file and the reason; nothing overwritten |
| Checks ([picture](screens/checks.png)) | Three groups that open | Nothing to fix, with how many were checked | "Checking", old answers stay grey | A check that broke counts as not judged |
| Cost estimate and order list ([picture](screens/costs.png)) | One purchase a card | "Place something or add a line" | Totals grey until counted | "3 without a price" beside the total |
| Schedule | One line a card, columns chosen | "Choose what to list" | Grey lines | A column with mixed units is named |
| Drawing set and permit set: what is missing ([picture](screens/permit.png)) | List first, page on tap | All parts open, with who makes each | Pages one by one | Source missing, letter not printable, does not fit |
| Issue a revision | The same | - | Making the PDF | Not issued; the reason and the page |
| Files | Camera is the first button | "Add a photo, plan or document" | Bar for each file | Too large or not readable, said before it is stored |
| Measuring on site | One wall a page, keypad | Choose the storey | - | Sums do not agree: which wall to measure again |
| Editor with others present ([picture](screens/live.png)) | Colours of people at the top | Only you | "Joining" | See the next three |
| Question at a clash ([picture](screens/live.png)) | Sheet from below; drawing goes on | - | "Sending your choice" | Choice waits in the outbox |
| "No longer fits" ([picture](screens/offline.png)) | List of cards, grouped | Not shown | - | A change that fits nowhere can be saved as text |
| "Not yet sent" ([picture](screens/not-sent.png)) | One line below the title | "All sent" | "Sending 12 changes" | No connection, or the daily limit: keep drawing |
| Undo refused | Message with "Show" | - | - | Who changed it since, or what stands on it |
| Access removed | Full screen | - | - | Who to ask; that the copy here was deleted; back to own projects |
| Old tab | Full screen | - | - | "Load the new version"; unsent changes are safe |
| Share: people and links ([picture](screens/share.png)) | One list, "Invite" below | Only you | Saving the change | Invitation not sent, with "Try again" |
| Project through a link | Drawings first | Nothing to show yet | Grey pages | Link ended, switched off or unknown |
| Comments | List, long press on a spot | "Tap a spot to ask" | - | Kept here until sent |
| History, compare, milestones, scenarios | One change a line | "Nothing changed yet" | Older ones on demand | A version that cannot be opened stays in the list |
| Bin | List with end date | "The bin is empty" | - | What cannot come back and why |
| Assistant ([picture](screens/assistant.png)) | Half sheet, drawing above | Three examples | "Thinking", can be stopped | Limit reached or service away; nothing changed |
| Pictures of rooms (closed until tried) | One picture a page | "Choose a view" | In progress, may leave | Not made, not charged |
| Sign up, sign in, recover ([picture](screens/sign-in.png)) | Full screen | The form | Button busy | What is wrong, without telling whether an address is known; closed until the operator is named |
| Account: data, download, delete, plan and use ([picture](screens/account.png)) | One group a page | Nothing used yet | Preparing the file | Nothing is deleted on a failure; payment failed, projects untouched |
| Which building rules | Two cards | Rules since 1 December 2026 chosen | Checks run again | The set of 2002 is not ready and cannot be chosen |
| Neighbourhood plan | Same as Exterior design | "Add a second plot" | As Exterior design | As Exterior design |
| Help, shortcuts, support, privacy, terms, report | Text page | - | - | A report was not sent; the text stays |

## 12. Risks and what was not tried
1. **Pictures of rooms by AI** (PF-029, DC-025, DC-026). The access used here does not run picture models. Before the backlog of that release: ten rooms, and whether walls and windows stay where they are. If not, the feature is changed in the specification.
2. **Joining items into Building, Exterior and Interior design** changes every stored project. It is the riskiest change of data. The database of its own and the copies of 4.1 make it reversible; the tests use projects of every earlier form.
3. **Drawing walls on a real phone**, a real iPhone or iPad, and a slow mobile network: tried on an emulated phone only.
4. **The free plan** allows 10 ms of computing for a call by its documents; longer calls were not refused in the trial, which is no promise. Public use needs the $5 plan.
5. **Links between items during live work**, files, and two different versions of the program at once: not in the trial. Each gets a test of its own before live work is released.
6. Speed of the largest project in 4.9 is a promise that nothing has measured yet.
7. Google sign-in, e-mail, Paddle's conditions, the terms of Bimstore, and the legal text of 2002: not checked.
8. The utility map was tried once, from one place in Poland, and could close itself to browsers; the app then lets the person draw.

## 13. Words
See section 1.9 of the specification.
