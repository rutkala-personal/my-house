# Software requirements specification: my-house

First written 29 December 2026, corrected 31 December 2026. Step 5 of `LIFECYCLE.md`. This text rests on the review of all code (input.md), the research of all modules and the settled questions. Everything decided in it beyond the owner's own words and answered cards is Claude's decision under the owner's standing rule that Claude takes every decision it can recommend. The owner has not read or approved this text. The owner's approvals of 29 December were given for the text as it was then and are not carried over. What was added, changed, moved and dropped, with the tasks it touches: [specification-changes.md](specification-changes.md).

## 1. Introduction

### 1.1 Purpose
A software product in which people design and fit out their own house or flat as structured data, from first ideas to permit drawings and purchases. A few authored facts are kept; everything else is derived from them.

### 1.2 Scope
It covers ideas, land, building, installations, interior, products, analysis, documents and files, for single-family houses and flats, on computer, tablet and phone, alone or together with another person. It does not replace the licensed designer who prepares and signs a permit design, and it does not order or build anything. The product ends at purchases: following the building work, a record of the house as built and a logbook are left out (initial-spec.md, decision 1).

### 1.3 Product perspective
It extends the existing browser application, which today keeps projects in one person's browser. It adds accounts, a server that carries live work between people, payments and AI services.

### 1.4 Product functions
Core: Workspace (items, links, history, working together), Shell (the shared interface), Platform (data, accounts, payments, AI, privacy, running the service).
Modules: Ideas, Land, Building, Installations, Interior, Products, Analysis, Documents, Files, Neighbourhood plan (optional, hidden until switched on). What may be built on the plot and what stands next door belongs to Land.

### 1.5 User characteristics
First: creative people and couples designing their own home, with no drawing training. They get plain screens with professional depth behind them.
Also: architects, interior designers and others who deliver real projects with it. Roles in a project: owner, editor, viewer; invited viewers can comment. A visitor with a view-only link only looks.

### 1.6 Limitations
Polish building law: two rule sets, the regulation in force since 1 December 2026 and the 2002 rules, which the investor may still choose until about 20 March 2028 (R-177). Personal data law (GDPR) once the service holds other people's data. Browser storage can be removed by the browser. AI and servers cost money for every user. Map and product data belong to their providers.

### 1.7 Assumptions and dependencies
The owner's twelve answers (Q-1 to Q-12) and Claude's 85 decisions (Q-13 to Q-64 and Q-70 to Q-102) are in [questions.md](questions.md); four of them are not followed, see section 5. Five facts only the owner knows stay unknown and are not guessed (Q-65 to Q-69): sign-up for others stays closed until the first is given, and nothing is sold until the second is. Needed from outside: map and parcel services, product pages, an AI service, a payment provider and hosting. The owner chose Cloudflare for hosting and Paddle for payments (29 December). The AI service is not chosen; the design does that. Whether Paddle accepts the owner as a seller is not checked (Q-66).

### 1.8 Apportioning of requirements
Releases are set with the backlog (step 7), in the order the owner chose: drawing, working together, AI, permit drawings, the rest; the neighbourhood plan is in the last one. Everything here is ordered, not dropped. What was left out of the text of 29 December, with the reason for each, is in section 5 and in [specification-changes.md](specification-changes.md).

**The wish of 31 December** (section 13 of [input.md](input.md)): the owner wants the best features of Homestyler, Planner 5D, SketchUp and CAD Decor in the present core. 25 of its 26 jobs are taken over. Which ones, how, and when is Claude's decision, not the owner's. The rule: the owner's order of releases stays, and a job comes with the release its subject belongs to, or later when something it needs comes later. There are three exceptions. What a couple uses in the first evenings comes in release 2, before working together. Replacing finishes comes with the one count and not with the rest of Interior. What is pleasant or rare, and not needed to build, comes in the last release. The numbers are those of `releases.json`: 1 drawing, 2 the rest of Building, 3 accounts and sharing, 4 AI, 5 permit drawings and analysis, 6 the rest. The backlog step puts them there; until then nothing in the backlog changes. Release 1 is not touched.

| Release | Job | Requirements | Why then | Where a couple meets it |
| :--- | :--- | :--- | :--- | :--- |
| 2 | V7 furniture moved in 3D | IR-071 | The first minutes with a rival consist of this | at once, in 3D |
| 2 | V8 free distances | IR-072 | Belongs to moving; useless apart from it | at once, while moving |
| 2 | V9 measuring, helper lines | SH-053, SH-054 | Needed for every drawing | measuring at once, helper lines one step in |
| 2 | V19 a PDF with lines becomes walls | FL-016 | Whoever has the plan of their home as a file starts with it; it is free and needs neither AI nor payments | when a plan is uploaded |
| 2 | V11 own shapes | BL-158, AN-049, PR-019 | Boxing (BL-117) is in this release and would otherwise be built twice | one step in |
| 4 | V19 a scan or photo becomes walls | FL-017 | AI is paid use, so it needs payments; it uses the screen of FL-016 | when a plan is uploaded |
| 4 | V23 part of an AI picture | PF-066 | Needs AI pictures and payments | at an AI picture |
| 5 | V1 replace a finish, V3 joints, V4 pick up a material | IR-073, IR-074, IR-077, IR-078 | The preview is worth something only with the one count (AN-044), and the counting of finishes has to be corrected for that count anyway | at the surface chosen |
| 5 | V13 scenes | BL-121, DC-049 | Needs links (3) and variants (2) | one step in |
| 5 | V14 sun in the rooms | LD-077, LD-069 | Comes with the hours of sun (LD-075) | at once, in 3D |
| 5 | V15 evening light | DC-044, PR-033, IN-021 | Needs the installations | in a room with lamps |
| 5 | V16 realistic picture | DC-045 | The riskiest part; the trial in the design comes first | at a view |
| 6 | V21 proposed kitchen or wardrobe | IR-079 | Interior, first part of the release | at the kitchen or wardrobe tool |
| 6 | V2 decors and layouts, V5 photo as finish, V6 colour and collection, V10 equal copies | IR-075, IR-076, PR-030, PR-003, PR-031, PR-032 | They wait for nothing; they belong to Interior and Products, which the owner's order puts here, and a couple can do without them in the first evenings. First part of the release | one step in; colour at once in the Catalog |
| 6 | accessories by one command (R-496) | IR-080 | Interior, first part of the release | after "Furnish this room" |
| 6 | V25 drawings of a room, V22 parts list | DC-050, AN-050 | Need the room sheets, second part | when drawings are made |
| 6 | V20 proposed plans | ID-019, ID-020 | Needs the Brief (6) and the checks (5) | in the Brief |
| 6 | V17 all around and film, V18 hand-drawn look | DC-046, DC-047, DC-048 | Pleasant, not needed to build | one step in |
| 6 | V12 arcs, curved and spiral stairs | BL-159, BL-160, BL-161 | Rare in a home, and touches every tool that meets a wall | one step in |
| 6 | V26 seen through the camera | DC-051 | Last: one thing at a time, and it depends on the phone | at a thing, on a phone or tablet |

These existing requirements have to come earlier than planned, because a job above needs them: IR-013, IR-015, IR-025, FL-010 and BL-087 in release 2; IR-047, IR-050, IR-051, IR-056, IR-058, IR-059 and LD-069 in 5. V24, a 3D model from a photo, is left out (Q-70).

**The ready library** of furniture and tiles is a main strength of these tools and was missing in the list of 26. What is taken: generic things and finishes in real sizes with gaps filled (PR-002, PR-008), open libraries (PR-015), a real product from a shop page, a file or an own list (PR-014, PR-016 to PR-018, PR-021), its 3D model where a file exists (IR-024), and Bimstore if it passes its check (PR-022). They keep the releases they have. What is not taken: a stock of our own with very many models of furniture, and the tile collections of Polish makers. The tile makers have to agree first, and nobody is contacted without the owner (input.md, section 13). Furniture has the same obstacle: a catalogue can be protected as a database, which a court decides in each case, so we do not copy one as a whole without the maker or the shop (R-334, R-335), the terms of BIMobject forbid it (R-336), and buying or building a stock costs money that nobody has set aside. So a couple finds fewer ready things here than at the rivals. That is a real disadvantage; it changes when the owner allows asking makers or sets money aside.

Two more hold for all jobs: SH-055 (tools stay out of the way) and QU-005 (when a job is done).

### 1.9 Definitions
Item: one piece of work with its own tools, such as a floor plan or a kitchen. Workspace: the set of items of one house or flat. Built: it exists today. Change: it exists in part or with a fault; the text says how it must be, and "To change" names what is missing; without it the whole text is what must hold after the change. New: not built. Fault names such as AL1 are in section 12 of [input.md](input.md). Law: a rule of a regulation. Advice: a recommendation with its source, never shown as law. Variant: one of several solutions for a part of the house. Bin: where deleted things stay for 30 days. Purchase: one product in one colour, bought in whole packs.

## 2. References
[input.md](input.md), [initial-spec.md](initial-spec.md), [research.md](research.md) (findings R-…, with their limits and gaps), [research-notes.md](research-notes.md), [questions.md](questions.md), the GitHub issues of this repository, `docs/design/` and `docs/product/`.

## 3. Specified requirements

### 3.1 External interfaces
People use it in a current browser with mouse and keyboard, touch or stylus. It reads images, PDF, survey and map data and product pages; it writes PDF, images, CAD and building-model files and its own project files. It talks to map and parcel services, product sources, an AI service, a payment provider and its own server.

### 3.2 Functions

#### Core: Workspace

##### Feature: Workspaces and items

- WS-001 Create an empty workspace. New workspace asks for a name and a description and opens an empty workspace.
  Status: built
  Source: existing app/src/shell/pages/newWorkspace.tsx, issue #632

- WS-002 Trade-word search finds the right item. Search maps the words people type (tiles, kafelki, price…) to the item that does the job, from three letters.
  Status: built
  Source: existing app/src/shell/searchWords.test.ts, issue #634

- WS-003 Search across workspaces. Search finds items and elements in every workspace, not only the open one.
  Status: new
  Source: issue #635, proposal

- WS-004 A person groups items of a workspace in folders. Moving an item into a folder changes no link and no content.
  Status: new
  Source: issue #636, proposal

- WS-005 When an item needs helper items, they are created with an announcement that names each of them, and one undo removes them all. No question is asked before.
  Status: change
  Source: issue #637, R-414, proposal

- WS-007 The workspace page shows Net area, Rooms, Estimated cost, To fix, the Project phase strip and the Next step. To change: the estimated cost is the total of the cost estimate (AN-044), and a workspace description can be emptied (fault S4).
  Status: change
  Source: existing app/src/shell/pages/dependencies.test.ts, issue #639, proposal

- WS-008 The server checks the role of a person for a shared workspace and each of its items on every read and write, also when the interface hides the command.
  Status: new
  Source: issue #641, proposal

- WS-009 First open of a dependent item offers: use existing, start blank, build new. Any item that needs another item as input (for example Interior design or an installation, which target a Space) can always be created. On first open it offers three choices: use an existing room or space, start blank, or build new.
  Status: built
  Source: existing app/src/shell/rooms/rooms.test.ts, issue #751

- WS-010 Every item type declares its inputs and outputs. Each item type declares which items it reads (inputs) and what it provides to others (outputs). The item's details show both, so a user can see what an item needs and what uses it.
  Status: built
  Source: existing issue-753, issue #753

- WS-011 New item gallery uses the agreed item categories. The New item gallery groups item types into the categories Ideas, Land, Building, Installations, Interior, Products, Analysis, Documents, Files.
  Status: built
  Source: existing issue-754, issue #754

- WS-012 New item gallery lists tools, the workspace lists saved work. The New item gallery offers one card per item type (a tool). It never offers one card per thing you design (a kitchen, a bathroom, a bedroom). What you make with a tool is saved in the workspace under its own name (for example "Kitchen", "Bathroom R07"), with the item type's icon.
  Status: new
  Source: issue #960

- WS-013 A person duplicates a whole workspace, with its items and their links.
  Status: new
  Source: issue #860, proposal

##### Feature: Sharing and collaboration

- WS-014 Work stays on the device first and syncs with the person's account, which is hosted at Cloudflare; anyone can sign up.
  Status: new
  Source: issue #640, owner https://claude.ai/code/project/chan_01S86adQzN7gmme4HyAwyGTa?thread=cmsg_01S86adQzN7gmme4HyAwyGTaFSnwZypGLiPJetJ3trHLoV#cmsg_01S86adQzN7gmme4HyAwyGTa1GiiWPboCgdq4vAvUsNhVJ, owner https://claude.ai/code/project/chan_01S86adQzN7gmme4HyAwyGTa?thread=cmsg_01S86adQzN7gmme4HyAwyGTaFSnwZypGLiPJetJ3trHLoV#cmsg_01S86adQzN7gmme4HyAwyGTa6GX97k2b7foshR6SjV5PqV, R-107, owner https://claude.ai/code/project/chan_01S86adQzN7gmme4HyAwyGTa?thread=cmsg_01S86adQzN7gmme4HyAwyGTaFSnwZypGLiPJetJ3trHLoV#cmsg_01S86adQzN7gmme4HyAwyGTaVUTjFvZaqHYAcANwKcM4C8

- WS-015 A view-only link opens a project without an invitation or an account; whoever opens it can only look. The link follows later changes of the project. It ends after 90 days unless the owner sets another date; the owner sees all links of a project in one list and can switch each one off at once. It shows drawings only; files, comments, scenes and kept pictures only when the owner switches them on. Until accounts exist, the share dialog says that today's link is a copy that cannot be taken back.
  Status: change
  Source: issue #665, owner https://claude.ai/code/project/chan_01S86adQzN7gmme4HyAwyGTa?thread=cmsg_01S86adQzN7gmme4HyAwyGTaFSnwZypGLiPJetJ3trHLoV#cmsg_01S86adQzN7gmme4HyAwyGTa7q2sxoUCF8sDsqyZupi1zf, R-410, R-411, R-412, proposal

- WS-016 The private link that opens one existing house keeps working, once per version, and is taken out of the address bar. It is not removed until the owner has said whether it is still used (Q-69). To change: the script that makes the link uses the present address (fault NM1).
  Status: change
  Source: existing app/src/shell/owner/house.test.ts, issue #666, proposal

- WS-017 A view-only link can be given as a short code instead of a long address.
  Status: change
  Source: issue #667, proposal

- WS-018 A person who may comment writes, reads, answers and closes comments on items and elements, on a phone by a long press.
  Status: change
  Source: issue #668, R-407, R-408

- WS-019 Comments pinned to elements or to items. A comment is pinned either to an element or spot inside an item (a wall, an opening, a connection point) or to the item as a whole. Each item lists its comments, and the workspace shows all open ones.
  Status: new
  Source: issue #822

- WS-053 When the item or element of a comment is deleted, the comment stays in the list, marked "the item was deleted", and returns to its place when the item comes back.
  Status: new
  Source: proposal

##### Feature: Templates and workflows

- WS-020 Workspace templates. Templates (new house, one room, blank plot…) plan a workspace without id clashes and record the starting point.
  Status: built
  Source: existing app/src/shell/templates.test.ts, issue #642

- WS-021 The Next step goes to the top "To fix" remark, then an empty part of the first unfinished project phase, then a stale part. To change: errors in the parts of Exterior design count too (fault W6).
  Status: change
  Source: existing app/src/flows/stages.test.ts, issue #644, proposal

- WS-022 A workflow of tasks can be defined, imported and exported as YAML, and items are assigned to tasks. To change: a workflow is never hidden and never loses an item. With 31 items, 61 tasks, a long name or a deleted task it opens complete, or the edit is refused with the reason; an item created on a saved canvas keeps its task (faults W2, W3, W4, W5).
  Status: change
  Source: existing app/src/flows/flows.test.ts, issue #645, R-451

- WS-023 New workspace opens as an empty sandbox. Creating a workspace opens it straight away, empty. No question about what the user is working on is asked first. The user adds items and decides the structure.
  Status: built
  Source: existing docs/dev/e2e/run.mjs, issue #749

- WS-024 Task flows are optional starters. Next to New workspace there is an optional row of task flows (for example "New house on a plot", "Single room", "Installations only"), like Fabric's predesigned task flows. A task flow only creates a few empty items; it never forces an order or a step. "New house on a plot" is one of them and is no longer the default start.
  Status: built
  Source: existing docs/dev/e2e/run.mjs, issue #750

##### Feature: Stages

- WS-025 A strip called "Project phase" shows how far the design is: six phases for a new house, three for a renovation, each Done, remarks, In progress or Not started. It never blocks anything. To change: the name, and errors in the parts of Exterior design count (fault W6).
  Status: change
  Source: existing app/src/flows/stages.test.ts, issue #646, proposal, owner https://claude.ai/code/project/chan_01S86adQzN7gmme4HyAwyGTa?thread=cmsg_01S86adQzN7gmme4HyAwyGTa2HZr3QTFTPZdzu6Q8JUFWg#cmsg_01S86adQzN7gmme4HyAwyGTa2HZr3QTFTPZdzu6Q8JUFWg

- WS-026 A "Construction stages" tab lists items per stage, quantities by element stage and cost by item stage, and what is missing. To change: with two estimates for one house the page shows one chosen estimate and never their sum (fault W8).
  Status: change
  Source: existing app/src/shell/stages/overview.test.ts, issue #647, proposal

- WS-027 A slicer in the top bar of a workspace filters views, quantities and costs by construction stage; the plan fades other stages. To change: it filters the floor plan too (issue #883).
  Status: change
  Source: existing app/src/sdk/stageFilter.ts, issue #648, issue #883, proposal

- WS-028 "Stage" means a construction stage everywhere in the interface; the strip of the design is called "Project phase".
  Status: change
  Source: issue #649, owner https://claude.ai/code/project/chan_01S86adQzN7gmme4HyAwyGTa?thread=cmsg_01S86adQzN7gmme4HyAwyGTa2HZr3QTFTPZdzu6Q8JUFWg#cmsg_01S86adQzN7gmme4HyAwyGTa2HZr3QTFTPZdzu6Q8JUFWg

##### Feature: Dependencies

- WS-029 Dependencies diagram and table. Items are placed in Sources → Base drawings → Made automatically → Results; a table lists Uses / Affects.
  Status: built
  Source: existing app/src/shell/pages/dependencies.test.ts, issue #650

- WS-030 Diagram and table agree. The lineage diagram and the table show the same links; loops are never drawn.
  Status: new
  Source: issue #651, proposal

- WS-031 Connections never close a loop. A connection that would close a loop is refused and names the path.
  Status: built
  Source: existing app/src/flows/sources.test.ts, issue #652

- WS-032 Effects of the last change. After a change, the affected items are listed with element counts.
  Status: built
  Source: existing app/src/shell/pages/dependencies.test.ts, issue #653

- WS-034 An item can read another workspace's output, pinned by default, never written back.
  Status: built
  Source: existing app/src/runtime/crossws.test.ts, issue #655

- WS-035 Items are standalone. Links between items are logical and set by the user, or by the first-open choice (WS-009). Creating an item never connects it to other items silently.
  Status: built
  Source: existing docs/dev/e2e/run.mjs, issue #752

##### Feature: Options and variants

- WS-036 An item can hold variants; duplicate, edit and choose one; only the parts with variants change.
  Status: built
  Source: existing app/src/sdk/options.test.ts, issue #656, R-416

- WS-037 Compare two options or versions. Compare lists added/removed/changed records and measure deltas.
  Status: built
  Source: existing app/src/shell/editor/compare.test.ts, issue #657

- WS-039 A scenario is a saved name with one chosen variant for each item that has several. Two scenarios are compared side by side by picture, areas and cost. The variants not chosen stay in history.
  Status: new
  Source: issue #659, R-415, R-416, R-417

##### Feature: History and versions

- WS-040 Autosave keeps undo. Autosave every 2.5 s after edits; undo after a save still works and survives a reload.
  Status: built
  Source: existing app/src/shell/notify/autosave.test.ts, issue #660

- WS-041 Each item has a history that says who changed what and when; a past version opens read-only and is restored as a new change, which removes no change of another person. To change: every save can be reached, also beyond the last 200 (fault F5); history belongs to the hidden identity of a workspace or item, so a new workspace with an old name starts with an empty history (fault F4).
  Status: change
  Source: existing app/src/runtime/versions.test.ts, R-51, owner https://claude.ai/code/project/chan_01S86adQzN7gmme4HyAwyGTa?thread=cmsg_01S86adQzN7gmme4HyAwyGTaFSnwZypGLiPJetJ3trHLoV#cmsg_01S86adQzN7gmme4HyAwyGTa5ABaYQUu6w1xWdbKz78n2Z, proposal

- WS-042 Named versions. A named version is a labelled marker, also without edits.
  Status: built
  Source: existing app/src/runtime/versions.test.ts, issue #662

- WS-043 A workspace exports as a file named after the project and date and imports identically. A file with the name of a workspace that exists opens as a second one, never in its place. To change: the export names every file it leaves out because of its licence, and carries unsaved drafts or says that they are missing.
  Status: change
  Source: existing app/src/runtime/versions.test.ts, issue #663, proposal

- WS-044 A deleted item goes to the bin for 30 days with its end date shown, and comes back with its links, history and comments. To change: the end date, the history and the comments.
  Status: change
  Source: existing app/src/store/store.test.ts, issue #664, R-413

- WS-045 A shared workspace has the roles owner, editor and viewer. Invited viewers can comment. An owner can grant a viewer edit rights on single items; without edit rights an item is read-only.
  Status: new
  Source: issue #755, owner https://claude.ai/code/project/chan_01S86adQzN7gmme4HyAwyGTa?thread=cmsg_01S86adQzN7gmme4HyAwyGTaFSnwZypGLiPJetJ3trHLoV#cmsg_01S86adQzN7gmme4HyAwyGTa4f9yohzcGE83aZ2LEYaD8w, R-401

- WS-046 Item history plus workspace milestones. Each variant of an item keeps its own history and named versions; restoring one changes only that item. Workspace milestones (for example "Sent to the office") record which version of every item was current at that moment. A version is a point in time; a variant is an alternative.
  Status: new
  Source: issue #821

##### Feature: Live work together

- WS-047 Two or more invited people edit the same project at the same time and see each other's changes within 2 seconds on a normal connection.
  Status: new
  Source: owner https://claude.ai/code/project/chan_01S86adQzN7gmme4HyAwyGTa?thread=cmsg_01S86adQzN7gmme4HyAwyGTaFSnwZypGLiPJetJ3trHLoV#cmsg_01S86adQzN7gmme4HyAwyGTa5ABaYQUu6w1xWdbKz78n2Z, R-400, proposal

- WS-048 Each person sees who else is there and in which item and place they are working.
  Status: new
  Source: proposal, R-409

- WS-049 Changes of two people to different properties never clash. When both change the same property, the first change the server accepts stays; the second person is shown both values and chooses: keep the first or put in their own. Until they choose, the first value counts, and they can go on drawing. A change made without a connection that no longer fits is listed in the same way and never dropped, also when another person deleted the thing. History keeps every value.
  Status: new
  Source: owner https://claude.ai/code/project/chan_01S86adQzN7gmme4HyAwyGTa?thread=cmsg_01S86adQzN7gmme4HyAwyGTaEJBLxBUE1xDjXAF73y3qXy#cmsg_01S86adQzN7gmme4HyAwyGTaEJBLxBUE1xDjXAF73y3qXy, owner https://claude.ai/code/project/chan_01S86adQzN7gmme4HyAwyGTa?thread=cmsg_01S86adQzN7gmme4HyAwyGTaFSnwZypGLiPJetJ3trHLoV#cmsg_01S86adQzN7gmme4HyAwyGTa5ABaYQUu6w1xWdbKz78n2Z, R-402, R-404, proposal

- WS-050 Undo takes back the person's own last change, not another person's.
  Status: new
  Source: proposal, R-405, R-406

- WS-051 The project owner invites people, gives each a role and can remove them.
  Status: new
  Source: owner https://claude.ai/code/project/chan_01S86adQzN7gmme4HyAwyGTa?thread=cmsg_01S86adQzN7gmme4HyAwyGTaFSnwZypGLiPJetJ3trHLoV#cmsg_01S86adQzN7gmme4HyAwyGTa5ABaYQUu6w1xWdbKz78n2Z, issue #755

- WS-052 A person removed from a project gets no more updates, and their local copy is deleted when their device next connects.
  Status: new
  Source: proposal

#### Core: Shell

##### Feature: Navigation

- SH-001 Sidebar is a labelled tree with the open workspace's items. The sidebar lists pages, and the open workspace expands beneath with all its items by name; its open/closed state is remembered.
  Status: built
  Source: existing app/src/shell/chrome.test.tsx, issue #695

- SH-002 Item layers fold under their room. Layers of one room (walls, 3D, bathroom set members) fold under the room in the sidebar; the item list shows the room once with a "Layers" line.
  Status: built
  Source: existing app/src/sdk/layers.ts, issue #696

- SH-003 Right-click menu in the sidebar. Right-clicking an item offers Open, Rename, Duplicate, Delete and Details.
  Status: built
  Source: existing issue-697, issue #697

- SH-004 Every icon of the left rail has a visible label, also in the compact rail.
  Status: change
  Source: existing issue-698, issue #698, proposal

- SH-005 Open items are tabs; past the limit the least recently used tab without unfinished work closes. To change: a tab with a comment or a value being typed counts as unfinished work.
  Status: change
  Source: existing app/src/shell/tabs.test.ts, issue #699, proposal

- SH-006 Deep links and old links redirect. Every route round-trips as a stable deep link; v1 links redirect to their v2 place.
  Status: built
  Source: existing app/src/shell/router.test.ts, issue #700

- SH-007 Pages load after a new release. After a deploy, an open tab that asks for old code files still gets them (7 days kept) and reloads once on a load error.
  Status: built
  Source: existing app/src/main.tsx, issue #701

##### Feature: Ribbon and panes

- SH-008 One ribbon layout for every item. Home · Insert · own tabs · Review · View · Item, in that order, two rows, Undo/Redo top left.
  Status: built
  Source: existing app/src/shell/editor/v2/ribbonLayout.test.ts, issue #702

- SH-009 Ribbon never scrolls away. The ribbon stays on screen while the content scrolls.
  Status: built
  Source: existing docs/dev/e2e/run.mjs, issue #703

- SH-010 One pane at a time with a resizable width. Properties, List, Catalog and Issues open one at a time; width defaults to 20.5 % and only the splitter stores it.
  Status: built
  Source: existing app/src/shell/editor/v2/v2.test.tsx, issue #704

- SH-011 Basic and Pro. Basic shows up to six main fields per selection; Pro adds technical data and gates no command.
  Status: built
  Source: existing app/src/sdk/conformance.test.ts, issue #705

- SH-012 Full screen with an exit button. View › Full screen hides chrome and shows an Exit button; Ctrl F1 collapses the ribbon.
  Status: built
  Source: existing app/src/shell/editor/v2/ribbonLayout.test.ts, issue #706

- SH-013 Issues, Properties, Room schedule and Export each appear once in the ribbon; "More tools" is not a junk drawer. To change: a script lists every command that appears twice in one item, and the list is empty.
  Status: change
  Source: existing issue-707, issue #707, proposal

##### Feature: View and Edit mode

- SH-014 An item opens in View; a new or empty item opens in Edit. Edit enables editing with Save (Ctrl S). While the app stays open, going back to an item keeps the mode it was left in. To change: the kept mode, and no "Unsaved changes" right after saving.
  Status: change
  Source: existing app/src/shell/editMode.test.ts, issue #708, proposal

- SH-015 Leaving an item, switching to View or closing with unsaved changes asks Save, Don't save or Cancel. "Don't save" takes back only what this person changed in this item during this edit, with what the same steps changed elsewhere; versions the person named and all other changes to other items stay (fault S3). A shared project has no "Don't save": every accepted change is saved, and undo of one's own steps and history are the way back.
  Status: change
  Source: existing app/src/shell/editMode.test.ts, issue #709, R-405, R-406, R-414, owner https://claude.ai/code/project/chan_01S86adQzN7gmme4HyAwyGTa?thread=cmsg_01S86adQzN7gmme4HyAwyGTaFSnwZypGLiPJetJ3trHLoV#cmsg_01S86adQzN7gmme4HyAwyGTa5ABaYQUu6w1xWdbKz78n2Z, proposal

##### Feature: Notifications and undo

- SH-017 Messages show one at a time; repeats merge with a counter; results go to the status bar with Undo. To change: repeats merge also while an editor is open (fault S10).
  Status: change
  Source: existing app/src/shell/notify/notify.test.ts, issue #711, proposal

- SH-018 Inside an editor, undo and redo step that item's own changes; changes across items undo as one step; a refused undo names what to undo first. Undo survives a reload, redo ends with the page.
  Status: change
  Source: existing app/src/runtime/partUndo.test.ts, issue #712, R-405, proposal

- SH-020 Status bar after undo shows the right state. After an undo the status bar no longer shows the undone action.
  Status: built
  Source: existing issue-714, issue #714

- SH-052 A command that cannot be done says what is missing in words, on screen; it is never a grey button without a reason or a click without an answer.
  Status: new
  Source: R-451, R-452, R-453, issue #867, issue #986

##### Feature: Issues and comments

- SH-021 Remarks are split into "To fix" (law) and "To consider" (advice), with the basis, a fix button and Show. To change: a third list holds what could not be judged, with the missing fact (AN-042).
  Status: change
  Source: existing app/src/shell/editor/v2/v2.test.tsx, issue #715, R-353, R-354

- SH-022 A remark shows in the language of the screen, title and body on one line. To change: every remark has both languages, checked by a script (faults AL13, LA13, PD10).
  Status: change
  Source: existing app/src/shell/problemLine.test.ts, issue #716, proposal

##### Feature: Help and onboarding

- SH-023 Help page. A Help page explains how to start and where things are.
  Status: built
  Source: existing app/src/shell/pages/help.tsx, issue #717

##### Feature: Language and units

- SH-024 Every text of the interface and of the drawings exists in English and in Polish, in plain words without data-platform jargon. From now on nothing is added in one language only; a script refuses a text that has one language.
  Status: change
  Source: existing app/src/shell/i18n.test.ts, issue #718, R-456, proposal

- SH-051 A typed number is read by one rule. In Polish a comma and a point are both a decimal mark and a space parts thousands. In English the point is the decimal mark and a comma parts thousands; a comma that cannot part thousands ("2,5") is a decimal mark. The field shows at once how it read the number, with its unit: "2,650" in English millimetres shows 2 650 mm. A value that makes no sense for the field, such as a price with three decimals, is asked about, never changed or dropped. Fields keep the decimals that were typed (faults AL7, K10, K15).
  Status: new
  Source: R-449, R-450, R-451, proposal

##### Feature: Accessibility and keyboard

- SH-027 The accessibility check runs on every main screen and finds nothing. To change: today 56 known faults are let pass.
  Status: change
  Source: existing docs/dev/a11y/audit.mjs, issue #722, R-103, R-104

- SH-028 Keyboard tool letters and AutoCAD-like keys. Tools have one-letter keys; chords and sequences are bound; keys never fire while typing.
  Status: built
  Source: existing app/src/shell/editor/v2/v2.test.tsx, issue #723

- SH-029 Number fields select on click. Clicking a number field selects its value so typing replaces it.
  Status: built
  Source: existing app/src/sdk/ui/kit/form.tsx, issue #724

##### Feature: Every screen size

- SH-035 Each tool screen has a help entry that explains that tool, and there is one page saying how to get support.
  Status: new
  Source: proposal

##### Feature: Design tool basics

- SH-036 Work is stored without pressing a save button, and the program always shows whether the latest change is stored on this device and, with an account, on the server.
  Status: new
  Source: proposal

- SH-038 Every drawing can be moved around and zoomed, and all of it shown in one step (Fit all).
  Status: built
  Source: existing app/src/types/floorplan/editor/Editor.tsx, proposal

- SH-044 The person can open a list of all keyboard shortcuts. To change: the list is made from the shortcuts that work, so none is missing or wrong.
  Status: change
  Source: existing app/src/sdk/ui/Overlays.tsx, proposal

- SH-046 A command is found by typing its name.
  Status: built
  Source: existing app/src/shell/chrome.tsx, proposal

- SH-048 A person can choose a light or a dark screen; the drawing sheet stays white on both.
  Status: new
  Source: owner https://claude.ai/code/project/chan_01S86adQzN7gmme4HyAwyGTa?thread=cmsg_01S86adQzN7gmme4HyAwyGTaEJBLxBUE1xDjXAF73y3qXy#cmsg_01S86adQzN7gmme4HyAwyGTaEJBLxBUE1xDjXAF73y3qXy, owner https://claude.ai/code/project/chan_01S86adQzN7gmme4HyAwyGTa?thread=cmsg_01S86adQzN7gmme4HyAwyGTa2HZr3QTFTPZdzu6Q8JUFWg#cmsg_01S86adQzN7gmme4HyAwyGTa2HZr3QTFTPZdzu6Q8JUFWg

- SH-049 The program states which browsers and graphics it needs and tells a person whose device does not meet them.
  Status: new
  Source: proposal

- SH-050 The largest project the program must handle is written down and measured, and a person is warned before the browser would run out of memory.
  Status: new
  Source: proposal

- SH-053 A person measures between two points in the plan, in wall views and in 3D, also in View and in a view-only link. The points catch on corners, edges and faces. The number goes away with the tool and nothing is stored, unless the person chooses "keep as a dimension", which makes an ordinary dimension in a drawing; that choice is offered only to someone who may edit.
  Status: new
  Source: R-504, R-505, R-534, R-535, proposal

- SH-054 Helper lines are drawn in the plan and in wall views, at a typed distance if wanted. Drawing and moving snap to them. They belong to their item, so the partner sees them, are hidden or deleted all at once, and are in no print, no export and no quantity.
  Status: new
  Source: R-504, R-532, R-533, proposal

- SH-055 The tools for tiles, joints, furniture in 3D, own shapes, scenes, light and pictures show when the surface, thing or view they work on is selected, and are found by typing their name (SH-046). They add no kind of item to the gallery, no mode and nothing to the start page.
  Status: new
  Source: R-454, R-455, proposal

#### Core: Platform

##### Feature: Storage

- PF-001 Local-first storage in the browser. Workspaces persist in IndexedDB as canonical, byte-stable YAML with versioned history.
  Status: built
  Source: existing app/src/store/store.test.ts, issue #725

- PF-003 A reload after a failed save keeps every element, item and workspace of the draft, and "Saved" shows only when the save is stored.
  Status: built
  Source: existing issue-910, issue #910

- PF-004 A save that meets a closing database connection opens it again and succeeds; until then the draft stays and the status says "Not saved".
  Status: built
  Source: existing issue-911, issue #911

- PF-005 Bringing a draft up to date after a reload applies each change exactly once: a wall moved by 1000 mm stands 1000 mm further.
  Status: built
  Source: existing issue-912, issue #912

##### Feature: Commands and changesets

- PF-006 Every change is a command. All edits go through namespaced commands with schema, describe and examples; one changeset is one undo step.
  Status: built
  Source: existing app/src/sdk/conformance.test.ts, issue #727

- PF-007 300-step command fuzz per type. Every built-in type survives 300 random commands with undo/redo.
  Status: built
  Source: existing app/src/sdk/fuzz.test.ts, issue #728

##### Feature: Contracts and plugins

- PF-009 Item types never import each other; they talk through versioned contracts; an added field raises the minor version. To change: a contract that carries placeholder text as a code, or drops a field on the way, is refused by a test (fault K23).
  Status: change
  Source: existing app/src/sdk/boundaries.test.ts, issue #730, proposal

- PF-010 Plugin conformance kit. Every type passes the conformance kit (pure compute, valid outputs, migrations, editor limits).
  Status: built
  Source: existing app/src/sdk/conformance.test.ts, issue #731

- PF-011 Each element kind carries default IFC 4.3, Uniclass and Uniformat codes; a code typed by a person wins. To change: today only the floor plan has them, and they reach schedules and exports (faults K23, K24).
  Status: change
  Source: existing app/src/runtime/classification.test.ts, issue #732, proposal

##### Feature: Recompute engine

- PF-012 Dependent items recompute themselves. Changing one item recomputes everything downstream; one room height change reaches plan, 3D, finishes, room sheet and sections.
  Status: built
  Source: existing app/src/runtime/heights.test.ts, issue #733

- PF-013 Impact preview before accepting. The engine runs on a fork to show what accepting a change would do, without changing the draft.
  Status: built
  Source: existing app/src/runtime/runtime.test.ts, issue #734

##### Feature: Performance budgets

- PF-014 Boot bundle at most 320 KB compressed, each item type at most 28 KB; a script checks it on every change (limit raised by the owner, issue #839).
  Status: built
  Source: existing docs/dev/HANDOVER.md, issue #735

- PF-015 A plan with 200 walls is rebuilt in under 8 ms, and snapping over 20,000 underlay lines takes under 4 ms. To change: the same is measured with a real drawing on a mid-range phone, and no calculation blocks the screen for more than a second: 900 m2 of one paint is counted at once (fault K21).
  Status: change
  Source: existing app/src/types/floorplan/editor/editor.test.ts, issue #736, proposal

- PF-016 The first load stays well under its size limit, because heavy parts (sections, drawings, rule tables) load after the start.
  Status: built
  Source: existing docs/dev/perf/bundle-size.mjs, issue #839

##### Feature: Quality gates

- PF-017 e2e on desktop and phone. The e2e suite runs every flow on desktop and phone viewports in CI.
  Status: built
  Source: existing docs/dev/e2e/run.mjs, issue #737

- PF-018 The build fails when house data (projects, PDFs, photos, bundles) is in the published files. To change: it looks at the content of files too, not only at their names (fault NM4).
  Status: change
  Source: existing app/scripts/check-dist.mjs, issue #739, proposal

##### Feature: Accounts and sign-in

- PF-020 An adult signs up with an e-mail address that is confirmed, and signs in with a password that meets current length rules or with Google. The terms and the sign-up say that accounts are for adults. A Google account is recognised by its fixed number, not by its e-mail address.
  Status: new
  Source: owner https://claude.ai/code/project/chan_01S86adQzN7gmme4HyAwyGTa?thread=cmsg_01S86adQzN7gmme4HyAwyGTaFSnwZypGLiPJetJ3trHLoV#cmsg_01S86adQzN7gmme4HyAwyGTa1GiiWPboCgdq4vAvUsNhVJ, R-465, R-485, proposal

- PF-021 Signing out, or removing an account, ends its access at once on every device.
  Status: new
  Source: proposal

- PF-022 Each project and each of its parts is open only to its owner and the people they invite, with the rights of their role, except through a view-only link the owner has switched on; the server checks this on every request.
  Status: new
  Source: owner https://claude.ai/code/project/chan_01S86adQzN7gmme4HyAwyGTa?thread=cmsg_01S86adQzN7gmme4HyAwyGTaFSnwZypGLiPJetJ3trHLoV#cmsg_01S86adQzN7gmme4HyAwyGTa5ABaYQUu6w1xWdbKz78n2Z, owner https://claude.ai/code/project/chan_01S86adQzN7gmme4HyAwyGTa?thread=cmsg_01S86adQzN7gmme4HyAwyGTaFSnwZypGLiPJetJ3trHLoV#cmsg_01S86adQzN7gmme4HyAwyGTa7q2sxoUCF8sDsqyZupi1zf, issue #755, proposal

- PF-023 Every input from a person, a file, a link or another service is checked on the server before it is stored or used; the content of a file is checked, not only its declared type.
  Status: new
  Source: R-98, R-97

- PF-024 A person can draw, view and keep projects without an account; sharing, working together and AI need one.
  Status: new
  Source: owner https://claude.ai/code/project/chan_01S86adQzN7gmme4HyAwyGTa?thread=cmsg_01S86adQzN7gmme4HyAwyGTaFSnwZypGLiPJetJ3trHLoV#cmsg_01S86adQzN7gmme4HyAwyGTa6GX97k2b7foshR6SjV5PqV, R-466

- PF-057 When the application's address changes, a person moves the projects stored in their browser to the new address in one step; the old address stays for several months. Nothing is promised for the address already gone (Q-67).
  Status: new
  Source: proposal

##### Feature: Paid extras

- PF-025 Drawing, checks, permit drawings, sharing and working together are free. Paid are AI (the assistant beyond the trial, AI pictures and changes to them, and what AI proposes from a scan or a brief) and storage above a free amount. Everything the device of the person makes itself is free, realistic pictures included; a picture that is kept counts as storage. Prices are set in the design from measured cost, so that no paid use costs the operator money.
  Status: new
  Source: owner https://claude.ai/code/project/chan_01S86adQzN7gmme4HyAwyGTa?thread=cmsg_01S86adQzN7gmme4HyAwyGTaFSnwZypGLiPJetJ3trHLoV#cmsg_01S86adQzN7gmme4HyAwyGTaTj63KeK8MEdp6SaCEkkVe5, proposal

- PF-026 A person sees what is free, what is paid and what they have used before they are charged, and can cancel; a failed or cancelled payment never removes their projects.
  Status: new
  Source: proposal, R-473

- PF-058 A free account gets a small one-time trial of the assistant, without AI pictures, within the monthly AI budget of 5 US dollars for the whole service.
  Status: new
  Source: proposal, R-481

- PF-059 Paid AI use is bought as credit in packs of at least 5 US dollars.
  Status: new
  Source: proposal

##### Feature: AI assistant and images

- PF-027 A person asks the assistant in their own words to draw, change or check something; the result is ordinary items and elements they can edit and undo. The assistant says that it is an AI.
  Status: new
  Source: owner https://claude.ai/code/project/chan_01S86adQzN7gmme4HyAwyGTa?thread=cmsg_01S86adQzN7gmme4HyAwyGTaFSnwZypGLiPJetJ3trHLoV#cmsg_01S86adQzN7gmme4HyAwyGTaPN1c7757Rn9KC6NubbxkBd, issue #741, R-483

- PF-028 The assistant shows what it is going to change and changes nothing until the person accepts; one undo takes it back.
  Status: new
  Source: proposal, R-482

- PF-029 A person makes pictures of their rooms and house with AI from the current design; each picture is marked as AI-made, also in the file, and does not change the design.
  Status: new
  Source: owner https://claude.ai/code/project/chan_01S86adQzN7gmme4HyAwyGTa?thread=cmsg_01S86adQzN7gmme4HyAwyGTaFSnwZypGLiPJetJ3trHLoV#cmsg_01S86adQzN7gmme4HyAwyGTaPN1c7757Rn9KC6NubbxkBd, R-483, R-484

- PF-030 Each account has limits on AI use and storage, and the whole service has a monthly cost limit (AI, hosting and storage) with a warning before it is reached. The cost of an AI call is reserved before the call, and a call is refused when its cost is not known. Reaching the limit stops paid use and never loses saved work.
  Status: new
  Source: proposal, R-478, R-479

- PF-031 AI keys that a person stored earlier in their browser are deleted from it, and no field asks for one.
  Status: new
  Source: owner https://claude.ai/code/project/chan_01S86adQzN7gmme4HyAwyGTa?thread=cmsg_01S86adQzN7gmme4HyAwyGTaFSnwZypGLiPJetJ3trHLoV#cmsg_01S86adQzN7gmme4HyAwyGTaWwQ47y2CAznbKaWNhA9xBm, proposal

- PF-066 A person marks a part of an AI picture and says what should be there; only that part is made anew. The price is shown before, inside the limits of PF-030. The earlier picture stays, the new one is marked as made by AI, and the house does not change.
  Status: new
  Source: R-483, R-518, R-519, R-586, proposal

##### Feature: Privacy and personal data

- PF-032 Before signing up a person is told who holds their data, what for, on what legal basis, how long, their rights, and which outside services receive it, including AI services.
  Status: new
  Source: R-117, proposal, R-468, R-471

- PF-033 Only the personal data needed for a purpose is kept: an account and its projects until the person deletes them or 24 months after the last sign-in (with a warning first), security records 12 months, copies 35 days.
  Status: new
  Source: R-117, proposal

- PF-034 A person can download all their projects and data and can have the account and its data erased. A project shared with others stays with them: the leaver is told before, can take a copy, and shows from then on as "former member". When the owner leaves, the editor they name becomes the owner, or else the one who joined first. Without another editor the project goes with the account.
  Status: new
  Source: proposal, R-469, R-470

- PF-035 Nothing about visitors is stored on their device beyond what the service strictly needs, unless they agree.
  Status: new
  Source: proposal

- PF-062 An owner who deletes a shared project is told who works in it; the others are told too and have 30 days to take a copy.
  Status: new
  Source: R-469, proposal

##### Feature: Running the service

- PF-036 All connections are encrypted; none falls back to an unencrypted one.
  Status: new
  Source: proposal

- PF-037 No key is in the program code or the repository; each key has the least rights needed and can be replaced.
  Status: new
  Source: proposal

- PF-038 Test functions, sample accounts and debug output are not available in production.
  Status: new
  Source: proposal

- PF-039 Every library, picture, font and data set made by others is listed with its version and licence, and one with a known fault is replaced within 14 days.
  Status: new
  Source: proposal

- PF-040 A public address takes reports of security weaknesses.
  Status: new
  Source: proposal

- PF-041 Sign-ins and refused attempts are recorded without secrets or personal content.
  Status: new
  Source: proposal

- PF-042 It is written down who does what after a data leak, so that the authority is told within 72 hours, and an alarm shows unusual access.
  Status: new
  Source: proposal, R-472

- PF-043 A script notices when the service is down or failing and tells the operator within 5 minutes.
  Status: new
  Source: proposal

- PF-044 Project data is copied at least daily, and bringing a copy back is tried before release and then every quarter.
  Status: new
  Source: proposal

- PF-045 The previous version of the program can be put back in one step.
  Status: new
  Source: proposal

- PF-046 Every change passes scripted tests before it goes live.
  Status: built
  Source: existing .github/workflows/app.yml

- PF-047 Repeated and emergency steps are written down so that another person can do them.
  Status: new
  Source: proposal

- PF-048 A release happens only when the end-to-end, size and accessibility checks pass.
  Status: new
  Source: proposal

##### Feature: Keeping work safe

- PF-049 Work is kept on the device first and reaches the account when there is a connection; a person can keep drawing without one.
  Status: new
  Source: R-107, proposal

- PF-050 At the first save without an account the app says "only on this device", asks the browser to keep the data, and offers a file. The line stays until there is a safe copy. On an iPhone or iPad it also offers the Home Screen, always together with the file, because the app opened from there starts empty. An account joins these offers when accounts exist. When saving fails or storage is full, the person is told and offered the file. Nothing is blocked.
  Status: new
  Source: R-108, R-111, R-458, R-459

- PF-051 A broken part shows its own error and leaves the rest working; no fault opens access or loses saved work.
  Status: new
  Source: proposal

- PF-060 Until the new version takes its place, the version people use today stays at its address and gets no new features; a fault that loses people's data is still repaired there. The new version is published beside it under /next/.
  Status: new
  Source: proposal

- PF-061 The new version never changes or deletes anything the present version stored in the browser, and stores everything under names of its own.
  Status: new
  Source: proposal

- PF-063 Before stored data takes a new form, a copy of the old form is kept until the new one is proven. Going back to the version before opens every project as it was before the change, and a test does this with a project of every earlier form. An older program never writes into newer data; it says that it is too old.
  Status: new
  Source: R-460, R-461, R-462

##### Feature: Public service basics

- PF-052 A person who forgot their password recovers the account through their confirmed e-mail address.
  Status: new
  Source: proposal

- PF-053 Payments go through Paddle, which is the seller and handles VAT and invoices. Terms of service, refunds and invoices are available before the first payment. The order button says that it obliges to pay, and the person agrees beforehand to digital content starting at once.
  Status: new
  Source: owner https://claude.ai/code/project/chan_01S86adQzN7gmme4HyAwyGTa?thread=cmsg_01S86adQzN7gmme4HyAwyGTaFSnwZypGLiPJetJ3trHLoV#cmsg_01S86adQzN7gmme4HyAwyGTaKXtBAGHKT5FhbPvWc4M3wq, R-473, R-474, proposal

- PF-054 Repeated or automated misuse of sign-up, sharing and uploads is limited.
  Status: new
  Source: proposal

- PF-055 Projects that already exist in a browser can be moved into an account with nothing lost. The browser copy stays as a read-only backup with a delete button.
  Status: new
  Source: proposal, R-460

- PF-056 A published contact answers support requests.
  Status: new
  Source: proposal

- PF-064 Before the first account of anyone is opened, the site shows who runs the service, with the name and address the owner has given (Q-65, not known yet). Without them sign-up stays closed, and nothing is sold before the owner has settled whether they may sell (Q-66).
  Status: new
  Source: R-468, R-477

- PF-065 Anyone can report a shared project that holds illegal content; the reporter gets a confirmation and an answer.
  Status: new
  Source: R-418

#### Module: Ideas

##### Feature: Sketch notebook

- ID-001 New item offers "Sketch notebook", one kind of item; it opens a drawing canvas and has history and undo like every other item.
  Status: new
  Source: issue #683

- ID-002 The paper of a sketch is blank, squared, dotted, lined or tracing paper, chosen inside the one notebook item.
  Status: new
  Source: issue #684

- ID-003 A stylus draws a stroke whose width follows the pressure; mouse and finger draw at a fixed width.
  Status: new
  Source: issue #685

- ID-004 The tools are pen, marker, highlighter and eraser, each with colour and width; the eraser removes whole strokes.
  Status: new
  Source: issue #686

- ID-005 Line, polyline, rectangle, ellipse, arrow and text are drawn as editable shapes. There are no furniture, door or plant shapes: those exist as real items.
  Status: new
  Source: issue #687

- ID-006 A person pastes or inserts an image, then moves, scales, rotates and crops it. A link open to all leaves out pictures of others.
  Status: new
  Source: issue #688, R-427

- ID-007 Tracing paper over another item's view. The sketch can show a live view of another item (floor plan, 3D, section) under translucent paper to draw over it.
  Status: new
  Source: issue #689, proposal

- ID-008 Sketch scale. A sketch can carry a scale (for example 1:100) so that lengths on paper map to real lengths.
  Status: new
  Source: issue #690, proposal

- ID-009 Strokes or shapes the person selects become proposed walls with the usual wall type of the project; the person sets sizes and confirms. The strokes stay in the sketch, paler and marked as used.
  Status: new
  Source: issue #691, R-419, proposal

- ID-010 The sheet has no edge and is panned and zoomed. For printing the person puts an A4 or A3 frame on it.
  Status: new
  Source: issue #692

- ID-011 Several pages in one sketch. A sketch item holds several pages, like a paper notebook.
  Status: new
  Source: issue #693

- ID-012 Export a sketch and put it on a sheet. A sketch page exports to PNG/PDF and can be placed on a drawing sheet.
  Status: new
  Source: issue #694, proposal

- ID-013 A sketch is an optional input to a Building. The Sketch notebook has an output (Sketch) that a Building can take as an optional input, so promoting a sketch to walls (#691) works through a declared link.
  Status: new
  Source: issue #792

##### Feature: Brief

- ID-014 A Brief item records what the household wants: rooms (type and count), budget, style words and must-haves. It has no drawing.
  Status: new
  Source: issue #789, R-58, R-59

- ID-015 The cost estimate reads the budget from the Brief and shows the first estimate against it before drawings are made, and every later one.
  Status: new
  Source: issue #790, R-423

- ID-018 Each partner marks wishes alone; then both see where they agree and where they differ, before a budget is set.
  Status: new
  Source: R-420, R-422, proposal

- ID-019 From the rooms, areas and storeys of the Brief, and the plot if there is one, the product proposes up to three plans. Before a plan is shown it is checked against the building rules and against the usual shape of rooms, which is advice. A plan that breaks a rule of law is never shown; one with "could not be judged" names the missing fact. When none passes, the app says which wish or rule stops it. Each is called a draft and not a design by an architect. If AI makes them they are paid use (PF-025); whether rules or AI make them is settled in the design.
  Status: new
  Source: R-506, R-578, R-579, proposal

- ID-020 A proposed plan arrives as an ordinary variant with walls, openings and rooms that can be changed, and stays until the person deletes it. The present plan is not touched.
  Status: new
  Source: R-498, R-579, proposal

##### Feature: Mood board

- ID-017 A Mood board item collects images, colours, notes and product pins that set a style. A pinned product lands in the Project products of the workspace, so Interior design can pick it and nobody enters it twice. The board makes no other link and no suggestions.
  Status: new
  Source: issue #793, owner https://claude.ai/code/project/chan_01S86adQzN7gmme4HyAwyGTa?thread=cmsg_01S86adQzN7gmme4HyAwyGTaVJtTgE9KCLPFJPDKh1ZfVQ#cmsg_01S86adQzN7gmme4HyAwyGTaTLFgiH1ikbgRJv9FVpoXAW, R-61, R-428

#### Module: Land

##### Feature: Exterior design item

- LD-001 The outside is one item, "Exterior design", with one card in the gallery: boundaries, map, terrain, neighbours, local plan, garden, drive, terraces and fences are parts inside it. A workspace can start with any one part, without the others. Variants of the garden live inside the item and share the given facts (boundaries, map, terrain, neighbours, local plan), which are stored once: a corrected boundary is right in every variant. To change: today these are separate items; projects made with them open with everything kept.
  Status: change
  Source: existing app/src/types/site/items.ts, issue #269, issue #964, owner https://claude.ai/code/project/chan_01S86adQzN7gmme4HyAwyGTa?thread=cmsg_01S86adQzN7gmme4HyAwyGTaXmgLdGR6PSBfcsiqYT2rKy#cmsg_01S86adQzN7gmme4HyAwyGTaDDHjyWs5BETubCy6snyAWf, owner https://claude.ai/code/project/chan_01S86adQzN7gmme4HyAwyGTa?thread=cmsg_01S86adQzN7gmme4HyAwyGTaXmgLdGR6PSBfcsiqYT2rKy#cmsg_01S86adQzN7gmme4HyAwyGTaXmgLdGR6PSBfcsiqYT2rKy, owner https://claude.ai/code/project/chan_01S86adQzN7gmme4HyAwyGTa?thread=cmsg_01S86adQzN7gmme4HyAwyGTaKy1SoPGPp1S88zn1DaoSEB#cmsg_01S86adQzN7gmme4HyAwyGTaKy1SoPGPp1S88zn1DaoSEB, proposal

- LD-002 A workspace saved in any earlier form opens with its plot, map, terrain, surroundings, garden and local plan as parts of one Exterior design item (LD-001), in one step that can be undone. Two items of one kind, such as two terrains or gardens, are both kept. To change: the split into separate items becomes a join.
  Status: change
  Source: existing app/src/migrate/landSplit.test.ts, issue #270, proposal, owner https://claude.ai/code/project/chan_01S86adQzN7gmme4HyAwyGTa?thread=cmsg_01S86adQzN7gmme4HyAwyGTaXmgLdGR6PSBfcsiqYT2rKy#cmsg_01S86adQzN7gmme4HyAwyGTaDDHjyWs5BETubCy6snyAWf

- LD-003 All parts of Exterior design show together on one canvas, with a tab for each part.
  Status: change
  Source: issue #271, owner https://claude.ai/code/project/chan_01S86adQzN7gmme4HyAwyGTa?thread=cmsg_01S86adQzN7gmme4HyAwyGTaXmgLdGR6PSBfcsiqYT2rKy#cmsg_01S86adQzN7gmme4HyAwyGTaDDHjyWs5BETubCy6snyAWf

- LD-004 A blank-walls workspace can be connected to a plot later. A floor plan drawn without a plot can be connected to a plot added later; the plot appears under the walls.
  Status: built
  Source: existing app/src/types/floorplan/editor/plot.test.ts, issue #272, owner https://claude.ai/code/project/chan_01S86adQzN7gmme4HyAwyGTa?thread=cmsg_01S86adQzN7gmme4HyAwyGTa5gw2cxmLP5B1SRsd4BCCzT#cmsg_01S86adQzN7gmme4HyAwyGTa5gw2cxmLP5B1SRsd4BCCzT

- LD-005 Several buildings on one plot. The plot of an Exterior design holds N building placements, each linked to its own Building item (#796).
  Status: new
  Source: issue #275, owner https://claude.ai/code/project/chan_01S86adQzN7gmme4HyAwyGTa?thread=cmsg_01S86adQzN7gmme4HyAwyGTaFC2UwC66efrb8bT1dLUhuX#cmsg_01S86adQzN7gmme4HyAwyGTaFC2UwC66efrb8bT1dLUhuX

##### Feature: Building placement and north

- LD-006 Place the building on the map by click. The "Place building" tool puts the footprint centre of the connected floor plan on the clicked map point.
  Status: built
  Source: existing app/src/types/site/placement.test.ts, issue #274

- LD-007 Without a stored bearing, the long axis of the house is aligned with the long axis of the parcel. To change: today the house follows the plan's north arrow instead.
  Status: change
  Source: existing app/src/types/site/placement.test.ts, issue #288, proposal

- LD-008 Move and rotate the placed building. With the building selected, the on-object toolbar offers Move, Rotate ±1°, and a typed rotation; rotation pivots on the footprint centre.
  Status: built
  Source: existing app/src/types/site/ui/chrome.test.tsx, issue #289

- LD-009 Place the building by a typed distance to a boundary. The user types the distance from a chosen wall to a chosen plot side and the building moves to meet it.
  Status: new
  Source: issue #291, proposal

- LD-010 One project north shared by floor plan and plot. The floor plan's north arrow is the single project north; the site placement follows it, and turning the building on the plot writes the plan north.
  Status: built
  Source: existing app/src/types/site/north.test.ts, issue #292

- LD-011 The plot is drawn under the walls in the floor plan. A floor plan connected to Land draws plot surfaces, parcels, building lines and trees under the walls and snaps to them.
  Status: built
  Source: existing app/src/types/floorplan/editor/plot.test.ts, issue #293

- LD-012 One stored number says how high the building's 0.00 is above sea level; it is shown beside the rotation. Heights by the local plan and by the building rules start at different points and are shown as two values with their names. To change: a house without a level is placed on the terrain and never at 100 m (fault LA8).
  Status: change
  Source: existing app/src/types/site/ui/chrome.test.tsx, issue #294, R-157, R-158, R-188, R-189

##### Feature: Plot and parcels

- LD-013 Find a parcel by its full id. Typing a full parcel id (TERYT) fetches the boundary from the national registry (ULDK).
  Status: built
  Source: existing app/src/types/site/search.test.ts, issue #276

- LD-014 Find a parcel by precinct and number. Typing "obręb + numer" queries ULDK, and falls back to geocoding the place and picking the parcel at that point.
  Status: built
  Source: existing app/src/types/site/search.test.ts, issue #277

- LD-015 Find a parcel by address. An address is geocoded (UUG) and the parcel at that point is fetched; approximate hits are flagged.
  Status: built
  Source: existing app/src/types/site/search.test.ts, issue #278

- LD-016 When a search returns several parcels, each is listed with its id and area; the person picks their own, one or more. The others are not kept unless marked as neighbours. Finding the own plot again never turns it into a neighbour.
  Status: new
  Source: issue #279, proposal

- LD-017 The "Pick parcel" tool fetches the parcel under a clicked point of the map. To change: a parcel of several pieces is taken whole, or the app says which piece it left out (fault K17).
  Status: change
  Source: existing app/src/external/external.test.ts, issue #280, R-186

- LD-018 Draw a plot boundary by hand. The "Plot boundary" tool draws a parcel polygon on the canvas.
  Status: built
  Source: existing app/src/types/site/site.test.ts, issue #281

- LD-019 Make a plot by typed sides or as a rectangle. The "Plot by size" tool builds a parcel from typed side lengths (metres, decimal commas, optional direction) or a width × depth rectangle centred on the house.
  Status: built
  Source: existing app/src/types/site/manual.test.ts, issue #282

- LD-020 Warn about an implausibly large plot. A residential plot over 5 ha asks for confirmation when made, and a saved own parcel over 5 ha raises a site warning.
  Status: built
  Source: existing app/src/types/site/manual.test.ts, issue #283

- LD-021 Mark a parcel as own or neighbour. Each parcel has a role (own / neighbour) that the user can change.
  Status: built
  Source: existing app/src/types/site/commands.ts, issue #284

- LD-022 Every side of a parcel says what lies behind it: a neighbour's plot, a road or public square, or a forest; the checks use it. To change: forest, and buildings behind the side.
  Status: change
  Source: existing app/src/types/site/boundary.test.ts, issue #285, R-147, R-148

- LD-023 A parcel fetched again takes the place of the one with the same official id and keeps its role; two parcels from a file with one name are both kept. Removing a parcel removes the building lines that belong only to it.
  Status: built
  Source: existing app/src/types/site/site.test.ts, issue #286

- LD-024 A parcel boundary comes from a file the person has: GeoJSON, SHP, DXF or GML of a surveyor, or a PDF map extract traced to scale.
  Status: new
  Source: issue #287, R-186

- LD-025 The plot places the buildings of the workspace. House, garage and shed stay separate Building items; Exterior design refers to them and places each one. Walls are never copied.
  Status: new
  Source: issue #795, owner https://claude.ai/code/project/chan_01S86adQzN7gmme4HyAwyGTa?thread=cmsg_01S86adQzN7gmme4HyAwyGTaFC2UwC66efrb8bT1dLUhuX#cmsg_01S86adQzN7gmme4HyAwyGTaFC2UwC66efrb8bT1dLUhuX

##### Feature: Plot rules and checks

- LD-026 Distances are measured level and shortest from each wall to each side of the plot, both ways, and shown live. To change: holes and notches of a plot count, several own plots that touch are one, and each building on a plot has its own outline (faults LA6, LA9, LA10).
  Status: change
  Source: existing app/src/types/site/boundary.test.ts, issue #290, R-144, R-186

- LD-027 Setback (building) lines on selected plot sides. A setback line offsets chosen edges of a parcel by a distance; non-convex parcels keep their notch.
  Status: built
  Source: existing app/src/types/site/site.test.ts, issue #295

- LD-028 Local plan notes on the plot. The user records local-plan (MPZP) provisions as titled text with attributes, and reads place info from a WMS feature-info click.
  Status: built
  Source: existing app/src/types/site/commands.ts, issue #296

- LD-033 Technical plot details hidden in Basic. Properties show plain labels in Basic; CRS, x-axis bearing and height datum appear only in Pro.
  Status: built
  Source: existing app/src/types/site/ui/chrome.test.tsx, issue #301

- LD-034 Site plan drawing for sheets at 1:500. The plot publishes a site plan drawing with the plot, the hatched house and one distance per boundary, north-up.
  Status: built
  Source: existing app/src/types/site/drawing.test.ts, issue #302

- LD-035 Site plan drawing shows levels and a legend. The site plan drawing adds spot levels (terrain and ±0.00) and a legend of surfaces.
  Status: new
  Source: issue #304, proposal

##### Feature: Terrain

- LD-036 Terrain heights from the national elevation model. "Terrain heights" fetches a height grid for the plot area plus margin from the GUGiK NMT service within the request budget.
  Status: built
  Source: existing app/src/types/site/plan.test.ts, issue #303

- LD-037 GeoTIFF, ASC and XYZ files become the terrain, moved between Polish grids when needed. A second file is added beside the first; replacing is a choice of its own, and the replaced one can be brought back. To change: the second file, and all three forms of compressed TIFF give right heights or the file is refused with the reason (fault K20).
  Status: change
  Source: existing app/src/types/site/plan.test.ts, issue #311, R-187, proposal

- LD-038 Contour lines from the terrain. The plan shows contour lines derived from the terrain grid.
  Status: built
  Source: existing app/src/types/site/plan.test.ts, issue #312

- LD-039 Terrain in 3D. The view bar switches between Plan and Terrain 3D; the 3D view drapes the terrain and frames the plot.
  Status: built
  Source: existing app/src/types/site/scene3d.test.ts, issue #313

- LD-040 Level areas (pads) with banks and cut/fill. "Level the ground" creates a flat pad that banks to existing ground at a slope and reports cut and fill volumes.
  Status: built
  Source: existing app/src/types/site/pads.test.ts, issue #314

- LD-041 Edit terrain with spot heights and break lines. The user adds, moves and deletes spot heights and draws break lines; the terrain grid is recomputed from them.
  Status: new
  Source: issue #315, proposal

- LD-042 Height points measured by a surveyor, from a file or typed, give the terrain.
  Status: new
  Source: issue #316, proposal

- LD-043 A drawn path or drive takes its heights from the terrain and shows its slope. No verdict is given until a source for a limit is found.
  Status: new
  Source: issue #318, proposal

##### Feature: Map and base layers

- LD-044 Exterior design holds base map layers (OSM, the orthophoto of Geoportal, Google 3D tiles as a live view) with visibility, opacity, title and the credit of the source. Each map file adds its own objects and images beside the earlier ones. To change: a layer that is refused is named with the reason (fault LA14).
  Status: change
  Source: existing app/src/types/site/site.test.ts, issue #305, R-184

- LD-045 Map images are stored in a project only from open sources (Geoportal, OSM); Google is a live view only. To change: the app says that downloaded maps cannot be the base of the permit drawing.
  Status: change
  Source: existing app/src/external/external.test.ts, issue #306, R-161, R-183, R-185

- LD-046 Map georeferences a hand-drawn plot. A plot drawn by hand on a raw canvas can be pinned to the map by matching points, so it gets a real position.
  Status: new
  Source: issue #307, proposal

- LD-047 Base map switcher. One control switches the visible base map between the available layers.
  Status: new
  Source: issue #308, proposal

- LD-048 From a point on the map a link opens Google Street View at that place in a new tab. Nothing is stored.
  Status: new
  Source: issue #309, R-185

- LD-049 Go to my location. "My location" centres the map on the device position.
  Status: built
  Source: existing app/src/types/site/ui/chrome.ts, issue #310

##### Feature: Garden

- LD-050 Paved areas (driveway, path, terrace) and green areas (lawn, planting bed) are drawn as outlines. To change: with two plots an area belongs to the plot it lies on (fault LA12).
  Status: change
  Source: existing app/src/types/site/garden.test.ts, issue #317, proposal

- LD-051 Draw fences and trees. Fences are drawn as lines and trees as points in the Garden.
  Status: built
  Source: existing app/src/types/site/garden.test.ts, issue #324

- LD-052 Change a garden surface's kind. A surface can switch kind within the same geometry (lawn → terrace) but not across geometry (lawn → fence).
  Status: built
  Source: existing app/src/types/site/garden.test.ts, issue #325

- LD-053 Trees, shrubs and hedges are placed from a short list of the app's own with common garden plants: grown size, light and season, each fact with its source.
  Status: new
  Source: issue #326, proposal

- LD-054 Plant schedule as a spreadsheet. All plants are listed in an editable table (species, count, size) that edits the garden.
  Status: new
  Source: issue #327, proposal

- LD-056 Paved surfaces with material and edging. Driveways, terraces and paths carry a surface material and an edging, counted in quantities.
  Status: new
  Source: issue #329, proposal

- LD-057 Decks and terraces with level, steps and balustrade. A terrace has a level relative to ±0.00, optional steps down to the ground and a balustrade.
  Status: new
  Source: issue #330, proposal

- LD-058 Fences and gates with type, height and posts. A fence has a type, height and post spacing, and gates can be inserted into it.
  Status: new
  Source: issue #331, proposal

- LD-059 Pools and ponds. Pools and ponds with shape, depth and coping.
  Status: new
  Source: issue #332, proposal

- LD-060 Pergola, carport, shed and raised beds are placed as objects with size. Whether one counts as built area is "could not be judged" (LD-032) until the legal definition has been read.
  Status: new
  Source: issue #333, proposal

- LD-061 Outdoor lighting points and circuits. Garden light points and circuits, like the interior lighting item.
  Status: new
  Source: issue #334, proposal

- LD-062 Irrigation zones. Irrigation zones with sprinklers and drip lines.
  Status: new
  Source: issue #335, proposal

- LD-063 Garden growth preview by season and year. Preview the garden by season and after 1, 5 and 10 years.
  Status: new
  Source: issue #336, proposal

##### Feature: Surroundings

- LD-064 "Neighbouring buildings" brings buildings from OpenStreetMap with heights from their storeys and shows them on the terrain. Fetching again keeps heights typed by hand. To change: a building whose outline comes in several pieces gets its true outline (fault K18).
  Status: change
  Source: existing app/src/external/external.test.ts, issue #319, proposal

- LD-065 The height of a neighbouring building or tree can be typed or cleared, and stays when neighbours are fetched again.
  Status: built
  Source: existing app/src/types/site/commands.ts, issue #320

- LD-066 Neighbouring buildings, trees and utility lines are one part of Exterior design. To change: today they are an item of their own.
  Status: change
  Source: existing app/src/types/site/items.ts, issue #321, proposal, owner https://claude.ai/code/project/chan_01S86adQzN7gmme4HyAwyGTa?thread=cmsg_01S86adQzN7gmme4HyAwyGTaXmgLdGR6PSBfcsiqYT2rKy#cmsg_01S86adQzN7gmme4HyAwyGTaDDHjyWs5BETubCy6snyAWf

- LD-067 The surroundings have layers (buildings, trees, utility lines) that are shown and hidden one by one.
  Status: new
  Source: issue #322, proposal, owner https://claude.ai/code/project/chan_01S86adQzN7gmme4HyAwyGTa?thread=cmsg_01S86adQzN7gmme4HyAwyGTaADy4DPAwEZAyPbB643R7RL#cmsg_01S86adQzN7gmme4HyAwyGTaADy4DPAwEZAyPbB643R7RL

- LD-068 Utility lines (water, sewer, gas, power) near the plot are shown from the national register, where the service can be read from a browser; otherwise the app says so and the person draws them. Which of the two holds is tried in the design.
  Status: new
  Source: issue #323, proposal

##### Feature: Sun and shadow

- LD-069 The sun study computes the height and direction of the sun for a chosen date and local Polish time. To change: a plot without a place gets no answer instead of a guessed one. Without a plot the app asks once for the town and for where north is; the home keeps both. With a plot both come from the plot. Until they are known there is no sun picture, and the app says which of them is missing.
  Status: change
  Source: existing app/src/types/site/site.test.ts, issue #337, R-193, R-512

- LD-070 The Shadow switch draws the shadows of the house and the neighbours at the chosen time. To change: the roof casts a shadow too (fault LA11).
  Status: change
  Source: existing app/src/types/site/site.test.ts, issue #338, R-192

- LD-077 The 3D view of the house and of each room shows sunlight through the windows and the shadows it makes, for a day and an hour the person chooses. The longest day, the shortest day and 21 March are one tap away. Place and north follow LD-069. It says that it is a picture; whether a room gets the required hours is said by LD-075.
  Status: new
  Source: R-512, R-513, R-556, R-557, proposal

##### Feature: Land file exchange

- LD-071 "From file" imports KML/KMZ, GeoJSON, GeoTIFF/ASC/XYZ, DXF, GML and SHP into parcels, objects and terrain, always beside what is there. To change: a shape that cannot be read is named and not left out silently (faults K17, K19).
  Status: change
  Source: existing app/src/types/site/editor.tsx, issue #339, R-186

- LD-072 The site exports as KML/KMZ and as GeoJSON. To change: there is no GeoJSON export today.
  Status: change
  Source: existing app/src/types/site/plan.test.ts, issue #340, R-186

##### Feature: Local plan

- LD-073 The rules of the local plan or of a decision on building conditions are a part of Exterior design of their own, with their source and date. The app says which of the two applies to the plot, or that it is not known.
  Status: new
  Source: issue #794, R-155, R-160, R-182, owner https://claude.ai/code/project/chan_01S86adQzN7gmme4HyAwyGTa?thread=cmsg_01S86adQzN7gmme4HyAwyGTaXmgLdGR6PSBfcsiqYT2rKy#cmsg_01S86adQzN7gmme4HyAwyGTaDDHjyWs5BETubCy6snyAWf

#### Module: Building

##### Feature: Walls

- BL-001 Draw walls as a click chain with typed length and angle. The Wall tool draws a chain of walls; each segment takes a typed length and angle, and ends snap to wall faces.
  Status: built
  Source: existing app/src/types/floorplan/editor/editor.test.ts, issue #342

- BL-002 Typed wall ends are kept where typed. A typed length that stops short of or passes a wall is kept; it attaches only when it reaches the plaster face (or is a few centimetres short, closing the room).
  Status: built
  Source: existing app/src/types/floorplan/wall-drawing.test.ts, issue #343

- BL-003 Close a wall chain on its start. A click near the start, or a typed rectangle that returns to its start, closes the chain without a fifth wall.
  Status: built
  Source: existing app/src/types/floorplan/ux-plan.test.ts, issue #344

- BL-004 Default wall type by context. The first walls in an empty plan, and walls while the outline is open, are exterior; walls inside a closed outline are partitions.
  Status: built
  Source: existing app/src/types/floorplan/ux-plan.test.ts, issue #345

- BL-005 Refuse walls shorter than 50 mm. A wall under 50 mm (typed or clicked) is refused with a reason.
  Status: built
  Source: existing app/src/types/floorplan/ux-plan.test.ts, issue #346

- BL-006 Ortho lock (F8). F8 locks typed lengths and clicks to the nearest axis.
  Status: built
  Source: existing app/src/types/floorplan/ux-plan.test.ts, issue #347

- BL-007 Location line follows the drawing direction. The wall reference line (axis, core face, finish face) is placed relative to the drawing direction; exterior layers face outside.
  Status: built
  Source: existing app/src/types/floorplan/reference.test.ts, issue #348

- BL-008 Show which side the wall will be drawn on. While drawing, the preview shows the side the wall body will take relative to the line.
  Status: built
  Source: existing app/src/types/floorplan/drawing.test.ts, issue #349

- BL-009 Slanted (general) walls. Walls can run at any angle; a slanted wall drawn face to face keeps its direction and joins both walls.
  Status: built
  Source: existing app/src/types/floorplan/commands.test.ts, issue #350

- BL-010 Changing a wall length at an L corner or T joint moves and trims the neighbours, so the outline stays closed. To change: so does a typed move and a thinner plaster; no room drops to 0 m2 (issue #955), and a move that cannot be done says why (issue #986).
  Status: change
  Source: existing app/src/types/floorplan/joins.test.ts, R-196, R-197, issue #955, issue #986

- BL-011 Drag a wall end. Wall end handles move the end along the wall, snapping onto wall faces or the grid; leaving the axis makes a general wall.
  Status: built
  Source: existing app/src/types/floorplan/ux-plan.test.ts, issue #352

- BL-012 Move a wall by drag or typed distance. Dragging a wall commits one move on release, snapped to faces / 10 mm; a typed value replaces the drag.
  Status: built
  Source: existing app/src/types/floorplan/editor/editor.test.ts, issue #353

- BL-013 A wall can be split at a point. Every opening stays at its place in the building and belongs to the piece that holds it; a cut through an opening is refused with the reason (fault B1).
  Status: change
  Source: existing app/src/types/floorplan/commands.test.ts, issue #354, R-200, proposal

- BL-014 Deleting a wall removes its openings and the dimensions tied to it and frees the walls attached to it; the app says how many went, and one undo brings all back (fault B2).
  Status: change
  Source: existing app/src/types/floorplan/commands.test.ts, issue #355, R-21, R-199, proposal

- BL-015 Wall numbering stays put. Wall names (S1, S2…) do not change when a door is added to another wall.
  Status: built
  Source: existing app/src/types/floorplan/editor/roomsize.test.ts, issue #356

- BL-016 Interior walls meet the outer walls cleanly. A partition drawn to an exterior wall stops at its inner face, neither short nor through it, so rooms do not merge.
  Status: change
  Source: issue #357, proposal

- BL-017 Start a wall at typed X/Y coordinates. The first point of a wall can be typed as X/Y instead of clicked.
  Status: new
  Source: issue #358, proposal

- BL-018 Wall heights per wall. A wall's top follows the storey's clear height plus slab until set apart; an explicit top is kept.
  Status: built
  Source: existing app/src/types/floorplan/commands.test.ts, issue #359

- BL-019 Existing, new and demolish status on walls and openings. Walls and openings carry a status: existing, new or demolish, so renovation can be modelled.
  Status: new
  Source: issue #800

- BL-159 A wall is straight or one arc of a circle: it is drawn straight, then its middle is pulled or its radius typed. Length, area and volume follow the arc. IFC writes it as an arc, and so does DXF.
  Status: new
  Source: R-502, R-545, R-547, R-550, proposal

- BL-160 Every tool that meets a wall in an arc either works or refuses with the reason, and a script tries each of them before arcs are offered. Windows and doors sit flat in the arc and keep their width. Tiles are counted on the unrolled surface, with a note that large ones do not bend. Kitchen runs and built-ins refuse an arc. A roof that cannot follow it says so.
  Status: new
  Source: R-548, R-549, proposal

##### Feature: Wall types and layers

- BL-020 A wall is drawn with a wall type of the project or a ready-made one. To change: a ready-made type is taken into the project once on first use, not into each plan.
  Status: change
  Source: existing app/src/types/floorplan/walltypes-house.test.ts, issue #360, proposal

- BL-021 Switch a wall to another type. An existing wall switches type; changes to layers the new type does not have are dropped.
  Status: built
  Source: existing app/src/types/floorplan/walltypes-house.test.ts, issue #361

- BL-022 Change insulation thickness for one wall or for all walls of its type. The insulation field changes one wall, and offers "Use them for all N walls of this type".
  Status: built
  Source: existing app/src/types/floorplan/walltypes-house.test.ts, issue #362

- BL-023 Save a wall's build-up as a new wall type. "Save as a wall type" turns the selected wall's layers into a named type, in one undo step.
  Status: built
  Source: existing app/src/types/floorplan/editor/PropsPane.tsx, issue #363

- BL-024 A project keeps each wall type and opening type once, for all storeys; plans refer to it. A change of a type reaches every storey (issue #894), and a type in use cannot be removed without choosing another (fault PD5).
  Status: change
  Source: existing app/src/runtime/walltypes-shared.test.ts, issue #364, issue #894, R-5

- BL-025 Insulation grows outward when thickened. Thickening the insulation of an exterior wall moves its outer face, not the room face.
  Status: new
  Source: issue #365, proposal

- BL-026 Multi-wall selection edits layers, not only total thickness. With several walls selected, Properties shows the shared layers for editing.
  Status: new
  Source: issue #366, proposal

- BL-027 Wall type dropdown stays on screen. The wall type list opens within the window.
  Status: built
  Source: existing app/src/types/floorplan/editor/PropsPane.tsx, issue #367

- BL-028 Change the finish or another non-core layer of one wall side. Besides insulation, the finish, membrane or air gap on one side of a wall can have its own thickness.
  Status: built
  Source: existing app/src/kernel/__tests__/constraints.test.ts, issue #992

- PR-012 A wall type has layers with material and thickness; its thickness and U-value are computed.
  Status: built
  Source: existing app/src/types/library/library.test.ts, issue #569

- PR-013 The app offers common Polish wall, roof and floor build-ups with U-values. To change: today there are two wall types and one slab type without a U-value (fault PD6).
  Status: change
  Source: existing app/src/types/library/library.test.ts, issue #570, R-139

##### Feature: Doors and windows

- BL-029 The Door and Window tools place an opening on the hovered wall, centred on the cursor, or at a typed distance from the corner. To change: a door and a window on one wall never land on each other (fault S8).
  Status: change
  Source: existing app/src/types/floorplan/editor/editor.test.ts, issue #368, proposal

- BL-030 Typed door/window size in the tool. Typing a size in the tool sets the opening size and renames the armed preset to the size.
  Status: built
  Source: existing app/src/types/floorplan/commands.test.ts, issue #369

- BL-031 Opening tool fields behave like normal inputs. Size and distance fields replace their content when typed into, select the old value on click, and each value goes to its own field.
  Status: new
  Source: issue #370, proposal

- BL-032 Move an opening along its wall. Dragging an opening moves it along its host wall.
  Status: built
  Source: existing app/src/types/floorplan/editor/editor.test.ts, issue #371

- BL-033 Flip a door's swing. Flip changes the hinge or swing side; the plan and the interiors kit agree on the swing.
  Status: built
  Source: existing app/src/types/floorplan/commands.test.ts, issue #372

- BL-034 Hinged doors draw a leaf at the hinge and a quarter arc; sliding and garage doors have no swing. To change: a door is a garage door because it is one, not because it is 2200 mm wide or more (fault B3).
  Status: change
  Source: existing app/src/types/floorplan/doors.test.ts, issue #373, proposal

- BL-035 Door width field means the wall opening width. The door width field is labelled "Wall opening width" with a hint; default door is 80.
  Status: built
  Source: existing app/src/types/floorplan/doors.test.ts, issue #374

- BL-036 Library names of doors and size forms follow the current size. To change: a name the person typed stays, and the size shown is the real one (fault K8).
  Status: change
  Source: existing app/src/types/floorplan/doors.test.ts, issue #375, proposal

- BL-037 Door with sidelight, window sets and corner windows. Compound openings (door + sidelight, window sets, corner windows) are one element.
  Status: new
  Source: issue #376, proposal

- BL-038 Per-sash operation with symbols. Each sash has an operation (fixed, turn, tilt-turn, tilt, sliding, HS, PSK, folding) drawn in plan and elevation.
  Status: new
  Source: issue #377, proposal

- BL-039 Opening accessories (sills, shutters, blinds, guards). Internal/external sills, roller shutters, external blinds, insect screens and French-balcony guards attach to an opening.
  Status: new
  Source: issue #378, proposal

- BL-040 Garage door kinds. Garage doors are sectional, up-and-over, side-sliding or roller.
  Status: new
  Source: issue #379, proposal

- BL-041 Door details (threshold, EI rating, undercut). Doors carry threshold, fire rating, undercut/grille for ventilation and hardware side.
  Status: new
  Source: issue #380, proposal

- BL-042 Import an ordered window specification. A supplier window list (PDF/CSV) fills opening types with real sizes and U-values.
  Status: new
  Source: issue #381, proposal

##### Feature: Rooms

- BL-044 Rooms are derived by clicking inside closed walls. The Room tool seeds a room by clicking inside a closed loop; clicking inside an existing room selects it.
  Status: built
  Source: existing app/src/types/floorplan/editor/editor.test.ts, issue #383

- BL-045 Rooms follow wall edits in the same undo step. A partition across a room splits it; walls that do not split leave rooms alone.
  Status: built
  Source: existing app/src/types/floorplan/ux-plan.test.ts, issue #384

- BL-046 Add a room by inside size. "Add a room by size" builds a room of the typed inside size with walls around it.
  Status: built
  Source: existing app/src/types/floorplan/editor/roomsize.test.ts, issue #385

- BL-047 Room name, use and ventilation. Properties show Name, Room use, Area, Height; use and ventilation are set by pickers.
  Status: built
  Source: existing app/src/types/floorplan/commands.test.ts, issue #386

- BL-048 The name typed in the Room tool is used. A name typed while creating a room becomes the room's name.
  Status: new
  Source: issue #387, proposal

- BL-049 Rooms numbered per storey. Room numbers start per storey (L1 starts at 101).
  Status: built
  Source: existing app/src/types/floorplan/editor/roomsize.test.ts, issue #388

- BL-050 Room separator for open plans. A separator line splits an open space into rooms without a wall.
  Status: built
  Source: existing app/src/types/floorplan/commands.test.ts, issue #389

- BL-051 Move a room with its walls. Moving a room moves its walls; size and openings are kept; a wall shared with another room asks for both rooms.
  Status: built
  Source: existing app/src/types/floorplan/commands.test.ts, issue #390

- BL-052 Room quick fixes. Two rooms in one outline and a closed area without a room each offer a fix.
  Status: built
  Source: existing app/src/types/floorplan/problemfix.test.ts, issue #391

- BL-053 Room on-object actions. A selected room offers Rename · Clear height · Add window · Split; More ends with Delete.
  Status: built
  Source: existing app/src/types/floorplan/editor/chrome.test.tsx, issue #392

- BL-054 Room labels on the plan never overlap and wrap long names. Room tags show full when zoomed in, the id only or nothing when zoomed out; long names wrap or shrink. Known fault: issue #847.
  Status: change
  Source: existing app/src/types/floorplan/editor/editor.test.ts, issue #393, issue #847, proposal

- BL-055 A room has a hidden identity that never changes and is unique in the project; the number is only a label. To change: rooms with the same number on two storeys are never mixed up in any view, list or sheet (faults S6, I10).
  Status: change
  Source: existing app/src/types/floorplan/ux-plan.test.ts, issue #394, R-321

##### Feature: Storeys and heights

- BL-056 "Add a storey above" creates the next floor plan; it joins existing schedules and 3D models. To change: a second plan made with "Use in a new item" is a storey of its own and not the ground floor again (fault W7).
  Status: change
  Source: existing app/src/sdk/storeys.test.ts, issue #395, proposal

- BL-057 Storey name. Each storey has a name field shown in schedules and the switcher.
  Status: built
  Source: existing app/src/types/schedule/schedule.test.ts, issue #396

- BL-058 The outer walls, or chosen walls, of a storey are copied to the storey above with their place and type. A copied wall follows the wall below until it is moved or reshaped upstairs; windows, doors and a change of type upstairs keep the link and belong to the upper storey. When the wall below is deleted, the copy and its openings stay and stop following.
  Status: new
  Source: issue #397, owner https://claude.ai/code/project/chan_01S86adQzN7gmme4HyAwyGTa?thread=cmsg_01S86adQzN7gmme4HyAwyGTa1nSKuh5EtiMS5bw6Q3kQqv#cmsg_01S86adQzN7gmme4HyAwyGTaAAne3Z5wPHncY9Bq3mQZK6, owner https://claude.ai/code/project/chan_01S86adQzN7gmme4HyAwyGTa?thread=cmsg_01S86adQzN7gmme4HyAwyGTa1nSKuh5EtiMS5bw6Q3kQqv#cmsg_01S86adQzN7gmme4HyAwyGTaAfeoLi4QFBozWacPWqwuBm, owner https://claude.ai/code/project/chan_01S86adQzN7gmme4HyAwyGTa?thread=cmsg_01S86adQzN7gmme4HyAwyGTa1nSKuh5EtiMS5bw6Q3kQqv#cmsg_01S86adQzN7gmme4HyAwyGTaQBHgiyVC9NHwy23NrH7b72

- BL-059 Ghost of the storey below. The level below is drawn faint and not pickable.
  Status: built
  Source: existing app/src/types/floorplan/editor/editor.test.ts, issue #398

- BL-060 A room follows the height of its storey unless a person sets its own; replacing a measured height asks first.
  Status: built
  Source: existing app/src/types/model/scene/heights.test.ts, issue #399

- BL-061 Levels panel. One panel lists storey heights, slab thicknesses, finished floor levels and ±0.00 vs absolute height; edits propagate.
  Status: new
  Source: issue #400, proposal

- BL-062 Heights agree everywhere. Room height, level height and 3D height show the same value.
  Status: new
  Source: issue #401, proposal

- BL-063 Bulk edit by selection or type. Set a parameter for all selected elements or all of a type (e.g. all windows sill 0.90 m).
  Status: new
  Source: issue #402, proposal

- BL-064 Why this value. Every parameter can explain where its value comes from (default, measured, rule, linked).
  Status: new
  Source: issue #403, proposal

- BL-065 Walls have a base level and a top level. Every wall belongs to a base level and has a top level, so a gable wall or a double-height room spans two storeys.
  Status: new
  Source: issue #799

##### Feature: Dimensions and annotations

- BL-066 Driving dimensions. A wall-to-wall dimension can be stored and edited; editing it moves the lower-priority end (partition before structural).
  Status: built
  Source: existing app/src/types/floorplan/editor/editor.test.ts, issue #404

- BL-067 Associative annotation dimensions. A dimension bound to a wall face follows the face when the wall moves.
  Status: built
  Source: existing app/src/types/floorplan/editor/assocdim.test.ts, issue #405

- BL-068 Automatic exterior dimension chains. The plan drawing adds exterior chains (openings and overall), clear room dimensions, a north arrow and a scale bar.
  Status: built
  Source: existing app/src/types/floorplan/drawing.test.ts, issue #406

- BL-069 Text notes. Text and dimension annotations can be added on the plan.
  Status: built
  Source: existing app/src/types/floorplan/editor/editor.test.ts, issue #407

- BL-070 Leaders, hatches and symbols on the plan. Leaders, hatch areas and symbols can be added as annotations.
  Status: new
  Source: issue #408, proposal

- BL-071 Section line shown on the plan. Section and elevation marks are drawn on the plan and linked to their views.
  Status: new
  Source: issue #409, proposal

- BL-072 Drawing layers with show, hide and lock. Plan content is grouped in layers by category that can be hidden or locked.
  Status: new
  Source: issue #410, proposal

- BL-073 The plan drawing hatches walls by material, with a legend. Walls on the plan drawing are hatched by their material and the drawing has a legend of the hatches.
  Status: built
  Source: existing app/src/types/floorplan/drawing.test.ts, issue #993

- BL-074 The plan drawing tags openings and rooms. The plan drawing labels each opening with its size and each room with its number, name, area and level.
  Status: built
  Source: existing app/src/types/floorplan/drawing.test.ts, issue #994

##### Feature: Selection and transforms

- BL-075 Move, copy, rotate, mirror, array. Transform tools take typed values and emit one transform command.
  Status: built
  Source: existing app/src/types/floorplan/editor/editor.test.ts, issue #411

- BL-076 Band and shift selection. Shift-click adds; a band selects by window or crossing.
  Status: built
  Source: existing app/src/types/floorplan/editor/editor.test.ts, issue #412

- BL-077 Match properties. Copies type/thickness between walls and sizes between openings.
  Status: built
  Source: existing app/src/types/floorplan/editor/editor.test.ts, issue #413

- BL-078 Keyboard drawing with a crosshair. The keyboard crosshair starts at the view centre; Enter places points.
  Status: built
  Source: existing app/src/types/floorplan/editor/drafts.test.ts, issue #414

- BL-079 Ctrl+A selects all elements, not the page. Ctrl+A in the canvas selects all elements of the plan.
  Status: built
  Source: existing app/src/types/floorplan/editor/editor.test.ts, issue #415

- BL-080 On-object actions per selection. Walls, doors, windows and multi-selections get at most four on-object actions, each one undoable command.
  Status: built
  Source: existing app/src/types/floorplan/editor/chrome.test.tsx, issue #416

- BL-081 Contextual ribbon tab on selection. Selecting an element shows a contextual ribbon tab like Office, alongside the floating action buttons.
  Status: new
  Source: issue #417, proposal

- BL-082 Typed lengths accept expressions, units, decimal comma and relative values. A typed length can be a contractor expression. A signed value is relative to the current one.
  Status: built
  Source: existing app/src/kernel/__tests__/length.test.ts, issue #990

- BL-083 Changing a measured or ordered value asks first. A value marked as measured on site, or belonging to an ordered element, is not overwritten silently. The editor asks what the change means.
  Status: built
  Source: existing app/src/types/floorplan/floorplan.test.ts, issue #991

- BL-084 List and search the elements of the floor plan. The List pane groups rooms, windows, doors and walls with counts, and has a search.
  Status: built
  Source: existing app/src/types/floorplan/editor/chrome.test.tsx, issue #996

##### Feature: Drawing over an underlay

- BL-085 Trace walls over a PDF underlay. The Trace tool reads underlay line pairs, finds the other face at wall thickness, and emits one wall on the axis or face.
  Status: built
  Source: existing app/src/types/floorplan/editor/trace.test.ts, issue #418

- BL-086 Snap to underlay lines. Underlay line ends are snap points; snapping on 20,000 segments stays under 4 ms.
  Status: built
  Source: existing app/src/types/floorplan/editor/trace.test.ts, issue #419

- BL-087 When the scale of a picture below is set again, traced walls keep their sizes and the picture moves under them around one fixed point. When walls were traced from it, the app asks once "Scale the walls too?" (fault FI3).
  Status: change
  Source: existing app/src/types/floorplan/editor/rescale.test.ts, issue #420, R-431, proposal

- BL-088 Pan while tracing. The view can be panned while tracing without starting a selection box.
  Status: built
  Source: existing app/src/sdk/ui/CanvasView.tsx, issue #421

##### Feature: Roofs

- BL-089 Roof by shape name. A roof is picked as gable, hip, mono-pitch or flat; the ridge runs along the longer side by default.
  Status: built
  Source: existing app/src/types/model/editor/chrome.test.tsx, issue #422

- BL-090 Per-side roof slopes and overhangs. Each side (N/E/S/W) can have its own pitch and overhang; an edit never loses per-side data.
  Status: built
  Source: existing app/src/types/model/r2.test.ts, issue #423

- BL-091 A roof is made for each side of the real outline, with valleys for L and T shapes. A courtyard stays open.
  Status: change
  Source: issue #424, R-202

- BL-092 Flat roof with build-up and parapet. A flat roof keeps its build-up and parapet; on stepped thick walls the parapet falls back correctly.
  Status: built
  Source: existing app/src/types/model/roofshape.test.ts, issue #425

- BL-093 Roof windows. Roof windows (standard sizes) are added from a roof plane's Properties, cut the roof, show glass in 3D and count in the window schedule.
  Status: built
  Source: existing app/src/types/model/roofwindows.test.ts, issue #426

- BL-094 Sloped ceiling surfaces cut by roof windows. The interior sloped ceiling surface gets the roof window hole too.
  Status: new
  Source: issue #427, proposal

- BL-095 Dormers. Gable, shed and hipped dormers cut into a roof plane.
  Status: new
  Source: issue #428, proposal

- BL-096 Roof plan drawing. The roof plan draws the edges, slopes with fall arrows and pitches, and walls under the overhang dashed.
  Status: built
  Source: existing app/src/types/model/roofplan.test.ts, issue #429

- BL-097 Roof build-up types. Pitched roof types with full build-up (covering, battens, membrane, rafters, insulation, vapour control, lining).
  Status: new
  Source: issue #430, proposal

- BL-098 Gutters, downpipes and roof accessories. Gutters, downpipes and linear accessories (ridge, hip, valley, verge, flashings) are measured from roof geometry.
  Status: new
  Source: issue #431, proposal

- BL-099 Roofing covering layout. A roofing item lays out tiles, sheet or standing seam over the roof planes with quantities.
  Status: new
  Source: issue #432, proposal

- BL-100 A new house has no roof while its first storey is being drawn. When the walls of the first storey form a closed outline and the person puts the wall tool down, one short question offers flat, gable, hip or "Not now". A shape adds that roof in one undo step; "Not now" adds nothing, and the question does not come back for that house. A flat is not asked.
  Status: new
  Source: issue #433, owner https://claude.ai/code/project/chan_01S86adQzN7gmme4HyAwyGTa?thread=cmsg_01S86adQzN7gmme4HyAwyGTa79vMhQYX6zrs9oikDY3LQw#cmsg_01S86adQzN7gmme4HyAwyGTaPyqYA5vGwsawUjc2A88XB1, owner https://claude.ai/code/project/chan_01S86adQzN7gmme4HyAwyGTa?thread=cmsg_01S86adQzN7gmme4HyAwyGTa1nSKuh5EtiMS5bw6Q3kQqv#cmsg_01S86adQzN7gmme4HyAwyGTaCjoGuzV5YMRaSVEXedfDJe, owner https://claude.ai/code/project/chan_01S86adQzN7gmme4HyAwyGTa?thread=cmsg_01S86adQzN7gmme4HyAwyGTa2HZr3QTFTPZdzu6Q8JUFWg#cmsg_01S86adQzN7gmme4HyAwyGTa2HZr3QTFTPZdzu6Q8JUFWg

- BL-101 Canopies and porch roofs. A canopy or porch roof with posts at an entrance.
  Status: new
  Source: issue #434, proposal

##### Feature: Stairs

- BL-102 The stair tool makes straight, L and U stairs with risers of at most 180 mm. To change: an L stair has a landing or winders (fault K2).
  Status: change
  Source: existing app/src/types/model/scene/tools.test.ts, issue #435, R-133, R-134

- BL-103 Stairs drawn on the floor plan. The floor plan reads stairs from the model and draws treads, the 1.00 m cut, walking line and arrow.
  Status: built
  Source: existing app/src/types/floorplan/stairs.test.ts, issue #436

- BL-104 The slab above a stair gets an opening. To change: a courtyard or stairwell in the outline is a hole and never filled (fault K9).
  Status: change
  Source: existing app/src/types/model/model.test.ts, issue #437, R-202

- BL-105 Winder stairs. Stairs with winders in a turn.
  Status: new
  Source: issue #438, proposal

- BL-161 Besides straight and winder stairs (BL-102, BL-105) a person makes curved and spiral stairs. The tread width is checked by the rule of the project where the rule measures it, and "could not be judged" is said where a fact is missing.
  Status: new
  Source: R-134, R-503, R-546, proposal

##### Feature: Structure and other elements

- BL-107 Free sides of a stair get a railing by themselves, 0.90 m high above the nosing line; a railing drawn along a path (balcony, terrace, gallery) starts at 1.10 m, with bars, glass or panels. The height of each railing can be changed. To change: the height on a stair is fixed today.
  Status: change
  Source: existing app/src/types/model/railings.test.ts, issue #440, owner https://claude.ai/code/project/chan_01S86adQzN7gmme4HyAwyGTa?thread=cmsg_01S86adQzN7gmme4HyAwyGTa1nSKuh5EtiMS5bw6Q3kQqv#cmsg_01S86adQzN7gmme4HyAwyGTa3p3LCoYimiJ2oupbNL4aa9

- BL-108 Posts and columns. Square or round posts with size and material, up to the wall top or a given height.
  Status: built
  Source: existing app/src/types/model/posts.test.ts, issue #441

- BL-109 Slabs from room outlines. A slab reads its outline from a floor plan room (a reference, not a copy); auto slabs add the slab above the top storey.
  Status: built
  Source: existing app/src/types/model/model.test.ts, issue #442

- BL-110 Beams. Beams with section size and material.
  Status: new
  Source: issue #443, proposal

- BL-111 Lintels and ring beams generated. Lintels per opening and ring beams at slab/roof level are generated with a schedule.
  Status: new
  Source: issue #444, proposal

- BL-112 Foundations and floor on ground. Strip footings under load-bearing walls and a ground slab with build-up.
  Status: new
  Source: issue #445, proposal

- BL-113 Chimneys and flues. Chimneys and flues through all levels and the roof.
  Status: new
  Source: issue #446, proposal

- BL-114 Structural slab types. Monolithic, beam-and-block, prefab and timber joist slabs with layers.
  Status: new
  Source: issue #447, proposal

- BL-115 Balconies and terraces on slabs. Projecting slabs with thermal break, slope and drainage.
  Status: new
  Source: issue #448, proposal

- BL-116 Suspended ceilings and bulkheads. Per-room lowered ceilings with drop height reduce clear height.
  Status: new
  Source: issue #449, proposal

- BL-117 Plumbing walls and boxing. Pre-wall frames, boxing and access panels in bathrooms. Boxing is an own shape (BL-158) and not a second tool.
  Status: new
  Source: issue #450, proposal

- BL-158 A person draws an outline and pulls it to a height, or types it, at a height above the floor, with a material for its faces. At the start they say whether it is part of the house (platform, half wall, boxing) or furniture; that decides whether Building or Project products owns it, and it can be changed later without drawing it again. Its volume and the area of its faces show at the shape itself, and are counted like others once there is the one count (AN-044); until then the estimate names it as not counted. Nothing can be rounded, turned on an axis or cut out of it.
  Status: new
  Source: R-551, proposal

##### Feature: 3D model view

- BL-119 The model shows walls cut at openings, glass, floors, slabs, roofs and stairs. To change: furniture and fittings placed in rooms show there too and can be hidden (issue #887).
  Status: change
  Source: existing app/src/types/model/scratch-plan.test.ts, issue #887, proposal

- BL-120 Orbit, pan, zoom and view cube. The 3D camera orbits, pans and zooms; a view cube jumps to 26 directions; reduced motion is instant.
  Status: built
  Source: existing app/src/types/model/scene/tools.test.ts, issue #452

- BL-121 A saved view is a scene: it keeps the camera, storey, cut, hidden parts, sun and the scenario or variant it shows, and no copy of the house. New walls appear in it, and a hidden part that is gone does no harm. It changes only by "update scene". When its variant was deleted it shows the chosen one and says so. To change: today sun and variant are missing, and views saved today open as scenes.
  Status: change
  Source: existing app/src/types/model/r2.test.ts, issue #453, R-501, R-552, R-553, proposal

- BL-122 Edit elements from 3D. Selecting a wall, opening or room in 3D offers its actions; edits route to the owning floor plan.
  Status: built
  Source: existing app/src/types/model/scene/tools.test.ts, issue #454

- BL-124 A first-person camera at a height of 1.6 m walks through the house and does not pass through walls.
  Status: new
  Source: issue #456, proposal, owner https://claude.ai/code/project/chan_01S86adQzN7gmme4HyAwyGTa?thread=cmsg_01S86adQzN7gmme4HyAwyGTa2HZr3QTFTPZdzu6Q8JUFWg#cmsg_01S86adQzN7gmme4HyAwyGTa2HZr3QTFTPZdzu6Q8JUFWg

- BL-125 Site context in the building 3D. The building 3D shows terrain (cut under the house), neighbours and a 3D tiles backdrop when Land is connected.
  Status: built
  Source: existing app/src/types/model/scene/site.test.ts, issue #457

- BL-126 Phones get a lighter 3D. A phone is detected and gets reduced quality; desktop and tablet keep full quality.
  Status: built
  Source: existing app/src/types/model/scene/tier.test.ts, issue #458

- BL-127 Room height labels in 3D never overlap. Height labels in the 3D view are thinned out so that they stay readable.
  Status: built
  Source: existing app/src/types/model/scene/labels.test.ts, issue #995

##### Feature: Construction stages

- BL-128 Stage tags on walls, wall layers and openings. Each wall, wall layer and opening carries a construction stage tag with a default by kind.
  Status: built
  Source: existing app/src/types/floorplan/commands.test.ts, issue #477

- BL-129 Stage of 3D model elements. Model scene nodes have their own stage, else the kind/category default.
  Status: built
  Source: existing app/src/types/model/editor/stage.test.ts, issue #478

- BL-130 Override the stage of slabs, roofs and stairs. Model-owned slabs, roofs and stairs get a stage override in Properties.
  Status: new
  Source: issue #479, proposal

##### Feature: Building and storeys

- BL-157 A person starts a house from a ready 3D model: a new building offers a few complete example houses, shown in 3D. The chosen one opens as ordinary walls, openings, rooms, storeys and roof that can all be changed, without a plot, and is a copy that leaves the example as it was.
  Status: new
  Source: owner https://claude.ai/code/project/chan_01S86adQzN7gmme4HyAwyGTa?thread=cmsg_01S86adQzN7gmme4HyAwyGTa5gw2cxmLP5B1SRsd4BCCzT#cmsg_01S86adQzN7gmme4HyAwyGTa5gw2cxmLP5B1SRsd4BCCzT, proposal

- BL-131 A workspace holds many buildings. Each has its own storeys, walls, openings and roof.
  Status: new
  Source: issue #796

- BL-132 Merge one building drawn in pieces. Pieces of one building drawn as separate one-room Buildings can be merged: place one against the other, walls that touch or overlap become one wall (the tool asks once about thickness and suggests an answer), rooms keep their identity, and the Rooms items merge. The old pieces are removed, with history kept so the merge can be undone. Walls are never copied.
  Status: new
  Source: issue #797

- BL-133 Building holds no rooms. The Building item is physical: walls, openings, levels and slabs, roof, stairs and structure. Rooms and spaces live in the Rooms item over it.
  Status: new
  Source: issue #798

- BL-156 A person joins a room made on its own to a house, also from another workspace: the room is placed against the house, doors are kept, walls that meet become one and sizes measured on site stay locked. The room and its things move and are kept once, in the house. The workspace it came from goes to the bin when nothing else is in it, and one undo brings everything back. Joining the same room twice is refused with the reason. Every kind of room can join, also one made from an example (fault S5, issues #891, #893, #896, #897).
  Status: new
  Source: R-198, R-211, R-212, issue #897, proposal

##### Feature: Rooms item

- BL-135 Each building has exactly one Rooms part with all its rooms; it is created and edited inside the Building and has no card of its own (issue #963). A room belongs to exactly one building.
  Status: new
  Source: issue #802, issue #963

- BL-136 A room is a point inside plus a level. A room is stored as a seed point and a level. Its boundary is recomputed from walls and room separators, so splitting a wall or an open plan keeps the room's identity.
  Status: new
  Source: issue #803

##### Feature: Spaces

- BL-137 A space is a named set of rooms in one building, for example "Ground floor" or "Wet rooms". A room can be in several spaces, also over storeys. Each element belongs to the item that placed it; when two items place things in the same room, a warning shows, not a block.
  Status: new
  Source: issue #804, R-203

- BL-138 Whole building and each room are built-in spaces. "Whole building" always exists as a space, and each room is automatically a one-room space. So every installation or interior target is a space, with one exception: utility connections target the plot in Exterior design (IN-014).
  Status: new
  Source: issue #805

- BL-139 Several named space sets per building. A building can hold several sets of spaces (space scenarios), for example two ways of zoning the same rooms.
  Status: new
  Source: issue #806

##### Feature: View modes

- BL-140 View mode switcher in Building, Installations and Interior. Building, Installations and Interior design items share one view mode switcher with Plan, Plan + wall, Unfolded room, Split 2D/3D, 3D and Dollhouse. Plan is the default. The chosen mode is kept per item.
  Status: built
  Source: existing issue-824, issue #824

- BL-141 Plan mode. Today's 2D floor plan with dimensions and rooms, as the default mode.
  Status: built
  Source: existing issue-825, issue #825

- BL-142 Plan + wall mode. The plan with one wall elevation beside it. The elevation shows the wall picked by clicking it on the plan, or by next and previous buttons that walk around the selected room.
  Status: built
  Source: existing issue-826, issue #826

- BL-143 Unfolded room mode. The selected room's plan in the middle with all its walls folded out around it, for tiling and kitchen work. Room-scoped only; never for the whole building.
  Status: built
  Source: existing issue-827, issue #827

- BL-144 Split 2D/3D mode. The plan and the 3D view side by side with the selection kept in sync. The 3D side runs at lower quality and draws only the current level.
  Status: built
  Source: existing issue-828, issue #828

- BL-145 3D mode. The full 3D model of the building with walls, openings and ceilings, plus the active item's layers.
  Status: built
  Source: existing issue-829, issue #829

- BL-146 Dollhouse mode. 3D with the roof and ceilings off, cut at one level, so the rooms can be seen from above at an angle. Meant for interior and installation work.
  Status: new
  Source: issue #830

- BL-147 View modes stay fast. Performance rules for view modes: the 2D modes (Plan, Plan + wall, Unfolded room) never load the 3D engine; the 3D engine is loaded lazily on first use of a 3D mode; Split runs 3D at lower quality with only the current level.
  Status: built
  Source: existing issue-831, issue #831

##### Feature: Flats

- BL-148 A person designs a single flat: its outline, walls, openings and rooms, without a plot, roof or stairs, and marks which walls are shared or structural and cannot be removed.
  Status: new
  Source: owner https://claude.ai/code/project/chan_01S86adQzN7gmme4HyAwyGTa?thread=cmsg_01S86adQzN7gmme4HyAwyGTaFSnwZypGLiPJetJ3trHLoV#cmsg_01S86adQzN7gmme4HyAwyGTaN9YzucMjC7wG1CFUQvi5Rw, proposal

##### Feature: Which building rules apply

- BL-151 Each project holds one choice of rule set for the whole house. A new project starts with the rules in force since 1 December 2026. The rules of 2002 can be chosen while the law allows it (until about 20 March 2028), and only once their whole text as it stood on 19 September 2026 has been compared. Changing the choice runs every check again and shows what changed.
  Status: new
  Source: issue #469, R-27, R-48, R-49, R-177, R-178, proposal

#### Module: Installations

##### Feature: Lighting and electrical

- IN-001 Points are placed from corners and heights; dragging a switch onto a light makes a switching link; circuits sum their load. To change: replacing a point that cannot be placed leaves the old one where it was (fault K14).
  Status: change
  Source: existing app/src/types/lighting/lighting.test.ts, issue #544, proposal

- IN-002 Pendants, tracks and LED strips. Pendants with cord length, tracks with spots, strips with length and W/m; counted in metres and pieces.
  Status: built
  Source: existing app/src/types/lighting/fixtures-lights.test.ts, issue #545

- IN-003 The electrical plan has symbols, dashed switching arcs, hollow requests and a legend. To change: wall lamps are not drawn as ceiling lights (fault I21).
  Status: change
  Source: existing app/src/types/lighting/lighting.test.ts, issue #546, proposal

- IN-004 Electrical scheme without walls. Board, circuits and points can exist without walls and be placed in a room later.
  Status: built
  Source: existing app/src/types/lighting/lighting.test.ts, issue #547

- IN-005 Single-line diagram. The electrical scheme draws a single-line diagram of board and circuits.
  Status: new
  Source: issue #548, proposal

- IN-021 A lamp, switch or socket is moved in 3D in the same way as furniture (IR-071). The change is stored in the installation it belongs to and shows in the plan at once.
  Status: new
  Source: R-494, proposal

##### Feature: Plumbing

- IN-006 Plumbing outlets from corners. Outlets are placed from named corners on the finished face; water/drain requests are resolved.
  Status: built
  Source: existing app/src/types/plumbing/plumbing.test.ts, issue #551

- IN-007 Plumbing and electrical sheets readable. Sheets for plumbing and electrics are at a readable scale without overlapping labels.
  Status: new
  Source: issue #552, proposal

##### Feature: Electrical

- IN-008 Electrical is its own item type. Electrical is a standalone item type with its own toolbox. It targets a space (a room, a set of rooms or the whole building) or starts blank, and is tagged with the developer stage by default.
  Status: new
  Source: issue #807

- IN-009 The Lighting item of today is offered and named Electrical; its points, switches, sockets and circuits stay. Light fittings are placed in Interior design on its points.
  Status: new
  Source: issue #968

##### Feature: Water and sewage

- IN-010 Water and sewage is its own item type. Water and sewage is a standalone item type with its own toolbox. It targets a space (a room, a set of rooms or the whole building) or starts blank, and is tagged with the developer stage by default.
  Status: new
  Source: issue #808

##### Feature: Heating

- IN-011 Heating is its own item type. Heating is a standalone item type with its own toolbox. It targets a space (a room, a set of rooms or the whole building) or starts blank, and is tagged with the developer stage by default.
  Status: new
  Source: issue #809

##### Feature: Ventilation

- IN-012 Ventilation (MVHR) is its own item type. Ventilation (MVHR) is a standalone item type with its own toolbox. It targets a space (a room, a set of rooms or the whole building) or starts blank, and is tagged with the developer stage by default.
  Status: new
  Source: issue #810

##### Feature: All installations

- IN-013 Each installation item owns its connection points (sockets, light points, water outlets, drains, radiators, air points). Interior design places fittings on them; the installation never depends on the interior.
  Status: new
  Source: issue #811, R-210

- IN-014 Connections to the grid, water main, sewer and gas are installation items aimed at the plot in Exterior design, the one exception to "every target is a space".
  Status: new
  Source: issue #812

- IN-019 A person plans points, routes and wishes; the app sizes no pipe, cable, protection or air flow and says at that place which licensed designer does. A number of sockets is offered as advice, never as a rule.
  Status: new
  Source: R-164, R-173, R-174, R-206

##### Feature: Designing the installations

- IN-016 In Heating a person places the heat source, manifold, radiators, underfloor loops for each room and pipe routes (no heat-loss sizing).
  Status: new
  Source: issue #809, proposal, owner https://claude.ai/code/project/chan_01S86adQzN7gmme4HyAwyGTa?thread=cmsg_01S86adQzN7gmme4HyAwyGTaVJtTgE9KCLPFJPDKh1ZfVQ#cmsg_01S86adQzN7gmme4HyAwyGTaNHFJFT3NviQrSFUqXmYHAL

- IN-017 In Ventilation a person places the unit, supply and extract points and ducts, gives airflow per room and sees the balance (no duct sizing).
  Status: new
  Source: issue #810, proposal

- IN-018 In Water and sewage a person places outlets and drains and draws the pipe routes between them and the connections.
  Status: new
  Source: proposal

#### Module: Interior

##### Feature: Room start

- IR-001 A room works without the house plan. A new room starts on its own blank floor; the first floor plan in a room workspace is the ground floor, not a storey.
  Status: built
  Source: existing app/src/shell/rooms/rooms.test.ts, issue #481

- IR-002 Room shape library. The start view offers shapes (rectangle, L, U, T, cut corner) for every room kind, walls lettered A, B, C.
  Status: built
  Source: existing app/src/shell/rooms/rooms.test.ts, issue #482

- IR-003 Wall table (length, angle, height, thickness per wall). Editing a wall length or angle makes the shape Custom; the last wall closes the room; height and thickness go to the floor plan walls.
  Status: built
  Source: existing app/src/shell/rooms/walltable.test.ts, issue #483

- IR-004 Sizes of a room are typed in cells or edited as YAML text, read by wall letter. To change: sizes stay to the millimetre (fault S9).
  Status: change
  Source: existing app/src/shell/rooms/rooms.test.ts, issue #484, proposal

- IR-005 Use a room you already have. A room card can point at an existing room; it rewires the tool and bins the empty own floor plan. On a house room it draws no walls of its own.
  Status: built
  Source: existing app/src/shell/rooms/rooms.test.ts, issue #485

- IR-006 A traced outline (scaled by two points) or a RoomPlan scan becomes a room with doors and windows. A photo can be pinned to the room; it is not turned into one.
  Status: change
  Source: existing app/src/shell/rooms/fromsource.test.ts, issue #488, proposal

- IR-008 A description in Polish or English becomes a room draft on the device. What was refused is not added, words with Polish letters are read, and furniture never stands in front of the door (fault S7). AI runs only through the service's account and limits; a person's own AI keys are not used.
  Status: change
  Source: existing app/src/shell/rooms/brief.test.ts, issue #490, owner https://claude.ai/code/project/chan_01S86adQzN7gmme4HyAwyGTa?thread=cmsg_01S86adQzN7gmme4HyAwyGTaFSnwZypGLiPJetJ3trHLoV#cmsg_01S86adQzN7gmme4HyAwyGTaWwQ47y2CAznbKaWNhA9xBm

- IR-009 Inspiration rooms. Locked inspiration rooms can be started from; each has a buildable spec.
  Status: built
  Source: existing app/src/shell/rooms/inspirations.test.ts, issue #491

- IR-010 Save a room as an inspiration. The user saves a finished room as an inspiration to start from later.
  Status: new
  Source: issue #492, proposal

- IR-011 More rooms are added to a one-room workspace from cards, without drawing walls. All its rooms share one floor plan.
  Status: new
  Source: issue #493, proposal

- IR-012 The next step suggested in a workspace with only a room fits the room; it never suggests Exterior design or a house.
  Status: new
  Source: issue #495, proposal

##### Feature: Furniture placement

- IR-013 A dropped item snaps with its back to the wall, edge to edge or into a corner and belongs to that wall. To change: an item turned before is turned to the wall it is dragged to (fault I13).
  Status: change
  Source: existing app/src/types/furnishing/kit.test.ts, issue #496, R-324

- IR-014 Furniture stays inside the room. Free placement near a wall is pushed back inside; an item reaching into a wall gets "To consider".
  Status: built
  Source: existing app/src/types/furnishing/inside.test.ts, issue #497

- IR-015 An item on a wall keeps the wall itself and its distance and moves with it. To change: the wall is kept by identity and not by its label, so furniture never jumps to another wall (fault I15).
  Status: change
  Source: existing app/src/types/furnishing/furnishing.test.ts, issue #498, proposal

- IR-017 Built-ins, panels, shelves and tall units stretch to the free run of a wall; fixed items say why not. To change: after a swap from a product of fixed size to a generic item the generic size is used (fault I14).
  Status: change
  Source: existing app/src/types/furnishing/autofit.test.ts, issue #500, R-322

- IR-018 Furnish this room. One command places a standard set by room function on free walls, keeping doors and existing items clear.
  Status: built
  Source: existing app/src/types/furnishing/furnish.test.ts, issue #501

- IR-080 After "Furnish this room", or on a room furnished by hand, one command adds matching accessories (lamp, rug, curtains, plants, pictures) in the style of the room. They are generic things like the others: they keep doors and passages clear, can be changed, and one undo removes them all. They are named as not chosen, and enter the cost and the order list only when a real product takes their place.
  Status: new
  Source: R-496, proposal

- IR-019 The floor plan draws the furniture of its own rooms with names. To change: rooms are matched by identity, so none is missing on a second storey (fault I10).
  Status: change
  Source: existing app/src/types/floorplan/furniture.test.ts, issue #502, proposal

- IR-020 Real plan symbols instead of boxes. Furniture and fixtures show recognisable symbols on the plan and in elevations.
  Status: change
  Source: issue #503, proposal

- IR-021 Nudge furniture with keys. Arrow nudges move items without pushing them through walls.
  Status: built
  Source: existing app/src/types/furnishing/nudge.test.ts, issue #504

- IR-022 Furniture reachable from the floor plan. Floor plan Insert › Furniture / Kitchen units / Bathroom fixtures opens or creates the item for this plan.
  Status: built
  Source: existing app/src/types/floorplan/editor/chrome.ts, issue #505

- IR-023 Furniture 3D shapes from product names. Fixtures and furniture show as real shapes in 3D, recognised from catalogue names in English and Polish.
  Status: built
  Source: existing app/src/types/model/scene/furniture.test.ts, issue #506

- IR-024 Real 3D models (GLB) for products. A product with a GLB model shows that model in 3D.
  Status: new
  Source: issue #507, proposal

- IR-025 Wall-mounted generic items carry a mount flag. Generic wall items (wall cabinet, TV, picture) are marked as wall-mounted in the library.
  Status: new
  Source: issue #508, proposal

- IR-069 When the wall or room of a placed item is gone, the item stays in a visible list "without a place", with "choose a new wall" and "delete". Until then it is not ordered (fault I11).
  Status: new
  Source: R-317, R-318, R-319

- IR-071 In Edit, furniture is placed, moved along the floor or its wall, set to a height when it hangs, turned about the upright axis, swapped and deleted in the one 3D scene of the house. It is the same change as in the plan, with one undo. Every move also works by tapping the thing and then the place, or by typing. Nothing can be tilted. In View nothing moves.
  Status: new
  Source: R-494, R-529, R-530, R-591, proposal

- IR-072 While a thing is placed or moved, in the plan and in 3D, at most four distances on the floor show, each to the nearest wall or thing on that side, and the height for what hangs. They are not hidden by the finger. Typing one puts the thing there. Only its place is stored: when a wall moves later, the thing follows only if it stands against that wall (IR-015).
  Status: new
  Source: R-527, R-528, R-531, proposal

##### Feature: Built-in joinery

- IR-026 Built-in joinery fits the wall. A built-in (wardrobe, bookcase, TV wall, pantry) fills the free run between corners, doors and other items.
  Status: built
  Source: existing app/src/types/furnishing/builtin.test.ts, issue #509

- IR-027 Built-in sections (doors, drawers, open). A built-in is split into sections; free widths share what fixed ones leave.
  Status: built
  Source: existing app/src/types/furnishing/builtin.test.ts, issue #510

- IR-028 The height of a built-in to the ceiling follows the room; a plinth and two materials are counted. To change: under a sloped ceiling it follows the slope or says that it does not fit.
  Status: change
  Source: existing app/src/types/furnishing/builtin.test.ts, issue #511, proposal

##### Feature: Space blocks and real products

- IR-029 An object is a block of space; a real product is put into it with a size check and can be swapped. To change: replacing a product by a generic item takes off the product and its size (fault I14).
  Status: change
  Source: existing app/src/types/furnishing/blocks.test.ts, issue #512, R-322

- IR-030 Look switch - block, shape, product. Each item shows as block, generic shape or product in plan, elevation and 3D.
  Status: built
  Source: existing app/src/types/furnishing/blocks.test.ts, issue #513

##### Feature: Styles and prices

- IR-031 Style palettes. Six styles with palettes and price levels; 3D colours and Furnish this room follow the style.
  Status: built
  Source: existing app/src/types/furnishing/styles.test.ts, issue #514

- IR-032 The total of placed items lists them by category; items without a price are listed, not guessed. To change: it is the furniture part of the one count and one price (AN-044, AN-045), so it equals the order list (faults I18, I19).
  Status: change
  Source: existing app/src/types/furnishing/price.test.ts, issue #515, proposal

##### Feature: Kitchen

- IR-033 Kitchen runs with units and worktop. Units are laid along a wall in runs; the worktop is generated between tall units.
  Status: built
  Source: existing app/src/types/kitchen/kitchen.test.ts, issue #516

- IR-034 Kitchen front elevation. A front elevation drawing with dimension chains; units over the ceiling in red.
  Status: built
  Source: existing app/src/types/kitchen/kitchen.test.ts, issue #517

- IR-035 Kitchen legs snap to the corner; a blind corner unit and overlapping legs are reported. To change: overlapping wall units in a corner too (fault I17).
  Status: change
  Source: existing app/src/types/kitchen/corners.test.ts, issue #518, proposal

- IR-036 Corner units (blind corner, carousel). The catalogue offers corner units that fill the corner.
  Status: new
  Source: issue #519, proposal

- IR-037 A kitchen is priced by units, or by a rate for each metre and unit type plus worktop until products are chosen. To change: a chosen product replaces its rate, and both are never counted together.
  Status: change
  Source: existing app/src/types/kitchen/kitchen.test.ts, issue #520, R-359

- IR-038 Kitchen units in 3D. Kitchen units appear in the 3D view as shapes, like other furniture.
  Status: new
  Source: issue #521, proposal

- IR-039 Hood over the hob. A hood can be placed above the hob.
  Status: built
  Source: existing app/src/types/kitchen/round10.test.ts, issue #522

- IR-041 Kitchen order list scoped to the kitchen. The kitchen order list names the kitchen, not "whole house".
  Status: built
  Source: existing app/src/types/schedule/shopping.test.ts, issue #524

- IR-042 Kitchen run placement does not slide. A run starts where the user puts it; offset from the corner is visible and editable.
  Status: built
  Source: existing app/src/types/kitchen/corners.test.ts, issue #525

- IR-079 A person draws a line along the walls and gets up to three proposals for a kitchen or a wardrobe, made by rules and without AI. Two proposals differ at least in the place of the sink, the hob or the tall units, or for a wardrobe in its sections. They consist of ordinary units and built-ins that can be changed. The sink goes to the water and the hob to its connection; where these are not known the proposal says so. One that breaks a rule is not shown, and when none fits the app says which rule stopped it. Existing units are replaced only after a yes.
  Status: new
  Source: R-309, R-311, R-312, R-495, R-525, R-526, proposal

##### Feature: Bathroom

- IR-043 The bathroom template creates room sheet, tiles, fixtures, plumbing, lighting, 3D view and order list in one step, shown as one room. To change: it works when furniture is connected already, and a deleted part counts as missing (faults I5, I6).
  Status: change
  Source: existing app/src/types/bathroom/bathroom.test.ts, issue #526, proposal

- IR-045 Each room has a list of its fixtures, tiles and products. To change: it is a view of the one order list (AN-030), not a count of its own.
  Status: change
  Source: existing docs/dev/e2e/run.mjs, issue #528, proposal

- IR-046 Bathroom catalogue gaps. The catalogue has 120×120 tiles, walk-in screens, linear drains, double basins, rain showers.
  Status: new
  Source: issue #529, proposal

##### Feature: Finishes and tiles

- IR-047 A tile product put on a surface creates a band; pieces, cuts, packs, adhesive and grout are counted. To change: bands that overlap are refused or split, so no area counts twice; "tiles below, paint above" orders both, each for its own part (faults I1, I4); a gable wall counts its true shape, openings are left out of a zone with its own outline, and a tile put on a former laminate floor gets a joint (faults K13, I8).
  Status: change
  Source: existing app/src/types/cladding/behaviour.test.ts, issue #531, R-320, R-347, R-352, R-361

- IR-048 Optimise the tile start point. One command removes narrow cuts, preferring symmetric edge cuts.
  Status: built
  Source: existing app/src/types/cladding/behaviour.test.ts, issue #532

- IR-049 Finish options A/B. Finishes have options; Duplicate as B copies and activates B; each option has area and cost.
  Status: built
  Source: existing app/src/types/cladding/behaviour.test.ts, issue #533

- IR-050 Paint (litres, coats, primer), wallpaper, slats, boards, laminate, ceilings and floor build-ups are counted. To change: a new kind of finish drops the old product, each colour is a purchase of its own, carpet and wallpaper are counted by strips and rolls with a message when it is too little, skirting of the house is the sum of the rooms, and a new skirting product keeps the height that was typed (faults I2, I3, I7, K5, K22).
  Status: change
  Source: existing app/src/types/cladding/finishes.test.ts, issue #534, R-349, R-350, R-351

- IR-051 One command puts one product on every surface of a room. To change: it skips and names a surface the product is not made for. On a room that has finishes already, it works as a replacement (IR-073).
  Status: change
  Source: existing app/src/types/cladding/finishes.test.ts, issue #535, proposal

- IR-052 Fixtures drawn on tile sheets and joints near fixtures. Tiler sheets show fixtures against each surface and report fixture edges a few mm from a joint.
  Status: built
  Source: existing app/src/types/cladding/fixtures-on.test.ts, issue #536

- IR-053 Floor tiles on the floor plan. Floor tile pieces are drawn on the floor plan of their room. Known fault: issue #879.
  Status: change
  Source: existing app/src/types/floorplan/finishes.test.ts, issue #537, issue #879, proposal

- IR-054 Finishes list surfaces by room name. Surfaces are labelled with the room's name, not "Room 1 · Wall S1".
  Status: built
  Source: existing app/src/types/cladding/roomname.test.ts, issue #538

- IR-055 Set the floor finish from the room. Selecting a room offers its floor finish directly.
  Status: built
  Source: existing app/src/types/floorplan/editor/floorFinish.test.ts, issue #539

- IR-056 "Copy to similar surfaces" leaves every surface that already has a finish and says how many it left; "replace these too" is a second step. That step shows the same preview as IR-073.
  Status: new
  Source: issue #540, proposal

- IR-057 Tiles listed by name. Tile products are listed by name, not by code.
  Status: new
  Source: issue #541, proposal

- IR-058 Tiles visible in 3D. Tile bands render with joints visible in 3D. Known fault: issue #848.
  Status: change
  Source: existing app/src/types/model/r2.test.ts, issue #542, issue #848, proposal

- IR-059 Finishes show their texture (marble, wood, tile) in 3D instead of a flat colour.
  Status: new
  Source: issue #543, proposal

- IR-073 A tile or other finish is replaced by another on this surface, in this room or in the whole home. Before the person accepts, the app shows how cuts, packs and cost change, with the numbers of AN-044. Start point, direction, pattern and joints stay. A product of another size is laid out anew. A surface the new product is not made for is left as it is and named. One undo takes all back.
  Status: new
  Source: R-486, proposal

- IR-074 When the finish to be replaced is ordered or delivered, the app first warns and names the order, and only a whole surface can be replaced. The order keeps its line and its price, and what is now left over is shown as left over.
  Status: new
  Source: R-523, proposal

- IR-075 Decor tiles are laid as a strip, a frame, a frame with corner pieces or a checkerboard. A strip or frame keeps the size of its own product, and the tiles beside it are cut and counted. Without a corner piece one strip runs through and the other stops at it. A checkerboard asks for two products of the same size.
  Status: new
  Source: R-487, R-524, proposal

- IR-076 A layout is saved under a name and used on other walls. It keeps rules, not cut tiles: start point, direction, pattern, joints, strips by their height above the floor, frames by their distance from the edges. Each wall is laid out anew, and what does not fit is left out and named. Walls that share a layout change together until one is made different. Another house gets a copy.
  Status: new
  Source: R-488, proposal

- IR-077 Width and colour of joints are changed for one surface, a room or the whole home, with the preview of IR-073. The colour comes from a grout product, or is a plain colour until one is chosen. The amount of grout is worked out from the joints and stands once in the order list.
  Status: new
  Source: R-489, proposal

- IR-078 A person picks up the finish of one surface or thing and puts it on another surface, or on a part of furniture that takes a material. It takes the product or paint with its joints along, not the start point and not a colour read from the picture. A thing that takes no material refuses and says why.
  Status: new
  Source: R-493, proposal

##### Feature: Interior design

- IR-064 One Interior design item per room or space. Interior design is one item type with one shared tool. Each item targets one space (a room is a one-room space).
  Status: new
  Source: issue #813

- IR-065 Layers inside an interior design. An Interior design item has layers (furniture, wall coverings, fittings, equipment) that can be shown or hidden. Walls are referenced from the Building, never copied.
  Status: new
  Source: issue #814

- IR-066 A fitting (socket cover, tap, WC, lamp) is a product that sits on one connection point of an installation. A fitting without a point shows a warning and is not blocked.
  Status: new
  Source: issue #815

- IR-067 The gallery has one card "Interior design". On first open the item asks which room to design (a room of a building, or a blank floor) and its type. The tools for that type are inside, and the item is saved under the room's name. When a second design is made for the same room, the app says so and offers the first one (issue #900).
  Status: new
  Source: issue #961, issue #900

#### Module: Products

##### Feature: Catalogue and products

- PR-001 The Catalog publishes every product with an identity that stays. To change: the identity of a removed product is never given to another one (fault PD4), and a product in use cannot vanish: its copy stays in the project (fault PD5).
  Status: change
  Source: existing app/src/types/library/library.test.ts, issue #557, proposal

- PR-002 A new Catalog starts with generic finishes of every kind. A new library is seeded with generic finishes (paint, plaster, boards, panels, tiles) with indicative prices.
  Status: built
  Source: existing app/src/types/library/library.test.ts, issue #558

- PR-003 The Catalog page lists products, wall types and opening types grouped, with search by words and filters by group, size, supplier and price presence. To change: filters by colour (PR-031) and by collection, which is a field of its own.
  Status: change
  Source: existing app/src/shell/pages/catalog/model.test.ts, issue #559, R-491, proposal

- PR-004 Where a product is used. Each entry shows the items that use it, directly or through another item.
  Status: built
  Source: existing app/src/shell/pages/catalog/model.test.ts, issue #560

- PR-005 A product has a size, a 3D model and a plan symbol. A model that stands wrong or has a wrong size can be turned and scaled, and its size is compared with the typed one. To change: today the conversion of models is not used (fault PD7).
  Status: change
  Source: existing app/src/types/library/library.test.ts, issue #561, R-339, R-340, R-341

- PR-006 Catalogue hygiene checks. Tiles without actual size and products without a price are flagged.
  Status: built
  Source: existing app/src/types/library/library.test.ts, issue #562

- PR-007 An import lists new products, equal ones and those that differ. Existing products are not overwritten; overwriting is chosen for that import and is off at first. Copies used in a house never change by an import. "Load the basic catalog" keeps changed products, and clearing the catalog asks first.
  Status: change
  Source: existing app/src/types/library/library.test.ts, issue #563, R-329

- PR-008 Catalogue gaps reported by testers. The starter catalogue contains HS sliding doors, shower screens, rain showers, kitchen islands, 1000 mm units and side-by-side fridges.
  Status: new
  Source: issue #565, proposal

- PR-009 Own products show a name, not an internal link. Products created by the user show their name everywhere, never "renovation/catalog#new-product".
  Status: built
  Source: existing issue-566, issue #566

- PR-031 Products are found by thirteen named colours, each shown as a chip with its word: white, black, grey, beige, brown, red, orange, yellow, green, blue, violet, pink and multicoloured. The device works the colour out from the picture of the product. One near a border stands in both groups. A person can correct it, and the correction stays. The maker's own word for the colour is searched too.
  Status: new
  Source: R-491, R-538, R-539, R-540, proposal

- PR-033 A lamp keeps its lumen, kelvin and beam angle, typed from the box or the data sheet, and a light file of the maker (IES) can be added. Where a number is missing, pictures use 2700 K and an amount worked out from the watts, and say that these are assumed.
  Status: new
  Source: R-543, R-544, R-559, R-560, proposal

##### Feature: Prices

- PR-010 A price is stored with four facts: the amount, with or without VAT, for how much (piece, m2, pack) and the date, plus its source. The form asks for all four, and a price read from a Polish shop page counts as with VAT. The latest price counts everywhere (faults AL6, PD9, issue #903).
  Status: change
  Source: existing app/src/types/library/library.test.ts, issue #567, issue #903, R-330, R-331, R-332

- PR-011 A price typed in furniture is stored with the product. To change: it is stored with the product in Project products, with its four facts (PR-010), and not in the big catalogue.
  Status: change
  Source: existing app/src/types/library/commands.ts, issue #568, proposal

##### Feature: Adding products

- PR-014 Add from… dialog with six sources. Catalog › "Add from…" has six tabs - generic, open libraries, product link, BIM portal, upload, draw your own. Each entry carries source and licence.
  Status: built
  Source: existing app/src/types/library/sources/sources.test.ts, issue #571

- PR-015 Open libraries (Poly Haven, Art Institute of Chicago). Search CC0 textures and models and public-domain paintings with real sizes.
  Status: built
  Source: existing app/src/types/library/sources/sources.test.ts, issue #572

- PR-016 A shop page the person pastes is read, one page at a time, into a product with sizes and kind, and the person checks it. Shop photos are linked, never copied; no shop is searched through by the program.
  Status: change
  Source: issue #573, R-334, R-335, R-342

- PR-017 BIM portal products. Products from BIM portals are recognised; their files are kept in the project but not shared.
  Status: built
  Source: existing app/src/types/library/sources/sources.test.ts, issue #574

- PR-018 Name, maker, code and sizes are read from a PDF sheet, IFC properties or the name of a tile photo. To change: a tile with only a width asks for the height, and new pieces per pack give a new area per pack (fault PD8).
  Status: change
  Source: existing app/src/types/library/sources/sources.test.ts, issue #575, R-333

- PR-019 Draw your own product. Own sizes on a generic shape, options clamped where the shape has them. To change: a shape can also be an outline the person draws and pulls to a height (BL-158).
  Status: change
  Source: existing app/src/types/library/sources/sources.test.ts, issue #576, proposal

- PR-020 Full workspace export drops non-shareable files. The .myhouse.json export leaves out files whose licence forbids sharing, like the catalogue export does.
  Status: built
  Source: existing issue-577, issue #577

- PR-030 An own photo becomes a finish: the person marks the even part and types its real size. The device joins the edges, without AI, and shows the surface with several repeats before it is saved in Project products. For glazed or shiny things the app says that the maker's picture will look better. The photo goes into no shared catalogue.
  Status: new
  Source: R-492, R-536, R-537, proposal

##### Feature: External connectors

- PR-021 Feeds of shops and makers and the person's own price lists are imported from a file or an address, by the rules of PR-007.
  Status: new
  Source: issue #578, proposal

- PR-022 Products are searched and added from the free interface of Bimstore, if its terms and its products for Poland pass a check in the design.
  Status: new
  Source: issue #579, R-337

##### Feature: Products

- PR-025 A workspace keeps its products in one item called "Project products", so a project still works when the source disappears. A finish or product made in a room goes there too (issue #902).
  Status: new
  Source: issue #816, issue #902

- PR-026 Every product records how it got in. Each product is referenced (live link plus last good snapshot), copied (dated snapshot with source), uploaded (IFC, GLB, sheet, photo) or built (drawn by the user).
  Status: new
  Source: issue #817

- PR-027 Copy on use with an update check. By default a product is copied into the workspace when first used, and the app checks the source for updates and offers them.
  Status: new
  Source: issue #818

- PR-029 Two products are the same when maker and maker's number agree, or the barcode number; never by name alone or by a number the app made up. When only the names agree, the app asks and the person decides.
  Status: new
  Source: R-325, R-326, R-327, R-328

- PR-032 Equal copies of a built-in or an own shape share everything but their place and the way they face, as bought products do already. Before a change is accepted the app says how many copies it changes. "Make this one different" gives that copy a definition of its own, and it no longer follows the others.
  Status: new
  Source: R-499, R-500, R-541, R-542, proposal

##### Feature: Catalog

- PR-028 "Catalog" in the sidebar opens the one big catalogue of all products without asking for a workspace. From any product the person adds it to a workspace. It shows no basket and no checkout.
  Status: new
  Source: issue #965, proposal

#### Module: Analysis

##### Feature: Regulation checks

- AN-001 The use of a room is read from Polish and English names; a use set by a person wins. To change: a bedroom whose name also says wardrobe or storage stays a bedroom for the checks (fault K1).
  Status: change
  Source: existing app/src/engine/rules.test.ts, issue #459, proposal

- AN-002 Doors to rooms, kitchen, toilet and the main entrance are checked against the least clear width and height, with a "widen" fix. To change: the entrance door is the one that leads into the home, not any outer door on any storey (fault K4).
  Status: change
  Source: existing app/src/engine/rules.test.ts, issue #460, R-305

- AN-003 Garage gate at least 2.60 × 2.00 m. A garage without a gate, or with a narrow gate, is an error with a widen fix.
  Status: built
  Source: existing app/src/engine/rules.test.ts, issue #461

- AN-004 A bathroom, toilet or kitchen without a window or a ventilation mark gets a remark; setting the ventilation clears it. To change: the remark says that air flows need the designer.
  Status: change
  Source: existing app/src/engine/rules.test.ts, issue #462, R-166, R-167

- AN-005 In rooms where people stay long, windows measured inside the frame must be at least 1/8 of the floor. To change: by the rules of 2002 this holds for every room for people, by the present rules only for rooms for permanent stay.
  Status: change
  Source: existing app/src/engine/rules.test.ts, issue #463, R-23, R-308

- AN-006 Rooms where people stay need 2.5 m of clear height, a living room in the attic of a single-family house 2.2 m. To change: under a sloped ceiling the height is the average that the rule set of the project defines, with its limit of 1.9 m, and attic areas of any shape are right (fault K3).
  Status: change
  Source: existing app/src/engine/rules.test.ts, issue #464, R-22, R-135

- AN-007 Each remark says whether it is law or advice. A law remark names its paragraph and keeps a "verify" label until the text was compared; advice names its source and never looks like law.
  Status: change
  Source: existing app/src/engine/rules.test.ts, issue #465, R-311, R-313, proposal

- AN-008 Door checks in partitions and at junctions. Wide hinged doors in partitions and leaves hitting walls give "To consider"; garage doors across junctions are reported.
  Status: built
  Source: existing app/src/types/floorplan/doors.test.ts, issue #466

- AN-009 Garage door EI 30 (practice). The door between garage and house should be EI 30 self-closing (practice rule).
  Status: built
  Source: existing app/src/kernel/rules/pack.ts, issue #467

- AN-010 The checks are read from rule files, one atomic check for each rule id, so a rule set can be changed without changing the program.
  Status: new
  Source: issue #468, proposal

- AN-013 The U-value of an outer wall is computed from its layers; above 0.20 is "To fix"; an unknown layer gives "could not be judged", never a guessed value. To change: plasterboard has its own value (fault K7).
  Status: change
  Source: existing app/src/types/floorplan/walltypes-house.test.ts, issue #471, R-139

- AN-014 Roofs, floors on the ground, windows and doors get U-values checked against the rule set.
  Status: new
  Source: issue #472, R-139

- AN-015 Thermal bridges and airtightness. Linear thermal bridges at junctions and the airtightness layer continuity are marked.
  Status: new
  Source: issue #473, proposal

- AN-016 An energy estimate is shown with the words that it is not a certificate.
  Status: new
  Source: issue #474, proposal

- AN-017 The overview, the list of remarks and the badge of an item show the same number of remarks (issue #871).
  Status: new
  Source: issue #475, proposal

- AN-018 While the outline of a storey is not closed, remarks that need a finished plan wait, and one line says so. There is no timer and no switch.
  Status: new
  Source: issue #476, proposal

- BL-043 Bathroom door is not an entrance door. A 0.90 m door into a bathroom is not checked against entrance-door rules.
  Status: built
  Source: existing app/src/engine/rules.test.ts, issue #382

- BL-106 Stairs are checked against the values of the rule set for the building type: riser and tread (2h + s), winders, headroom and steps in one flight; outside stairs have their own.
  Status: new
  Source: issue #439, R-24, R-131, R-132, R-134

- BL-149 A flat is checked by the rules for a dwelling in a multi-family building (what it must hold, at least 25 m2, corridor 1.2 m), and a single-family house is never judged by them.
  Status: new
  Source: owner https://claude.ai/code/project/chan_01S86adQzN7gmme4HyAwyGTa?thread=cmsg_01S86adQzN7gmme4HyAwyGTaFSnwZypGLiPJetJ3trHLoV#cmsg_01S86adQzN7gmme4HyAwyGTaN9YzucMjC7wG1CFUQvi5Rw, R-138, R-307

- BL-152 Every remark about a rule names the regulation and paragraph it comes from, in the rule set of the project; each number was compared with the official text, and one that was not says so.
  Status: new
  Source: issue #470, R-27, R-48

- BL-153 In a single-family house a railing below 0.9 m gets a warning with the paragraph; from 0.9 m to below 1.1 m it gets advice that 1.1 m is safer; from 1.1 m nothing shows. A window sill below 0.85 m, measured from any platform built under the window, gets a warning. Each has the exceptions of its paragraph.
  Status: change
  Source: issue #999, R-25, R-26, R-47, R-306, owner https://claude.ai/code/project/chan_01S86adQzN7gmme4HyAwyGTa?thread=cmsg_01S86adQzN7gmme4HyAwyGTa1nSKuh5EtiMS5bw6Q3kQqv#cmsg_01S86adQzN7gmme4HyAwyGTaG82cewjozEJ3HcMncdBgQw

- BL-154 The program checks that a door leaf with its fittings, and finishes, do not reduce a required clear width; sizes are measured with the finishes on.
  Status: new
  Source: R-46, R-130

- BL-155 The program checks the usable width of flights and landings, measured between railings or from the finished wall, against the value for the building type.
  Status: new
  Source: R-24, proposal, R-133

- AN-042 A check has three answers: passed, a remark, or "could not be judged" with the fact that is missing. The third is listed on its own, is counted on the overview, and never counts as passed.
  Status: new
  Source: R-353, R-354

- AN-043 The height of bathrooms and toilets is checked: at least 2.5 m, or 2.2 m with mechanical exhaust. Between the two, with the ventilation not known, the answer is "could not be judged".
  Status: new
  Source: R-300

- AN-048 Existing parts that nobody touches are not judged by the rules for new work; the app says how many it left out. For furnishing an existing home without building work the remarks are "for information".
  Status: new
  Source: R-140, R-310

##### Feature: Schedules

- AN-019 Rooms are grouped by area class (main and auxiliary usable, service, circulation) with totals. To change: area under a slope counts in full from 2.2 m, half from 1.4 m and not below, and the app claims no Polish Norm that was not read.
  Status: change
  Source: existing app/src/types/schedule/joinery.test.ts, issue #604, R-30, R-379

- AN-020 Door and window schedule by type. Openings grouped into types with marks, symbol, size and count; the garage gate is not a door.
  Status: built
  Source: existing app/src/types/schedule/joinery.test.ts, issue #605

- AN-021 Schedules group by storey and room, sort, filter, and add calculated columns with a unit check. To change: a total of an average, minimum or maximum is that of all rows, two columns with similar names both stay, and a layout variant can be emptied (faults K6, AL9, AL10).
  Status: change
  Source: existing app/src/types/schedule/schedule.test.ts, issue #606, proposal

- AN-022 Schedules export as XLSX, offered first, and as CSV that opens in a Polish spreadsheet: semicolons, decimal commas, totals and groups. Text that starts with =, +, - or @ is made harmless (fault AL8).
  Status: change
  Source: existing app/src/types/schedule/schedule.test.ts, issue #607, R-355, R-356

- AN-023 Import edited schedule values back. Values edited in a spreadsheet are imported back into the model.
  Status: new
  Source: issue #608, proposal

- AN-024 Schedules never show raw ids. Kinds in English, level ids as names, room URNs as number and name.
  Status: built
  Source: existing app/src/types/schedule/schedule.test.ts, issue #609

- AN-025 Stage slicer on schedules. The construction stage slicer filters schedule rows and recomputes totals. Known fault: issue #884.
  Status: change
  Source: existing app/src/types/schedule/stage.test.ts, issue #610, issue #884, proposal

- AN-026 Roof line in schedules. Schedules can list roofs (area, pitch, build-up).
  Status: built
  Source: existing issue-611, issue #611

- AN-027 Schedule title follows its template. The schedule item title changes with the template it shows.
  Status: built
  Source: existing issue-612, issue #612

- AN-028 Subtotals at the top. An option to show totals above the rows.
  Status: built
  Source: existing issue-613, issue #613

- AN-029 A new schedule connects to the floor plans of the workspace. To change: a schedule of finishes reads all Finishes items, or names those it left out (fault AL11).
  Status: change
  Source: existing app/src/types/schedule/schedule.test.ts, issue #614, proposal

- AN-050 Each built-in has a parts list for a joiner: name, number, finished size, board and thickness, which edges are banded, and the direction of the grain, with a note to measure on site first. It holds no saw cut, no waste and no cutting plan. It comes from the built-in and cannot be typed over.
  Status: new
  Source: R-497, R-575, R-576, R-577, proposal

##### Feature: Shopping and order lists

- AN-030 The order list shows everything chosen, per room or for the whole home, with supplier, link, quantity, price and total. It is a view of the project products and no item of its own. To change: quantities and prices come from AN-044 and AN-045 only (faults AL1, AL2, I18).
  Status: change
  Source: existing app/src/types/schedule/shopping.test.ts, issue #615, issue #967, proposal

- AN-031 A track over two rooms is split by the place of each spot: a spot counts in the room it stands in.
  Status: new
  Source: issue #616, proposal

##### Feature: Cost estimate

- AN-032 The estimate is one item for a home: each line shows its quantity, unit price with the source (own price, else the chosen product, else the typical price) and VAT, with net, VAT and gross totals and CSV. To change: quantities and prices come from AN-044 and AN-045 only, own lines can be changed in every field, and a second line of one product is counted (faults AL3, AL4, AL5, AL12).
  Status: change
  Source: existing app/src/types/costs/costs.test.ts, issue #617, issue #903, R-359

- AN-033 Estimated cost on the workspace page. The workspace shows "Estimated cost" (gross) from the estimate.
  Status: built
  Source: existing app/src/types/costs/compute.ts, issue #618

- AN-034 Estimate pulls model quantities. Floor m² per room and door/window counts come into the estimate from the model.
  Status: built
  Source: existing app/src/types/costs/costs.test.ts, issue #619

- AN-035 Own lines linked to a quantity. An own labour line can be tied to a model quantity so it updates when the drawing changes.
  Status: built
  Source: existing app/src/types/costs/costs.test.ts, issue #620

- AN-036 Tiles, adhesive, grout and other packed goods are priced by whole packs with waste. To change: the packs are those of AN-044.
  Status: change
  Source: existing app/src/types/costs/costs.test.ts, issue #621, R-347, R-352

- AN-037 Each line can have its own VAT rate; rates are settings with a date. The app says that the lower rate depends on who does the work and on the size of the home, and promises none. To change: also for a line that comes from the model (issue #872).
  Status: change
  Source: existing app/src/types/costs/costs.test.ts, R-343, R-344, R-345, issue #872

- AN-038 A note names lines that repeat a product. To change: one product bought for two places is one purchase with two places, not a repeat.
  Status: change
  Source: existing app/src/types/costs/costs.test.ts, issue #623, proposal

- AN-039 Cost per construction stage. The Construction stages page shows cost per stage.
  Status: built
  Source: existing app/src/shell/stages/overview.test.ts, issue #624

- AN-040 Each line has a state (to buy, ordered, delivered), the shop, the date, the price paid and, if wanted, the batch and a photo or file of the receipt. Planned and paid stand side by side. For goods made to size the app says that they cannot simply be returned. There are no orders, payments, invoices or bank links.
  Status: new
  Source: issue #625, R-346, R-348, R-357

- AN-047 The estimate is complete before products are chosen: a typical price stands in, and a chosen product takes its place.
  Status: new
  Source: R-359

##### Feature: All analyses

- AN-041 Schedule, estimate, checks and order list read the derived data of the project through a filter (items, space, stage, status). They never read an item directly.
  Status: new
  Source: issue #819

##### Feature: Checks against the wishes

- ID-016 The checks also list where the design differs from the Brief, for example "4 bedrooms wanted, 3 drawn". These are advice, not law.
  Status: new
  Source: issue #791

##### Feature: Checks of the plot

- LD-029 A wall with windows or doors closer than 4 m to a neighbour's side is "To fix"; a wall without them needs 3 m; each window counts on its own; the worst place of each side is reported. No distance is asked towards a road or public square. To change: the check runs with the rule set of the project, because a wall that is not parallel to the boundary is judged differently.
  Status: change
  Source: existing app/src/types/site/boundary.test.ts, issue #297, R-66, R-67, R-147, R-179

- LD-030 A wall without openings may stand at 1.5 m or on the boundary when the local plan allows it, or on a small plot: by the present rules when no square of 16 x 16 m fits on it, by the rules of 2002 when it is at most 16 m wide. To change: both versions, each with its rule set.
  Status: change
  Source: existing app/src/types/site/boundary.test.ts, issue #298, R-146, R-180

- LD-031 "Move away" fix for a boundary remark. A boundary remark offers a "Move away" fix only when a simulated move clears the side without creating a new warning.
  Status: built
  Source: existing app/src/types/site/boundary.test.ts, issue #299

- LD-032 The plot balance shows built, paved and green shares of all own plots and compares them with the limits of the local plan. Each piece of ground counts once; planted roofs count half from 10 m2, pools not; a courtyard is not built area; with a decision on building conditions the share is counted over the area of the decision. A carport or shed stands on a line of its own, "could not be judged", with the result with and without it (fault LA7).
  Status: change
  Source: existing app/src/types/site/garden.test.ts, issue #300, R-154, R-155, R-156

- LD-055 A tree whose grown crown reaches the house or crosses the boundary gets a remark. It is advice, not law.
  Status: new
  Source: issue #328, proposal

- LD-074 The program checks 1.5 m from the boundary for eaves, cornices, balconies, canopies, terraces, ramps and outside stairs facing it, with the exceptions of the paragraph.
  Status: new
  Source: R-66, R-145

- LD-075 The program shows whether a living room gets the required 3 hours of sun and whether a neighbouring building shades its daylight. It uses the same place and north as the sun study (LD-069).
  Status: new
  Source: R-68, R-120

- LD-076 The program checks distances on the plot that need more than the house: to a neighbour's building and to a forest for fire, parking spaces, a well, a cesspit, and the width and opening side of gates.
  Status: new
  Source: R-148, R-149, R-150, R-151, R-153

##### Feature: Checks of installations

- IN-020 The program checks that lighting, sockets, bathroom sockets and kitchen appliance sockets of a dwelling have circuits of their own, and remarks a kitchen or bathroom fan beside a fire that takes its air from the room.
  Status: new
  Source: R-163, R-168

- IN-015 For a fireplace or a wood-burning room heater the program checks the room volume (4 m3 per kW, at least 30 m3), ventilation and air supply conditions.
  Status: new
  Source: R-74, R-118

##### Feature: Checks of rooms and furnishing

- IR-016 Items are checked for door swing, clash, clearance and ceiling height; a basin on a vanity is not a clash. To change: a doorway stays free whichever way its leaf opens, and things in front of a window, kitchen units in a door swing and a second basin on one vanity get a remark (faults I12, I16, issue #869).
  Status: change
  Source: existing app/src/types/furnishing/furnishing.test.ts, R-312, issue #869

- IR-040 The remark about a unit in front of a window leaves out base units below the sill.
  Status: built
  Source: existing app/src/types/kitchen/round10.test.ts, issue #523

- IR-044 The program checks the clear distance from a WC to things beside it and to walls, edge to edge, as advice with its source; overlap with a door swing is a remark. To change: today it measures from axis to axis.
  Status: change
  Source: existing app/src/types/bathroom/clearance.test.ts, issue #527, R-313, R-314

- IR-068 The program checks that a fully enclosed shower cabin is at least 1.5 m2 and 0.9 m wide, that doors of bathrooms and toilets open outwards, that a separate toilet is at least 0.9 m wide with 0.6 x 0.9 m free before the bowl, and the air opening in the door, each by the rule set of the project.
  Status: new
  Source: R-79, R-119, R-302, R-303, R-304

- IR-070 The program checks that the side of a gas cooker is at least 0.5 m from a window.
  Status: new
  Source: R-309

- AN-049 An own shape (BL-158) stands in the way in checks like a wall or a thing, and the height of a room is measured above a platform. Where a rule on areas does not speak of such a shape, the check says "could not be judged" (AN-042); until that answer exists, the shape itself says that its effect on areas is not judged.
  Status: new
  Source: R-353, R-354, proposal

##### Feature: One count and one price

- AN-044 What is bought is counted once, in one place, and the estimate, the order list, the schedules, the price total and the drawings show that number. One purchase is one product in one colour for the whole home: net need, then waste, then whole packs. Example: 10 m2 of a tile with 10 % waste in packs of 1.2 m2 is 11 m2 and 10 packs everywhere. Strips, cuts and litres explain the number and are never a second line. A room shows its share of the packs, and the shares add up to the whole (faults AL1, AL2, AL4, I18, W8).
  Status: new
  Source: R-347, R-349, R-350, R-351

- AN-045 The cost of a purchase is whole packs times the price of a pack, from the latest dated price, with VAT added only to a price without it. Example: 10 packs at 60 PLN with VAT cost 600 PLN in every list. A product without a price is listed as "no price", and a total with such lines says how many are missing (faults AL3, AL6, I19).
  Status: new
  Source: R-330, R-331, R-332

- AN-046 A test makes one home with tiles, wallpaper, two colours of paint, furniture, a kitchen and two estimates, and compares quantity and cost of every product in all lists and drawings: any difference fails.
  Status: new
  Source: proposal

#### Module: Documents

##### Feature: Sections and elevations

- DC-001 A section line cuts walls (hatched), slabs, foundations, terrain and the roof build-up, with level marks and a chain of heights. To change: stairs are drawn, footings under a basement lie at their depth, and a house with partition walls only has a section (faults DO4, DO5, DO12).
  Status: change
  Source: existing app/src/types/section/section.test.ts, issue #582, R-372

- DC-002 Four elevations from the model with openings, roof, plinth and marks for eaves and ridge, named by the project north. To change: openings of side walls do not show as strips, and materials and colours are written on them (fault DO3).
  Status: change
  Source: existing app/src/types/section/section.test.ts, issue #583, R-373

- DC-003 Section line snapping and flip. The section line snaps horizontal/vertical within 7° (Alt frees it); Flip mirrors the view direction.
  Status: built
  Source: existing app/src/types/section/section.test.ts, issue #584

- DC-004 View templates. View templates change categories, line weights and scale.
  Status: built
  Source: existing app/src/types/section/section.test.ts, issue #585

- DC-005 Roof shapes in sections and elevations. Hip, mono, gable and flat roofs are drawn correctly; a flat roof shows build-up and parapet.
  Status: built
  Source: existing app/src/types/section/roof.test.ts, issue #586

- DC-006 A second section item gets its own name. A new section item is named B-B, C-C…, not again A-A.
  Status: built
  Source: existing issue-587, issue #587

- DC-007 Stage slicer in sections and sheets. The construction stage slicer also filters sections, sheets and renders.
  Status: new
  Source: issue #588, proposal

##### Feature: Sheets and print

- DC-008 Add a drawing to the sheet on screen. Add drawing lists every drawing by name and places it on the current sheet (connect + place in one step).
  Status: built
  Source: existing app/src/types/sheet/editor/chrome.test.tsx, issue #589

- DC-009 Arrange places one drawing per sheet or a grid over as few sheets as needed. To change: each sheet has the title of its drawing, and a second copy of a drawing stays (fault DO1).
  Status: change
  Source: existing app/src/types/sheet/layout.test.ts, issue #590, proposal

- DC-010 The title block shows project, stage, title, scale, date, sheet number and author; it opens a form with address and client. To change: it has every field the permit rules ask for, and a title the person typed stays.
  Status: change
  Source: existing app/src/types/sheet/layout.test.ts, issue #591, R-369

- DC-011 The title block has a field for the designer's licence number.
  Status: new
  Source: issue #592, R-369

- DC-012 True scale and scale captions. Each viewport prints its true scale; elevations of a permit set stay at 1:100.
  Status: built
  Source: existing app/src/types/sheet/layout.test.ts, issue #593

- DC-013 Checks before print name views that do not fit and unusual scales, each with a fix. To change: also a drawing over a schedule, a letter the font lacks, and a wrong scale explained in plain words (fault DO8, issue #882).
  Status: change
  Source: existing app/src/types/sheet/editor/chrome.test.tsx, R-384, issue #882

- DC-014 Sheets export as a PDF of vectors true to scale; empty sheets are left out. To change: every Latin letter and the letters of other alphabets that people type are printed, or the app names the letter before printing (fault K16).
  Status: change
  Source: existing app/src/types/sheet/sheet.test.ts, issue #595, R-384

- DC-015 PDF file name from the project. The exported PDF is named after the workspace and revision, not "Sheets-rev-draft.pdf".
  Status: built
  Source: existing issue-596, issue #596

- DC-016 A change to a placed drawing after issue marks its sheets. To change: also a change to the sheet itself (fault DO10).
  Status: change
  Source: existing app/src/types/sheet/sheet.test.ts, issue #597, R-381

- DC-017 The sheets for the tiler are an overview, a page for each surface and the quantities, with cut numbers and the start tile. To change: they use the chosen option and the quantities of AN-044, and nothing is drawn past the sheet (faults DO6, K12).
  Status: change
  Source: existing app/src/types/sheet/sheet.test.ts, issue #598, proposal

- DC-018 Interior drawings on sheets. Electrical plan, plumber sheet and kitchen front render as viewports.
  Status: built
  Source: existing app/src/types/sheet/sheet.test.ts, issue #599

- DC-019 Printed schedules are never cut off, keep headings and subtotals and go on over pages. To change: a schedule on a sheet can be selected, moved and removed (fault DO7).
  Status: change
  Source: existing app/src/types/sheet/layout.test.ts, issue #600, proposal

- DC-020 A schedule added to a sheet lands on that sheet. Adding a schedule to the sheet on screen puts it there instead of on a new sheet.
  Status: built
  Source: existing issue-601, issue #601

- DC-021 A new drawing set starts with the template "Working" (nothing hidden, 1:100). The permit template is chosen on purpose.
  Status: change
  Source: existing app/src/types/sheet/model.ts, issue #602, R-363, proposal

- DC-022 Room number on sheets. Room sheets show the room number in the title.
  Status: built
  Source: existing issue-603, issue #603

- DC-023 Sheets for the tiler name a room by its number and name, for example "R07 Bathroom", in the title block and on every page.
  Status: built
  Source: existing issue-837, issue #837

- DC-038 There is one item "Drawing set". Sections, elevations, 3D views, room sheets and schedules are pages in it, not cards of their own.
  Status: new
  Source: issue #969, R-387, proposal

- DC-039 Every placed drawing or schedule has a status with a word: up to date, changed, source missing, or not known. A missing source is never silent (fault DO9).
  Status: new
  Source: R-381, R-382

- DC-040 An issued revision is closed: its PDF is kept as it was issued and can be opened again, and a later change starts a new revision. For a signed set the app says that a change needs a new signature (fault DO11).
  Status: new
  Source: R-378, R-383

- DC-042 A picture (photo, render, mood board) can be put on a sheet (fault DO13).
  Status: new
  Source: proposal

- DC-048 A view template gives 3D views, plans and wall views a hand-drawn look with clean, slightly uneven lines. It is drawn from the model and not laid over a picture. Written sizes stay exact and readable. It cannot be chosen for the permit set.
  Status: new
  Source: R-515, R-570, R-571, proposal

##### Feature: Renders and images

- DC-024 A render item keeps camera shots and gives an image. To change: the image is marked as old when the house changed, not only the camera (fault DO14).
  Status: change
  Source: existing app/src/types/render/render.test.ts, issue #626, R-381

- DC-025 An AI image is made from a view with the style and the person's words. AI runs only through the service's account and limits; a person's own AI keys are not used.
  Status: change
  Source: existing app/src/types/render/ai.test.ts, issue #627, owner https://claude.ai/code/project/chan_01S86adQzN7gmme4HyAwyGTa?thread=cmsg_01S86adQzN7gmme4HyAwyGTaFSnwZypGLiPJetJ3trHLoV#cmsg_01S86adQzN7gmme4HyAwyGTaWwQ47y2CAznbKaWNhA9xBm, owner https://claude.ai/code/project/chan_01S86adQzN7gmme4HyAwyGTa?thread=cmsg_01S86adQzN7gmme4HyAwyGTaFSnwZypGLiPJetJ3trHLoV#cmsg_01S86adQzN7gmme4HyAwyGTaPN1c7757Rn9KC6NubbxkBd

- DC-026 Depth control for AI renders. The AI render uses a depth map as well as edges.
  Status: new
  Source: issue #628, proposal

- DC-044 A room is shown in the evening, lit by its planned lamps with the colour and amount of their light (PR-033). Lamps are switched on and off by circuit. The picture is marked as a mood: whether a room is bright enough is said only by the estimate in lux beside it, which the lighting item makes today.
  Status: new
  Source: R-511, existing app/src/types/lighting/compute.ts, R-558, R-560, R-561, proposal

- DC-045 A realistic picture is made of exactly this design, by day or in the evening, on the person's own computer, tablet or phone, free and without a server. It grows better while it runs; the person can stop at any moment and keep it as it is. A device that is too weak says so before it starts and gives the ordinary picture. A kept picture shows on every device. It is marked as made from the model and not by AI, and as old when the house changed. On which devices it is good enough, and in what time, is measured by the trial in the design.
  Status: new
  Source: R-510, R-562, R-563, R-564, R-565, R-566, proposal

- DC-046 A picture all around is made like the realistic one, is looked at in the app and in a view-only link, and is saved in the common form (equirectangular) with its data.
  Status: new
  Source: R-514, R-567, R-568, proposal

- DC-047 A film runs along the scenes in their order in the ordinary 3D view and is saved as a video where the browser can do that. Elsewhere the scenes are played instead (DC-049), and the app says so. No realistic film is offered.
  Status: new
  Source: R-514, R-569, proposal

- DC-049 Scenes (BL-121) play in the order the person gives them, by a tap for the next one or by themselves with seconds that can be set, always with a pause; with reduced motion the camera jumps. They play in the app and in a view-only link when the owner adds them (WS-015), and show the house as it is now.
  Status: new
  Source: R-554, R-555, proposal

- DC-051 One piece of furniture, built-in or own shape is seen in its real size at its place through the camera of a phone or tablet. A whole furnished room is refused with the reason. When the device needs the file at a public address, the app says so first and puts it there only after a yes, for at most one hour. A device that cannot do it says so.
  Status: new
  Source: R-573, R-574, proposal

##### Feature: Exports

- DC-027 Sheets and views export to DXF at 1:1 with layers and the unit written into the file. DWG is not promised.
  Status: new
  Source: issue #629, R-385

- DC-028 The building exports as IFC 4 with storeys, walls, openings, slabs, spaces and codes.
  Status: new
  Source: issue #630, R-31, R-33, R-34

- DC-029 GLB / OBJ export of the 3D model. The 3D model exports as GLB and OBJ.
  Status: new
  Source: issue #631, proposal

- DC-030 Every file of an export carries its licence, files that may not be shared stay out and are named, and products used travel with it. Importing a bundle with several workspaces asks which ones to import.
  Status: new
  Source: issue #916, proposal

##### Feature: All documents

- DC-031 Documents read the semantic layer through a scope filter. Sections, 3D views, sheets and exports read the automatic semantic layer with a scope filter (items, space, stage). They never point at an item directly.
  Status: new
  Source: issue #820

##### Feature: Export

- DC-032 A workspace export carries the products placed in it with name and price, so the costs in the file match the estimate in the app.
  Status: new
  Source: issue #922, proposal

##### Feature: Permit design set

- DC-033 A person produces the floor plans, sections and elevations of a Polish architectural design at 1:100 or larger.
  Status: new
  Source: owner https://claude.ai/code/project/chan_01S86adQzN7gmme4HyAwyGTa?thread=cmsg_01S86adQzN7gmme4HyAwyGTaFSnwZypGLiPJetJ3trHLoV#cmsg_01S86adQzN7gmme4HyAwyGTaQaG6BHVXiBPGc3FLUPV3XJ, R-28, R-363

- DC-034 For alteration work the drawings show existing and designed parts so they can be told apart.
  Status: new
  Source: R-29, R-8, R-371

- DC-035 Usable areas in the permit set are calculated by the rule of the regulation on the scope of a building design.
  Status: new
  Source: R-30

- DC-036 Every sheet of the permit set has the title block and the numbering of the rules, and a list shows what is still missing for a complete set, the written part and the technical design included, with who makes it. A licensed designer prepares and signs the permit design; the program says so.
  Status: new
  Source: owner https://claude.ai/code/project/chan_01S86adQzN7gmme4HyAwyGTa?thread=cmsg_01S86adQzN7gmme4HyAwyGTaFSnwZypGLiPJetJ3trHLoV#cmsg_01S86adQzN7gmme4HyAwyGTaQaG6BHVXiBPGc3FLUPV3XJ, R-369, R-370, R-374, R-376, R-377

- DC-037 A person produces the plot development plan at the scale the rules ask, on the map of a surveyor that they load, with the points of its list that the project knows and a list of those that are missing.
  Status: new
  Source: owner https://claude.ai/code/project/chan_01S86adQzN7gmme4HyAwyGTa?thread=cmsg_01S86adQzN7gmme4HyAwyGTaFSnwZypGLiPJetJ3trHLoV#cmsg_01S86adQzN7gmme4HyAwyGTaQaG6BHVXiBPGc3FLUPV3XJ, R-161, R-162, R-368, R-375

- DC-041 The permit set is made as PDF files with vector drawings, each up to 150 MB, with the file names and page numbers the rules ask for, and a script checks the files before they are handed over.
  Status: new
  Source: R-363, R-364, R-366, R-376

- DC-043 Drawings use symbols that a legend explains, and no text says that a drawing follows a Polish Norm until that norm has been read.
  Status: new
  Source: R-367, R-379

##### Feature: Room sheets and wall views

- IR-060 The room sheet lists surfaces with corners, net areas, finishes and services, with a plan in cm and the walls unfolded. To change: it opens also when a paint has a colour (fault I9).
  Status: change
  Source: existing app/src/types/room/room.test.ts, issue #553, proposal

- IR-061 The unfolding draws furniture and built-ins on the walls with their heights. To change: in an L-shaped room no wall view lies over the floor, and dimensions and labels stand at their walls (faults K11, I21).
  Status: change
  Source: existing app/src/types/room/elevation.test.ts, issue #554, proposal

- IR-062 One action creates room sheets for every room that has none. To change: never a second one for a room (fault I20).
  Status: change
  Source: existing app/src/types/room/room.test.ts, issue #555, proposal

- IR-063 The room sheet has a finishes schedule, a floor finishes plan and a reflected ceiling plan. To change: wall lamps are not on the ceiling plan (fault I21).
  Status: change
  Source: existing app/src/types/room/room.test.ts, issue #556, proposal

- DC-050 One command makes the drawings of a room as pages in the Drawing set, chosen by who gets them: tiler (DC-017), electrician, kitchen maker, or everything with title page and contents. Only pages that have content are made, and the app names those it left out and why. A second run adds what is missing, never a second copy, and leaves what the person arranged.
  Status: new
  Source: R-516, R-572, proposal

#### Module: Files

##### Feature: Documents and photos

- FL-001 Files are stored with versions, tags and a kind. A file is a new version because the person says so, not because the name is the same; notes, tags and earlier versions stay. An item that uses a file keeps its version and offers the newer one. To change: today versions go by name, a new one does not reach the items, and a cost quote is connected to an estimate that never reads it (faults FI6, FI7, FI12).
  Status: change
  Source: existing app/src/types/documents/documents.test.ts, issue #669, R-429, R-430

- FL-002 A PDF or picture among the files becomes a layer to draw over, connected to just that file. To change: a picture keeps its proportions (fault FI2).
  Status: change
  Source: existing app/src/types/documents/documents.test.ts, issue #670, proposal

- FL-003 Place data is taken out of images before they are stored.
  Status: built
  Source: existing app/src/sdk/image-clean.test.ts, issue #671, R-439

- FL-004 Photos carry date, direction, pins and links to elements; the room under a pin is found. To change: a photo keeps its storey, and 201 photos at once are taken in portions, with any refusal said before they are stored (faults FI4, FI9).
  Status: change
  Source: existing app/src/types/photos/photos.test.ts, issue #672, proposal

- FL-005 Large photos and PDFs travel with the workspace between devices; the limit is told before the upload.
  Status: new
  Source: issue #673, R-437, R-438

- FL-015 There is one item "Files" for documents, plans to draw over, photos and measurements on site; a photo or plan is stored once, whatever it is used for.
  Status: new
  Source: issue #969, proposal

##### Feature: Measurements

- FL-006 Readings are added as "to verify"; approving makes them measured, with method, who and when. To change: a field can be emptied, a room name with a space is allowed, and a corrected value replaces the old one, which goes to history (faults FI8, FI11).
  Status: change
  Source: existing app/src/types/survey/survey.test.ts, issue #674, proposal

- FL-007 The phone guides measuring wall by wall with a keypad, drafts without a connection and one upload. To change: the storey is chosen first, every shape of room works corner by corner, and all storeys can be measured (fault FI10).
  Status: change
  Source: existing app/src/types/survey/capture/capture.test.ts, issue #675, R-432, R-434, R-435

- FL-008 Diagonals, sums, repeated readings and outliers are checked. To change: a room is judged only when its outline is complete; before that the answer is "could not be judged" (fault FI5).
  Status: change
  Source: existing app/src/types/survey/survey-r1.test.ts, issue #676, R-432, R-433

- FL-009 Map readings onto the plan. Readings are matched to plan sides and applied as one changeset with measured claims.
  Status: built
  Source: existing app/src/shell/mapping/replay.test.ts, issue #677

##### Feature: PDF and image underlays

- FL-010 Two points and a distance set the scale of a page; the declared and the measured scale are compared, and a second pair shows the error. To change: setting it again follows BL-087 (fault FI3).
  Status: change
  Source: existing app/src/types/underlay/underlay.test.ts, issue #678, R-431

- FL-011 Lock, crop, opacity, rotation. A calibrated page is locked; crop, opacity and rotation can be set.
  Status: built
  Source: existing app/src/types/underlay/underlay.test.ts, issue #679

- FL-012 PDF vector lines as a snap layer. PDF drawing lines are extracted, cleaned and published in mm for snapping and tracing.
  Status: built
  Source: existing app/src/types/underlay/vectors.test.ts, issue #680

- FL-013 Scale readout to check calibration. A readout shows the measured scale and the length of any picked line while tracing.
  Status: new
  Source: issue #681, proposal

- FL-014 DXF/DWG as underlay or walls. A DXF/DWG file is used as underlay or converted to walls.
  Status: new
  Source: issue #682, proposal

- FL-016 From a PDF with lines the device proposes walls, doors, windows and rooms, free and without AI. The person picks the page and the storey, types one known length, sees the proposal over the plan, corrects it and accepts it in one step, which one undo takes back. What was not recognised stays visible in the plan below. Nothing read from a plan counts as measured.
  Status: new
  Source: R-508, R-580, R-582, R-583, R-584, proposal

- FL-017 A scan or photo of a plan is traced by hand after its scale is set (FL-010). A proposal made by AI is paid use, goes through the same steps as FL-016, and opens only when a trial has shown that correcting it is quicker than tracing. No recognition model of our own is trained.
  Status: new
  Source: R-507, R-580, R-581, R-585, proposal

#### Module: Neighbourhood plan

##### Feature: Neighbourhood plan

- NB-001 The neighbourhood plan is a module of its own for the area around several plots. It is hidden until a person switches it on in the workspace, no other item and no step needs it, and switching it off hides it and keeps its content.
  Status: new
  Source: issue #341, owner https://claude.ai/code/project/chan_01S86adQzN7gmme4HyAwyGTa?thread=cmsg_01S86adQzN7gmme4HyAwyGTaPYL7AaHXrK47AEazyU98Rs#cmsg_01S86adQzN7gmme4HyAwyGTaPYL7AaHXrK47AEazyU98Rs, proposal

##### Feature: Area around the plots

- NB-002 The view of the module shows several plots and their buildings together, with the distances between them.
  Status: new
  Source: issue #341, proposal

### 3.3 Usability requirements
- QU-001 The interface meets WCAG 2.2 level AA, checked by script and by hand before a release. It is the project's aim; for a very small operator the law may not ask it.
  Status: change
  Source: R-103, R-104, R-442, R-457, existing docs/dev/a11y/audit.mjs
- QU-002 The whole interface is available in Polish and in English.
  Status: change
  Source: issue #719, R-105, R-456
- QU-003 A first-time user creates a room with a door and a window without outside help within 5 minutes.
  Status: new
  Source: proposal

- QU-005 Each job taken over from the rivals (table in 1.8) counts as done when a test user who does not know the product finishes it in the live product without help, on a computer, on a tablet and on a phone, and the result is right in the plan, in 3D and in the quantities, where the job shows there. One job is not for all three: the camera view (DC-051) is tried on a tablet and a phone. Neither the product nor its pages claim to be better than a named rival.
  Status: new
  Source: owner https://claude.ai/code/project/chan_01S86adQzN7gmme4HyAwyGTa?thread=cmsg_01S86adQzN7gmme4HyAwyGTaKrruN45WphuUZ7sbqLf1FD#cmsg_01S86adQzN7gmme4HyAwyGTaKrruN45WphuUZ7sbqLf1FD, proposal

- QU-004 Faults reported in the open issues of the existing product are corrected.
  Status: new
  Source: issue #841, issue #850, issue #854, issue #855, issue #865, issue #867, issue #869, issue #871, issue #872, issue #876, issue #877, issue #882, issue #886, issue #888, issue #891, issue #893, issue #896, issue #897, issue #898, issue #900, issue #909, issue #920, issue #986, proposal
- SH-032 Everything that can be done on a computer can be done on a tablet and on a phone, including drawing and editing walls, rooms and fittings.
  Status: new
  Source: owner https://claude.ai/code/project/chan_01S86adQzN7gmme4HyAwyGTa?thread=cmsg_01S86adQzN7gmme4HyAwyGTaFSnwZypGLiPJetJ3trHLoV#cmsg_01S86adQzN7gmme4HyAwyGTaJnuBPRw3kDCm8ptZFQB8xP
- SH-033 All drawing works with touch and with a stylus: a cursor stands beside the finger and a tap sets the point; touch areas are at least 1 cm; the field being typed in stays above the keyboard. Every drag, pinch and swipe has a button that does the same.
  Status: new
  Source: owner https://claude.ai/code/project/chan_01S86adQzN7gmme4HyAwyGTa?thread=cmsg_01S86adQzN7gmme4HyAwyGTaFSnwZypGLiPJetJ3trHLoV#cmsg_01S86adQzN7gmme4HyAwyGTaJnuBPRw3kDCm8ptZFQB8xP, R-36, R-443, R-444, R-445, R-448
- SH-039 A grid can be shown on a drawing, and what is drawn can be made to keep to it.
  Status: new
  Source: proposal
- SH-040 Several objects can be selected by clicks or by a box and then moved, changed or deleted together.
  Status: built
  Source: existing app/src/types/floorplan/editor/editor.test.ts, proposal
- SH-041 Objects can be copied, pasted and duplicated inside a drawing and between drawings.
  Status: new
  Source: proposal
- SH-042 Objects can be grouped, handled as one and ungrouped.
  Status: new
  Source: proposal
- SH-043 Selected objects can be lined up or spaced evenly in one step.
  Status: new
  Source: proposal
- SH-045 A right click or a long press on an object opens the commands that fit it.
  Status: built
  Source: existing app/src/types/floorplan/editor/chrome.test.tsx, proposal
- SH-047 While a pen is in use, a palm or finger resting on the sheet does not draw: the pen draws and a finger moves the sheet; without a pen the finger draws. Should a mark slip through, one undo takes it away.
  Status: new
  Source: proposal, R-424, R-425, R-426, owner https://claude.ai/code/project/chan_01S86adQzN7gmme4HyAwyGTa?thread=cmsg_01S86adQzN7gmme4HyAwyGTaEJBLxBUE1xDjXAF73y3qXy#cmsg_01S86adQzN7gmme4HyAwyGTaEJBLxBUE1xDjXAF73y3qXy
- WS-033 The banner about consequences appears only when a change touches a value measured on site, a product already ordered or a drawing already issued. Never more than one banner shows, and it is the newest; it names what is touched.
  Status: new
  Source: issue #654, owner https://claude.ai/code/project/chan_01S86adQzN7gmme4HyAwyGTa?thread=cmsg_01S86adQzN7gmme4HyAwyGTa2HZr3QTFTPZdzu6Q8JUFWg#cmsg_01S86adQzN7gmme4HyAwyGTa2HZr3QTFTPZdzu6Q8JUFWg, proposal
- WS-038 Compare shows names, not code. The compare and duplicate views show element names and plain words.
  Status: new
  Source: issue #658, proposal
- SH-037 A deleted workspace goes to the bin for 30 days with its end date shown, and comes back with its items, history and comments.
  Status: change
  Source: proposal, R-413

- PF-002 Unsaved drafts survive a reload and are brought up to date when the saved version has moved on. A clash follows WS-049, and no draft or saved change of another person or another tab is replaced without a word.
  Status: change
  Source: existing app/src/runtime/runtime.test.ts, issue #726, owner https://claude.ai/code/project/chan_01S86adQzN7gmme4HyAwyGTa?thread=cmsg_01S86adQzN7gmme4HyAwyGTaFSnwZypGLiPJetJ3trHLoV#cmsg_01S86adQzN7gmme4HyAwyGTa5ABaYQUu6w1xWdbKz78n2Z, R-404, proposal
- PF-008 Two versions of a draft are compared property by property, so changes to different properties of one element are both kept.
  Status: new
  Source: issue #729, R-402, proposal
- WS-006 Home "Upload a file" works. The Upload a file card on Home opens a file picker and starts a workspace from the file (PDF → underlay).
  Status: new
  Source: issue #638, proposal
- BL-134 One Building card; 2D and 3D are view modes, not item types. The gallery has a single "Building" card. Plan and 3D are view modes of the same item (#823), not separate item types. The separate "3D model" item type is no longer offered.
  Status: new
  Source: issue #962
- BL-150 A person starts a flat without creating a plot and sees no stages that apply only to a house.
  Status: new
  Source: proposal
- SH-025 With Polish chosen, every screen, message, drawing text and export is Polish, with one language per screen, from the first official release on.
  Status: change
  Source: issue #719, R-456, proposal
- SH-026 The setting mm, cm or m applies to every field and every drawing; a change of unit converts the numbers and not only the word (fault DO2).
  Status: change
  Source: issue #720, proposal
- SH-030 Each screen first shows what a person designing their own home needs; professional settings and values are one step away and lose nothing.
  Status: new
  Source: owner https://claude.ai/code/project/chan_01S86adQzN7gmme4HyAwyGTa?thread=cmsg_01S86adQzN7gmme4HyAwyGTaFSnwZypGLiPJetJ3trHLoV#cmsg_01S86adQzN7gmme4HyAwyGTaMy8nRsqor1vH7sd17yWv43, R-43, R-454
- SH-031 Professional terms have a plain name beside them or an explanation where they appear.
  Status: new
  Source: proposal, R-454
- SH-034 Loading, empty and error states each say what happened and what to do next.
  Status: new
  Source: R-45

- BL-123 Section box and cutaway. A section box and cutaway reveal the inside; room 3D views open cut open.
  Status: change
  Source: issue #455, proposal

### 3.4 Performance requirements
- QP-001 On a mid-range phone and connection the first screen is usable within 2.5 seconds and an input answers within 200 milliseconds (75th percentile).
  Status: new
  Source: R-110, proposal
- QP-002 The service is available 99.5 % of each month.
  Status: new
  Source: proposal

### 3.5 Logical database requirements
Kept: accounts, roles, invitations, links with their end date, projects with their items and history, comments, products with dated prices, purchases, uploaded files, scenes, saved tile layouts, own shapes, helper lines, kept pictures, AI use and payment state (no card numbers). A project is readable by the people invited to it and by whoever holds a link that is switched on. Personal data has a purpose and a deletion time.
Each thing has a hidden identity that never changes; names and numbers are labels. Each fact is stored once: wall and opening types in the project, products in Project products, the count and the cost of a purchase in one place (AN-044, AN-045). Stored data takes a new form only by PF-063.

### 3.6 Design constraints
Authored facts and a derived layer, modules that work with missing inputs, and everything also editable as data (input.md). The application stays installable from a browser without a native app. Public repository: no personal data in it.

### 3.7 Standards compliance
Polish technical conditions for buildings (Dz.U. 2026 poz. 1579 and, for earlier proceedings, the 2002 rules), the regulation on the scope and form of a building design, the building law, the planning act, the consumer rights and price information acts, GDPR, the AI Act (telling people about AI), WCAG 2.2 AA; IFC for building-model exchange. Polish Norms are paid and have not been read; no value from them stands in the product as a rule.

### 3.8 Software system attributes

#### Compatibility
Projects made today open in the new product, and a change of stored data can be taken back (PF-063). Exports follow open formats where one exists.

#### Reliability
No saved work is lost by a failed connection, a crash or a clash of two people's changes (see Platform and Workspace).

#### Security
Server-checked access, encrypted connections, checked input, no keys in code (see Platform).

#### Maintainability
Every change is tested by script; parts made by others are listed and updated.

#### Flexibility
A new item type or rule set is added without changing the others.

#### Safety
The program gives remarks, not approval, and says when it could not judge. It says that it may be incomplete or wrong and that a licensed designer is responsible for structure, installations and permit documents.

### 3.9 Operation, maintenance and retirement
The service is watched, backed up and costed with a limit (see Platform). Building rules and map and product sources are reviewed every quarter. If the product or a part of it ends, people are told at least 3 months ahead, can download their projects, and their data is then erased.

- QE-001 When the product or a part of it ends, people are told at least 3 months ahead, can download their data, which is then erased, and the addresses and shared links then say that the service ended.
  Status: new
  Source: proposal

## 4. Verification
Built requirements: the existing tests. Changed ones: a scripted test that fails on today's code for each "To change" and each fault named. New ones: scripted tests written before the code (step 11), measurement for speed and availability, tester agents for use by a first-time user. The count and the cost of purchases have a test of their own over all lists and drawings (AN-046), and stored data has one for the way back (PF-063). Drawing functions are tested on a common computer, tablet and phone. The jobs taken over from the rivals are tried by test users as QU-005 says. The owner judges the live product.

## 5. Supporting information
Counts: 685 requirements: 213 built, 153 to change, 319 new. 51 name words or an answer of the owner, 207 a finding of the research, 304 a proposal of Claude.

Weak points:
- Most requirements still rest on an issue. Issues were written by Claude under the owner's account; some quote a wish of the owner without a link. Where nobody but Claude stands behind a new or changed requirement, it says "proposal". A requirement counts as the owner's only where it links to a message or an answered card; further December answers are matched in owner-check.md; many of these combine the answer with a proposal.
- "Built" was checked by reading the code, except: SH-011, SH-029, SH-038, IR-001 to IR-006, IR-009, IR-019, IR-022, IR-023, IR-055, WS-002, WS-034, WS-036, WS-037, WS-040, WS-042, FL-009, DC-018, LD-036, LD-039, LD-049, LD-064, PF-017, PF-046 and PR-020. The built requirements of Building were not judged one by one, and PR-014 to PR-018 were judged without real websites. Where one of these stands as "change" now, the reason is a fault found elsewhere.
- Not checked: Polish Norms; most of the rules of 2002; the legal meaning of a carport or shed; limits on real iPhones and iPads; whether a browser can read utility lines (LD-068); whether 8 % VAT holds for built-in furniture; how real couples use the product.
- Numbers without an outside source are proposals: 2 seconds for live work, 90 days for a link, 30 days in the bin, 5 minutes for the first room, 99.5 % availability, 24 months for an unused account.
- The product deletes for good: things in the bin after 30 days, an account on request or 24 months after the last sign-in with a warning first, copies after 35 days, and AI keys stored in the browser.
- Four decisions in questions.md are not followed, because the owner had already answered: Q-17 (now the first change stays and the second person chooses, WS-049), Q-24 (now "Project phase", WS-028), Q-40 (now one Exterior design item, LD-001) and Q-48 (the neighbourhood plan stays as an option, NB-001). An owner's answer comes before a decision of Claude. Claude still sees a cost in two of them: a question at a clash interrupts the second person, and one item for the outside is larger than two; WS-049 and LD-001 are written to keep both small.
- The names are "Catalog" and "Project products", not "Shop" and "basket", which the owner had offered as loose examples (Q-56).
- The wish of 31 December is one general sentence. Its requirements rest on what makers say about themselves, on findings and on proposals of Claude; only QU-005 names the owner's words, because no single feature was chosen by the owner. No rival was tried by hand.
- **Whether my-house is better than the four is not tested and stays unknown.** QU-005 shows only that a job can be done here. The owner judges it on the live product. Trying the same jobs in the rivals would need accounts there, and for some of them money, which only the owner can allow.
- Taking 25 of 26 jobs, and accessories besides, is much for a product that is to stay plain. SH-055 and the late releases are the answer to it; if test users get lost, V2, V10, V12, V17, V18 and V26 are the first to be questioned again.
- Not known yet, for the trial in the design: how long a realistic picture takes and on which devices (DC-045), whether proposals from a scan are quicker than tracing (FL-017), whether plans made by rules are ones a couple would keep (ID-019), and whether the camera view needs a public file (DC-051). One hour for that file is a proposal.
- Made public by a job of this wish: scenes and pictures that the owner adds to a link (WS-015), and one model file for the camera view, only after a yes (DC-051).
- "A ready 3D model" (BL-157) is read as a ready example house that can be changed. Starting from any 3D file is not promised.

Left out, each by a decision of Claude unless said otherwise: redo after a reload (Q-27), a room from a photo (Q-53), BIMobject and Sekocenbud (Q-57), the house as built, people's own AI keys (the owner's answer, Q-10), third-party add-ons, a 3D model from a photo (Q-70), and of the rivals' features saw programs and cutting plans, team administration, an interface for other programs, contests and a public gallery, hiring designers, fog, AI films, artistic filters, free modelling and an add-on shop (Q-71). Replaced by newer issues before: #273, #480, #486, #487, #494, #530, #549, #550, #633, #643, #721, #738, #740.

Found in the review and no matter of the product's behaviour: the table of item types in a README is out of date (NM2), and no unit test sees what happens before the command code has loaded (NM3). Both go to the backlog. The standard lists for every product and for design tools are compared in [elements.md](elements.md).
