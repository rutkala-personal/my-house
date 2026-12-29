# Software requirements specification: my-house

29 December 2026. Step 5 of `LIFECYCLE.md`, reviewed once by a second AI and corrected. Changed after the first approval (design tool checklist and behaviours for accounts, clashes and AI) and approved again by the owner on 29 December on a card listing them. The card did not spell out: supported browsers, the largest project supported, the items recorded as already built, the left-out third-party add-ons, and that shared projects have no "Don't save". Changed again with the release 1a backlog (requirements already built marked, some moved to the whole product, QU-004 added) and approved by the owner on 29 December ("Approve all"). That card did not list the requirement ids: it said that 12 are marked as built and that some now apply to the whole product; the summary with the ids was attached to the message above it.

## 1. Introduction

### 1.1 Purpose
A software product in which people design and fit out their own house or flat as structured data, from first ideas to permit drawings, purchases and the house as built. A few authored facts are kept; everything else is derived from them.

### 1.2 Scope
It covers ideas, land, building, installations, interior, products, analysis, documents and files, for single-family houses and flats, on computer, tablet and phone, alone or together with another person. It does not replace the licensed designer who prepares and signs a permit design, and it does not order or build anything.

### 1.3 Product perspective
It extends the existing browser application, which today keeps projects in one person's browser. It adds accounts, a server that carries live work between people, payments and AI services.

### 1.4 Product functions
Core: Workspace (items, links, history, working together), Shell (the shared interface), Platform (data, accounts, payments, AI, privacy, running the service).
Modules: Ideas, Land, Building, Installations, Interior, Products, Analysis, Documents, Files, Neighbourhood plan.

### 1.5 User characteristics
First: creative people and couples designing their own home, with no drawing training. They get plain screens with professional depth behind them.
Also: architects, interior designers and others who deliver real projects with it. Roles in a project: owner, editor, viewer; invited viewers can comment. A visitor with a view-only link only looks.

### 1.6 Limitations
Polish building law: two rule sets, the regulation in force since 1 December 2026 and the 2002 rules for earlier proceedings. Personal data law (GDPR) once the service holds other people's data. Browser storage can be removed by the browser. AI and servers cost money for every user. Map and product data belong to their providers.

### 1.7 Assumptions and dependencies
Confirmed by the owner: the twelve answers in [questions.md](questions.md). Needed from outside: map and parcel services, product pages, an AI service, a payment provider, hosting. None of the last three is chosen.

### 1.8 Apportioning of requirements
Releases are set with the backlog (step 7). Nothing is dropped, only ordered.

### 1.9 Definitions
Item: one piece of work with its own tools, such as a floor plan or a kitchen. Workspace: the set of items of one house or flat. Built: it exists today, as recorded in a closed issue. Change: partly built. New: not built.

## 2. References
[input.md](input.md), [initial-spec.md](initial-spec.md), [research.md](research.md) (findings R-…, with their limits and gaps), [questions.md](questions.md), the GitHub issues of this repository, `docs/design/` and `docs/product/`.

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
  Source: issue #635

- WS-004 Folders in a workspace. Items can be grouped in folders.
  Status: change
  Source: issue #636

- WS-005 Asking for one item does not silently create many. When an item needs helper items, the user is told what will be created before or as it happens. Some details wait for an owner decision, recorded in the issue.
  Status: change
  Source: issue #637


- WS-007 Workspace facts on the workspace page. The workspace page shows Net area, Rooms, Estimated cost, To fix, the stage strip and the Next step.
  Status: built
  Source: existing app/src/shell/pages/dependencies.test.ts, issue #639

- WS-008 Roles are enforced by the server for a shared workspace and each of its items.
  Status: new
  Source: issue #641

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
  Source: issue #860

##### Feature: Sharing and collaboration

- WS-014 Accounts and sync. Work stays on the device first and syncs with the person's account; anyone can sign up.
  Status: new
  Source: issue #640, owner https://claude.ai/code/project/chan_01S86adQzN7gmme4HyAwyGTa?thread=cmsg_01S86adQzN7gmme4HyAwyGTaFSnwZypGLiPJetJ3trHLoV

- WS-015 A view-only link opens a project without an invitation or an account; whoever opens it can only look, and the owner can switch the link off at any time. The link shows drawings only; files and comments only when the owner switches them on.
  Status: change
  Source: issue #665, owner https://claude.ai/code/project/chan_01S86adQzN7gmme4HyAwyGTa?thread=cmsg_01S86adQzN7gmme4HyAwyGTaFSnwZypGLiPJetJ3trHLoV, proposal

- WS-016 Owner's house link. The owner's house opens from a private link once per version; the link is taken out of the address bar. To be retired in the public product: it serves one person.
  Status: change
  Source: existing app/src/shell/owner/house.test.ts, issue #666, proposal

- WS-017 A view-only link can be given as a short code instead of a long address.
  Status: change
  Source: issue #667, owner https://claude.ai/code/project/chan_01S86adQzN7gmme4HyAwyGTa?thread=cmsg_01S86adQzN7gmme4HyAwyGTaFSnwZypGLiPJetJ3trHLoV

- WS-018 Comments with a new-comment box. Comments can be read and written on items and elements.
  Status: change
  Source: issue #668

- WS-019 Comments pinned to elements or to items. A comment is pinned either to an element or spot inside an item (a wall, an opening, a connection point) or to the item as a whole. Each item lists its comments, and the workspace shows all open ones.
  Status: new
  Source: issue #822

##### Feature: Templates and workflows

- WS-020 Workspace templates. Templates (new house, one room, blank plot…) plan a workspace without id clashes and record the starting point.
  Status: built
  Source: existing app/src/shell/templates.test.ts, issue #642

- WS-021 Next step. The Next step goes to the top "To fix" remark, then an empty part of the first unfinished stage, then a stale part.
  Status: built
  Source: existing app/src/flows/stages.test.ts, issue #644

- WS-022 Custom workflows. A workflow of tasks can be defined, imported/exported as YAML, and items are auto-assigned to tasks.
  Status: built
  Source: existing app/src/flows/flows.test.ts, issue #645

- WS-023 New workspace opens as an empty sandbox. Creating a workspace opens it straight away, empty. No question about what the user is working on is asked first. The user adds items and decides the structure.
  Status: built
  Source: existing docs/dev/e2e/run.mjs, issue #749

- WS-024 Task flows are optional starters. Next to New workspace there is an optional row of task flows (for example "New house on a plot", "Single room", "Installations only"), like Fabric's predesigned task flows. A task flow only creates a few empty items; it never forces an order or a step. "New house on a plot" is one of them and is no longer the default start.
  Status: built
  Source: existing docs/dev/e2e/run.mjs, issue #750

##### Feature: Stages

- WS-025 Design stages strip. Six stages for a new house, three for a renovation; each stage is Done / remarks / In progress / Not started.
  Status: built
  Source: existing app/src/flows/stages.test.ts, issue #646

- WS-026 Construction stages overview. A "Construction stages" tab lists items per stage, quantities by element stage and cost by item stage, and what is missing.
  Status: built
  Source: existing app/src/shell/stages/overview.test.ts, issue #647

- WS-027 Construction stage slicer. A top-bar slicer per workspace filters views, quantities and costs by construction stage; the plan fades other stages. Known fault: issue #883.
  Status: built
  Source: existing app/src/sdk/stageFilter.ts, issue #648, issue #883

- WS-028 One word for design stage vs construction stage. The old design-stage strip and the construction stages do not compete for the word "Stage". Some details wait for an owner decision, recorded in the issue.
  Status: new
  Source: issue #649

##### Feature: Dependencies

- WS-029 Dependencies diagram and table. Items are placed in Sources → Base drawings → Made automatically → Results; a table lists Uses / Affects.
  Status: built
  Source: existing app/src/shell/pages/dependencies.test.ts, issue #650

- WS-030 Diagram and table agree. The lineage diagram and the table show the same links; loops are never drawn.
  Status: new
  Source: issue #651

- WS-031 Connections never close a loop. A connection that would close a loop is refused and names the path.
  Status: built
  Source: existing app/src/flows/sources.test.ts, issue #652

- WS-032 Effects of the last change. After a change, the affected items are listed with element counts.
  Status: built
  Source: existing app/src/shell/pages/dependencies.test.ts, issue #653


- WS-034 Cross-workspace references. An item can read another workspace's output, pinned by default, never written back.
  Status: built
  Source: existing app/src/runtime/crossws.test.ts, issue #655

- WS-035 Creating an item never creates links on its own. Items are standalone. Links between items are logical and set by the user (or by the first-open choice in PRJ-WS-010). Creating an item never connects it to other items silently. The dependencies diagram (#650) only shows links; it is not where they are made.
  Status: built
  Source: existing docs/dev/e2e/run.mjs, issue #752

##### Feature: Options and variants

- WS-036 Options per item. An item can hold options; duplicate, edit, activate; only optioned parts swap.
  Status: built
  Source: existing app/src/sdk/options.test.ts, issue #656

- WS-037 Compare two options or versions. Compare lists added/removed/changed records and measure deltas.
  Status: built
  Source: existing app/src/shell/editor/compare.test.ts, issue #657


- WS-039 Scenarios pick one variant per item. Every item has one or more variants (1.. ). A scenario picks exactly one variant per item and can be compared with another. Some details wait for an owner decision, recorded in the issue.
  Status: new
  Source: issue #659

##### Feature: History and versions

- WS-040 Autosave keeps undo. Autosave every 2.5 s after edits; undo after a save still works and survives a reload.
  Status: built
  Source: existing app/src/shell/notify/autosave.test.ts, issue #660

- WS-041 Per-item history and past versions. Each item has a history with attribution; a past version opens read-only and can be restored as a new change. With two people in a project, saving, discarding and restoring never take away the other person's changes; how this works is decided in design.
  Status: change
  Source: existing app/src/runtime/versions.test.ts, issue #661, owner https://claude.ai/code/project/chan_01S86adQzN7gmme4HyAwyGTa?thread=cmsg_01S86adQzN7gmme4HyAwyGTaFSnwZypGLiPJetJ3trHLoV

- WS-042 Named versions. A named version is a labelled marker, also without edits.
  Status: built
  Source: existing app/src/runtime/versions.test.ts, issue #662

- WS-043 Workspace export and import (ZIP / .myhouse.json). A workspace exports as a file named after the project and date, and re-imports identically.
  Status: built
  Source: existing app/src/runtime/versions.test.ts, issue #663

- WS-044 Delete and restore items. A deleted item goes to the recycle area and can be restored with its wiring.
  Status: built
  Source: existing app/src/store/store.test.ts, issue #664

- WS-045 A shared workspace has the roles owner, editor and viewer (owner, 14 December). Invited viewers can comment. An owner can grant a viewer edit rights on single items; without edit rights an item is read-only.
  Status: change
  Source: issue #755, owner https://claude.ai/code/project/chan_01S86adQzN7gmme4HyAwyGTa?thread=cmsg_01S86adQzN7gmme4HyAwyGTaFSnwZypGLiPJetJ3trHLoV

- WS-046 Item history plus workspace milestones. Each variant of an item keeps its own history and named versions; restoring one changes only that item. Workspace milestones (for example "Sent to the office") record which version of every item was current at that moment. A version is a point in time; a variant is an alternative.
  Status: new
  Source: issue #821

##### Feature: Live work together

- WS-047 Two or more invited people edit the same project at the same time and see each other's changes within 2 seconds on a normal connection.
  Status: new
  Source: owner https://claude.ai/code/project/chan_01S86adQzN7gmme4HyAwyGTa?thread=cmsg_01S86adQzN7gmme4HyAwyGTaFSnwZypGLiPJetJ3trHLoV, proposal

- WS-048 Each person sees who else is there and where they are working.
  Status: new
  Source: proposal

- WS-049 When two changes clash, neither is lost silently: both people see the result and can undo their own change. The first change the server accepts stays; the second person is shown both and chooses. Offline changes that no longer fit are listed for the person and never dropped.
  Status: new
  Source: proposal

- WS-050 Undo takes back the person's own last change, not the other person's.
  Status: new
  Source: proposal

- WS-051 The project owner invites people, gives each a role and can remove them.
  Status: new
  Source: owner https://claude.ai/code/project/chan_01S86adQzN7gmme4HyAwyGTa?thread=cmsg_01S86adQzN7gmme4HyAwyGTaFSnwZypGLiPJetJ3trHLoV, issue #755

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

- SH-004 Labelled left-rail icons. Every left-rail icon has a visible label in the compact rail.
  Status: built
  Source: existing issue-698, issue #698

- SH-005 Item tabs. Open items are tabs; past the limit the least recently used tab without unfinished work closes.
  Status: built
  Source: existing app/src/shell/tabs.test.ts, issue #699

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

- SH-013 Each command lives in one place. Issues, Properties, Room schedule and Export each appear once; "More tools" is not a junk drawer.
  Status: built
  Source: existing issue-707, issue #707

##### Feature: View and Edit mode

- SH-014 Items open in View mode, edits only in Edit. Items open read-only (Review/View/Item tabs); Edit enables editing with Save (Ctrl S); new and empty items open in Edit. With two people in a project, saving, discarding and restoring never take away the other person's changes; how this works is decided in design.
  Status: built
  Source: existing app/src/shell/editMode.test.ts, issue #708, owner https://claude.ai/code/project/chan_01S86adQzN7gmme4HyAwyGTa?thread=cmsg_01S86adQzN7gmme4HyAwyGTaFSnwZypGLiPJetJ3trHLoV

- SH-015 Save / Don't save / Cancel. Leaving, switching to View or closing with unsaved changes asks Save / Don't save / Cancel; Don't save undoes the session. With two people in a project, saving, discarding and restoring never take away the other person's changes; how this works is decided in design. A shared project has no Don't save: every accepted change is saved and history is the way back.
  Status: change
  Source: existing app/src/shell/editMode.test.ts, issue #709, owner https://claude.ai/code/project/chan_01S86adQzN7gmme4HyAwyGTa?thread=cmsg_01S86adQzN7gmme4HyAwyGTaFSnwZypGLiPJetJ3trHLoV, proposal

- SH-016 Return to an item in the mode the user left. Coming back to an item the user was editing does not drop them into View each time; "Unsaved changes" never shows right after saving. Some details wait for an owner decision, recorded in the issue.
  Status: new
  Source: issue #710

##### Feature: Notifications and undo

- SH-017 One notification at a time. Messages show one at a time; repeats merge with a counter; results go to the status bar with Undo.
  Status: built
  Source: existing app/src/shell/notify/notify.test.ts, issue #711

- SH-018 Undo per item. Inside an editor, undo steps that item's own changes; multi-item changes undo as one; refused undo names what to undo first.
  Status: built
  Source: existing app/src/runtime/partUndo.test.ts, issue #712


- SH-020 Status bar after undo shows the right state. After an undo the status bar no longer shows the undone action.
  Status: built
  Source: existing issue-714, issue #714

##### Feature: Issues and comments

- SH-021 Issues pane - To fix and To consider. Remarks are split into To fix (regulation) and To consider (practice), with basis, fix button and Show.
  Status: built
  Source: existing app/src/shell/editor/v2/v2.test.tsx, issue #715

- SH-022 Remarks in the screen language. Remarks use the localisable text in the screen language, title and body on one line.
  Status: built
  Source: existing app/src/shell/problemLine.test.ts, issue #716

##### Feature: Help and onboarding

- SH-023 Help page. A Help page explains how to start and where things are.
  Status: built
  Source: existing app/src/shell/pages/help.tsx, issue #717

##### Feature: Language and units

- SH-024 English-first UI with plain vocabulary. Every string has English and Polish; no data-platform jargon in UI strings. Not every screen has both languages yet (issue #719).
  Status: change
  Source: existing app/src/shell/i18n.test.ts, issue #718



##### Feature: Accessibility and keyboard

- SH-027 WCAG audit with zero violations. The a11y audit runs on every stage with zero violations.
  Status: built
  Source: existing docs/dev/a11y/audit.mjs, issue #722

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






- SH-044 The person can open a list of all keyboard shortcuts.
  Status: built
  Source: existing app/src/sdk/ui/Overlays.tsx, proposal


- SH-046 A command is found by typing its name.
  Status: built
  Source: existing app/src/shell/chrome.tsx, proposal


- SH-048 A person can choose a light or a dark screen.
  Status: new
  Source: proposal

- SH-049 The program states which browsers and graphics it needs and tells a person whose device does not meet them.
  Status: new
  Source: proposal

- SH-050 The largest project the program must handle is written down and measured, and a person is warned before the browser would run out of memory.
  Status: new
  Source: proposal

#### Core: Platform

##### Feature: Storage

- PF-001 Local-first storage in the browser. Workspaces persist in IndexedDB as canonical, byte-stable YAML with versioned history.
  Status: built
  Source: existing app/src/store/store.test.ts, issue #725


- PF-003 Reload after a failed save never drops data silently. A reload or rebase after a failed save can silently lose an element (a window), a whole item (Finishes) or a whole workspace's contents, and then show "Saved". Split from #843 (Muse sightings 2026-12-14, feature sweep parts 3, 6 and 9).
  Status: built
  Source: existing issue-910, issue #910

- PF-004 Save never fails with "IndexedDB database connection is closing". Save fails with "Not saved. Failed to execute 'transaction' on 'IDBDatabase': The database connection is closing." and the unsaved units are lost on reload. Split from #843 (Muse sightings 8 and the PR 161 live test).
  Status: built
  Source: existing issue-911, issue #911

- PF-005 Rebase after reload applies each change once. After a reload and Resolve, a wall-move delta was applied twice (W3 moved +1020 mm instead of the saved +1000 mm) and the room dropped to 0 m². Split from #843 (Muse, PR 161 live test).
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

- PF-009 Versioned data contracts between types. Types never import each other; they talk through versioned contracts; additive changes bump the minor version.
  Status: built
  Source: existing app/src/sdk/boundaries.test.ts, issue #730

- PF-010 Plugin conformance kit. Every type passes the conformance kit (pure compute, valid outputs, migrations, editor limits).
  Status: built
  Source: existing app/src/sdk/conformance.test.ts, issue #731

- PF-011 Element classification (IFC, Uniclass, Uniformat). Each element kind carries default IFC 4.3, Uniclass and Uniformat codes; an authored classification wins.
  Status: built
  Source: existing app/src/runtime/classification.test.ts, issue #732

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

- PF-015 Plan redraw and snapping speed. 200 walls rebuild in < 8 ms; snapping over 20,000 underlay segments < 4 ms.
  Status: built
  Source: existing app/src/types/floorplan/editor/editor.test.ts, issue #736

- PF-016 Trim the boot bundle by 5–10 KB. The boot bundle gets back well under its budget, so item calculations can grow again without each PR having to squeeze bytes. The first candidate is a lazy-compute mechanism in the SDK, so heavy output code (sections, drawings, rule tables) loads after startup. The rest come from the per-file list node docs/dev/perf/boot-cost.mjs app/dist --files.
  Status: built
  Source: existing docs/dev/perf/bundle-size.mjs, issue #839

##### Feature: Quality gates

- PF-017 e2e on desktop and phone. The e2e suite runs every flow on desktop and phone viewports in CI.
  Status: built
  Source: existing docs/dev/e2e/run.mjs, issue #737

- PF-018 No project data in the repo or the site. The build fails if house data (YAML projects, PDFs, photos, bundles) lands in dist.
  Status: built
  Source: existing app/scripts/check-dist.mjs, issue #739

##### Feature: AI features

- PF-019 AI assistant writes editable facts. An assistant turns requests into normal commands the user can undo.
  Status: new
  Source: issue #741

##### Feature: Accounts and sign-in

- PF-020 Anyone can sign up with an e-mail address that is confirmed, and sign in with a password that meets current length rules or with a trusted sign-in provider.
  Status: new
  Source: owner https://claude.ai/code/project/chan_01S86adQzN7gmme4HyAwyGTa?thread=cmsg_01S86adQzN7gmme4HyAwyGTaFSnwZypGLiPJetJ3trHLoV, proposal

- PF-021 Signing out, or removing an account, ends its access at once on every device.
  Status: new
  Source: owner https://claude.ai/code/project/chan_01S86adQzN7gmme4HyAwyGTa?thread=cmsg_01S86adQzN7gmme4HyAwyGTaFSnwZypGLiPJetJ3trHLoV

- PF-022 Each project and each of its parts is open only to its owner and the people they invite, with the rights of their role, except through a view-only link the owner has switched on; the server checks this on every request.
  Status: new
  Source: owner https://claude.ai/code/project/chan_01S86adQzN7gmme4HyAwyGTa?thread=cmsg_01S86adQzN7gmme4HyAwyGTaFSnwZypGLiPJetJ3trHLoV, issue #755

- PF-023 Every input from a person, a file, a link or another service is checked on the server before it is stored or used; the content of a file is checked, not only its declared type.
  Status: new
  Source: R-98, R-97

- PF-024 A person can draw, view and keep projects without an account; sharing, working together and AI need one.
  Status: new
  Source: owner https://claude.ai/code/project/chan_01S86adQzN7gmme4HyAwyGTa?thread=cmsg_01S86adQzN7gmme4HyAwyGTaFSnwZypGLiPJetJ3trHLoV

- PF-057 When the application's address changes, a person moves the projects stored in their browser to the new address in one step; the old address stays for several months.
  Status: new
  Source: proposal

##### Feature: Paid extras

- PF-025 Drawing, viewing and keeping a project are free. AI use and other costly use are paid. Which features are paid and the prices are an open owner decision before the paid release.
  Status: new
  Source: owner https://claude.ai/code/project/chan_01S86adQzN7gmme4HyAwyGTa?thread=cmsg_01S86adQzN7gmme4HyAwyGTaFSnwZypGLiPJetJ3trHLoV, proposal

- PF-026 A person sees what is free, what is paid and what they have used before they are charged, and can cancel; a failed or cancelled payment never removes their projects.
  Status: new
  Source: proposal

- PF-058 A free account gets a small one-time trial of the assistant, without AI pictures, within the owner's monthly AI budget of 5 US dollars.
  Status: new
  Source: proposal

- PF-059 Paid AI use is bought as credit in packs of at least 5 US dollars.
  Status: new
  Source: proposal

##### Feature: AI assistant and images

- PF-027 A person asks the assistant in their own words to draw, change or check something; the result is ordinary items and elements they can edit and undo.
  Status: new
  Source: owner https://claude.ai/code/project/chan_01S86adQzN7gmme4HyAwyGTa?thread=cmsg_01S86adQzN7gmme4HyAwyGTaFSnwZypGLiPJetJ3trHLoV

- PF-028 The assistant shows what it is going to change and changes nothing until the person accepts.
  Status: new
  Source: proposal

- PF-029 A person makes pictures of their rooms and house with AI from the current design; each picture is marked as AI-made and does not change the design.
  Status: new
  Source: owner https://claude.ai/code/project/chan_01S86adQzN7gmme4HyAwyGTa?thread=cmsg_01S86adQzN7gmme4HyAwyGTaFSnwZypGLiPJetJ3trHLoV

- PF-030 Each account has limits on AI use and storage, and the whole service has a monthly cost limit (AI, hosting and storage) with a warning before it is reached; reaching it stops paid use and never loses saved work.
  Status: new
  Source: proposal

- PF-031 AI keys that a person stored earlier in their browser are deleted from it.
  Status: new
  Source: owner https://claude.ai/code/project/chan_01S86adQzN7gmme4HyAwyGTa?thread=cmsg_01S86adQzN7gmme4HyAwyGTaFSnwZypGLiPJetJ3trHLoV, proposal

##### Feature: Privacy and personal data

- PF-032 Before signing up a person is told who holds their data, what for, on what legal basis, and which outside services receive it, including AI services.
  Status: new
  Source: R-117, proposal

- PF-033 Only the personal data needed for a purpose is kept: an account and its projects until the person deletes them or 24 months after the last sign-in (with a warning first), security records 12 months, copies 35 days.
  Status: new
  Source: R-117

- PF-034 A person can download all their projects and data and can have the account and its data erased.
  Status: new
  Source: proposal

- PF-035 Nothing about visitors is stored on their device beyond what the service strictly needs, unless they agree.
  Status: new
  Source: proposal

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

- PF-042 It is written down who does what after a data leak, so that the authority is told within 72 hours.
  Status: new
  Source: proposal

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

- PF-050 When saving fails or the browser may remove stored data, the person is told and offered a file copy; the program asks the browser to keep its data.
  Status: new
  Source: R-108, R-111

- PF-051 A broken part shows its own error and leaves the rest working; no fault opens access or loses saved work.
  Status: new
  Source: proposal

##### Feature: Public service basics

- PF-052 A person who forgot their password recovers the account through their confirmed e-mail address.
  Status: new
  Source: proposal

- PF-053 Terms of service, refunds and invoices are available before the first payment.
  Status: new
  Source: proposal

- PF-054 Repeated or automated misuse of sign-up, sharing and uploads is limited.
  Status: new
  Source: proposal

- PF-055 Projects that already exist in a browser can be moved into an account with nothing lost. The browser copy stays as a read-only backup with a delete button.
  Status: new
  Source: proposal

- PF-056 A published contact answers support requests.
  Status: new
  Source: proposal

#### Module: Ideas

##### Feature: Sketch notebook

- ID-001 Sketch notebook is an item type. New item offers "Sketch notebook"; it creates a sketch item in the workspace that opens a drawing canvas. Some details wait for an owner decision, recorded in the issue.
  Status: new
  Source: issue #683

- ID-002 Paper styles. The canvas background can be blank, squared grid, dot grid, lined, or tracing paper. Some details wait for an owner decision, recorded in the issue.
  Status: new
  Source: issue #684

- ID-003 Freehand pen with pressure. Drawing with a stylus makes a stroke whose width follows pen pressure; mouse and finger draw at a fixed width. Some details wait for an owner decision, recorded in the issue.
  Status: new
  Source: issue #685

- ID-004 Pen, marker, highlighter and eraser. A tool set with pen, marker, highlighter and eraser, each with colour and width. Some details wait for an owner decision, recorded in the issue.
  Status: new
  Source: issue #686

- ID-005 Predefined shapes. Line, polyline, rectangle, ellipse, arrow and text box can be drawn as editable shapes. Some details wait for an owner decision, recorded in the issue.
  Status: new
  Source: issue #687

- ID-006 Images on the canvas. Paste or insert an image, then move, scale, rotate and crop it.
  Status: new
  Source: issue #688

- ID-007 Tracing paper over another item's view. The sketch can show a live view of another item (floor plan, 3D, section) under translucent paper to draw over it.
  Status: new
  Source: issue #689

- ID-008 Sketch scale. A sketch can carry a scale (for example 1:100) so that lengths on paper map to real lengths.
  Status: new
  Source: issue #690

- ID-009 Promote a sketch to walls. Selected strokes or shapes are turned into floor plan walls, so the drawing feeds the model instead of living beside it. Some details wait for an owner decision, recorded in the issue.
  Status: new
  Source: issue #691

- ID-010 Infinite canvas with pan and zoom. The canvas pans and zooms without limits. Some details wait for an owner decision, recorded in the issue.
  Status: new
  Source: issue #692

- ID-011 Several pages in one sketch. A sketch item holds several pages, like a paper notebook.
  Status: new
  Source: issue #693

- ID-012 Export a sketch and put it on a sheet. A sketch page exports to PNG/PDF and can be placed on a drawing sheet.
  Status: new
  Source: issue #694

- ID-013 A sketch is an optional input to a Building. The Sketch notebook has an output (Sketch) that a Building can take as an optional input, so promoting a sketch to walls (#691) works through a declared link.
  Status: new
  Source: issue #792

##### Feature: Brief

- ID-014 Brief is an item type. A Brief item records what the household wants: rooms wanted (type and count), budget, style words and must-haves. It is a reference item with no drawing.
  Status: new
  Source: issue #789

- ID-015 Cost compares against the Brief budget. Cost / budget reads the budget from the Brief and shows the estimate against it.
  Status: new
  Source: issue #790

- ID-016 Checks compare the design with the Brief. Regulation check also lists where the design differs from the Brief, for example "4 bedrooms wanted, 3 drawn". These are notes, not errors.
  Status: new
  Source: issue #791

##### Feature: Mood board

- ID-017 Mood board is an item type. A Mood board item collects images, colours and products that set a style.
  Status: new
  Source: issue #793

#### Module: Land

##### Feature: Land items family

- LD-001 Land is five separate items that can be added alone. Plot, Map, Terrain, Surroundings and Garden are separate items; any one can be added to a workspace without the others.
  Status: built
  Source: existing app/src/types/site/items.ts, issue #269

- LD-002 Older workspaces split their Plot into the new Land items on open. A workspace saved before the split moves terrain, base maps, surroundings and garden from the Plot into their own items in one undoable step.
  Status: built
  Source: existing app/src/migrate/landSplit.test.ts, issue #270

- LD-003 All Land items share one map canvas. Opening any Land item shows the plot, map, terrain, surroundings and garden together on one canvas, with tabs per item.
  Status: change
  Source: issue #271

- LD-004 A blank-walls workspace can be connected to Land later. A floor plan drawn without a plot can be connected to a Plot added later; the plot appears under the walls.
  Status: built
  Source: existing app/src/types/floorplan/editor/plot.test.ts, issue #272

- LD-005 Several buildings on one Plot. A Plot holds N building placements, each linked to its own Building item (#796).
  Status: new
  Source: issue #275

##### Feature: Building placement and north

- LD-006 Place the building on the map by click. The "Place building" tool puts the footprint centre of the connected floor plan on the clicked map point.
  Status: built
  Source: existing app/src/types/site/placement.test.ts, issue #274

- LD-007 Default building bearing follows the parcel's long axis. Without a stored bearing, the house's long axis is aligned with the parcel's long axis.
  Status: built
  Source: existing app/src/types/site/placement.test.ts, issue #288

- LD-008 Move and rotate the placed building. With the building selected, the on-object toolbar offers Move, Rotate ±1°, and a typed rotation; rotation pivots on the footprint centre.
  Status: built
  Source: existing app/src/types/site/ui/chrome.test.tsx, issue #289

- LD-009 Place the building by a typed distance to a boundary. The user types the distance from a chosen wall to a chosen plot side and the building moves to meet it.
  Status: new
  Source: issue #291

- LD-010 One project north shared by floor plan and plot. The floor plan's north arrow is the single project north; the site placement follows it, and turning the building on the plot writes the plan north.
  Status: built
  Source: existing app/src/types/site/north.test.ts, issue #292

- LD-011 The plot is drawn under the walls in the floor plan. A floor plan connected to Land draws plot surfaces, parcels, building lines and trees under the walls and snaps to them.
  Status: built
  Source: existing app/src/types/floorplan/editor/plot.test.ts, issue #293

- LD-012 Building level on the plot. The placement stores the building's ±0.00 level in the national height system, shown in Properties next to rotation.
  Status: built
  Source: existing app/src/types/site/ui/chrome.test.tsx, issue #294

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

- LD-016 Parcel search with several hits lets the user pick the own plot. When a search returns several parcels, each is listed with its id and area and only the chosen one becomes "Our plot". Some details wait for an owner decision, recorded in the issue.
  Status: new
  Source: issue #279

- LD-017 Pick a parcel on the map. The "Pick parcel" tool fetches the parcel under a clicked map point from ULDK.
  Status: built
  Source: existing app/src/external/external.test.ts, issue #280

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

- LD-022 Mark each plot side as neighbour or road. Every edge of a parcel can be tagged as a neighbouring-plot side or a road side; the boundary check uses the role.
  Status: built
  Source: existing app/src/types/site/boundary.test.ts, issue #285

- LD-023 Replace and remove imported parcels. Re-importing a parcel with the same id replaces it; removing a parcel drops its orphan setbacks.
  Status: built
  Source: existing app/src/types/site/site.test.ts, issue #286

- LD-024 Plot from PDF, GeoJSON, SHP or DXF. A parcel boundary can come from a file the user has (surveyor GeoJSON/SHP/DXF/GML, or a PDF map extract).
  Status: change
  Source: issue #287

- LD-025 Plot references and places the workspace's Buildings. Separate buildings (house, garage, shed) stay separate Building items. The Plot references them and places each one; no new item type joins them and walls are never copied.
  Status: new
  Source: issue #795

##### Feature: Plot rules and checks

- LD-026 Live distance from each wall to each plot boundary. Distances are measured wall by wall to every boundary edge (both ways, including reflex plot corners) and shown live.
  Status: built
  Source: existing app/src/types/site/boundary.test.ts, issue #290

- LD-027 Setback (building) lines on selected plot sides. A setback line offsets chosen edges of a parcel by a distance; non-convex parcels keep their notch.
  Status: built
  Source: existing app/src/types/site/site.test.ts, issue #295

- LD-028 Local plan notes on the plot. The user records local-plan (MPZP) provisions as titled text with attributes, and reads place info from a WMS feature-info click.
  Status: built
  Source: existing app/src/types/site/commands.ts, issue #296

- LD-029 WT boundary-distance rule with windows (4 m) and blank walls (3 m). A wall with windows or doors closer than 4 m to a neighbour side is "To fix"; a blank wall's minimum is 3 m; the worst wall per side is reported.
  Status: built
  Source: existing app/src/types/site/boundary.test.ts, issue #297

- LD-030 Boundary-distance exceptions (local plan allowance, narrow plot, 16×16 square). Blank walls may sit at 1.5 m or on the boundary when the local plan allows it, at 1.5 m on plots up to 16 m wide; the unverified "no 16×16 m square" relaxation gives only "To consider".
  Status: built
  Source: existing app/src/types/site/boundary.test.ts, issue #298

- LD-031 "Move away" fix for a boundary remark. A boundary remark offers a "Move away" fix only when a simulated move clears the side without creating a new warning.
  Status: built
  Source: existing app/src/types/site/boundary.test.ts, issue #299

- LD-032 Plot balance against local plan limits. The plot balance shows built-up, paved and green shares of all own plots and compares them with the local plan maximum built-up and minimum green percentages.
  Status: built
  Source: existing app/src/types/site/garden.test.ts, issue #300

- LD-033 Technical plot details hidden in Basic. Properties show plain labels in Basic; CRS, x-axis bearing and height datum appear only in Pro.
  Status: built
  Source: existing app/src/types/site/ui/chrome.test.tsx, issue #301

- LD-034 Site plan drawing for sheets at 1:500. The Plot publishes a site plan drawing with the plot, the hatched house and one distance per boundary, north-up.
  Status: built
  Source: existing app/src/types/site/drawing.test.ts, issue #302

- LD-035 Site plan drawing shows levels and a legend. The site plan drawing adds spot levels (terrain and ±0.00) and a legend of surfaces.
  Status: new
  Source: issue #304

##### Feature: Terrain

- LD-036 Terrain heights from the national elevation model. "Terrain heights" fetches a height grid for the plot area plus margin from the GUGiK NMT service within the request budget.
  Status: built
  Source: existing app/src/types/site/plan.test.ts, issue #303

- LD-037 Terrain from a DEM file. GeoTIFF, ASC and XYZ elevation files become the terrain grid, reprojected between Polish grids when needed.
  Status: built
  Source: existing app/src/types/site/plan.test.ts, issue #311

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
  Source: issue #315

- LD-042 Terrain from a surveyor's measured points. Measured height points from a survey (or typed points) produce the terrain grid.
  Status: new
  Source: issue #316

- LD-043 Paths and drives follow the terrain with a slope check. A drawn path or drive takes its heights from the terrain and warns when its slope exceeds a limit. Some details wait for an owner decision, recorded in the issue.
  Status: new
  Source: issue #318

##### Feature: Map and base layers

- LD-044 Map item with live base maps. The Map item holds base map layers (OSM, Geoportal orthophoto WMS, Google 3D tiles as live view) with visibility, opacity and title.
  Status: built
  Source: existing app/src/types/site/site.test.ts, issue #305

- LD-045 Stored map copies only from open data. Map imagery is stored in the project only from open sources (Geoportal, OSM); Google is live view only.
  Status: built
  Source: existing app/src/external/external.test.ts, issue #306

- LD-046 Map georeferences a hand-drawn plot. A plot drawn by hand on a raw canvas can be pinned to the map by matching points, so it gets a real position.
  Status: new
  Source: issue #307

- LD-047 Base map switcher. One control switches the visible base map between the available layers.
  Status: new
  Source: issue #308

- LD-048 Street view live link. From a point on the map, open a live street-level view of that place in a new tab. Some details wait for an owner decision, recorded in the issue.
  Status: new
  Source: issue #309

- LD-049 Go to my location. "My location" centres the map on the device position.
  Status: built
  Source: existing app/src/types/site/ui/chrome.ts, issue #310

##### Feature: Garden

- LD-050 Draw garden surfaces (driveway, path, terrace, lawn, planting bed). The Garden tab draws paved (driveway, path, terrace) and green (lawn, planting bed) polygons.
  Status: built
  Source: existing app/src/types/site/garden.test.ts, issue #317

- LD-051 Draw fences and trees. Fences are drawn as lines and trees as points in the Garden.
  Status: built
  Source: existing app/src/types/site/garden.test.ts, issue #324

- LD-052 Change a garden surface's kind. A surface can switch kind within the same geometry (lawn → terrace) but not across geometry (lawn → fence).
  Status: built
  Source: existing app/src/types/site/garden.test.ts, issue #325

- LD-053 Plants from a plant database. Trees, shrubs and hedges are placed from a plant database with light, soil, hardiness zone and season attributes. Some details wait for an owner decision, recorded in the issue.
  Status: new
  Source: issue #326

- LD-054 Plant schedule as a spreadsheet. All plants are listed in an editable table (species, count, size) that edits the garden.
  Status: new
  Source: issue #327

- LD-055 Tree too close to a boundary or building. A large tree closer than a limit to a boundary or the house raises "To consider". Some details wait for an owner decision, recorded in the issue.
  Status: new
  Source: issue #328

- LD-056 Paved surfaces with material and edging. Driveways, terraces and paths carry a surface material and an edging, counted in quantities.
  Status: new
  Source: issue #329

- LD-057 Decks and terraces with level, steps and balustrade. A terrace has a level relative to ±0.00, optional steps down to the ground and a balustrade.
  Status: new
  Source: issue #330

- LD-058 Fences and gates with type, height and posts. A fence has a type, height and post spacing, and gates can be inserted into it.
  Status: new
  Source: issue #331

- LD-059 Pools and ponds. Pools and ponds with shape, depth and coping.
  Status: new
  Source: issue #332

- LD-060 Garden structures (pergola, carport, shed, raised beds). Standard garden structures placed as objects with size. Some details wait for an owner decision, recorded in the issue.
  Status: new
  Source: issue #333

- LD-061 Outdoor lighting points and circuits. Garden light points and circuits, like the interior lighting item.
  Status: new
  Source: issue #334

- LD-062 Irrigation zones. Irrigation zones with sprinklers and drip lines.
  Status: new
  Source: issue #335

- LD-063 Garden growth preview by season and year. Preview the garden by season and after 1, 5 and 10 years.
  Status: new
  Source: issue #336

##### Feature: Surroundings

- LD-064 Neighbouring buildings from OpenStreetMap. "Neighbouring buildings" imports OSM buildings around the plot with heights from levels and shows them extruded on the terrain.
  Status: built
  Source: existing app/src/external/external.test.ts, issue #319

- LD-065 Set the height of a surrounding object. The height of an imported building or tree can be typed or cleared.
  Status: built
  Source: existing app/src/types/site/commands.ts, issue #320

- LD-066 Surroundings is one item. Neighbour buildings, trees and utilities live in one Surroundings item for now.
  Status: built
  Source: existing app/src/types/site/items.ts, issue #321

- LD-067 Surroundings sub-layers. Surroundings groups its features into sub-layers (buildings, trees, utilities) that can be shown and hidden separately.
  Status: new
  Source: issue #322

- LD-068 Utilities from GESUT. Utility lines (water, sewer, gas, power) near the plot are imported from the national utility register (GESUT). Some details wait for an owner decision, recorded in the issue.
  Status: new
  Source: issue #323

##### Feature: Sun and shadow

- LD-069 Sun position for a date and time. The sun study computes sun elevation and azimuth for a chosen date and local Polish time.
  Status: built
  Source: existing app/src/types/site/site.test.ts, issue #337

- LD-070 Shadows of house and neighbours on the plot. The Shadow toggle draws the shadows of the building and neighbours at the study time.
  Status: built
  Source: existing app/src/types/site/site.test.ts, issue #338

##### Feature: Land file exchange

- LD-071 Import site data files. "From file" imports KML/KMZ, GeoJSON, GeoTIFF/ASC/XYZ, DXF, GML, SHP (also zipped) into parcels, features and terrain.
  Status: built
  Source: existing app/src/types/site/editor.tsx, issue #339

- LD-072 Export the site to Google Earth (KML/KMZ) and GeoJSON. The site exports as KML/KMZ (parcels, extruded building, neighbours, look-at) and as GeoJSON.
  Status: built
  Source: existing app/src/types/site/plan.test.ts, issue #340

##### Feature: Local plan

- LD-073 Local plan is its own item. Local plan (MPZP) or zoning decision (WZ) rules are stored in their own Local plan item, not inside the Plot. The Plot and Regulation check read them.
  Status: new
  Source: issue #794

##### Feature: Distances from the boundary

- LD-074 The program checks 1.5 m from the boundary for eaves, cornices, balconies, terraces and outside stairs facing it, with the exceptions of the paragraph.
  Status: new
  Source: R-66

##### Feature: Sunlight

- LD-075 The program shows whether a living room gets the required 3 hours of sun and whether a neighbouring building shades its daylight.
  Status: new
  Source: R-68, R-120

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

- BL-010 Typed edits keep wall joins. Changing a wall length at an L corner or T joint moves and trims neighbours so the outline stays closed.
  Status: built
  Source: existing app/src/types/floorplan/joins.test.ts, issue #351

- BL-011 Drag a wall end. Wall end handles move the end along the wall, snapping onto wall faces or the grid; leaving the axis makes a general wall.
  Status: built
  Source: existing app/src/types/floorplan/ux-plan.test.ts, issue #352

- BL-012 Move a wall by drag or typed distance. Dragging a wall commits one move on release, snapped to faces / 10 mm; a typed value replaces the drag.
  Status: built
  Source: existing app/src/types/floorplan/editor/editor.test.ts, issue #353

- BL-013 Split a wall. A wall can be split at a point; geometry stays and openings beyond the cut move to the new wall.
  Status: built
  Source: existing app/src/types/floorplan/commands.test.ts, issue #354

- BL-014 Delete walls with their openings. Deleting a wall removes its openings and frees walls attached to it.
  Status: built
  Source: existing app/src/types/floorplan/commands.test.ts, issue #355

- BL-015 Wall numbering stays put. Wall names (S1, S2…) do not change when a door is added to another wall.
  Status: built
  Source: existing app/src/types/floorplan/editor/roomsize.test.ts, issue #356

- BL-016 Interior walls meet the outer walls cleanly. A partition drawn to an exterior wall stops at its inner face, neither short nor through it, so rooms do not merge.
  Status: change
  Source: issue #357

- BL-017 Start a wall at typed X/Y coordinates. The first point of a wall can be typed as X/Y instead of clicked.
  Status: new
  Source: issue #358

- BL-018 Wall heights per wall. A wall's top follows the storey's clear height plus slab until set apart; an explicit top is kept.
  Status: built
  Source: existing app/src/types/floorplan/commands.test.ts, issue #359

- BL-019 Existing, new and demolish status on walls and openings. Walls and openings carry a status: existing, new or demolish, so renovation can be modelled.
  Status: new
  Source: issue #800

##### Feature: Wall types and layers

- BL-020 Draw walls with a Catalog wall type. A wall can be drawn with a type from the Catalog; its definition is copied into the plan on first use.
  Status: built
  Source: existing app/src/types/floorplan/walltypes-house.test.ts, issue #360

- BL-021 Switch a wall to another type. An existing wall switches type; changes to layers the new type does not have are dropped.
  Status: built
  Source: existing app/src/types/floorplan/walltypes-house.test.ts, issue #361

- BL-022 Change insulation thickness for one wall or for all walls of its type. The insulation field changes one wall, and offers "Use them for all N walls of this type".
  Status: built
  Source: existing app/src/types/floorplan/walltypes-house.test.ts, issue #362

- BL-023 Save a wall's build-up as a new wall type. "Save as a wall type" turns the selected wall's layers into a named type, in one undo step.
  Status: built
  Source: existing app/src/types/floorplan/editor/PropsPane.tsx, issue #363

- BL-024 Wall types have one owner across storeys. The lowest house floor plan owns the wall types; storeys above read them and edits are routed to the owner. Known fault: issue #894.
  Status: built
  Source: existing app/src/runtime/walltypes-shared.test.ts, issue #364, issue #894

- BL-025 Insulation grows outward when thickened. Thickening the insulation of an exterior wall moves its outer face, not the room face.
  Status: new
  Source: issue #365

- BL-026 Multi-wall selection edits layers, not only total thickness. With several walls selected, Properties shows the shared layers for editing.
  Status: new
  Source: issue #366

- BL-027 Wall type dropdown stays on screen. The wall type list opens within the window.
  Status: built
  Source: existing app/src/types/floorplan/editor/PropsPane.tsx, issue #367

- BL-028 Change the finish or another non-core layer of one wall side. Besides insulation, the finish, membrane or air gap on one side of a wall can have its own thickness.
  Status: built
  Source: existing app/src/kernel/__tests__/constraints.test.ts, issue #992

##### Feature: Doors and windows

- BL-029 Place a door or window on a wall. The Door and Window tools place an opening on the hovered wall, centred on the cursor, or at a typed distance from the corner.
  Status: built
  Source: existing app/src/types/floorplan/editor/editor.test.ts, issue #368

- BL-030 Typed door/window size in the tool. Typing a size in the tool sets the opening size and renames the armed preset to the size.
  Status: built
  Source: existing app/src/types/floorplan/commands.test.ts, issue #369

- BL-031 Opening tool fields behave like normal inputs. Size and distance fields replace their content when typed into, select the old value on click, and each value goes to its own field.
  Status: new
  Source: issue #370

- BL-032 Move an opening along its wall. Dragging an opening moves it along its host wall.
  Status: built
  Source: existing app/src/types/floorplan/editor/editor.test.ts, issue #371

- BL-033 Flip a door's swing. Flip changes the hinge or swing side; the plan and the interiors kit agree on the swing.
  Status: built
  Source: existing app/src/types/floorplan/commands.test.ts, issue #372

- BL-034 One door symbol definition. Hinged doors draw a leaf at the hinge and a quarter arc; sliding and garage doors have no swing sector.
  Status: built
  Source: existing app/src/types/floorplan/doors.test.ts, issue #373

- BL-035 Door width field means the wall opening width. The door width field is labelled "Wall opening width" with a hint; default door is 80.
  Status: built
  Source: existing app/src/types/floorplan/doors.test.ts, issue #374

- BL-036 Door display names follow their size. Library door names and size forms follow the current size; user names stay.
  Status: built
  Source: existing app/src/types/floorplan/doors.test.ts, issue #375

- BL-037 Door with sidelight, window sets and corner windows. Compound openings (door + sidelight, window sets, corner windows) are one element.
  Status: new
  Source: issue #376

- BL-038 Per-sash operation with symbols. Each sash has an operation (fixed, turn, tilt-turn, tilt, sliding, HS, PSK, folding) drawn in plan and elevation.
  Status: new
  Source: issue #377

- BL-039 Opening accessories (sills, shutters, blinds, guards). Internal/external sills, roller shutters, external blinds, insect screens and French-balcony guards attach to an opening.
  Status: new
  Source: issue #378

- BL-040 Garage door kinds. Garage doors are sectional, up-and-over, side-sliding or roller.
  Status: new
  Source: issue #379

- BL-041 Door details (threshold, EI rating, undercut). Doors carry threshold, fire rating, undercut/grille for ventilation and hardware side.
  Status: new
  Source: issue #380

- BL-042 Import an ordered window specification. A supplier window list (PDF/CSV) fills opening types with real sizes and U-values.
  Status: new
  Source: issue #381

- BL-043 Bathroom door is not an entrance door. A 0.90 m door into a bathroom is not checked against entrance-door rules.
  Status: built
  Source: existing app/src/engine/rules.test.ts, issue #382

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
  Source: issue #387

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
  Source: existing app/src/types/floorplan/editor/editor.test.ts, issue #393, issue #847

- BL-055 Stable room ids, numbers as labels. Room ids (R07) are stable references; numbers are display labels.
  Status: built
  Source: existing app/src/types/floorplan/ux-plan.test.ts, issue #394

##### Feature: Storeys and heights

- BL-056 Add a storey above. "+ Add a storey above" in the storey switcher creates the next floor plan; it joins existing schedules and 3D models.
  Status: built
  Source: existing app/src/sdk/storeys.test.ts, issue #395

- BL-057 Storey name. Each storey has a name field shown in schedules and the switcher.
  Status: built
  Source: existing app/src/types/schedule/schedule.test.ts, issue #396

- BL-058 Copy walls to the storey above. The outer walls (or chosen walls) of a storey are copied to the storey above as a start.
  Status: new
  Source: issue #397

- BL-059 Ghost of the storey below. The level below is drawn faint and not pickable.
  Status: built
  Source: existing app/src/types/floorplan/editor/editor.test.ts, issue #398

- BL-060 Room clear height - level default, room override, measured. A room follows the level default height unless overridden; a measured override needs a decision.
  Status: built
  Source: existing app/src/types/model/scene/heights.test.ts, issue #399

- BL-061 Levels panel. One panel lists storey heights, slab thicknesses, finished floor levels and ±0.00 vs absolute height; edits propagate.
  Status: new
  Source: issue #400

- BL-062 Heights agree everywhere. Room height, level height and 3D height show the same value.
  Status: new
  Source: issue #401

- BL-063 Bulk edit by selection or type. Set a parameter for all selected elements or all of a type (e.g. all windows sill 0.90 m).
  Status: new
  Source: issue #402

- BL-064 Why this value. Every parameter can explain where its value comes from (default, measured, rule, linked).
  Status: new
  Source: issue #403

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
  Source: issue #408

- BL-071 Section line shown on the plan. Section and elevation marks are drawn on the plan and linked to their views.
  Status: new
  Source: issue #409

- BL-072 Drawing layers with show, hide and lock. Plan content is grouped in layers by category that can be hidden or locked.
  Status: new
  Source: issue #410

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
  Source: issue #417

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

- BL-087 Correcting the underlay scale rescales traced walls. When the underlay scale is corrected, walls traced before are rescaled so they stay on the drawing.
  Status: built
  Source: existing app/src/types/floorplan/editor/rescale.test.ts, issue #420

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

- BL-091 Roof from the real footprint including L and T shapes. A roof is generated per edge of the real footprint, with valleys for L and T shapes.
  Status: change
  Source: issue #424

- BL-092 Flat roof with build-up and parapet. A flat roof keeps its build-up and parapet; on stepped thick walls the parapet falls back correctly.
  Status: built
  Source: existing app/src/types/model/roofshape.test.ts, issue #425

- BL-093 Roof windows. Roof windows (standard sizes) are added from a roof plane's Properties, cut the roof, show glass in 3D and count in the window schedule.
  Status: built
  Source: existing app/src/types/model/roofwindows.test.ts, issue #426

- BL-094 Sloped ceiling surfaces cut by roof windows. The interior sloped ceiling surface gets the roof window hole too.
  Status: new
  Source: issue #427

- BL-095 Dormers. Gable, shed and hipped dormers cut into a roof plane.
  Status: new
  Source: issue #428

- BL-096 Roof plan drawing. The roof plan draws the edges, slopes with fall arrows and pitches, and walls under the overhang dashed.
  Status: built
  Source: existing app/src/types/model/roofplan.test.ts, issue #429

- BL-097 Roof build-up types. Pitched roof types with full build-up (covering, battens, membrane, rafters, insulation, vapour control, lining).
  Status: new
  Source: issue #430

- BL-098 Gutters, downpipes and roof accessories. Gutters, downpipes and linear accessories (ridge, hip, valley, verge, flashings) are measured from roof geometry.
  Status: new
  Source: issue #431

- BL-099 Roofing covering layout. A roofing item lays out tiles, sheet or standing seam over the roof planes with quantities.
  Status: new
  Source: issue #432

- BL-100 Default roof is not a 38° gable. A new building does not get a 38° gable roof without asking.
  Status: new
  Source: issue #433

- BL-101 Canopies and porch roofs. A canopy or porch roof with posts at an entrance.
  Status: new
  Source: issue #434

##### Feature: Stairs

- BL-102 Straight, L and U stairs. The stair tool makes straight, L and U stairs with landings; risers ≤ 180 mm.
  Status: built
  Source: existing app/src/types/model/scene/tools.test.ts, issue #435

- BL-103 Stairs drawn on the floor plan. The floor plan reads stairs from the model and draws treads, the 1.00 m cut, walking line and arrow.
  Status: built
  Source: existing app/src/types/floorplan/stairs.test.ts, issue #436

- BL-104 Stair opening in the slab. The slab above a stair gets a void.
  Status: built
  Source: existing app/src/types/model/model.test.ts, issue #437

- BL-105 Winder stairs. Stairs with winders in a turn.
  Status: new
  Source: issue #438

- BL-106 Stair checks (rise, going, headroom). Stairs are checked against riser, going and headroom rules.
  Status: new
  Source: issue #439

##### Feature: Structure and other elements

- BL-107 Railings on stairs and drawn paths. Free stair sides get a railing automatically; a railing can be drawn along a path with bars, glass or panel infill.
  Status: built
  Source: existing app/src/types/model/railings.test.ts, issue #440

- BL-108 Posts and columns. Square or round posts with size and material, up to the wall top or a given height.
  Status: built
  Source: existing app/src/types/model/posts.test.ts, issue #441

- BL-109 Slabs from room outlines. A slab reads its outline from a floor plan room (a reference, not a copy); auto slabs add the slab above the top storey.
  Status: built
  Source: existing app/src/types/model/model.test.ts, issue #442

- BL-110 Beams. Beams with section size and material.
  Status: new
  Source: issue #443

- BL-111 Lintels and ring beams generated. Lintels per opening and ring beams at slab/roof level are generated with a schedule.
  Status: new
  Source: issue #444

- BL-112 Foundations and floor on ground. Strip footings under load-bearing walls and a ground slab with build-up.
  Status: new
  Source: issue #445

- BL-113 Chimneys and flues. Chimneys and flues through all levels and the roof.
  Status: new
  Source: issue #446

- BL-114 Structural slab types. Monolithic, beam-and-block, prefab and timber joist slabs with layers.
  Status: new
  Source: issue #447

- BL-115 Balconies and terraces on slabs. Projecting slabs with thermal break, slope and drainage.
  Status: new
  Source: issue #448

- BL-116 Suspended ceilings and bulkheads. Per-room lowered ceilings with drop height reduce clear height.
  Status: new
  Source: issue #449

- BL-117 Plumbing walls and boxing. Pre-wall frames, boxing and access panels in bathrooms.
  Status: new
  Source: issue #450

- BL-118 The railing height warning matches single-family house rules. The drawn-railing panel states the minimum height that applies to a single-family house and still explains why the default is higher. Today it says a gallery, landing or balcony railing needs at least 1100 mm.
  Status: new
  Source: issue #999

##### Feature: 3D model view

- BL-119 3D model of the building from the floor plans. The model item publishes a 3D scene with walls cut at openings, glass, floors, slabs, roofs and stairs.
  Status: built
  Source: existing app/src/types/model/scratch-plan.test.ts, issue #451

- BL-120 Orbit, pan, zoom and view cube. The 3D camera orbits, pans and zooms; a view cube jumps to 26 directions; reduced motion is instant.
  Status: built
  Source: existing app/src/types/model/scene/tools.test.ts, issue #452

- BL-121 Saved views. Camera views can be saved and deleted as commands.
  Status: built
  Source: existing app/src/types/model/r2.test.ts, issue #453

- BL-122 Edit elements from 3D. Selecting a wall, opening or room in 3D offers its actions; edits route to the owning floor plan.
  Status: built
  Source: existing app/src/types/model/scene/tools.test.ts, issue #454

- BL-124 Eye-level camera and walk-through. A first-person camera at eye height with walking and collision.
  Status: new
  Source: issue #456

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
  Source: issue #479

##### Feature: Building and storeys

- BL-131 Many Building items per workspace. A workspace can hold many Building items. Each Building has its own levels, walls, openings and roof.
  Status: new
  Source: issue #796

- BL-132 Merge one building drawn in pieces. Pieces of one building drawn as separate one-room Buildings can be merged: place one against the other, walls that touch or overlap become one wall (the tool asks once about thickness and suggests an answer), rooms keep their identity, and the Rooms items merge. The old pieces are removed, with history kept so the merge can be undone. Walls are never copied.
  Status: new
  Source: issue #797

- BL-133 Building holds no rooms. The Building item is physical: walls, openings, levels and slabs, roof, stairs and structure. Rooms and spaces live in the Rooms item over it.
  Status: new
  Source: issue #798


##### Feature: Rooms item

- BL-135 One Rooms item per building. Each Building has exactly one Rooms item holding all its rooms (1 building : N rooms; a room belongs to exactly one building).
  Status: new
  Source: issue #802

- BL-136 A room is a point inside plus a level. A room is stored as a seed point and a level. Its boundary is recomputed from walls and room separators, so splitting a wall or an open plan keeps the room's identity.
  Status: new
  Source: issue #803

##### Feature: Spaces

- BL-137 Spaces are named sets of rooms and may overlap. A space is a named set of rooms in one building (for example "Ground floor", "Wet rooms"). A room can be in several spaces. Each element belongs to the item that placed it; when two items place things in the same room through overlapping spaces, a warning shows, not a block.
  Status: new
  Source: issue #804

- BL-138 Whole building and each room are built-in spaces. "Whole building" always exists as a space, and each room is automatically a one-room space. So every installation or interior target is a space, with one exception: utility connections target the Plot (#812).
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
  Source: owner https://claude.ai/code/project/chan_01S86adQzN7gmme4HyAwyGTa?thread=cmsg_01S86adQzN7gmme4HyAwyGTaFSnwZypGLiPJetJ3trHLoV, proposal

- BL-149 Checks for a flat use the rules that apply to a dwelling in a multi-family building, not those for a single-family house.
  Status: new
  Source: owner https://claude.ai/code/project/chan_01S86adQzN7gmme4HyAwyGTa?thread=cmsg_01S86adQzN7gmme4HyAwyGTaFSnwZypGLiPJetJ3trHLoV, R-25


##### Feature: Which building rules apply

- BL-151 Each project says which rule set it follows. The 2002 rules apply where before 1 December 2026 a permit or approval was applied for or issued, a notification made or legalisation started, unless the investor asks the authority to apply the new rules.
  Status: new
  Source: R-27, R-48, R-49

- BL-152 Every rule remark names the regulation and paragraph it comes from, with numbers of the rule set of the project.
  Status: new
  Source: R-27, R-48

- BL-153 Under the current rules the program checks room height, window area to floor area (at least 1:8), stair step proportion, railing height and window sill height, each with the exceptions of its paragraph.
  Status: change
  Source: R-22, R-23, R-24, R-25, R-26, R-47

##### Feature: Checks from the regulation

- BL-154 The program checks that a door leaf and its fittings, and finishes, do not reduce a required clear width.
  Status: new
  Source: R-46

- BL-155 The program checks the usable width of stair flights and landings against the value of the regulation for the building type.
  Status: new
  Source: R-24, proposal

#### Module: Installations

##### Feature: Lighting and electrical

- IN-001 Light points, switches, sockets and circuits. Points are placed from corners and heights; dragging a switch onto a light creates a switching link; circuits sum load.
  Status: built
  Source: existing app/src/types/lighting/lighting.test.ts, issue #544

- IN-002 Pendants, tracks and LED strips. Pendants with cord length, tracks with spots, strips with length and W/m; counted in metres and pieces.
  Status: built
  Source: existing app/src/types/lighting/fixtures-lights.test.ts, issue #545

- IN-003 Electrical plan drawing. Symbols, dashed switching arcs, hollow requests and a legend.
  Status: built
  Source: existing app/src/types/lighting/lighting.test.ts, issue #546

- IN-004 Electrical scheme without walls. Board, circuits and points can exist without walls and be placed in a room later.
  Status: built
  Source: existing app/src/types/lighting/lighting.test.ts, issue #547

- IN-005 Single-line diagram. The electrical scheme draws a single-line diagram of board and circuits.
  Status: new
  Source: issue #548

##### Feature: Plumbing

- IN-006 Plumbing outlets from corners. Outlets are placed from named corners on the finished face; water/drain requests are resolved.
  Status: built
  Source: existing app/src/types/plumbing/plumbing.test.ts, issue #551

- IN-007 Plumbing and electrical sheets readable. Sheets for plumbing and electrics are at a readable scale without overlapping labels.
  Status: new
  Source: issue #552

##### Feature: Electrical

- IN-008 Electrical is its own item type. Electrical is a standalone item type with its own toolbox. It targets a space (a room, a set of rooms or the whole building) or starts blank, and is tagged with the developer stage by default.
  Status: new
  Source: issue #807

- IN-009 Lighting item type is offered as Electrical. Installations are separate item types: Electrical, Water and sewage, Heating, Ventilation (agreed 2026-12-14). The old Lighting type holds points, switches, sockets and circuits, so it is offered and named as Electrical; light fittings are placed in Interior design on its points.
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

- IN-013 Installations own connection points. Each installation item defines its connection points (sockets, light points, water outlets, drains, radiator and ventilation points). Interior design places fittings on them; the installation never depends on the interior.
  Status: new
  Source: issue #811

- IN-014 Utility connections are installation items aimed at the Plot. Connections to the grid, water main, sewer and gas are installation items whose target is the Plot, the one exception to "every target is a space".
  Status: new
  Source: issue #812

##### Feature: Heating checks

- IN-015 For a fireplace or a wood-burning room heater the program checks the room volume (4 m3 per kW, at least 30 m3), ventilation and air supply conditions.
  Status: new
  Source: R-74, R-118

##### Feature: Designing the installations

- IN-016 In Heating a person places the heat source, radiators, underfloor loops and pipe routes (no heat-loss sizing).
  Status: new
  Source: issue #809, proposal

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

- IR-004 Room sizes in cells and as YAML. Room sizes can be typed in cells or edited as YAML text, read by wall letter.
  Status: built
  Source: existing app/src/shell/rooms/rooms.test.ts, issue #484

- IR-005 Use a room you already have. A room card can point at an existing room; it rewires the tool and bins the empty own floor plan. On a house room it draws no walls of its own.
  Status: built
  Source: existing app/src/shell/rooms/rooms.test.ts, issue #485

- IR-006 Room from a trace or an Apple RoomPlan scan. A polygon trace (scaled by two points) or a RoomPlan JSON scan becomes a room with doors and windows.
  Status: built
  Source: existing app/src/shell/rooms/fromsource.test.ts, issue #488

- IR-007 Room from a photo. A photo of a room becomes an editable room via a vision model. Some details wait for an owner decision, recorded in the issue.
  Status: new
  Source: issue #489

- IR-008 Describe your room (text brief). A Polish or English text brief is parsed offline into a room draft; "Ask AI" uses the owner's own key. AI runs only through the service's account and limits; a person's own AI keys are not used.
  Status: change
  Source: existing app/src/shell/rooms/brief.test.ts, issue #490, owner https://claude.ai/code/project/chan_01S86adQzN7gmme4HyAwyGTa?thread=cmsg_01S86adQzN7gmme4HyAwyGTaFSnwZypGLiPJetJ3trHLoV

- IR-009 Inspiration rooms. Locked inspiration rooms can be started from; each has a buildable spec.
  Status: built
  Source: existing app/src/shell/rooms/inspirations.test.ts, issue #491

- IR-010 Save a room as an inspiration. The user saves a finished room as an inspiration to start from later.
  Status: new
  Source: issue #492

- IR-011 Several rooms in a one-room workspace without drawing. More rooms can be added to a room workspace from cards, without drawing walls. Some details wait for an owner decision, recorded in the issue.
  Status: new
  Source: issue #493

- IR-012 A room-only workspace does not suggest the Plot as next step. The next-step hint of a room workspace fits the room, not the house.
  Status: new
  Source: issue #495

##### Feature: Furniture placement

- IR-013 Place furniture against a wall. A dropped item snaps back-to-wall, edge-to-edge or into a corner and is hosted on the wall.
  Status: built
  Source: existing app/src/types/furnishing/kit.test.ts, issue #496

- IR-014 Furniture stays inside the room. Free placement near a wall is pushed back inside; an item reaching into a wall gets "To consider".
  Status: built
  Source: existing app/src/types/furnishing/inside.test.ts, issue #497

- IR-015 Placements follow their host wall. Wall-hosted items store wall id + offset; they move with the wall.
  Status: built
  Source: existing app/src/types/furnishing/furnishing.test.ts, issue #498

- IR-016 Clearance, clash and door swing checks. Items are checked for door swing, clash, clearance and ceiling height; a basin on a vanity is not a clash.
  Status: built
  Source: existing app/src/types/furnishing/furnishing.test.ts, issue #499

- IR-017 Auto-fit stretchable items to the wall. Built-ins, panels, shelves and tall units stretch to the free run of a wall; fixed items say why not.
  Status: built
  Source: existing app/src/types/furnishing/autofit.test.ts, issue #500

- IR-018 Furnish this room. One command places a standard set by room function on free walls, keeping doors and existing items clear.
  Status: built
  Source: existing app/src/types/furnishing/furnish.test.ts, issue #501

- IR-019 Furniture on the floor plan. The floor plan draws furniture of its own rooms with names.
  Status: built
  Source: existing app/src/types/floorplan/furniture.test.ts, issue #502

- IR-020 Real plan symbols instead of boxes. Furniture and fixtures show recognisable symbols on the plan and in elevations.
  Status: change
  Source: issue #503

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
  Source: issue #507

- IR-025 Wall-mounted generic items carry a mount flag. Generic wall items (wall cabinet, TV, picture) are marked as wall-mounted in the library.
  Status: new
  Source: issue #508

##### Feature: Built-in joinery

- IR-026 Built-in joinery fits the wall. A built-in (wardrobe, bookcase, TV wall, pantry) fills the free run between corners, doors and other items.
  Status: built
  Source: existing app/src/types/furnishing/builtin.test.ts, issue #509

- IR-027 Built-in sections (doors, drawers, open). A built-in is split into sections; free widths share what fixed ones leave.
  Status: built
  Source: existing app/src/types/furnishing/builtin.test.ts, issue #510

- IR-028 Built-in up to the ceiling, plinth, materials. Height to ceiling follows the room's clear height; a plinth and two materials (carcass, fronts) are counted in quantities.
  Status: built
  Source: existing app/src/types/furnishing/builtin.test.ts, issue #511

##### Feature: Space blocks and real products

- IR-029 Space block is the fact, product fills it. An interior object is a space block; a real product is assigned into it with a size check and can be swapped.
  Status: built
  Source: existing app/src/types/furnishing/blocks.test.ts, issue #512

- IR-030 Look switch - block, shape, product. Each item shows as block, generic shape or product in plan, elevation and 3D.
  Status: built
  Source: existing app/src/types/furnishing/blocks.test.ts, issue #513

##### Feature: Styles and prices

- IR-031 Style palettes. Six styles with palettes and price levels; 3D colours and Furnish this room follow the style.
  Status: built
  Source: existing app/src/types/furnishing/styles.test.ts, issue #514

- IR-032 Live price total of placed items. The price total sums catalogue prices of placed items by category; items without price are listed, not guessed.
  Status: built
  Source: existing app/src/types/furnishing/price.test.ts, issue #515

##### Feature: Kitchen

- IR-033 Kitchen runs with units and worktop. Units are laid along a wall in runs; the worktop is generated between tall units.
  Status: built
  Source: existing app/src/types/kitchen/kitchen.test.ts, issue #516

- IR-034 Kitchen front elevation. A front elevation drawing with dimension chains; units over the ceiling in red.
  Status: built
  Source: existing app/src/types/kitchen/kitchen.test.ts, issue #517

- IR-035 Kitchen corners. Legs snap to the corner; a blind corner unit and overlapping legs are reported.
  Status: built
  Source: existing app/src/types/kitchen/corners.test.ts, issue #518

- IR-036 Corner units (blind corner, carousel). The catalogue offers corner units that fill the corner.
  Status: new
  Source: issue #519

- IR-037 Kitchen price and order list. Rates per metre by unit type plus worktop; own rates replace defaults; the order list is priced.
  Status: built
  Source: existing app/src/types/kitchen/kitchen.test.ts, issue #520

- IR-038 Kitchen units in 3D. Kitchen units appear in the 3D view as shapes, like other furniture.
  Status: new
  Source: issue #521

- IR-039 Hood over the hob. A hood can be placed above the hob.
  Status: built
  Source: existing app/src/types/kitchen/round10.test.ts, issue #522

- IR-040 The "sink unit blocks window" check fires only for tall items. The window-blocked check ignores base units below the sill.
  Status: built
  Source: existing app/src/types/kitchen/round10.test.ts, issue #523

- IR-041 Kitchen order list scoped to the kitchen. The kitchen order list names the kitchen, not "whole house".
  Status: built
  Source: existing app/src/types/schedule/shopping.test.ts, issue #524

- IR-042 Kitchen run placement does not slide. A run starts where the user puts it; offset from the corner is visible and editable.
  Status: built
  Source: existing app/src/types/kitchen/corners.test.ts, issue #525

##### Feature: Bathroom

- IR-043 Bathroom set. The bathroom template creates room sheet, tiles, fixtures, plumbing, lighting, 3D view and order list, wired in one changeset, shown as one room in the sidebar.
  Status: built
  Source: existing app/src/types/bathroom/bathroom.test.ts, issue #526

- IR-044 WC and fixture clearances. WC axis distance to neighbours (400 mm) and side walls is checked; door-swing overlap is info.
  Status: built
  Source: existing app/src/types/bathroom/clearance.test.ts, issue #527

- IR-045 Bathroom order list. One order list of fixtures, tiles and products per room.
  Status: built
  Source: existing docs/dev/e2e/run.mjs, issue #528

- IR-046 Bathroom catalogue gaps. The catalogue has 120×120 tiles, walk-in screens, linear drains, double basins, rain showers.
  Status: new
  Source: issue #529

##### Feature: Finishes and tiles

- IR-047 Tile layout per surface. Assigning a tile product to a surface creates a band; pieces, cuts, packs, adhesive and grout are counted.
  Status: built
  Source: existing app/src/types/cladding/behaviour.test.ts, issue #531

- IR-048 Optimise the tile start point. One command removes narrow cuts, preferring symmetric edge cuts.
  Status: built
  Source: existing app/src/types/cladding/behaviour.test.ts, issue #532

- IR-049 Finish options A/B. Finishes have options; Duplicate as B copies and activates B; each option has area and cost.
  Status: built
  Source: existing app/src/types/cladding/behaviour.test.ts, issue #533

- IR-050 Every finish family (paint, wallpaper, slats, boards, ceilings). Paint (litres, coats, primer), wallpaper rolls, slats and battens, laminate packs, ceiling systems and floor build-up are computed.
  Status: built
  Source: existing app/src/types/cladding/finishes.test.ts, issue #534

- IR-051 One product on a whole room. applyToSurfaces puts one product on every surface of a room.
  Status: built
  Source: existing app/src/types/cladding/finishes.test.ts, issue #535

- IR-052 Fixtures drawn on tile sheets and joints near fixtures. Tiler sheets show fixtures against each surface and report fixture edges a few mm from a joint.
  Status: built
  Source: existing app/src/types/cladding/fixtures-on.test.ts, issue #536

- IR-053 Floor tiles on the floor plan. Floor tile pieces are drawn on the floor plan of their room. Known fault: issue #879.
  Status: change
  Source: existing app/src/types/floorplan/finishes.test.ts, issue #537, issue #879

- IR-054 Finishes list surfaces by room name. Surfaces are labelled with the room's name, not "Room 1 · Wall S1".
  Status: built
  Source: existing app/src/types/cladding/roomname.test.ts, issue #538

- IR-055 Set the floor finish from the room. Selecting a room offers its floor finish directly.
  Status: built
  Source: existing app/src/types/floorplan/editor/floorFinish.test.ts, issue #539

- IR-056 Copy to similar surfaces skips tiled surfaces. "Copy to similar surfaces" does not overwrite surfaces that already have tiles. Some details wait for an owner decision, recorded in the issue.
  Status: new
  Source: issue #540

- IR-057 Tiles listed by name. Tile products are listed by name, not by code.
  Status: new
  Source: issue #541

- IR-058 Tiles visible in 3D. Tile bands render with joints visible in 3D. Known fault: issue #848.
  Status: change
  Source: existing app/src/types/model/r2.test.ts, issue #542, issue #848

- IR-059 Client-ready interior materials in 3D. Finishes show textures (marble, wood) in 3D instead of clay colours.
  Status: new
  Source: issue #543

##### Feature: Room sheet and wall elevations

- IR-060 Room sheet - surfaces, plan and wall unfolding. The room sheet lists surfaces with corners, net areas, finishes, services; plan with cm dimensions; wall unfolding with tiles.
  Status: built
  Source: existing app/src/types/room/room.test.ts, issue #553

- IR-061 Wall elevations show what is on the wall. The unfolding draws wall-hosted furniture, built-ins and their mounting heights.
  Status: built
  Source: existing app/src/types/room/elevation.test.ts, issue #554

- IR-062 Room sheets for all rooms. One action creates room sheets for every room that has none.
  Status: built
  Source: existing app/src/types/room/room.test.ts, issue #555

- IR-063 Finishes schedule and reflected ceiling plan. The room sheet has a finishes schedule (floor/walls/ceiling), a floor finishes plan and a reflected ceiling plan.
  Status: built
  Source: existing app/src/types/room/room.test.ts, issue #556

##### Feature: Interior design

- IR-064 One Interior design item per room or space. Interior design is one item type with one shared tool. Each item targets one space (a room is a one-room space).
  Status: new
  Source: issue #813

- IR-065 Layers inside an interior design. An Interior design item has layers (furniture, wall coverings, fittings, equipment) that can be shown or hidden. Walls are referenced from the Building, never copied.
  Status: new
  Source: issue #814

- IR-066 Fittings sit on installation connection points. A fitting (socket cover, tap, WC, lamp) is a placement with a product that sits on one connection point of an installation. Interior and installations are not forced to integrate: a fitting without a point shows a warning, and there is no request flow.
  Status: new
  Source: issue #815

- IR-067 One Interior design card; room and room type are picked inside. The gallery has a single "Interior design" card. On first open the item asks which room to design (a room of an existing Building, or a blank floor) and its room type (kitchen, bathroom, bedroom, living, office, kids, hall, garage, other). The tools for that type (kitchen runs, tiles, furniture, finishes, lighting fittings) are inside the item. The item is saved in the workspace under the room's name.
  Status: new
  Source: issue #961

##### Feature: Bathroom checks

- IR-068 The program checks that a fully enclosed shower cabin is at least 1.5 m2 and that bathroom and toilet doors open outwards.
  Status: new
  Source: R-79, R-119

#### Module: Products

##### Feature: Catalogue and products

- PR-001 The Catalog publishes every product with stable ids. The Catalog item publishes all products (ProductRef) with stable URNs; an empty catalog publishes a valid placeholder.
  Status: built
  Source: existing app/src/types/library/library.test.ts, issue #557

- PR-002 A new Catalog starts with generic finishes of every kind. A new library is seeded with generic finishes (paint, plaster, boards, panels, tiles) with indicative prices.
  Status: built
  Source: existing app/src/types/library/library.test.ts, issue #558

- PR-003 Catalog page with search and filters. The Catalog page lists products, wall types and opening types grouped, filtered by words, group, size, supplier and price presence.
  Status: built
  Source: existing app/src/shell/pages/catalog/model.test.ts, issue #559

- PR-004 Where a product is used. Each entry shows the items that use it, directly or through another item.
  Status: built
  Source: existing app/src/shell/pages/catalog/model.test.ts, issue #560

- PR-005 Product geometry and plan symbol. A product gets size, model asset and plan symbol; uploaded models are converted Z-up → Y-up with the pivot at the floor centre.
  Status: built
  Source: existing app/src/types/library/library.test.ts, issue #561

- PR-006 Catalogue hygiene checks. Tiles without actual size and products without a price are flagged.
  Status: built
  Source: existing app/src/types/library/library.test.ts, issue #562

- PR-007 Import a catalogue. Importing a catalogue merges by id; "add" mode suffixes clashing ids.
  Status: built
  Source: existing app/src/types/library/library.test.ts, issue #563

- PR-008 Catalogue gaps reported by testers. The starter catalogue contains HS sliding doors, shower screens, rain showers, kitchen islands, 1000 mm units and side-by-side fridges.
  Status: new
  Source: issue #565

- PR-009 Own products show a name, not an internal link. Products created by the user show their name everywhere, never "renovation/catalog#new-product".
  Status: built
  Source: existing issue-566, issue #566

##### Feature: Prices

- PR-010 Dated prices with source. Prices are dated observations with a source; the latest wins; per-m² prices are derived. Known fault: issue #903.
  Status: change
  Source: existing app/src/types/library/library.test.ts, issue #567, issue #903

- PR-011 A price entered in furniture is stored in the Catalog. Setting a furniture price of a Catalog product adds a price to the Catalog.
  Status: built
  Source: existing app/src/types/library/commands.ts, issue #568

##### Feature: Wall and opening types

- PR-012 Wall types with custom build-ups. The Catalog holds wall types with layers; thickness and U are computed.
  Status: built
  Source: existing app/src/types/library/library.test.ts, issue #569

- PR-013 Real Polish wall types. The Catalog offers common Polish wall build-ups.
  Status: built
  Source: existing app/src/types/library/library.test.ts, issue #570

##### Feature: Adding products

- PR-014 Add from… dialog with six sources. Catalog › "Add from…" has six tabs - generic, open libraries, product link, BIM portal, upload, draw your own. Each entry carries source and licence.
  Status: built
  Source: existing app/src/types/library/sources/sources.test.ts, issue #571

- PR-015 Open libraries (Poly Haven, Art Institute of Chicago). Search CC0 textures and models and public-domain paintings with real sizes.
  Status: built
  Source: existing app/src/types/library/sources/sources.test.ts, issue #572

- PR-016 Paste a product link. A shop link is read (JSON-LD, Open Graph, page text) into a product with sizes and kind; shop photos are hotlinked, never copied.
  Status: change
  Source: issue #573

- PR-017 BIM portal products. Products from BIM portals are recognised; their files are kept in the project but not shared.
  Status: built
  Source: existing app/src/types/library/sources/sources.test.ts, issue #574

- PR-018 Upload a product sheet, IFC, model or tile photo. Uploads read name, maker, code and sizes from a PDF sheet, IFC properties, or a tile size from the name.
  Status: built
  Source: existing app/src/types/library/sources/sources.test.ts, issue #575

- PR-019 Draw your own product. Own sizes on a generic shape, options clamped where the shape has them.
  Status: built
  Source: existing app/src/types/library/sources/sources.test.ts, issue #576

- PR-020 Full workspace export drops non-shareable files. The .myhouse.json export leaves out files whose licence forbids sharing, like the catalogue export does.
  Status: built
  Source: existing issue-577, issue #577

##### Feature: External connectors

- PR-021 Feed-file connector (CSV/JSON/URL). Shop and manufacturer feeds and the owner's price lists are imported from a file or URL.
  Status: new
  Source: issue #578

- PR-022 Bimstore public API. Search and add products from the free Bimstore API.
  Status: new
  Source: issue #579

- PR-023 BIMobject connector. Search and add BIMobject products. Some details wait for an owner decision, recorded in the issue.
  Status: new
  Source: issue #580

- PR-024 Sekocenbud prices. Construction prices from Sekocenbud. Some details wait for an owner decision, recorded in the issue.
  Status: new
  Source: issue #581

##### Feature: Products

- PR-025 One Products item holds the workspace's products. A workspace keeps its own products in a Products item that holds many, so a project still works if the source disappears.
  Status: new
  Source: issue #816

- PR-026 Every product records how it got in. Each product is referenced (live link plus last good snapshot), copied (dated snapshot with source), uploaded (IFC, GLB, sheet, photo) or built (drawn by the user).
  Status: new
  Source: issue #817

- PR-027 Copy on use with an update check. By default a product is copied into the workspace when first used, and the app checks the source for updates and offers them.
  Status: new
  Source: issue #818

##### Feature: Catalog

- PR-028 Global catalog of all products, always available without a workspace. The sidebar Catalog opens one big catalog of all products (like a building market: OBI, Castorama), independent of any workspace. It never asks the user to pick a workspace first. From any product the user can add it to a workspace.
  Status: new
  Source: issue #965

#### Module: Analysis

##### Feature: Regulation checks

- AN-001 Room use from names. Room uses are read from Polish and English names; an authored use wins.
  Status: built
  Source: existing app/src/engine/rules.test.ts, issue #459

- AN-002 Door width rules (WC, rooms, main entrance). Doors to rooms, WC and main entrance are checked against WT minimum widths with a widen quick fix.
  Status: built
  Source: existing app/src/engine/rules.test.ts, issue #460

- AN-003 Garage gate at least 2.60 × 2.00 m. A garage without a gate, or with a narrow gate, is an error with a widen fix.
  Status: built
  Source: existing app/src/engine/rules.test.ts, issue #461

- AN-004 Ventilation and windows in sanitary rooms and kitchens. Sanitary rooms and kitchens without a window or ventilation marker get a remark; a ventilation property clears it.
  Status: built
  Source: existing app/src/engine/rules.test.ts, issue #462

- AN-005 Daylight ratio 1:8. Rooms for people and kitchens with window-to-floor ratio below 1:8 get a remark; halls are exempt.
  Status: built
  Source: existing app/src/engine/rules.test.ts, issue #463

- AN-006 Clear height ≥ 2.50 m for rooms for people. Rooms for people under 2.50 m clear height get a remark; hall and WC exempt.
  Status: built
  Source: existing app/src/engine/rules.test.ts, issue #464

- AN-007 Citations and verify labels. Verified law rules cite WT 2026; unverified ones keep a "verify" label; practice rules never carry it.
  Status: built
  Source: existing app/src/engine/rules.test.ts, issue #465

- AN-008 Door checks in partitions and at junctions. Wide hinged doors in partitions and leaves hitting walls give "To consider"; garage doors across junctions are reported.
  Status: built
  Source: existing app/src/types/floorplan/doors.test.ts, issue #466

- AN-009 Garage door EI 30 (practice). The door between garage and house should be EI 30 self-closing (practice rule).
  Status: built
  Source: existing app/src/kernel/rules/pack.ts, issue #467

- AN-010 Rule engine runs the YAML rule packs. The engine loads the rule packs in docs/design/standards/rules and evaluates each rule; each rule id in a pack is one atomic check.
  Status: new
  Source: issue #468

- AN-011 Project legal basis WT 2026 or WT 2002 (transitional). The project chooses WT 2026 (default) or the transitional WT 2002 basis.
  Status: new
  Source: issue #469

- AN-012 WT paragraph numbers verified. Every WT 2026 citation is checked against the official text and its "verify" marker removed.
  Status: new
  Source: issue #470

- AN-013 U-value of exterior walls. U is computed by ISO 6946 from layer λ; above 0.20 is "To fix"; unknown λ gives one "To consider" per type, never a guessed U.
  Status: built
  Source: existing app/src/types/floorplan/walltypes-house.test.ts, issue #471

- AN-014 U-values for every envelope element. Roofs, floors on ground and openings get U-values checked against the legal basis.
  Status: new
  Source: issue #472

- AN-015 Thermal bridges and airtightness. Linear thermal bridges at junctions and the airtightness layer continuity are marked.
  Status: new
  Source: issue #473

- AN-016 Simplified energy estimate. An EP indicator estimate, marked as not a certificate.
  Status: new
  Source: issue #474

- AN-017 Remark counts agree everywhere. The overview "To fix" count, the Issues pane and the item badge show the same numbers.
  Status: new
  Source: issue #475

- AN-018 Fewer remarks while still drawing. Remarks that only make sense for a finished plan are held back while the plan is being traced or drawn. Some details wait for an owner decision, recorded in the issue.
  Status: new
  Source: issue #476

##### Feature: Schedules

- AN-019 Room schedule with PN-ISO 9836 classes. Rooms are grouped by area class (main/auxiliary usable, service, circulation) with totals; levels and room schedules agree.
  Status: built
  Source: existing app/src/types/schedule/joinery.test.ts, issue #604

- AN-020 Door and window schedule by type. Openings grouped into types with marks, symbol, size and count; the garage gate is not a door.
  Status: built
  Source: existing app/src/types/schedule/joinery.test.ts, issue #605

- AN-021 Group, sort, filter and calculated columns. Schedules group by Level ▸ Room, sort, filter, and add calculated columns with unit checks.
  Status: built
  Source: existing app/src/types/schedule/schedule.test.ts, issue #606

- AN-022 Export CSV and XLSX. Schedules export CSV for Polish spreadsheets and well-formed XLSX.
  Status: built
  Source: existing app/src/types/schedule/schedule.test.ts, issue #607

- AN-023 Import edited schedule values back. Values edited in a spreadsheet are imported back into the model.
  Status: new
  Source: issue #608

- AN-024 Schedules never show raw ids. Kinds in English, level ids as names, room URNs as number and name.
  Status: built
  Source: existing app/src/types/schedule/schedule.test.ts, issue #609

- AN-025 Stage slicer on schedules. The construction stage slicer filters schedule rows and recomputes totals. Known fault: issue #884.
  Status: change
  Source: existing app/src/types/schedule/stage.test.ts, issue #610, issue #884

- AN-026 Roof line in schedules. Schedules can list roofs (area, pitch, build-up).
  Status: built
  Source: existing issue-611, issue #611

- AN-027 Schedule title follows its template. The schedule item title changes with the template it shows.
  Status: built
  Source: existing issue-612, issue #612

- AN-028 Subtotals at the top. An option to show totals above the rows.
  Status: built
  Source: existing issue-613, issue #613

- AN-029 A schedule is wired to the right sources. A new schedule connects to the workspace's floor plans, never to wrong sources that give 0 rows and "Up to date".
  Status: built
  Source: existing app/src/types/schedule/schedule.test.ts, issue #614

##### Feature: Shopping and order lists

- AN-030 Shopping list per room. A schedule of everything chosen per room (furniture, lights, finish products) with supplier, link, quantity, price and total.
  Status: built
  Source: existing app/src/types/schedule/shopping.test.ts, issue #615

- AN-031 Track spots split per room. Track spots that cover several rooms are listed per room. Some details wait for an owner decision, recorded in the issue.
  Status: new
  Source: issue #616

##### Feature: Cost estimate

- AN-032 Cost estimate item. Priced quantities - your price, then catalogue, then the typical price; own lines; VAT; net/VAT/gross; CSV. Known fault: issue #903.
  Status: change
  Source: existing app/src/types/costs/costs.test.ts, issue #617, issue #903

- AN-033 Estimated cost on the workspace page. The workspace shows "Estimated cost" (gross) from the estimate.
  Status: built
  Source: existing app/src/types/costs/compute.ts, issue #618

- AN-034 Estimate pulls model quantities. Floor m² per room and door/window counts come into the estimate from the model.
  Status: built
  Source: existing app/src/types/costs/costs.test.ts, issue #619

- AN-035 Own lines linked to a quantity. An own labour line can be tied to a model quantity so it updates when the drawing changes.
  Status: built
  Source: existing app/src/types/costs/costs.test.ts, issue #620

- AN-036 Tiles priced by order quantity. Tiles are priced by packs with waste, adhesive and grout are priced.
  Status: built
  Source: existing app/src/types/costs/costs.test.ts, issue #621

- AN-037 VAT rate per line. Each line can have its own VAT rate (8% / 23%).
  Status: built
  Source: existing app/src/types/costs/costs.test.ts, issue #622

- AN-038 Duplicate-product note names the lines. "N lines repeat a product" lists which lines.
  Status: built
  Source: existing app/src/types/costs/costs.test.ts, issue #623

- AN-039 Cost per construction stage. The Construction stages page shows cost per stage.
  Status: built
  Source: existing app/src/shell/stages/overview.test.ts, issue #624

- AN-040 Purchase tracking. Each line can be marked ordered/bought with the actual price (house version 4 "purchases"). Some details wait for an owner decision, recorded in the issue.
  Status: new
  Source: issue #625

##### Feature: All analyses

- AN-041 Analysis items read the semantic layer through a scope filter. Schedule, Cost, Regulation check and Shopping list read the automatic semantic layer with a scope filter (items, space, stage, status). They never point at an item directly.
  Status: new
  Source: issue #819

#### Module: Documents

##### Feature: Sections and elevations

- DC-001 Section through the building. A section line cuts walls (hatched), slabs, foundations, terrain and the roof build-up, with level marks and a height chain.
  Status: built
  Source: existing app/src/types/section/section.test.ts, issue #582

- DC-002 Façade elevations. Four façade elevations from the model with openings, roof, plinth to terrain and eaves/ridge marks, named by the project north.
  Status: built
  Source: existing app/src/types/section/section.test.ts, issue #583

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
  Source: issue #588

##### Feature: Sheets and print

- DC-008 Add a drawing to the sheet on screen. Add drawing lists every drawing by name and places it on the current sheet (connect + place in one step).
  Status: built
  Source: existing app/src/types/sheet/editor/chrome.test.tsx, issue #589

- DC-009 Place all drawings automatically. Arrange places one drawing per sheet or a grid over as few sheets as needed.
  Status: built
  Source: existing app/src/types/sheet/layout.test.ts, issue #590

- DC-010 Title block with a form. The title block shows project, stage, title, scales, date, sheet number and author; it opens a form with Address and Client.
  Status: built
  Source: existing app/src/types/sheet/layout.test.ts, issue #591

- DC-011 Title block licence field. The title block has a field for the designer's licence number.
  Status: new
  Source: issue #592

- DC-012 True scale and scale captions. Each viewport prints its true scale; elevations of a permit set stay at 1:100.
  Status: built
  Source: existing app/src/types/sheet/layout.test.ts, issue #593

- DC-013 Check before print. Pre-print checks flag views that do not fit and non-standard scales, each with a one-click fix; fit warnings do not contradict.
  Status: built
  Source: existing app/src/types/sheet/editor/chrome.test.tsx, issue #594

- DC-014 Vector PDF export. Sheets export as vector PDF true to scale; empty sheets are skipped.
  Status: built
  Source: existing app/src/types/sheet/sheet.test.ts, issue #595

- DC-015 PDF file name from the project. The exported PDF is named after the workspace and revision, not "Sheets-rev-draft.pdf".
  Status: built
  Source: existing issue-596, issue #596

- DC-016 Stale sheet after a change. A change to a placed drawing after issue marks its sheets stale.
  Status: built
  Source: existing app/src/types/sheet/sheet.test.ts, issue #597

- DC-017 Tiler sheet set. Overview + one page per surface + quantities, with cut numbers and start tile.
  Status: built
  Source: existing app/src/types/sheet/sheet.test.ts, issue #598

- DC-018 Interior drawings on sheets. Electrical plan, plumber sheet and kitchen front render as viewports.
  Status: built
  Source: existing app/src/types/sheet/sheet.test.ts, issue #599

- DC-019 Schedules on sheets. Printed schedules never truncate, keep headings and subtotals, and continue across pages.
  Status: built
  Source: existing app/src/types/sheet/layout.test.ts, issue #600

- DC-020 A schedule added to a sheet lands on that sheet. Adding a schedule to the sheet on screen puts it there instead of on a new sheet.
  Status: built
  Source: existing issue-601, issue #601

- DC-021 Printed plans show furniture by the chosen template. New sheet sets use the "working" view template (nothing hidden, 1:100) instead of "permit".
  Status: built
  Source: existing app/src/types/sheet/model.ts, issue #602

- DC-022 Room number on sheets. Room sheets show the room number in the title.
  Status: built
  Source: existing issue-603, issue #603

- DC-023 Room number on tiler sheets. Tiler sheets inside a Sheets item (unfolding, surfaces, quantities, title block room field) name the room by its number and name, "R07 Bathroom", as room sheets do since PR #836. Today they show the room id from the surface URN (R01 for a room renumbered to 7).
  Status: built
  Source: existing issue-837, issue #837

##### Feature: Renders and images

- DC-024 Render shots. A render item stores camera shots and publishes an image; a changed camera, size or option drops the stale image.
  Status: built
  Source: existing app/src/types/render/render.test.ts, issue #626

- DC-025 AI image of a render. An AI image is made from a render with the style and the user's words, using the owner's own fal.ai key. AI runs only through the service's account and limits; a person's own AI keys are not used.
  Status: change
  Source: existing app/src/types/render/ai.test.ts, issue #627, owner https://claude.ai/code/project/chan_01S86adQzN7gmme4HyAwyGTa?thread=cmsg_01S86adQzN7gmme4HyAwyGTaFSnwZypGLiPJetJ3trHLoV

- DC-026 Depth control for AI renders. The AI render uses a depth map as well as edges.
  Status: new
  Source: issue #628

##### Feature: Exports

- DC-027 DXF/DWG export of sheets and views. Sheets and views export to DXF at 1:1 with layers.
  Status: new
  Source: issue #629

- DC-028 IFC export. The building exports as IFC 4.
  Status: new
  Source: issue #630

- DC-029 GLB / OBJ export of the 3D model. The 3D model exports as GLB and OBJ.
  Status: new
  Source: issue #631

- DC-030 Blob manifest carries a licence field; files that may not be shared stay out of exports. A workspace export is complete and honest about rights. Every file entry carries the licence field that the share filter reads. Products used in the workspace travel with it. Importing a bundle that holds several workspaces asks which ones to import.
  Status: new
  Source: issue #916

##### Feature: All documents

- DC-031 Documents read the semantic layer through a scope filter. Sections, 3D views, sheets and exports read the automatic semantic layer with a scope filter (items, space, stage). They never point at an item directly.
  Status: new
  Source: issue #820

##### Feature: Export

- DC-032 Workspace export carries placed products with name and price. A workspace export carries the products placed in it, with their name and price, so the costs in the file match the in-app estimate. Today a placed sample product travels only as an id (fill: "sample:sofa-lund-3") and costs.yaml is empty, while the app's estimate shows the line. Split from #857 (Muse, live test of PR #833).
  Status: new
  Source: issue #922

##### Feature: Permit design set

- DC-033 A person produces the floor plans, sections and elevations of a Polish architectural design at 1:100 or larger.
  Status: new
  Source: owner https://claude.ai/code/project/chan_01S86adQzN7gmme4HyAwyGTa?thread=cmsg_01S86adQzN7gmme4HyAwyGTaFSnwZypGLiPJetJ3trHLoV, R-28

- DC-034 For alteration work the drawings show existing and designed elements so they can be told apart.
  Status: new
  Source: R-29, R-8

- DC-035 Usable areas in the permit set are calculated by the rule of the regulation on the scope of a building design.
  Status: new
  Source: R-30

- DC-036 Every sheet of the set has a title block, and a list shows what is still missing for a complete set. A licensed designer prepares and signs the permit design; the program says so.
  Status: new
  Source: owner https://claude.ai/code/project/chan_01S86adQzN7gmme4HyAwyGTa?thread=cmsg_01S86adQzN7gmme4HyAwyGTaFSnwZypGLiPJetJ3trHLoV, proposal

- DC-037 A person produces the plot development plan drawn on a map, at the scale the regulation requires. Its required content and the descriptive part of the design are not yet researched.
  Status: new
  Source: owner https://claude.ai/code/project/chan_01S86adQzN7gmme4HyAwyGTa?thread=cmsg_01S86adQzN7gmme4HyAwyGTaFSnwZypGLiPJetJ3trHLoV, proposal

#### Module: Files

##### Feature: Documents and photos

- FL-001 Documents with versions, tags and kind. Files are stored with versions (same name stacks), tags and a kind suggested from name and content.
  Status: built
  Source: existing app/src/types/documents/documents.test.ts, issue #669

- FL-002 Use a PDF as an underlay. A PDF document can become a new underlay connected to just that file.
  Status: built
  Source: existing app/src/types/documents/documents.test.ts, issue #670

- FL-003 Uploads stored without camera location. Images are cleaned of GPS/XMP before storing.
  Status: built
  Source: existing app/src/sdk/image-clean.test.ts, issue #671

- FL-004 Photos with pins and room links. Photos carry EXIF date/orientation, pins, direction and element links; the room under a pin is found.
  Status: built
  Source: existing app/src/types/photos/photos.test.ts, issue #672

- FL-005 Large files (photos, PDFs) beyond the link size. Photos and PDFs travel with the workspace between devices.
  Status: new
  Source: issue #673

##### Feature: Measurements

- FL-006 Survey readings with verification. Readings are added as "to verify"; approve makes them measured with method, who and when.
  Status: built
  Source: existing app/src/types/survey/survey.test.ts, issue #674

- FL-007 Phone measuring wall by wall. The phone guides wall-by-wall measuring with a keypad, offline drafts and one batch upload.
  Status: built
  Source: existing app/src/types/survey/capture/capture.test.ts, issue #675

- FL-008 Survey checks (diagonals, sums, outliers). Diagonal deviations, segment sums, repeated readings and outliers are checked.
  Status: built
  Source: existing app/src/types/survey/survey-r1.test.ts, issue #676

- FL-009 Map readings onto the plan. Readings are matched to plan sides and applied as one changeset with measured claims.
  Status: built
  Source: existing app/src/shell/mapping/replay.test.ts, issue #677

##### Feature: PDF and image underlays

- FL-010 Calibrate a PDF or image page by two points. Two points and a distance set the scale; declared vs measured scale is compared; a check pair reports the residual.
  Status: built
  Source: existing app/src/types/underlay/underlay.test.ts, issue #678

- FL-011 Lock, crop, opacity, rotation. A calibrated page is locked; crop, opacity and rotation can be set.
  Status: built
  Source: existing app/src/types/underlay/underlay.test.ts, issue #679

- FL-012 PDF vector lines as a snap layer. PDF drawing lines are extracted, cleaned and published in mm for snapping and tracing.
  Status: built
  Source: existing app/src/types/underlay/vectors.test.ts, issue #680

- FL-013 Scale readout to check calibration. A readout shows the measured scale and the length of any picked line while tracing.
  Status: new
  Source: issue #681

- FL-014 DXF/DWG as underlay or walls. A DXF/DWG file is used as underlay or converted to walls.
  Status: new
  Source: issue #682

#### Module: Neighbourhood plan

##### Feature: Neighbourhood plan

- NB-001 Optional neighbourhood / spatial plan module. An optional module, hidden by default, for the area around several plots (spatial plan context). Some details wait for an owner decision, recorded in the issue.
  Status: new
  Source: issue #341

##### Feature: Area around the plots

- NB-002 An optional view, hidden until switched on, shows several plots and their buildings together with distances between them.
  Status: new
  Source: issue #341, proposal

### 3.3 Usability requirements
- QU-001 The interface meets WCAG 2.2 level AA and this is checked by script and by hand before a release.
  Status: change
  Source: R-103, R-104, existing docs/dev/a11y/audit.mjs
- QU-002 The whole interface is available in Polish and in English.
  Status: change
  Source: issue #719, R-105, proposal
- QU-003 A first-time user creates a room with a door and a window without outside help within 5 minutes.
  Status: new
  Source: proposal

- QU-004 Faults reported in the open issues of the existing product are corrected.
  Status: new
  Source: issue #841, issue #850, issue #854, issue #855, issue #865, issue #867, issue #869, issue #871, issue #872, issue #876, issue #877, issue #882, issue #886, issue #888, issue #891, issue #893, issue #896, issue #897, issue #898, issue #900, issue #909, issue #920, issue #986
- SH-032 Everything that can be done on a computer can be done on a tablet and on a phone, including drawing and editing walls, rooms and fittings.
  Status: new
  Source: owner https://claude.ai/code/project/chan_01S86adQzN7gmme4HyAwyGTa?thread=cmsg_01S86adQzN7gmme4HyAwyGTaFSnwZypGLiPJetJ3trHLoV
- SH-033 All drawing works with touch and with a stylus, and every drag has a way without dragging.
  Status: new
  Source: owner https://claude.ai/code/project/chan_01S86adQzN7gmme4HyAwyGTa?thread=cmsg_01S86adQzN7gmme4HyAwyGTaFSnwZypGLiPJetJ3trHLoV, R-36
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
- SH-047 A palm resting on the screen does not draw while a pen is used.
  Status: new
  Source: proposal
- WS-033 Quiet impact banner. The "Important consequences / pinned dependents fall behind" banner appears only when it needs a decision, never stacked three deep. Some details wait for an owner decision, recorded in the issue.
  Status: new
  Source: issue #654
- WS-038 Compare shows names, not code. The compare and duplicate views show element names and plain words.
  Status: new
  Source: issue #658
- SH-037 A deleted workspace can be brought back for 30 days.
  Status: new
  Source: proposal
- SH-019 Redo kept across a reload. Redo steps survive a page reload. Some details wait for an owner decision, recorded in the issue.
  Status: new
  Source: issue #713
- PF-002 Drafts survive a reload. Unsaved drafts survive a reload and are rebased when the version moved; conflicts offer keep mine / take theirs. With two people in a project, saving, discarding and restoring never take away the other person's changes; how this works is decided in design. Known fault: issue #924.
  Status: change
  Source: existing app/src/runtime/runtime.test.ts, issue #726, owner https://claude.ai/code/project/chan_01S86adQzN7gmme4HyAwyGTa?thread=cmsg_01S86adQzN7gmme4HyAwyGTaFSnwZypGLiPJetJ3trHLoV, issue #924
- PF-008 Conflicts detected per field. Draft rebase conflicts are found per field, not per part. Some details wait for an owner decision, recorded in the issue.
  Status: new
  Source: issue #729
- WS-006 Home "Upload a file" works. The Upload a file card on Home opens a file picker and starts a workspace from the file (PDF → underlay).
  Status: new
  Source: issue #638
- BL-134 One Building card; 2D and 3D are view modes, not item types. The gallery has a single "Building" card. Plan and 3D are view modes of the same item (#823), not separate item types. The separate "3D model" item type is no longer offered.
  Status: new
  Source: issue #962
- BL-150 A person starts a flat without creating a plot and sees no stages that apply only to a house.
  Status: new
  Source: proposal
- SH-025 Complete Polish UI. With Polish chosen, every screen is Polish (one language per screen). Some details wait for an owner decision, recorded in the issue.
  Status: change
  Source: issue #719
- SH-026 Units setting applies everywhere. The mm/cm/m display setting applies to every field and drawing; number formats are consistent.
  Status: change
  Source: issue #720
- SH-030 Each screen first shows what a person designing their own home needs; professional settings and values are one step away and lose nothing.
  Status: new
  Source: owner https://claude.ai/code/project/chan_01S86adQzN7gmme4HyAwyGTa?thread=cmsg_01S86adQzN7gmme4HyAwyGTaFSnwZypGLiPJetJ3trHLoV, R-43
- SH-031 Professional terms have a plain name beside them or an explanation where they appear.
  Status: new
  Source: proposal
- SH-034 Loading, empty and error states each say what happened and what to do next.
  Status: new
  Source: R-45

- BL-123 Section box and cutaway. A section box and cutaway reveal the inside; room 3D views open cut open.
  Status: change
  Source: issue #455

### 3.4 Performance requirements
- QP-001 On a mid-range phone and connection the first screen is usable within 2.5 seconds and an input answers within 200 milliseconds (75th percentile).
  Status: new
  Source: R-110, proposal
- QP-002 The service is available 99.5 % of each month.
  Status: new
  Source: proposal

### 3.5 Logical database requirements
Kept: accounts, roles, invitations, projects with their items and history, comments, products with dated prices, uploaded files, AI use and payment state (no card numbers). A project is readable by the people invited to it. Personal data has a purpose and a deletion time.

### 3.6 Design constraints
Authored facts and a derived layer, modules that work with missing inputs, and everything also editable as data (owner, 8 December). The application stays installable from a browser without a native app. Public repository: no personal data in it.

### 3.7 Standards compliance
Polish technical conditions for buildings (Dz.U. 2026 poz. 1579 and, for earlier proceedings, the 2002 rules), the regulation on the scope and form of a building design, the planning act, GDPR, WCAG 2.2 AA; IFC for building-model exchange. Polish Norms have not been read.

### 3.8 Software system attributes

#### Compatibility
Projects made today open in the new product. Exports follow open formats where one exists.

#### Reliability
No saved work is lost by a failed connection, a crash or a clash of two people's changes (see Platform and Workspace).

#### Security
Server-checked access, encrypted connections, checked input, no keys in code (see Platform).

#### Maintainability
Every change is tested by script; parts made by others are listed and updated.

#### Flexibility
A new item type or rule set is added without changing the others.

#### Safety
The program gives remarks, not approval. It says that it may be incomplete or wrong and that a licensed designer is responsible for structure, installations and permit documents.

### 3.9 Operation, maintenance and retirement
The service is watched, backed up and costed with a limit (see Platform). Building rules and map and product sources are reviewed every quarter. If the product or a part of it ends, people are told at least 3 months ahead, can download their projects, and their data is then erased.

- QE-001 When the product or a part of it ends, people are told at least 3 months ahead, can download their data, which is then erased, and the addresses and shared links then say that the service ended.
  Status: new
  Source: proposal

## 4. Verification
Built requirements: the existing tests and the closed issues; they were not re-tested for this document. Drawing functions are tested on computer, tablet and phone. New and changed requirements: scripted tests written before the code (step 11), measurement for speed and availability, tester agents and the owner for use by a first-time user.

## 5. Supporting information
Counts: 616 requirements in 3.2: 324 built, 33 to change, 259 new. 65 name a proposal of the architect among their sources.

How it was made: requirements with an issue number were taken by script from the atomic backlog items (title and behaviour text), so their wording is the issue's and was not rewritten one by one. "Built" means the issue is closed, not that the behaviour was re-checked. 54 bug issues are open. Those found to contradict a built requirement are named on it; the others were not matched one by one, and step 7 covers each of them.

Left out as replaced by a newer issue: #273, #480, #486, #487, #494, #530, #549, #550, #633, #643, #721 (the phone limit, replaced by the owner's answer) and #738 (file backlog, replaced by GitHub issues).

Open owner decisions, not written as requirements: one Exterior design item or Plot plus Exterior design (#964); Rooms as its own card or inside Building (#963); names of the catalog and the product list (#966); Shopping list as a view (#967); fewer Documents and Files cards (#969). Left out on the owner's decision: keeping people's own AI keys (#740).

Weak points: many product findings behind the research are vendors' own claims; variants, comments and roles, cost estimating for a private house, phone drawing, Polish Norms and planning law are thinly researched. The standard lists for every product and for browser design tools are both compared, in [elements.md](elements.md). Open owner decisions recorded in issues stay open.
