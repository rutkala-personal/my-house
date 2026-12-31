# Input: review of my-house

Reviewed 29 and 30 December 2026. The first pass read the issues and documents at commit ee65e52; the reading of all code ended at b848d72. Section 13 was added on 31 December 2026. Step 1 of
`LIFECYCLE.md` for an existing product: this review takes the place of the brief. It says what the product is for, what it holds, what it does today,
what was wished for, decided, rejected and found broken. It writes no requirement and proposes nothing. The owner restarted the specification from
here on 29 December 2026 (design steps first, the assembly line later).

**What was read.** The behaviour text of all open issues (acceptance criteria and evidence skipped, long texts cut). The titles of all 764 issues and the
state of each. The unmarked issue comments, by their first lines. The header comments of the code folders. `AGENTS.md`, `README.md`,
`docs/dev/HANDOVER.md`, the design documents on authoring and experience modes, the first parts of the other design documents, and the Building audit's gap list. Parts of the
project chats and the notes of earlier sessions. Then all code, module by module (section 12). What was not covered is listed in section 11.

## The seven headings of the brief

| Heading | Answer | Where |
| :--- | :--- | :--- |
| The idea | One browser app for designing and fitting out a single-family house, with the house held as data | section 1 |
| Who it is for, and which problem | Couples and creative people designing their own home | section 2 |
| What we found | What the repository holds and does, what was wished for, and what is broken | sections 3 to 5, 8, 9, 12 |
| What was considered and rejected | Replaced and rejected approaches | section 7 |
| Open questions | Who comes first, how far the output goes, and others | section 10 |
| Constraints | Decided rules and limits | section 6 |
| What "done" means | The house followed from the first idea through permit design, interior design, as built and purchases (owner, 8 December 2026). The owner judges it on the live product only (owner, 29 December 2026) | sections 2 and 5 |

## 1. The product in one paragraph

my-house is a browser app for designing and fitting out one single-family house: the land, the building, its rooms and interiors, its installations,
and the lists, costs and drawings that follow from them. The house is held as structured data, not as a drawing: a few authored facts (walls, openings,
placed objects that refer to them) and everything else derived from them, as metric views are derived from tables. Its working model follows Power BI
and Microsoft Fabric: a workspace holds independent items, each with its own tools, inputs and outputs. It is local-first: the data stays in the
browser and travels as a `.myhouse.json` bundle. It is deployed from `main` to a public static site. No release has been declared official.

## 2. Who it is for and which problem it solves

| Who | What they need | Where it is said |
| :--- | :--- | :--- |
| Creative people and couples designing their own home | an easy, intuitive tool with the power behind it, not a second CAD tool for experts | owner, 8 December 2026 |
| The owner, building their own house | the house followed through its life: permit design, interior design, as built, purchases | owner, 8 December 2026; `docs/dev/HANDOVER.md` |
| Professionals (architect, interior designer, landscape, renovation) who try it | to deliver a real project and compare with the tools of their trade | owner, 11 December 2026 (tester rounds) |

The stated goal: a better tool than Homestyler, Planner 5D or SketchUp, because the house is a structured data model and not only a drawing
(restated in the restart request of 29 December 2026).

## 3. What the repository holds

- AGENTS.md | working rules: code only, contracts, commands, backlog first, English, the role of the tester Muse
- README.md | the product and the code layout in half a page; still uses older words (component, connection)
- .gitignore | files kept out of the repository
- .claude/agents | two tester agents: a first-time user and a licensed architect
- .github/workflows | build, test and publish the app; nightly validation on synthetic data; safety checks, the step check, issue import, branch cleanup
- .github/SECURITY.md | how to report a security fault
- .github/dependabot.yml | automatic update proposals for packages and actions
- .assembly/config.json | settings of the assembly line
- .assembly/context.md | the page of context the coder gets
- .assembly/plan.md | which task waits for which, for the part that is built
- .assembly/agreed | names, inputs and answers of files that several tasks use
- .assembly/proof | checks written before the code
- .assembly/solved | files of tasks that Claude writes
- proof/worlds | shared helpers of the checks
- .spec-engine/framework-commit | framework version used by the issue import and the assembly line
- .spec-engine/gates-commit | framework version used by the step check
- .spec-engine/brownfield | audit of the Building area only (22 December): inventory, a draft baseline of behaviour, gaps
- app/.gitignore | files kept out of the app folder
- app/index.html | entry page of the app
- app/shell-demo.html | demonstration page of the shell
- app/package.json | commands and packages
- app/package-lock.json | exact versions of all packages
- app/tsconfig.json | type settings
- app/vite.config.ts | build settings
- app/scripts | command line over a local project folder, bundle and house-link tools, a check that no house data lands in the build
- app/src/boot.ts | start of the app
- app/src/boot.test.ts | test of the start
- app/src/main.tsx | entry of the user interface
- app/src/build-id.d.ts | type of the build number
- app/src/deadcode.test.ts | refuses unused code
- app/src/linkproxy.test.ts | test of the product link reader
- app/src/test-setup.ts | set-up of the tests
- app/src/core | the data model and the interfaces of runtime and engine
- app/src/engine | dependency graph, hashes, freshness, impact of a change, "why is this value"
- app/src/store | local-first store in the browser and on disk, versions, bundles
- app/src/runtime | one runtime per browser tab: drafts, saving, conflicts, undo per item
- app/src/commands | the only write path: validated commands, undo and redo
- app/src/contracts | versioned data contracts, the only coupling between item types
- app/src/sdk | what an item type is built with: plugin contract, editor contract, one UI kit
- app/src/shell | home, workspaces, gallery of new items, sidebar, ribbon, rooms, stages, History, Catalog, help, the Polish overlay
- app/src/kernel | geometry: plan solving, rooms, assembly, tile engine, interiors
- app/src/doc | the canonical YAML form and typed dimension expressions
- app/src/external | data sources and file importers: maps, parcels, terrain, neighbours, file formats
- app/src/flows | optional task flows over a workspace
- app/src/migrate | import of the old project format
- app/src/types/site | the Land items: Plot, Map, Terrain, Surroundings, Garden
- app/src/types/floorplan | walls, openings, rooms, storeys, drawing and editing the plan
- app/src/types/model | the building in 3D: slabs, roof, stairs, view modes
- app/src/types/room | room sheets
- app/src/types/furnishing | furniture and fixtures
- app/src/types/kitchen | cabinet runs
- app/src/types/bathroom | bathroom design, a view over furniture, plumbing, lighting and finishes
- app/src/types/cladding | finishes of floors, walls and ceilings, tile layouts
- app/src/types/lighting | light points, sockets, switches, circuits
- app/src/types/plumbing | water supply, drains, outlets
- app/src/types/library | product catalogue with sizes and dated prices, 3D product import
- app/src/types/costs | cost estimate from the quantities of other items
- app/src/types/schedule | schedules and CSV export
- app/src/types/section | sections and elevations
- app/src/types/sheet | drawing sheet sets, title block, PDF
- app/src/types/render | still images from saved cameras, optional AI image
- app/src/types/documents | files and PDF pages kept with the project
- app/src/types/underlay | PDF pages and images scaled to millimetres, for tracing
- app/src/types/survey | measuring on site, with a phone flow
- app/src/types/photos | photos pinned on the plan
- app/src/types/README.md | note on the folder of item types
- app/src/types/assistant | placeholder, not built
- app/src/types/decision | placeholder, not built
- worker/link-proxy | small Cloudflare Worker that reads one product page; not deployed
- docs/design | design of 1 December 2026: platform, UX (`ux-v2.md` is the current direction), system design, old backlogs (frozen), standards and rule packs
- docs/dev | handover, editor contract, engine, store and performance notes, test scripts
- docs/product | ten features taken from a review of room planners, built 10 December

## 4. What it does today

Atomic backlog items by area, counted from the issues on the day of the review. Closed means built and recorded, or dropped with a reason;
open ones are labelled planned or partial. The counts do not prove that each built behaviour works: see section 8.

| Area | Closed | Open | Of the open, partly built |
| :--- | ---: | ---: | ---: |
| Land | 47 | 29 | 2 |
| Building | 90 | 67 | 2 |
| Interior | 59 | 22 | 1 |
| Installations | 0 | 7 | 0 |
| Products | 19 | 12 | 1 |
| Documents and analysis | 42 | 14 | 0 |
| Ideas and sketch | 0 | 17 | 0 |
| Workspace | 41 | 20 | 3 |
| Shell | 22 | 5 | 3 |
| Platform | 18 | 3 | 0 |

In words, a user can today: find a parcel or draw a plot, see maps, terrain and neighbours, place buildings and check boundary rules; draw walls,
openings, rooms, storeys, a roof and stairs, see them in plan and 3D, and get remarks against Polish building rules; start from a single room;
furnish it, plan a kitchen run and a bathroom, lay tiles, place sockets, light points and water outlets; keep products with prices; get schedules,
a shopping list, a cost estimate, sections, elevations and PDF sheets; trace a PDF; keep photos and documents; and keep versions in History.
It has no accounts, no sync between devices, no sharing with roles, no DXF, IFC or GLB export, no sketch canvas, and its Polish is partial.

The reading of the code qualifies that list. Each point has its faults in section 12.

- **Money:** the estimate and the order list disagree, and several prices are wrong or missing. Neither can be used to buy by today.
- **Rooms and houses of two storeys:** interior views mix up or miss rooms, and a room built from an inspiration cannot join the house.
- **Paper:** sheets can carry wrong titles, centimetres labelled as millimetres and wrong tile quantities; stairs are missing from sections.
- **Checks:** some rules skip rooms or plots they should check, and the land checks can pass what they should refuse.
- **Phone:** it cannot start a house; it measures, views and comments only, and there is no way to write a comment yet.
- **Saved work:** several ordinary actions removed it without a question. Their repairs and their state are in section 12.

## 5. Goals, ideas and wishes found

- Easy and intuitive for creative people and couples; the strength stays behind the surface ([owner, 8 Dec](https://claude.ai/code/project/chan_01S86adQzN7gmme4HyAwyGTa?thread=cmsg_01S86adQzN7gmme4HyAwyGTaPyDtkwWSEpDVTh7iHmWnjF)).
- Authored facts and a derived semantic layer, like tables and metric views (owner, 8 Dec, project chat).
- A clean set of modules and connectors; one topic at a time; variants of walls, scenarios, many buildings, an optional neighbourhood plan (owner, 8 Dec).
- Start from anywhere: blank walls, map, plot, terrain or a finished model, and connect the rest later (owner, 8 Dec).
- The full life of a house: permit design, interior design, as built, purchases (owner, 8 Dec, #625).
- Accounts and cloud storage on Cloudflare, wanted but postponed until the tool is built (#640).
- Every element can come from a file, YAML, drawing, forms or capture, or an external source, into the same data (`docs/design/AUTHORING-MODES.md`, owner, 1 Dec).
- Three ways to experience one model: basic, detailed to the level of a Polish permit design, and a playful "building" mode (`docs/design/EXPERIENCE-MODES.md`, owner, 1 Dec; the third is not part of UX v2).
- A sketch notebook with paper styles, stylus and shapes, whose strokes can become walls (#683 to #694, #792).
- Ideas before walls: brief with budget, sketches, mood board (#756, #789 to #793).
- Ten features learned from room planners, among them style first, AI that writes editable data, AI images (`docs/product`).
- Proposed by the owner and not decided: one item for everything outside (#964), a global catalogue beside the project's products (#965, #966).
- External sources: shop feeds, Bimstore, BIMobject, Sekocenbud prices (#578 to #581).
- Proposals of the tester Muse, not owner decisions: adopt Spec Kit (#746), a development framework (#747).

## 6. Rules and limits already decided

- The repository holds code only; no project data, addresses or bundles (`AGENTS.md` rule 1). It is public.
- Item types never import each other and talk through versioned contracts; every change goes through commands, so undo and history work (rules 2 to 4).
- English first in code, repository and interface; Polish is a later translation (rules 6 and 9, `ux-v2.md`).
- A workspace is a sandbox. Items stand alone, hold many things of one kind, and are linked only by the user. No forced order; a missing input never blocks (#184, owner, 14 Dec).
- No fact is stored twice: each has one owner item and others refer to it (owner, 12 Dec).
- A Building holds no rooms; one Rooms item per building; spaces are named sets of rooms; installations own connection points and interior places fittings on them (#798 to #815).
- Analysis and documents read the derived semantic layer through a filter, never an item directly (#819, #820).
- A product used in a project is kept in the project as a dated copy with its source (#816 to #818).
- View and edit modes as in Power BI; view modes of a building are not items (#823).
- Basic and Pro change how much is shown, never what can be done. The phone measures, views and comments (`ux-v2.md`).
- Usable area counts halls and corridors; garage entrance at least 2.60 m; boundary distances wall by wall; unverified regulation numbers stay marked "verify" (`HANDOVER.md`).
- Size budgets: boot at most 320 KB compressed, each item type at most 28 KB (`HANDOVER.md`).
- Map copies are stored only from open data; Google is live view only (`HANDOVER.md`).
- AI runs only through the service's account and limits; a person's own AI keys are not used (owner, 29 December 2026, `questions.md` Q-10). This replaces
  the earlier rule that AI features use the owner's own keys, kept in the browser.

## 7. Tried, replaced or rejected

- A Python pipeline with generators, a tile engine and Blender renders, removed with the house data (`docs/dev/LEGACY_RETIREMENT.md`).
- The first interface and Polish-first labels, replaced by UX v2 (`docs/design/ux.md` against `ux-v2.md`).
- An encrypted copy of the owner's house on the site, replaced by a private link (`HANDOVER.md`).
- Backlogs as files in the repository: frozen CSVs, and a later attempt the owner rejected; the backlog is GitHub Issues (#184).
- Modules as the structure of the product, replaced by categories and item types (14 Dec, #184).
- A required room before an interior item, a forced "what are you working on" step, and a tools module: all superseded or closed (#899, #749, #750, #751, #249).
- A request flow between interior fittings and installations, replaced by fittings on connection points (#815).
- A large product-map document, rejected by the owner as too big to read; small steps instead (8 Dec).
- Testers on local builds; they use only the live site (owner, 12 Dec).

## 8. What broke, and what keeps breaking

From the open bugs, the tester rounds and the handover:

- **The same number differs between views:** remark counts (#871), boundary setback (#865), totals of estimate and order list (#863), catalogue price not reaching the estimate (#903), tile counts (#949).
- **A change does not reach dependent items or views:** wall types across storeys (#894), stage filter in plan and schedule (#883, #884), furniture missing in the building model (#887).
- **Editing walls breaks rooms:** move and layer changes (#906, #955), one wall drawn twice (#885), rooms that do not merge cleanly (#357).
- **Saving and versions:** false conflicts and a reload overwriting another tab's save (#843, #924); History showing other workspaces (#864).
- **Joining a room to a house** loses openings, copies instead of moving, or hangs (#881, #896, #897).
- **Silent refusals:** View mode ignores keys without a message (#926); disabled buttons with no reason (#867, #898).
- **Language and words:** Polish mixed with English (#719), jargon, raw developer messages (#882).
- **Tester rounds** of 11 to 13 December repeatedly found: things hard to find, items created or wired without the user knowing, plan symbols as plain boxes, 3D not fit to show a client.
- **Checks:** 3D could not start in newer headless browsers (#1002); a timing test failed main at random (#976); nightly validation issues are still open (#84 to #87) although the nightly run passes.

The pull requests of 15 December that waited for checks (#975 to #985) are closed, all but #980 merged.

## 9. Open issues

All 570 open issues on 30 December 2026. Marks: bug; ? = waits for an owner decision; part = partly built; muse = raised by the tester Muse.
The tasks of release 1a were imported from the backlog of the first specification on 29 December. Building from them is stopped (`AGENTS.md` rule 8);
the backlog step of the restarted specification says which stay.

### Land (44)

- #186 | [LND-ITEMS] Land items family
- #187 | [LND-PLOT] Plot and parcels
- #188 | [LND-PLACE] Building placement and north
- #189 | [LND-RULES] Plot rules and checks
- #190 | [LND-MAP] Map and base layers
- #191 | [LND-TERR] Terrain
- #192 | [LND-SURR] Surroundings
- #193 | [LND-GARD] Garden
- #196 | [LND-NBHD] Neighbourhood plan
- #271 | [LND-ITEMS-003] All Land items share one map canvas (part)
- #275 | [LND-ITEMS-006] Several buildings on one Plot
- #279 | [LND-PLOT-004] Parcel search with several hits lets the user pick the own plot (?)
- #287 | [LND-PLOT-012] Plot from PDF, GeoJSON, SHP or DXF (part)
- #291 | [LND-PLACE-004] Place the building by a typed distance to a boundary
- #304 | [LND-RULES-010] Site plan drawing shows levels and a legend
- #307 | [LND-MAP-003] Map georeferences a hand-drawn plot
- #308 | [LND-MAP-004] Base map switcher
- #309 | [LND-MAP-005] Street view live link (?)
- #315 | [LND-TERR-006] Edit terrain with spot heights and break lines
- #316 | [LND-TERR-007] Terrain from a surveyor's measured points
- #318 | [LND-TERR-008] Paths and drives follow the terrain with a slope check (?)
- #322 | [LND-SURR-004] Surroundings sub-layers
- #323 | [LND-SURR-005] Utilities from GESUT (?)
- #326 | [LND-GARD-004] Plants from a plant database (?)
- #327 | [LND-GARD-005] Plant schedule as a spreadsheet
- #328 | [LND-GARD-006] Tree too close to a boundary or building (?)
- #329 | [LND-GARD-007] Paved surfaces with material and edging
- #330 | [LND-GARD-008] Decks and terraces with level, steps and balustrade
- #331 | [LND-GARD-009] Fences and gates with type, height and posts
- #332 | [LND-GARD-010] Pools and ponds
- #333 | [LND-GARD-011] Garden structures (pergola, carport, shed, raised beds) (?)
- #334 | [LND-GARD-012] Outdoor lighting points and circuits
- #335 | [LND-GARD-013] Irrigation zones
- #336 | [LND-GARD-014] Garden growth preview by season and year
- #341 | [LND-NBHD-001] Optional neighbourhood / spatial plan module (?)
- #764 | [LND-T-PLOT] Plot (item type)
- #765 | [LND-T-LPLAN] Local plan (item type)
- #766 | [LND-T-MAP] Map (item type)
- #767 | [LND-T-TERR] Terrain (item type)
- #768 | [LND-T-SURR] Surroundings (item type)
- #769 | [LND-T-GARD] Garden (item type)
- #794 | [LND-LPLAN-001] Local plan is its own item
- #795 | [LND-PLOT-013] Plot references and places the workspace's Buildings
- #964 | [LND-ALL-001] Land as one "Exterior design" item, or Plot + Exterior design (?)

### Building (68)

- #198 | [BLD-WALL] Walls
- #199 | [BLD-WTYPE] Wall types and layers
- #200 | [BLD-OPEN] Doors and windows
- #201 | [BLD-ROOM] Rooms
- #202 | [BLD-STOREY] Storeys and heights
- #203 | [BLD-DIM] Dimensions and annotations
- #204 | [BLD-EDIT] Selection and transforms
- #205 | [BLD-TRACE] Drawing over an underlay
- #206 | [BLD-ROOF] Roofs
- #207 | [BLD-STAIR] Stairs
- #208 | [BLD-STRUCT] Structure and other elements
- #209 | [BLD-VIEW3D] 3D model view
- #210 | [BLD-CHECK] Regulation checks
- #211 | [BLD-STAGE] Construction stages
- #349 | [BLD-WALL-008] Show which side the wall will be drawn on
- #367 | [BLD-WTYPE-008] Wall type dropdown stays on screen
- #376 | [BLD-OPEN-009] Door with sidelight, window sets and corner windows
- #377 | [BLD-OPEN-010] Per-sash operation with symbols
- #378 | [BLD-OPEN-011] Opening accessories (sills, shutters, blinds, guards)
- #379 | [BLD-OPEN-012] Garage door kinds
- #380 | [BLD-OPEN-013] Door details (threshold, EI rating, undercut)
- #381 | [BLD-OPEN-014] Import an ordered window specification
- #382 | [BLD-OPEN-015] Bathroom door is not an entrance door
- #400 | [BLD-STOREY-006] Levels panel
- #408 | [BLD-DIM-005] Leaders, hatches and symbols on the plan
- #409 | [BLD-DIM-006] Section line shown on the plan
- #415 | [BLD-EDIT-005] Ctrl+A selects all elements, not the page
- #421 | [BLD-TRACE-004] Pan while tracing
- #424 | [BLD-ROOF-003] Roof from the real footprint including L and T shapes (part)
- #428 | [BLD-ROOF-007] Dormers
- #430 | [BLD-ROOF-009] Roof build-up types
- #431 | [BLD-ROOF-010] Gutters, downpipes and roof accessories
- #432 | [BLD-ROOF-011] Roofing covering layout
- #434 | [BLD-ROOF-013] Canopies and porch roofs
- #438 | [BLD-STAIR-004] Winder stairs
- #439 | [BLD-STAIR-005] Stair checks (rise, going, headroom)
- #443 | [BLD-STRUCT-004] Beams
- #444 | [BLD-STRUCT-005] Lintels and ring beams generated
- #445 | [BLD-STRUCT-006] Foundations and floor on ground
- #446 | [BLD-STRUCT-007] Chimneys and flues
- #447 | [BLD-STRUCT-008] Structural slab types
- #448 | [BLD-STRUCT-009] Balconies and terraces on slabs
- #449 | [BLD-STRUCT-010] Suspended ceilings and bulkheads
- #450 | [BLD-STRUCT-011] Plumbing walls and boxing
- #468 | [BLD-CHECK-010] Rule engine runs the YAML rule packs
- #469 | [BLD-CHECK-011] Project legal basis WT 2026 or WT 2002 (transitional)
- #470 | [BLD-CHECK-012] WT paragraph numbers verified
- #472 | [BLD-CHECK-014] U-values for every envelope element
- #473 | [BLD-CHECK-015] Thermal bridges and airtightness
- #474 | [BLD-CHECK-016] Simplified energy estimate
- #475 | [BLD-CHECK-017] Remark counts agree everywhere
- #476 | [BLD-CHECK-018] Fewer remarks while still drawing (?)
- #479 | [BLD-STAGE-003] Override the stage of slabs, roofs and stairs
- #770 | [BLD-T-BLDG] Building (item type)
- #771 | [BLD-T-ROOMS] Rooms (item type)
- #796 | [BLD-BLDG-001] Many Building items per workspace
- #797 | [BLD-BLDG-002] Merge one building drawn in pieces
- #798 | [BLD-BLDG-003] Building holds no rooms
- #799 | [BLD-STOREY-010] Walls have a base level and a top level
- #800 | [BLD-WALL-019] Existing, new and demolish status on walls and openings
- #801 | [BLD-SPACE] Spaces
- #802 | [BLD-ROOMS-001] One Rooms item per building
- #803 | [BLD-ROOMS-002] A room is a point inside plus a level
- #804 | [BLD-SPACE-001] Spaces are named sets of rooms and may overlap
- #805 | [BLD-SPACE-002] Whole building and each room are built-in spaces
- #806 | [BLD-SPACE-003] Several named space sets per building
- #823 | [BLD-VMODE] View modes
- #963 | [BLD-ROOMS-003] Rooms: own gallery card or only inside Building?

### Interior (30)

- #213 | [INT-START] Room start
- #214 | [INT-FURN] Furniture placement
- #218 | [INT-KITCH] Kitchen
- #219 | [INT-BATH] Bathroom
- #220 | [INT-FIN] Finishes and tiles
- #221 | [INT-LIGHT] Lighting and electrical
- #222 | [INT-PLUMB] Plumbing
- #489 | [INT-START-010] Room from a photo (?)
- #492 | [INT-START-013] Save a room as an inspiration
- #493 | [INT-START-014] Several rooms in a one-room workspace without drawing (?)
- #494 | [INT-START-015] One Bathroom card in New item
- #495 | [INT-START-016] A room-only workspace does not suggest the Plot as next step
- #503 | [INT-FURN-008] Real plan symbols instead of boxes (part)
- #507 | [INT-FURN-012] Real 3D models (GLB) for products
- #508 | [INT-FURN-013] Wall-mounted generic items carry a mount flag
- #519 | [INT-KITCH-004] Corner units (blind corner, carousel)
- #521 | [INT-KITCH-006] Kitchen units in 3D
- #529 | [INT-BATH-004] Bathroom catalogue gaps
- #530 | [INT-BATH-005] Place all open plumbing and electrical requests
- #540 | [INT-FIN-010] Copy to similar surfaces skips tiled surfaces (?)
- #541 | [INT-FIN-011] Tiles listed by name
- #543 | [INT-FIN-013] Client-ready interior materials in 3D
- #548 | [INT-LIGHT-005] Single-line diagram
- #550 | [INT-LIGHT-007] Request markers do not cover labels
- #552 | [INT-PLUMB-002] Plumbing and electrical sheets readable
- #776 | [INT-T-DESIGN] Interior design (item type)
- #813 | [INT-DESIGN-001] One Interior design item per room or space
- #814 | [INT-DESIGN-002] Layers inside an interior design
- #815 | [INT-DESIGN-003] Fittings sit on installation connection points
- #961 | [INT-DESIGN-004] One Interior design card; room and room type are picked inside

### Installations (11)

- #772 | [INS-T-ELEC] Electrical (item type)
- #773 | [INS-T-WATER] Water and sewage (item type)
- #774 | [INS-T-HEAT] Heating (item type)
- #775 | [INS-T-MVHR] Ventilation (MVHR) (item type)
- #807 | [INS-ELEC-001] Electrical is its own item type
- #808 | [INS-WATER-001] Water and sewage is its own item type
- #809 | [INS-HEAT-001] Heating is its own item type
- #810 | [INS-MVHR-001] Ventilation (MVHR) is its own item type
- #811 | [INS-ALL-001] Installations own connection points
- #812 | [INS-ALL-002] Utility connections are installation items aimed at the Plot
- #968 | [INS-ELEC-002] Lighting item type is offered as Electrical

### Products (16)

- #225 | [LIB-CAT] Catalogue and products
- #228 | [LIB-SRC] Adding products
- #229 | [LIB-EXT] External connectors
- #565 | [LIB-CAT-009] Catalogue gaps reported by testers
- #573 | [LIB-SRC-003] Paste a product link (part)
- #578 | [LIB-EXT-001] Feed-file connector (CSV/JSON/URL)
- #579 | [LIB-EXT-002] Bimstore public API
- #580 | [LIB-EXT-003] BIMobject connector (?)
- #581 | [LIB-EXT-004] Sekocenbud prices (?)
- #777 | [PRD-T-PROD] Products (item type)
- #816 | [PRD-PROD-001] One Products item holds the workspace's products
- #817 | [PRD-PROD-002] Every product records how it got in
- #818 | [PRD-PROD-003] Copy on use with an update check
- #965 | [PRD-CAT-001] Global catalog of all products, always available without a workspace
- #966 | [PRD-CAT-002] Names: global catalog and the workspace's product basket (?)
- #967 | [PRD-CAT-003] Shopping list as a view of the workspace's products, not its own item type (?)

### Documents and analysis (29)

- #231 | [OUT-SECT] Sections and elevations
- #232 | [OUT-SHEET] Sheets and print
- #233 | [OUT-SCHED] Schedules
- #234 | [OUT-SHOP] Shopping and order lists
- #235 | [OUT-COST] Cost estimate
- #236 | [OUT-REND] Renders and images
- #237 | [OUT-XCH] Exports
- #588 | [OUT-SECT-007] Stage slicer in sections and sheets
- #592 | [OUT-SHEET-004] Title block licence field
- #608 | [OUT-SCHED-005] Import edited schedule values back
- #616 | [OUT-SHOP-002] Track spots split per room (?)
- #625 | [OUT-COST-009] Purchase tracking (?)
- #628 | [OUT-REND-003] Depth control for AI renders
- #629 | [OUT-XCH-001] DXF/DWG export of sheets and views
- #630 | [OUT-XCH-002] IFC export
- #631 | [OUT-XCH-003] GLB / OBJ export of the 3D model
- #778 | [ANA-T-SCHED] Schedule (item type)
- #779 | [ANA-T-COST] Cost / budget (item type)
- #780 | [ANA-T-CHECK] Regulation check (item type)
- #781 | [ANA-T-SHOP] Shopping list (item type)
- #782 | [DOC-T-SECT] Section / elevation (item type)
- #783 | [DOC-T-REND] 3D view / render (item type)
- #784 | [DOC-T-SHEET] Sheet set (item type)
- #785 | [DOC-T-EXP] Export (item type)
- #819 | [ANA-ALL-001] Analysis items read the semantic layer through a scope filter
- #820 | [DOC-ALL-001] Documents read the semantic layer through a scope filter
- #916 | [OUT-XCH-004] Blob manifest carries a licence field; files that may not be shared stay out of exports (bug)
- #922 | [OUT-EXP-B01] Workspace export carries placed products with name and price (bug)
- #969 | [DOC-ALL-002] Fewer Documents and Files cards (same rule as Interior) (?)

### Ideas and sketch (21)

- #250 | [TLS-SKETCH] Sketch notebook
- #683 | [TLS-SKETCH-001] Sketch notebook is an item type (?)
- #684 | [TLS-SKETCH-002] Paper styles (?)
- #685 | [TLS-SKETCH-003] Freehand pen with pressure (?)
- #686 | [TLS-SKETCH-004] Pen, marker, highlighter and eraser (?)
- #687 | [TLS-SKETCH-005] Predefined shapes (?)
- #688 | [TLS-SKETCH-006] Images on the canvas
- #689 | [TLS-SKETCH-007] Tracing paper over another item's view
- #690 | [TLS-SKETCH-008] Sketch scale
- #691 | [TLS-SKETCH-009] Promote a sketch to walls (?)
- #692 | [TLS-SKETCH-010] Infinite canvas with pan and zoom (?)
- #693 | [TLS-SKETCH-011] Several pages in one sketch
- #694 | [TLS-SKETCH-012] Export a sketch and put it on a sheet
- #761 | [IDE-BRIEF] Brief (item type)
- #762 | [IDE-SKETCH] Sketch notebook (item type)
- #763 | [IDE-MOOD] Mood board (item type)
- #789 | [IDE-BRIEF-001] Brief is an item type
- #790 | [IDE-BRIEF-002] Cost compares against the Brief budget
- #791 | [IDE-BRIEF-003] Checks compare the design with the Brief
- #792 | [IDE-SKETCH-001] A sketch is an optional input to a Building
- #793 | [IDE-MOOD-001] Mood board is an item type

### Workspace (17)

- #239 | [PRJ-WS] Workspaces and items
- #240 | [PRJ-FLOW] Templates and workflows
- #241 | [PRJ-STAGE] Stages
- #242 | [PRJ-DEP] Dependencies
- #243 | [PRJ-VAR] Options and variants
- #245 | [PRJ-SHARE] Sharing and collaboration
- #246 | [PRJ-DOC] Documents and photos
- #248 | [PRJ-UNDER] PDF and image underlays
- #640 | [PRJ-SHARE-004] Accounts and cloud sync (?)
- #641 | [PRJ-WS-009] Roles beyond owner
- #667 | [PRJ-SHARE-003] Share by short code
- #668 | [PRJ-SHARE-005] Comments with a new-comment box (part)
- #673 | [PRJ-DOC-005] Large files (photos, PDFs) beyond the link size
- #681 | [PRJ-UNDER-004] Scale readout to check calibration
- #682 | [PRJ-UNDER-005] DXF/DWG as underlay or walls
- #755 | [PRJ-HIST-006] Workspace roles plus edit rights per item
- #822 | [PRJ-SHARE-006] Comments pinned to elements or to items

### Shell (6)

- #252 | [SHL-NAV] Navigation
- #253 | [SHL-RIB] Ribbon and panes
- #254 | [SHL-MODE] View and Edit mode
- #255 | [SHL-NOTE] Notifications and undo
- #258 | [SHL-LANG] Language and units
- #705 | [SHL-RIB-004] Basic and Pro (part)

### Platform (5)

- #263 | [PLT-CMD] Commands and changesets
- #266 | [PLT-PERF] Performance budgets
- #268 | [PLT-AI] AI features
- #741 | [PLT-AI-002] AI assistant writes editable facts
- #839 | [PLT-PERF-003] Trim the boot bundle by 5–10 KB

### Files (3)

- #786 | [FIL-T-DOC] Document / underlay (item type)
- #787 | [FIL-T-PHOTO] Photos (item type)
- #788 | [FIL-T-MEAS] Site measurement (item type)

### Categories, nightly alerts and new tester findings (60)

- #84 | [nightly] problem:rule:wt26.spaces.daylight-ratio:R01
- #85 | [nightly] problem:rule:wt26.spaces.daylight-ratio:R02
- #86 | [nightly] nightly validation test failed
- #87 | [nightly] CLI compute failed
- #184 | my-house feature map
- #185 | [Land] Land category
- #197 | [Building] Building category
- #212 | [Interior] Interior category
- #224 | [Products] Products category
- #230 | [Documents] Documents category
- #238 | [Workspace] Workspace category
- #251 | [Shell] Shell (Foundations)
- #261 | [Platform] Platform (Foundations)
- #744 | Working agreement: Muse and Claude
- #747 | Development framework: discussion (Muse proposal, owner decides)
- #756 | [Ideas] Ideas category
- #757 | [Installations] Installations category
- #758 | [Analysis] Analysis category
- #759 | [Files] Files category
- #760 | [Foundations] Foundations category
- #841 | Electrical scheme: no "Place in…" control to place a scheme point in a room (bug, muse)
- #842 | Electrical scheme: no info finding for a point that is "on the scheme only" (bug, muse)
- #848 | 3D tile joints are not visible at all on a light 60x120 floor (bug, muse)
- #850 | Search: the phrase "Quantities & costs" matches nothing (bug, muse)
- #854 | Schedule: a name the user typed is not kept when the template switches (bug, muse)
- #855 | PDF export name drops the sheet set title (bug, muse)
- #863 | Order list is missing the plinth price and the filler row, so its total does not match the kitchen estimate (bug, muse)
- #865 | Map view and Site view disagree on the minimum setback for the same boundary (bug, muse)
- #867 | "Add price" stays disabled with amount and date filled, with no hint why (bug, muse)
- #869 | A second basin on the same vanity is silently accepted, with no warning anywhere (bug, muse)
- #871 | Sidebar says "To fix: 1" while the Issues panel says "0 to fix" (bug, muse)
- #872 | VAT of a single model line cannot be changed — all options are disabled (bug, muse)
- #876 | "Room by size" ignores the Name field — the room is always called "Room" (bug, muse)
- #877 | "Back to the drawing (F6)" is unreachable and Escape does not deactivate the Room tool (bug, muse)
- #879 | A room item's own plan never shows its floor tiles (bug, muse)
- #880 | "Ground floor in a room" shows no ground-floor context in the room item (bug, muse)
- #882 | An invalid sheet scale is rejected with a raw developer error message (bug, muse)
- #883 | The stage slicer does not filter the floor plan at all (bug, muse)
- #884 | The stage slicer does not filter the room schedule (bug, muse)
- #885 | Drawing one interior wall creates two overlapping walls (bug, muse)
- #886 | The stages overview page lists no floor-plan elements and no quantities (bug, muse)
- #887 | Furniture placed in rooms does not appear in the main Building model (bug, muse)
- #888 | The Building model Level menu lists two identical "Living room" entries (bug, muse)
- #889 | The drawing-area status bar keeps showing "rotation 90.00" after the rotation is reset to 0 (bug, muse)
- #891 | After "Join the house", the ceiling height contradicts itself between the room and the 3D view (bug, muse)
- #892 | "Join the house" says the room's own walls go to the recycle bin, but there is no recycle bin in the UI (bug, muse)
- #893 | Joining a Bathroom item does not set the room's use to bathroom (bug, muse)
- #894 | Editing a wall type on one storey does not update the same type on other storeys (bug, muse)
- #896 | Joining a room to a house in another workspace hangs the editor on "Loading…" (bug, muse)
- #897 | Cross-workspace join copies the room instead of moving it, and repeats silently duplicate it (bug, muse)
- #898 | "Create room" stays disabled with the default dimensions shown until they are retyped (bug, muse)
- #900 | The same house room can be reused by a bathroom and a kitchen with no warning (bug, muse)
- #902 | A new finish created in a room does not go into the Catalog (bug, muse)
- #903 | A price change in the Catalog does not reach the cost estimate (bug, muse)
- #909 | Command search shows 'Slab SL1 (L1), 220 mm thick' but the slab tool defaults to 250 mm (bug, muse)
- #920 | Section says "Connect the building model" even though the building model is already connected (bug, muse)
- #955 | Reducing a wall's inner plaster thickness breaks the room's closed outline (area drops to 0 m²) (bug, muse)
- #976 | [Claude] Flaky kernel perf test fails main builds and skips the deploy (bug)
- #986 | Move along a wall's own direction is silently swallowed — wall does not move, no message (muse)
- #1002 | 3D view error state covers its own focusable controls (bug)

### Raised since the first pass (5)

- #1017 | Keyboard focus cannot be seen on drawings and on the selected option of a switch (bug)
- #1018 | Accessible names of nodes, stages and buttons do not contain their visible text (bug)
- #1019 | Survey table, plot balance and Edit connections: structure that a screen reader or a keyboard cannot use (bug)
- #1021 | Flaky e2e flow view-edit: Save is offered with nothing to save (bug)
- #1024 | Test user round 1: places where a first-time user got stuck

### Tasks of release 1a, imported 29 December (255)

- #1029 | CORE-001: Move history and conflicts out of the runtime
- #1030 | CORE-002: Move connections and pins out of the runtime
- #1031 | CORE-003: Move saving, export and import out of the runtime
- #1032 | CORE-004: Move search and refresh-all out of the runtime
- #1033 | CORE-005: Move workspace open and create out of the runtime
- #1034 | CORE-039: Move draft saving, undo and redo out of the runtime
- #1035 | CORE-006: Move the diagram cards and dialogs out of the canvas
- #1036 | CORE-043: Move the diagram controls out of the canvas
- #1037 | CORE-044: Show the diagram controls on a phone
- #1038 | CORE-007: Move the editor frame out of the editor host
- #1039 | PLAT-034: Let any code ask for the current language
- #1040 | CORE-010: Copy a whole workspace in the runtime
- #1041 | CORE-011: Offer Duplicate on each workspace in the list
- #1042 | CORE-012: Take the per-room cards out of the New item gallery
- #1043 | CORE-013: Add a dark screen theme
- #1044 | CORE-014: Let a person choose light or dark in Settings
- #1045 | PLAT-020: Grid and keep-to-grid in the drawing kit
- #1046 | PLAT-021: Copy and paste in the drawing kit
- #1047 | PLAT-022: Line up and space evenly in the drawing kit
- #1048 | PLAT-023: Groups in the drawing kit
- #1049 | CORE-015: A resting palm does not draw while a pen is used
- #1050 | CORE-016: Search every workspace
- #1051 | CORE-017: Group items in folders
- #1052 | CORE-018: Say what will be created before making helper items
- #1053 | CORE-019: Deleted workspaces are kept for 30 days
- #1054 | CORE-020: Bring back a deleted workspace from the list
- #1055 | CORE-022: Move the conflict finder out of the runtime
- #1056 | CORE-021: A reload never overwrites a newer save
- #1057 | CORE-023: Find draft conflicts per field
- #1058 | CORE-024: Redo survives a reload
- #1059 | CORE-040: Bring the redo steps back after a reload
- #1060 | SHELL-001: Come back to an item in the mode you left
- #1061 | SHELL-002: Say that unsaved work is kept on this device
- #1062 | SHELL-054: Tell the code which language was chosen
- #1063 | SHELL-003: Tell a person whose browser cannot run the program
- #1064 | SHELL-004: Help for every tool and where to get support
- #1065 | SHELL-061: Mark a model built from a room as a room view
- #1066 | SHELL-060: Show keyboard focus on the demonstration canvas
- #1067 | SHELL-055: Open the help for the tool on screen
- #1068 | SHELL-005: Measure the largest project and warn before memory runs out
- #1069 | CORE-025: A flat shows only the stages that apply to it
- #1070 | SHELL-006: Start a single flat without a plot
- #1071 | CORE-042: Offer "A flat" among the start cards
- #1072 | CORE-026: One Building card in New item
- #1073 | CORE-027: Call the old design stages "Project phase"
- #1074 | CORE-028: Scenarios that pick one variant of every item
- #1075 | CORE-029: Choose and compare scenarios on the workspace page
- #1076 | CORE-030: Workspace milestones record the version of every item
- #1077 | CORE-041: Keep a history for each option of an item
- #1078 | CORE-031: Add and read milestones on the workspace page
- #1079 | PLAT-001: A script that finds text without Polish
- #1080 | PLAT-024: Polish in sdk/ui/interiors/InteriorsEditor.tsx, external/providers/files.ts
- #1081 | PLAT-025: Polish in external/providers/gugik.ts, external/bindings.ts
- #1082 | PLAT-026: Polish in sdk/options.ts, sdk/storeys.ts
- #1083 | PLAT-027: Polish in kernel/library.ts, external/http.ts
- #1084 | PLAT-028: Polish in external/registry.ts, sdk/ui/FloatingValueBox.tsx
- #1085 | PLAT-029: Polish in external/providers/osm.ts, external/ogc.ts
- #1086 | PLAT-030: Polish in sdk/ui/interiors/chrome.ts, external/providers/google.ts
- #1087 | SHELL-009: Polish in shell/overlays.tsx, main.tsx
- #1088 | SHELL-010: Polish in shell/sources/SourcesPage.tsx, shell/import/ImportDialog.tsx
- #1089 | SHELL-011: Polish in shell/owner/house.ts
- #1090 | CORE-032: Polish in commands/core.ts, shell/stages/StageSlicer.tsx
- #1091 | CORE-033: Polish in shell/flows/WorkflowPicker.tsx, shell/stages/StagesPage.tsx
- #1092 | CORE-034: Polish in runtime/partUndo.ts, commands/drafts.ts
- #1093 | SHELL-012: Move the editing lock out of the editor frame
- #1094 | SHELL-013: A phone is no longer view only
- #1095 | SHELL-056: Move the phone viewer branch out of the editor host
- #1096 | SHELL-057: Stop showing the view-only viewer on a phone
- #1097 | SHELL-014: Open the real editor on a phone
- #1098 | SHELL-058: Go back from the editor on a phone
- #1099 | SHELL-015: Editor toolbar fits a phone
- #1100 | SHELL-016: Editor panes open as a bottom sheet
- #1101 | SHELL-017: Type measurements on a phone
- #1102 | PLAT-010: Finish and cancel a drawing by touch
- #1103 | PLAT-011: Select several objects by touch
- #1104 | SHELL-018: Open every management screen on a phone
- #1105 | SHELL-019: Use adding an item on a phone
- #1106 | SHELL-020: Use the Dependencies diagram and table on a phone
- #1107 | SHELL-022: Use editing connections on a phone
- #1108 | SHELL-023: Use workspace history on a phone
- #1109 | SHELL-024: Change every setting on a phone
- #1110 | SHELL-026: Use Catalog on a phone
- #1111 | SHELL-027: Use people and sharing on a phone
- #1112 | SHELL-059: Offer the workspace list actions on a phone
- #1113 | SHELL-028: Edit a floor plan on a phone
- #1114 | SHELL-029: Edit a building model on a phone
- #1115 | SHELL-030: Edit a plot on a phone
- #1116 | SHELL-031: Edit a map and surroundings on a phone
- #1117 | SHELL-032: Edit a garden and terrain on a phone
- #1118 | SHELL-033: Edit a lighting on a phone
- #1119 | SHELL-034: Edit a plumbing on a phone
- #1120 | SHELL-035: Edit a room on a phone
- #1121 | SHELL-036: Edit a furnishing on a phone
- #1122 | SHELL-037: Edit a kitchen on a phone
- #1123 | SHELL-038: Edit a bathroom on a phone
- #1124 | SHELL-039: Edit a finishes on a phone
- #1125 | SHELL-040: Edit a catalog item on a phone
- #1126 | SHELL-041: Edit a room schedule on a phone
- #1127 | SHELL-042: Edit a cost estimate on a phone
- #1128 | SHELL-043: Edit a section on a phone
- #1129 | SHELL-044: Edit a sheet on a phone
- #1130 | SHELL-045: Edit a render on a phone
- #1131 | SHELL-046: Edit a documents on a phone
- #1132 | SHELL-047: Edit a underlay on a phone
- #1133 | SHELL-048: Edit a survey on a phone
- #1134 | SHELL-049: Edit a photos on a phone
- #1135 | CORE-035: The diagram draws every link the table lists
- #1136 | SHELL-050: A screen that fails to load says so and offers to retry
- #1137 | PLAT-012: Measure first screen and input delay on a mid-range phone
- #1138 | PLAT-032: Show keyboard focus on the bathroom and kitchen drawing
- #1139 | SHELL-051: Show keyboard focus on switches and selected entries
- #1140 | CORE-036: Connection editor pane and buttons work by keyboard
- #1141 | CORE-037: Dependency and stage buttons are named as they read
- #1142 | CORE-038: Stage chips are named as they read
- #1143 | SHELL-052: One quiet banner when a change needs a decision
- #1144 | SHELL-053: Compare shows names, not codes
- #1145 | PLAT-035: Select several objects in the interior editor at once
- #1146 | PLAT-033: Grid, copy, group and align for units and fixtures in the interior editor
- #1147 | SHELL-007: Polish for the general interface texts
- #1148 | SHELL-008: Polish for editor, catalog, workspace and phone texts
- #1149 | SHELL-062: Search finds "Quantities & costs"
- #1150 | SHELL-063: Sidebar and Issues count the same
- #1151 | CORE-045: Stage overview lists plan elements
- #1152 | SHELL-064: One ceiling height after joining a house
- #1153 | SHELL-065: Joining a bathroom sets the room use
- #1154 | SHELL-066: Joining across workspaces does not hang
- #1155 | SHELL-067: Joining across workspaces moves the room
- #1156 | CORE-046: "Create room" works with the shown sizes
- #1157 | SHELL-068: Warn when a room is already used
- #1158 | BUILD-001: Move the keyboard handling out of the plan editor
- #1159 | BUILD-002: Move the house-wide actions out of the plan editor
- #1160 | BUILD-003: Move the on-drawing panels out of the plan editor
- #1161 | BUILD-004: Move the links to the plot, stairs and furniture out of the plan editor
- #1162 | BUILD-005: Move the offer to rescale walls with the underlay out of the plan editor
- #1163 | BUILD-006: Move the building of the drawing lists out of the plan editor
- #1164 | BUILD-007: Move the setup of the drawing tools out of the plan editor
- #1165 | BUILD-008: Move the 3D viewer setup out of the model editor
- #1166 | BUILD-009: Move the 3D quality settings out of the model editor
- #1167 | BUILD-010: Move the selected-element facts out of the model editor
- #1168 | BUILD-011: Move the on-view controls out of the model editor
- #1169 | BUILD-012: Railing height message matches the house rule
- #1170 | BUILD-013: Typing a name right after placing a room names it
- #1171 | BUILD-014: Thicker insulation grows the wall outward
- #1172 | BUILD-015: Start a wall at typed coordinates
- #1173 | BUILD-016: Edit the layers of several walls at once
- #1174 | BUILD-017: Select every door or every window at once
- #1175 | BUILD-018: Copy the outer walls when a storey is added
- #1176 | BUILD-019: Wrap long room names on the plan
- #1177 | BUILD-020: Shorten room labels when zoomed out
- #1178 | BUILD-021: A partition never runs through an outer wall
- #1179 | BUILD-022: Ask for the roof shape when the first storey is drawn
- #1180 | BUILD-023: A ribbon tab for the selected element
- #1181 | BUILD-024: Move the view-mode effect out of the model editor
- #1182 | BUILD-025: Dollhouse cuts the model so the rooms show
- #1183 | BUILD-026: Layers: what is hidden or locked
- #1184 | BUILD-027: Show, hide and lock layers from View options
- #1185 | BUILD-058: Hidden layers stay out of printed sheets
- #1186 | BUILD-028: Walking at eye height: movement and walls
- #1187 | BUILD-029: Walk through the house in 3D
- #1188 | BUILD-030: Show a grid on the plan and draw to it
- #1189 | BUILD-031: Turn the grid on from View options
- #1190 | BUILD-032: Copy and paste between storeys and plans
- #1191 | BUILD-034: Group objects on the plan
- #1192 | FILES-001: Upload a file from Home goes straight to tracing
- #1193 | BUILD-035: Heights agree between the plan and 3D
- #1194 | BUILD-036: Roof windows cut the inner sloped ceiling too
- #1195 | BUILD-038: Say where each value comes from
- #1196 | BUILD-059: Say where each roof, slab and stair value comes from
- #1197 | BUILD-060: Declare the "wall cannot be removed" mark
- #1198 | BUILD-039: Walls that cannot be removed
- #1199 | BUILD-040: Set the cannot-be-removed mark on a wall
- #1200 | ANA-001: Polish in costs/editor.tsx, schedule/labels.ts
- #1201 | ANA-002: Polish in costs/compute.ts, schedule/model.ts
- #1202 | BUILD-041: Polish in floorplan/editor/PropsPane.tsx, model/editor/ListPane.tsx
- #1203 | BUILD-042: Polish in floorplan/compute.ts, floorplan/editor/CatalogPane.tsx
- #1204 | BUILD-043: Polish in model/compute.ts, floorplan/editor/StageProps.tsx
- #1205 | BUILD-044: Polish in model/editor/PropsPane.tsx, floorplan/editor/ListPane.tsx
- #1206 | BUILD-045: Polish in floorplan/commands.ts, model/editor/objectActions.ts
- #1207 | BUILD-046: Polish in floorplan/editor/chrome.ts, model/roofplan.ts
- #1208 | BUILD-047: Polish in model/commands.ts, floorplan/editor/objectActions.ts
- #1209 | BUILD-048: Polish in floorplan/plan-model.ts, model/editor/chrome.ts
- #1210 | DOCS-001: Polish in sheet/editor/SheetEditor.tsx, sheet/index.ts
- #1211 | DOCS-002: Polish in sheet/editor/PropsPane.tsx, section/commands.ts
- #1212 | DOCS-003: Polish in sheet/compute.ts, render/commands.ts
- #1213 | DOCS-004: Polish in sheet/editor/drawings.ts, sheet/editor/chrome.ts
- #1214 | DOCS-005: Polish in sheet/commands.ts, sheet/model.ts
- #1215 | FILES-002: Polish in underlay/editor.tsx, survey/compute.ts
- #1216 | FILES-003: Polish in survey/editor.tsx, underlay/compute.ts
- #1217 | FILES-004: Polish in photos/editor.tsx, underlay/commands.ts
- #1218 | FILES-005: Polish in documents/editor.tsx
- #1219 | INST-001: Polish in lighting/compute.ts, lighting/model.ts
- #1220 | INST-002: Polish in lighting/editor.tsx, plumbing/commands.ts
- #1221 | INST-003: Polish in plumbing/compute.ts, plumbing/editor.tsx
- #1222 | INST-004: Polish in lighting/commands.ts
- #1223 | INT-001: Polish in furnishing/compute.ts, room/commands.ts
- #1224 | INT-002: Polish in furnishing/editor.tsx, furnishing/elevation.tsx
- #1225 | INT-003: Polish in cladding/editor.tsx, cladding/editor/chrome.ts
- #1226 | INT-004: Polish in bathroom/editor.tsx, cladding/editor/views.tsx
- #1227 | INT-005: Polish in kitchen/editor.tsx, bathroom/compute.ts
- #1228 | INT-006: Polish in room/editor.tsx, cladding/compute.ts
- #1229 | INT-007: Polish in kitchen/compute.ts, furnishing/commands.ts
- #1230 | INT-008: Polish in cladding/commands.ts, cladding/editor/PropsPane.tsx
- #1231 | DOCS-010: Section fields follow the chosen unit
- #1232 | LAND-001: Polish in site/ui/PropsPane.tsx, site/ui/ListPane.tsx
- #1233 | LAND-002: Polish in site/compute.ts, site/ui/balance.ts
- #1234 | LAND-003: Polish in site/commands.ts, site/drawing.ts
- #1235 | LAND-004: Polish in site/View3D.tsx, site/search.ts
- #1236 | LAND-005: Polish in site/boundary.ts, site/land.ts
- #1237 | LAND-006: Polish in site/model.ts, site/checks.ts
- #1238 | LAND-007: Polish in site/ui/chrome.ts, site/split.ts
- #1239 | PROD-001: Polish in library/editor/AddFrom.tsx, library/sources/fetchers.ts
- #1240 | PROD-002: Polish in library/editor/ProductProps.tsx, library/sources/licence.ts
- #1241 | PROD-003: Polish in library/sources/pageparse.ts, library/editor/chrome.ts
- #1242 | PROD-004: Polish in library/editor/Editor.tsx, library/assemblies.ts
- #1243 | PROD-005: Polish in library/commands.ts, library/compute.ts
- #1244 | PROD-006: Polish in library/assemblies-editor.tsx, library/starter.ts
- #1245 | PROD-007: Polish in library/model.ts, library/legacy.ts
- #1246 | BUILD-049: Polish in floorplan/editor/EditorPanels.tsx, floorplan/editor/houseActions.ts
- #1247 | BUILD-050: Polish in model/editor/ModelOverlays.tsx
- #1248 | BUILD-051: Move the texts of floorplan/editor/Editor.tsx into a two-language file
- #1249 | BUILD-052: Move the texts of model/editor/ModelEditor.tsx into a two-language file
- #1250 | LAND-008: Move the texts of site/editor.tsx into a two-language file
- #1251 | INT-009: Move a piece of furniture without dragging
- #1252 | INT-010: Move a kitchen unit without dragging
- #1253 | INT-011: Move the tile start point without dragging
- #1254 | DOCS-006: Move a view on a sheet without dragging
- #1255 | BUILD-053: Opening size fields behave like normal fields
- #1256 | BUILD-054: The storey panel shows what a home designer needs first
- #1257 | BUILD-055: The building model panel uses plain words first
- #1258 | INT-012: Tile settings show the simple choices first
- #1259 | BUILD-056: Guide a first room with a door and a window
- #1260 | INT-013: Show keyboard focus on the finishes drawing
- #1261 | LAND-009: Site map focus is visible and not covered
- #1262 | LAND-010: Site property list is valid for screen readers
- #1263 | LAND-012: Move selection and keys out of the plot editor
- #1264 | FILES-006: Survey table has a correct structure
- #1265 | DOCS-007: Sheet move buttons are named as they read
- #1266 | BUILD-057: A room's 3D view opens cut open
- #1267 | DOCS-009: Select several views on a sheet at once
- #1268 | DOCS-008: Grid, copy, group and align for views on a sheet
- #1269 | LAND-011: Grid, copy, group and align for objects on the plot
- #1270 | INST-005: Place a scheme point into a room
- #1271 | ANA-003: Keep the name typed for a schedule
- #1272 | DOCS-011: PDF name carries the sheet set title
- #1273 | LAND-013: One minimum setback for a boundary
- #1274 | PROD-008: Say why "Add price" is disabled
- #1275 | INT-014: Warn about two basins in one place
- #1276 | ANA-004: Change the VAT of a single model line
- #1277 | BUILD-061: "Room by size" uses the typed name
- #1278 | BUILD-062: Escape leaves the current tool
- #1279 | DOCS-012: Explain a refused sheet scale in plain words
- #1280 | BUILD-063: Tell levels with the same name apart
- #1281 | BUILD-064: Command search shows the real slab thickness
- #1282 | DOCS-013: Say what is missing when a section is empty
- #1283 | BUILD-065: Say why a wall cannot move along itself

### Imported or raised on 30 and 31 December (61)

- #1310 | PLAT-050: Give the new version names of its own for everything stored
- #1312 | PLAT-053: Test that the two versions never touch each other's data
- #1313 | PLAT-057: Add the old projects beside projects already in the new version
- #1314 | PLAT-058: Call a project copied only when every record agrees
- #1315 | PLAT-054: Assemble the site with the new version under /next/
- #1316 | PLAT-059: Hold the rest of release 1 until the publish workflow is in place
- #1317 | PLAT-060: Write down how the two versions are published
- #1318 | SHELL-069: Every rail icon has a visible label
- #1319 | SHELL-070: A tab with a value being typed stays open
- #1320 | SHELL-071: List commands that appear twice in one ribbon
- #1321 | SHELL-072: Each command appears once in the ribbon
- #1322 | SHELL-073: Repeated messages merge while an editor is open
- #1323 | SHELL-074: A refused undo offers to show the change
- #1324 | SHELL-075: A command that cannot be done says what is missing
- #1325 | SHELL-077: The tests refuse a text that has one language
- #1326 | SHELL-076: The tests refuse a remark that has one language
- #1327 | PLAT-036: Read typed numbers by one rule
- #1328 | PLAT-037: Number fields show how they read a number
- #1329 | SHELL-078: The shortcut list is made from the shortcuts that work
- #1330 | CORE-047: Errors in land items count in the project phases
- #1331 | CORE-048: The Next step points to errors in land items
- #1332 | CORE-049: Every saved workflow task is kept and shown
- #1333 | CORE-050: Deleting a task keeps the workflow
- #1334 | CORE-051: Two estimates for one house are not added together
- #1335 | CORE-053: History reaches every save
- #1336 | CORE-054: A new workspace with an old name starts with empty history
- #1337 | CORE-055: An export carries the unsaved changes
- #1338 | CORE-057: The bin shows when an item is removed for good
- #1339 | PLAT-038: No contract carries placeholder text as a code
- #1340 | PLAT-039: A large area of one paint is counted at once
- #1341 | PLAT-040: Measure the plan speed on a phone-like run
- #1342 | PLAT-041: The publish check reads file contents for house data
- #1343 | PLAT-043: Make stored test projects of every earlier form
- #1344 | PLAT-045: Refuse to write into newer data
- #1345 | PLAT-044: Keep a tested copy before stored data takes a new form
- #1346 | PLAT-046: Trial: join today's plot items and get back to before
- #1347 | PLAT-047: Trial: join floor plans and 3D model and get back to before
- #1348 | PLAT-048: Trial: join the items of one room and get back to before
- #1349 | SHELL-079: Touch areas on a phone are at least 1 cm
- #1350 | SHELL-080: The field being typed in stays above the keyboard
- #1351 | CORE-058: Compare two scenarios by area and cost
- #1352 | CORE-060: The export returns the names of the files it leaves out
- #1353 | SHELL-081: After an export say which files stayed behind
- #1354 | PLAT-049: Lengths typed on the drawing follow the same number rule
- #1355 | PLAT-052: Offer the way back to the copy made before a new form
- #1356 | PLAT-055: Remove an old copy only after 30 days and three openings
- #1357 | PLAT-056: A new form of stored data cannot forget the form number
- #1358 | CORE-061: Move the saved canvases out of the diagram
- #1359 | CORE-059: Storing a card place keeps the task of a new item
- #1370 | BUILD-066: A wall move that empties a room is refused with the reason
- #1371 | BUILD-067: Splitting a wall keeps corner-placed openings in their place
- #1372 | BUILD-068: Deleting a wall removes the annotations tied to it
- #1373 | BUILD-071: A door and a window never land on each other
- #1374 | BUILD-072: A wide door is not drawn as a garage door
- #1375 | BUILD-076: Say how much went with a deleted wall
- #1384 | Bring an old project whose id the new version already uses
- #1391 | PLAT-061: Give the store its own copying of a project under a new name
- #1392 | PLAT-062: Add an old project whose id the new version uses under a free id
- #1393 | PLAT-063: Bring the unsaved changes of a renamed project and check its copy
- #1394 | CORE-062: Let "Keep both" use the renaming of the store
- #1396 | Assembly line: board and numbers

## 10. Questions the input leaves open

- Who comes first: couples who want something easy, or a tool that professionals accept beside Homestyler, SketchUp and permit-design software? The sources ask for both.
- Is the output meant to reach the level of a Polish permit design (the "detailed" mode of 1 December), or to stop at design and purchases?
- Land as one item or two; names of catalogue and project products; shopping list as item or view; fewer document and file cards (#964, #966, #967, #969).
- Sketch notebook: paper styles, stylus and finger, pages or infinite canvas, what happens to strokes turned into walls (#683 to #692).
- When the Polish interface is completed, and whether tablets and phones may edit (#719, #685).
- Which mode an item opens in; redo after reload; conflicts per field (#710, #713, #729).
- What "stage" means where design stages and construction stages meet (#649); how scenarios of variants are stored (#659).
- Accounts, sync, sharing and roles: when (#640, #755).
- How the tester Muse fits the specification steps: `AGENTS.md` rules 8 and 10 let Claude fill defaults and build tester findings; the framework restarted now does neither without approval (#744, #747).

## 11. Limits of this review

- Closed issues were read by title only. Acceptance criteria and evidence of open issues were not read, and long behaviour texts were cut. The issues
  added since 29 December are listed by their titles.
- The code of every module was read. Generated data, fonts and fixtures were checked by script or header only, and tests were mostly run, not read line
  by line. Style files were read in part.
- Not covered by any reading: phone and tablet screens, accessibility, real map, parcel and shop services, real 3D models and renders, printing on
  paper, a real Excel, and the end-to-end browser tests (not run locally).
- The live page was not used for the reading. Only the repair scripts of some faults were run on it.
- Counts in section 9 come from issue titles and labels, not from checking the behaviour.
- Project chats and notes of earlier sessions were read in part; thread contents mostly not. The chat of the zohelo project could not be read.
- Statements are not tagged one by one as observed, inferred or decided; each names its source or how it was found.
- Personal data of the owner is left out on purpose, since the repository is public.

## 12. Findings from reading the code

All code was read on 29 and 30 December 2026, the first parts at commit b5eb37d and the rest at b848d72. Between the two, app code changed only by
the repair in pull request 1287. Each fault says how it was found: **read** (seen in the code, not reproduced), **script** (the
functions or the runtime run without screens, on invented data) or **clicked** (in the app on the reading machine, on invented data). Faults are not
repaired unless the line says so. The numbers are only names for later steps. Candidates, which were read but never run, are not listed here.

State of the repairs on 30 December 2026: F1 to F3 are merged (pull request 1287). The repairs of S1 and S2 (1289), W1 (1290), FI1 (1291), LA1 to LA5 (1292) and
PD1 to PD3 (1293) are written and tested but **not merged, so these faults are still on the live page**: the checks on GitHub had not run.

### Faults that remove saved work, or did

- F1 (script; repaired, pull request 1287 merged): an unsaved rename or settings change was thrown away on reopening.
- F2 (script; repaired, 1287): an unsaved undo past a saved version could wipe a save made in another tab.
- F3 (script; repaired, 1287): a damaged backup could replace a good workspace.
- S1 (script, clicked; repair in pull request 1289, not merged): "Don't save" also takes back a version the user saved with "Name this version".
- S2 (script, clicked; repair in pull request 1289, not merged): the Undo offered after "Discard changes" does nothing.
- W1 (clicked, script; repair in pull request 1290, not merged): opening a workspace file replaces another workspace of the same name without asking.
- FI1 (clicked, script; repair in pull request 1291, not merged): uploading a file that is already in Documents wipes its versions, note, tags and kind.
- LA1 (clicked; repair in pull request 1292, not merged): a second map file replaces the objects of the first.
- LA2 (script; repair in pull request 1292, not merged): two KML plots with one name: the second replaces the first, even the own plot.
- LA3 (script; repair in pull request 1292, not merged): after removing one of two map images, the next one replaces the other.
- LA4 (script; repair in pull request 1292, not merged): fetching the neighbouring buildings again overwrites heights typed by hand.
- LA5 (clicked; repair in pull request 1292, not merged): finding the own plot again turns it into a neighbour plot, and the distance checks disappear.
- PD1 (clicked; repair in pull request 1293, not merged): importing a catalog file replaces the user's own entries that have the same hidden id.
- PD2 (clicked, script; repair in pull request 1293, not merged): "Load the basic catalog" puts changed products back to the example.
- PD3 (clicked; repair in pull request 1293, not merged): "Clear the catalog" empties everything without a question.
- Left open in the repairs, for the specification: History cannot bring back an item that is gone; a second terrain file replaces the first.

### Wrong money and wrong quantities

- AL1 (script): the order list charges one thing several times (three rolls of wallpaper are charged as eleven).
- AL2 (script): tiles, wallpaper and slats are counted differently on the order list, the estimate and the tile schedule.
- AL3 (script): paint and decorative plaster from the catalog never get a price, so the total is too low.
- AL4 (script): a second real line of one product is left out of the estimate.
- AL5 (script): two Finishes items on one floor plan share their estimate lines.
- AL6 (script): a catalog price that includes VAT gets VAT again.
- AL7 (clicked): a price typed as "1,200" is saved as 1.20, and "1,200.00" is thrown away, without a word.
- I1 (script): "Tiles below, paint above" still orders tiles for the whole wall and no paint.
- I2 (script): changing a finish from tiles to paint keeps the tile product and orders it in litres.
- I3 (script): one paint in two colours becomes one order line under the first colour.
- I4 (script): overlapping tile bands are counted twice, without a remark.
- I18 (script): the furniture total and the order list disagree.
- I19 (script): a catalog product with several prices is counted at the oldest one.
- K5 (script): skirting for the whole house is not the sum of the rooms.
- K6 (script): the total of an average, minimum or maximum split by group is the sum of the groups.
- K21 (script): many paint cans (about 900 m² of one paint) freeze the calculation for about a minute.
- K22 (script): too few carpet and wallpaper are counted, without a message.
- W8 (script): two cost estimates for one house are added together on Construction stages.

### Wrong checks and measurements

- K1 (script): building rules skip a bedroom whose name also says wardrobe or storage.
- K2 (script): an L-shaped stair has no landing.
- K3 (script): attic areas are wrong when the room and the roof plane are both non-convex.
- K4 (script): an exterior door on any storey can be judged as the entrance door.
- K7 (script): plasterboard gets the thermal conductivity of plaster.
- K9 (script): a house around a courtyard gets a filled outline, so slab and footprint include the courtyard.
- K11 (script): in an L-shaped room one wall view unfolds over the floor.
- K13 (script): a gable wall counts as its full rectangle; a finish zone with its own outline keeps the openings.
- LA6 (script): several own plots are not treated as one.
- LA7 (script): the green area counts overlaps and whole lawns, or nothing.
- LA8 (script, clicked): the ground floor level can stay at 100 m above sea level, so the house lies far under the ground.
- LA9 (script): two buildings on one floor plan get one outline round both.
- LA10 (script): a hole in a plot is ignored.
- LA11 (read): shadows leave out the roof.
- FI2 (clicked): a picture used as an underlay from Documents is squeezed into a square.
- FI3 (script): setting the scale again moves the drawing under walls already traced.
- FI5 (script): the survey says that opposite walls differ until an L-shaped room is measured completely.
- FI10 (read): the phone measures only one storey.
- FI11 (script): a wall corrected on the phone keeps the wrong value too.

### Things that do not work, or fail without a word

- B1 (read): splitting a wall leaves an opening placed from a corner on the first piece, also when it lies past the cut (`floorplan.splitWall`).
- B2 (read): deleting a wall keeps annotations bound to its faces (`floorplan.deleteElements`).
- B3 (read): any door 2200 mm or wider is drawn as a garage door in 3D (`isGarageDoor`).
- F4 (script): a new workspace with the name of a deleted one shows the deleted one's history.
- F5 (script): History reads only the last 200 saves of all workspaces, so an older history shows empty. The data stays.
- S3 (script): "Don't save" on one item also takes back changes made to other items during the edit. What is right is for the specification.
- S4 (script): a description cannot be emptied.
- S5 (script): a room built from a finished-room inspiration can never join the house.
- S6 and I10 (script): rooms of two storeys are mixed up or missing in wall views, furniture, room sheets and other interior views, because rooms are
  compared by their short name.
- S7 (script): describing a room in words adds what was refused, misses a word with a Polish letter, and can put furniture in front of the door.
- S8 (script): a door and a window on one wall are both placed in the middle.
- S9 (script): editing a room as text rounds all sizes to whole centimetres.
- S10 (script): repeated messages are not merged while an editor is open.
- W2 (script): a saved workflow with more than 30 items loses the extra ones at the next workflow edit.
- W3 (script): deleting a task of a saved workflow hides the whole workflow.
- W4 (script): a long name, a long description or more than 60 tasks hide the whole workflow.
- W5 (script): creating an item on a saved connections canvas drops its task assignment.
- W6 (script): the Next step and the design stages ignore errors in the land items.
- W7 (script): a second floor plan made with "Use in a new item" is again the ground floor.
- I5 (script): "Create the bathroom set" fails when furniture is already connected.
- I6 (script): after one part of the set is deleted the bathroom still counts it as present.
- I7 (script): choosing another skirting product resets its height.
- I8 (script): tiles put on a former laminate floor keep a joint of 0 mm.
- I9 (script): the room sheet does not open once a paint has a colour.
- I11 (script): furniture whose wall or room is gone disappears without a remark and is still ordered.
- I12 (script): furniture in front of a door that opens the other way, or across a window, is not reported.
- I13 (script): a turned item stays turned when dragged to a wall.
- I14 (script): replacing a real product by a generic item keeps the old product and size.
- I15 (script): "Furnish this room" stores only the wall's label, so furniture can jump to another wall.
- I16 (script): kitchen units in the swing of a door get no remark.
- I17 (script): overlapping wall units in a corner get no remark.
- I20 (script): "Room sheets for all rooms" can make a second sheet for one room.
- I21 (script): the plan of an L-shaped room draws dimensions and labels wrongly; wall lamps count as ceiling lights.
- FI4 (script): a photo pinned upstairs can move to the ground floor.
- FI6 (script): a new version of a file does not reach the items that use it, and Survey says it was deleted.
- FI7 (script): different photos with one file name become versions of one file.
- FI8 (script): some survey fields cannot be emptied, and a room name with a space is refused without saying why.
- FI9 (script): more than 200 photos at once are all refused, after they were stored.
- FI12 (read): a file marked as a cost quote is connected to Costs, which never reads it.
- K8 (script): a door the user named by its size is shown with another size.
- K10 (script): number fields show one decimal only.
- K12 (script): tiler pages can draw past the edge of the sheet.
- K14 (script): replacing a service point deletes it first, so it is lost when the new one cannot be placed (undo restores it).
- K15 (script): "2,650" typed in millimetres is read as 2.7 mm.
- K16 (script): letters outside the Latin alphabet print as "?" in PDF.
- K17 (script): a parcel of several polygons keeps only the first, without a message.
- K18 (script): a map building whose outline comes in several pieces gets a wrong outline.
- K19 (script): some GML shapes are not found or come out wrong.
- K20 (script): a kind of TIFF height file gives wrong heights.
- K23 (script): placeholder text is given out as an IFC code.
- K24 (script): classification codes stop at the floor plan.
- LA12 (script): with two plots, a lawn drawn in the second goes to the first one's garden.
- LA14 (read): a map layer that is refused is not named.
- DO1 (clicked): "Arrange one per sheet" gives sheets wrong titles and drops a second copy of a drawing.
- DO2 (clicked): "Millimetres" changes the words only; the numbers stay centimetres.
- DO3 (clicked): windows and doors of side walls appear on elevations as strips.
- DO4 (script): with a basement the footings are drawn at the wrong depth.
- DO5 (script): stairs are never drawn in a section.
- DO6 (script): with two Finishes items the tiler sheets use the wrong option and the wrong order quantity.
- DO7 (clicked): a schedule on a sheet cannot be selected, moved or removed.
- DO8 (script): a drawing can be laid over a long schedule.
- DO9 (script): a drawing or schedule whose source is gone is not reported.
- DO10 (clicked): changes to sheets after a revision are not noticed.
- DO11 (read): the issued PDF cannot be opened again.
- DO12 (script): a house with partition walls only has no section.
- DO13 (script): pictures cannot be put on a sheet.
- DO14 (read): a render does not notice that the house changed.
- AL9 (read): a layout variant of a schedule cannot be emptied again.
- AL10 (read): two calculated columns with similar names replace each other.
- AL11 (read): a schedule of finishes reads one Finishes item only and does not say so.
- AL12 (read): of an own line in the estimate only price and VAT can be changed.
- PD4 (read): a new product can get the id of a removed one, so furniture shows the new one.
- PD5 (read): a wall type, material or opening type can be removed while the plan uses it.
- PD6 (script): the two wall types of the basic catalog have no U-value.
- PD7 (read): an uploaded model that stands on its side stays so.
- PD8 (read): typing only a tile's width makes it square; changing the pieces per pack keeps the old area.
- PD9 (read): the price form does not ask whether the price includes VAT.
- NM1 (read): the script that makes the private house link still points to the old address.
- NM2 (read): the table of item types in `app/src/types/README.md` is out of date.
- NM3 (read): no unit test sees what happens before the command code has loaded.
- NM4 (read): the build check for house data looks at file names only.

### Languages and files for spreadsheets

- AL13 (script), LA13 (clicked, script), PD10 (clicked) and the same in Building, Installations, Interior, Workspace, Shell and Platform (read):
  Polish and English are mixed. Many messages, labels and drawing texts exist in one language only, whatever the interface language.
- AL8 (read): the CSV files do not open well in a Polish Excel, and the CSV of a schedule leaves out totals and groups.

### Against a decision already made

- The room description and the render picture can use an AI key that the user types in and the browser keeps (read). The decision in section 6 says that
  a person's own AI keys are not used.

### Requirements marked built, for the specification

These stay unchanged in this step. The specification corrects them.

- Not true, or only partly true: SH-004 (no visible labels in the compact sidebar), SH-027 (56 known accessibility faults are let pass), PF-011 (only the
  floor plan carries classification codes), LD-007 (the house follows the plan's north arrow, not the plot), LD-072 (there is no GeoJSON export),
  PR-005 (the model conversion is not used), PR-013 (two wall types and one slab type, no U-values). PR-007 is true as written, but it describes PD1.
- Built with a fault: PF-009, PF-015, PF-018; SH-005, SH-013, SH-014, SH-017, SH-022, SH-044; IR-013, IR-015, IR-017, IR-028, IR-029, IR-032, IR-035,
  IR-043, IR-045, IR-047, IR-050, IR-051, IR-060, IR-062, IR-063; WS-007, WS-021, WS-022, WS-025, WS-026, WS-027, WS-043, WS-044; FL-001, FL-002,
  FL-004, FL-006, FL-007, FL-008, FL-010; DC-001, DC-002, DC-009, DC-010, DC-013, DC-016, DC-017, DC-019, DC-024; LD-012, LD-017, LD-023, LD-026,
  LD-032, LD-065, LD-070, LD-071; AN-021, AN-022, AN-030, AN-036.
- Not judged: SH-011, SH-029, SH-038; IR-001 to IR-006, IR-009, IR-019, IR-022, IR-023, IR-055 (IR-041 was judged supported in the last portion);
  WS-002, WS-034, WS-036, WS-037, WS-040, WS-042; FL-009; DC-018; LD-036, LD-039, LD-049, LD-064; PF-017 and PF-046 (from workflow files only);
  PR-020 (PR-014 to PR-018 were judged without real websites). The requirements of Building were not judged one by one.

## 13. A new wish of the owner: better than four rivals (31 December 2026)

The owner's words: "I want my-home be better that Moestyler, Planner 5d, Sketchup and CAD Decor. I want my tool to contain as much best features from all
tools as possible, integrating them in the current my-house core system."
([owner, 31 Dec](https://claude.ai/code/project/chan_01S86adQzN7gmme4HyAwyGTa?thread=cmsg_01S86adQzN7gmme4HyAwyGTaKrruN45WphuUZ7sbqLf1FD))

**How Claude reads it.** The best way of doing each job, not every function of every tool. Couples stay first (Q-1), a fact is still entered once, and
everything taken over is ordinary data of the product. This reading is Claude's, not the owner's.

**What was compared.** The makers' own pages, manuals and release notes, read on 31 December 2026, against the 646 requirements and today's code. No rival
was tried by hand for this; netDecor, a sister of CAD Decor, was opened on 30 December, but no tile could be placed there. What a maker says about its own quality is a claim. Sources with
quotes come with the research step.

### Already in the product or the specification, so no wish
Plan and 3D of one model; room shapes; furnishing a room by one command; styles; tile patterns, cuts and packs, with offcuts used again; order list and
cost estimate; built-in furniture; parametric stairs, roofs, dormers, balconies, railings, fences and pools; section box; walking through the house; saved
camera views; a guided first room; mood board; sharing by link and live work; assistant that changes the design; AI pictures; import of a RoomPlan scan; export to DXF, IFC and
GLB; permit drawings. **None of the four promises checks against Polish building rules on the pages read.** That stays the main difference, together with
one count and one price.

### What a rival does and neither the product nor the specification does

| Name | The job | Who does it well | What my-house has |
| :--- | :--- | :--- | :--- |
| V1 | Swap one tile or material for another on one surface or in the whole home, with the layout kept | CAD Decor | one product on every surface of a room (IR-051), copy to similar surfaces (IR-056) |
| V2 | Decor tiles in strips, a frame, a frame with corners or a checkerboard; a layout saved and used again | CAD Decor | grid, brick, herringbone, chevron and hand-made layouts |
| V3 | Colour and width of joints changed everywhere at once; the grout is a product with its own colour | CAD Decor | colour and width for each finish |
| V4 | Pick up a material in the picture and put it on another thing | CAD Decor, Homestyler | the same only for walls and openings (BL-077) |
| V5 | A photo of a material becomes a finish with its real size | Homestyler, Planner 5D, CAD Decor | name and sizes from the file name (PR-018) |
| V6 | Find tiles by colour and collection | CAD Decor | words, group, size, supplier and price (PR-003) |
| V7 | Move, turn, place and swap furniture straight in 3D | Homestyler, Planner 5D, SketchUp | the 3D view of furniture is only looked at |
| V8 | See the free distance to walls and things while moving, and type it | Homestyler, Planner 5D | offset from one corner of the wall |
| V9 | Measure anywhere in the plan and in 3D; helper lines to draw by | SketchUp, Homestyler | dimensions, no measuring tool, no helper lines |
| V10 | Change one copy and all equal copies change, or make one copy its own | SketchUp | only for wall and opening types and products |
| V11 | An own simple shape: draw an outline, pull it to a height (platform, half wall, boxing, own furniture) | SketchUp, Homestyler | an own product on a ready shape (PR-019) |
| V12 | Walls in an arc; curved and spiral stairs | Homestyler | straight walls; winders are planned (BL-105) |
| V13 | A scene keeps the view with its cut, hidden parts, sun and variant; scenes play as a presentation | SketchUp | a saved camera view (BL-121) |
| V14 | Sun and shadow in the house and its rooms for a day and an hour | SketchUp, Planner 5D | the sun on the plot (LD-069) |
| V15 | The room in the evening, lit by the planned lamps, with colour and brightness of the light | CAD Decor, Homestyler | the lamps are planned, their light is not shown |
| V16 | A realistic picture of exactly this design, without AI | CAD Decor PRO, Homestyler, Planner 5D | an image with simple light; AI pictures are paid and may change things |
| V17 | A picture all around (360°) and a film along a path, to share | 360°: Homestyler, Planner 5D, CAD Decor PRO; moving views: all four | walking inside the app only |
| V18 | A picture that looks drawn by hand | CAD Decor; SketchUp too, but its page did not open | nothing |
| V19 | A plan in a picture or PDF is recognised as walls, doors and rooms | Planner 5D, Homestyler | tracing by hand; reading vector lines of a PDF (BL-085) |
| V20 | Several proposed plans of a home from the wishes (rooms, area) | Homestyler | a room from words (IR-008); the assistant changes a design that exists |
| V21 | A whole kitchen or wardrobe proposed for a wall and then changed | Planner 5D | units are laid one by one in runs |
| V22 | A parts list of own cabinets for the joiner | CAD Decor PRO | sections and materials of a built-in |
| V23 | Change only a part of an AI picture by marking it | SketchUp, Planner 5D | a new picture each time |
| V24 | A 3D model of a thing from its photo or a few words | Homestyler, SketchUp | own shapes, files and models with a free licence |
| V25 | The whole set of drawings of a room at once: title page, contents, plan, wall views, tiles, lists, pictures | CAD Decor | the single parts exist; a tiler set (DC-017) |
| V26 | The thing or the room seen at its place through the phone camera | Homestyler; Planner 5D for companies | nothing |

V7, V8 and V9 weigh most: the first minutes with a rival consist of them. V1, V16 and V19 follow. V20 can become better here than anywhere else, because a proposal can be
checked against the building rules before it is shown.

### Limits the answers have to keep
- AI may cost the owner at most 5 US dollars a month in all (PF-030); V5, V19, V20, V23 and V24 count only as paid use, unless they work without AI.
- A browser has no access to a depth scanner. A scan of a room needs another app whose file is read (IR-006).
- A photo of a room does not become an editable room (Q-53). V19 is about a drawn plan, which is a different thing.
- Real tile catalogues of Polish makers need their consent. Nobody is contacted without the owner; until then products come by the ways of Products.

### Seen at the rivals and probably not for couples
Cutting programs for saw machines and optimising boards (joiners); team administration, credits and an interface for other programs; contests, a public
gallery and hiring designers; fog, AI films and artistic filters; free modelling with rounded edges, turning and cutting of bodies; an add-on shop. The questions step decides.

### Files and issues it touches
Mostly `app/src/types/cladding`, `furnishing`, `kitchen`, `library`, `floorplan`, `model`, `render`, `sheet`, `underlay` and `app/src/shell`. By their titles, no open issue asks for any of V1 to V26.
The tasks of release 1 stay as they are.
