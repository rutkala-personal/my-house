# Input: review of my-house

Reviewed 29 December 2026 at commit ee65e52. Step 1 of `LIFECYCLE.md` for an existing product: this review takes the place of the brief. It says what
the product is for, what it holds, what it does today, what was wished for, decided, rejected and found broken. It writes no requirement and
proposes nothing. The owner restarted the specification from here on 29 December 2026 (design steps first, the assembly line later).

**What was read.** The behaviour text of all open issues (acceptance criteria and evidence skipped, long texts cut). The titles of all 764 issues and the
state of each. The unmarked issue comments, by their first lines. The header comments of the code folders. `AGENTS.md`, `README.md`,
`docs/dev/HANDOVER.md`, the design documents on authoring and experience modes, the first parts of the other design documents, and the Building audit's gap list. Parts of the
project chats and the notes of earlier sessions. What was not read is listed in section 11.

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
- .github/workflows | build, test and publish the app; nightly validation on synthetic data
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

The seven open pull requests (#975, #977, #980 to #983, #985) carry fixes of 15 December whose checks never ran.

## 9. Open issues

All 360 open issues on 29 December 2026. Marks: bug; ? = waits for an owner decision; part = partly built; muse = raised by the tester Muse.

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

### Building (87)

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
- #357 | [BLD-WALL-016] Interior walls meet the outer walls cleanly (part)
- #358 | [BLD-WALL-017] Start a wall at typed X/Y coordinates
- #365 | [BLD-WTYPE-006] Insulation grows outward when thickened
- #366 | [BLD-WTYPE-007] Multi-wall selection edits layers, not only total thickness
- #367 | [BLD-WTYPE-008] Wall type dropdown stays on screen
- #370 | [BLD-OPEN-003] Opening tool fields behave like normal inputs
- #376 | [BLD-OPEN-009] Door with sidelight, window sets and corner windows
- #377 | [BLD-OPEN-010] Per-sash operation with symbols
- #378 | [BLD-OPEN-011] Opening accessories (sills, shutters, blinds, guards)
- #379 | [BLD-OPEN-012] Garage door kinds
- #380 | [BLD-OPEN-013] Door details (threshold, EI rating, undercut)
- #381 | [BLD-OPEN-014] Import an ordered window specification
- #382 | [BLD-OPEN-015] Bathroom door is not an entrance door
- #387 | [BLD-ROOM-005] The name typed in the Room tool is used
- #397 | [BLD-STOREY-003] Copy walls to the storey above
- #400 | [BLD-STOREY-006] Levels panel
- #401 | [BLD-STOREY-007] Heights agree everywhere
- #402 | [BLD-STOREY-008] Bulk edit by selection or type
- #403 | [BLD-STOREY-009] Why this value
- #408 | [BLD-DIM-005] Leaders, hatches and symbols on the plan
- #409 | [BLD-DIM-006] Section line shown on the plan
- #410 | [BLD-DIM-007] Drawing layers with show, hide and lock
- #415 | [BLD-EDIT-005] Ctrl+A selects all elements, not the page
- #417 | [BLD-EDIT-007] Contextual ribbon tab on selection
- #421 | [BLD-TRACE-004] Pan while tracing
- #424 | [BLD-ROOF-003] Roof from the real footprint including L and T shapes (part)
- #427 | [BLD-ROOF-006] Sloped ceiling surfaces cut by roof windows
- #428 | [BLD-ROOF-007] Dormers
- #430 | [BLD-ROOF-009] Roof build-up types
- #431 | [BLD-ROOF-010] Gutters, downpipes and roof accessories
- #432 | [BLD-ROOF-011] Roofing covering layout
- #433 | [BLD-ROOF-012] Default roof is not a 38° gable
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
- #455 | [BLD-VIEW3D-005] Section box and cutaway (part)
- #456 | [BLD-VIEW3D-006] Eye-level camera and walk-through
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
- #830 | [BLD-VMODE-007] Dollhouse mode
- #962 | [BLD-BLDG-004] One Building card; 2D and 3D are view modes, not item types
- #963 | [BLD-ROOMS-003] Rooms: own gallery card or only inside Building?
- #999 | [BLD-STRUCT-012] The railing height warning matches single-family house rules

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

### Workspace (28)

- #239 | [PRJ-WS] Workspaces and items
- #240 | [PRJ-FLOW] Templates and workflows
- #241 | [PRJ-STAGE] Stages
- #242 | [PRJ-DEP] Dependencies
- #243 | [PRJ-VAR] Options and variants
- #245 | [PRJ-SHARE] Sharing and collaboration
- #246 | [PRJ-DOC] Documents and photos
- #248 | [PRJ-UNDER] PDF and image underlays
- #635 | [PRJ-WS-004] Search across workspaces
- #636 | [PRJ-WS-005] Folders in a workspace (part)
- #637 | [PRJ-WS-006] Asking for one item does not silently create many (?, part)
- #638 | [PRJ-WS-007] Home "Upload a file" works
- #640 | [PRJ-SHARE-004] Accounts and cloud sync (?)
- #641 | [PRJ-WS-009] Roles beyond owner
- #649 | [PRJ-STAGE-004] One word for design stage vs construction stage (?)
- #651 | [PRJ-DEP-002] Diagram and table agree
- #654 | [PRJ-DEP-005] Quiet impact banner (?)
- #658 | [PRJ-VAR-003] Compare shows names, not code
- #659 | [PRJ-VAR-004] Scenarios pick one variant per item (?)
- #667 | [PRJ-SHARE-003] Share by short code
- #668 | [PRJ-SHARE-005] Comments with a new-comment box (part)
- #673 | [PRJ-DOC-005] Large files (photos, PDFs) beyond the link size
- #681 | [PRJ-UNDER-004] Scale readout to check calibration
- #682 | [PRJ-UNDER-005] DXF/DWG as underlay or walls
- #755 | [PRJ-HIST-006] Workspace roles plus edit rights per item
- #821 | [PRJ-HIST-007] Item history plus workspace milestones
- #822 | [PRJ-SHARE-006] Comments pinned to elements or to items
- #960 | [PRJ-WS-013] New item gallery lists tools, the workspace lists saved work

### Shell (10)

- #252 | [SHL-NAV] Navigation
- #253 | [SHL-RIB] Ribbon and panes
- #254 | [SHL-MODE] View and Edit mode
- #255 | [SHL-NOTE] Notifications and undo
- #258 | [SHL-LANG] Language and units
- #705 | [SHL-RIB-004] Basic and Pro (part)
- #710 | [SHL-MODE-003] Return to an item in the mode the user left (?)
- #713 | [SHL-NOTE-003] Redo kept across a reload (?)
- #719 | [SHL-LANG-002] Complete Polish UI (?, part)
- #720 | [SHL-LANG-003] Units setting applies everywhere (part)

### Platform (6)

- #263 | [PLT-CMD] Commands and changesets
- #266 | [PLT-PERF] Performance budgets
- #268 | [PLT-AI] AI features
- #729 | [PLT-CMD-003] Conflicts detected per field (?)
- #741 | [PLT-AI-002] AI assistant writes editable facts
- #839 | [PLT-PERF-003] Trim the boot bundle by 5–10 KB

### Files (3)

- #786 | [FIL-T-DOC] Document / underlay (item type)
- #787 | [FIL-T-PHOTO] Photos (item type)
- #788 | [FIL-T-MEAS] Site measurement (item type)

### Categories, nightly alerts and new tester findings (75)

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
- #746 | Adopt Spec Kit, borrow Fabric Apps and Rayfin patterns (muse)
- #747 | Development framework: discussion (Muse proposal, owner decides)
- #756 | [Ideas] Ideas category
- #757 | [Installations] Installations category
- #758 | [Analysis] Analysis category
- #759 | [Files] Files category
- #760 | [Foundations] Foundations category
- #841 | Electrical scheme: no "Place in…" control to place a scheme point in a room (bug, muse)
- #842 | Electrical scheme: no info finding for a point that is "on the scheme only" (bug, muse)
- #843 | Save falsely reports "changed elsewhere" after Duplicate/Rename in the sidebar (bug, muse)
- #847 | Long room name still falls back to the bare number in a small room at fit zoom (bug, muse)
- #848 | 3D tile joints are not visible at all on a light 60x120 floor (bug, muse)
- #850 | Search: the phrase "Quantities & costs" matches nothing (bug, muse)
- #854 | Schedule: a name the user typed is not kept when the template switches (bug, muse)
- #855 | PDF export name drops the sheet set title (bug, muse)
- #858 | Order list: worktop and plinth lines say "several rooms" instead of the kitchen room (bug, muse)
- #860 | There is no way to duplicate a workspace (muse)
- #863 | Order list is missing the plinth price and the filler row, so its total does not match the kitchen estimate (bug, muse)
- #864 | History shows entries from other workspaces and from before this workspace existed (bug, muse)
- #865 | Map view and Site view disagree on the minimum setback for the same boundary (bug, muse)
- #867 | "Add price" stays disabled with amount and date filled, with no hint why (bug, muse)
- #869 | A second basin on the same vanity is silently accepted, with no warning anywhere (bug, muse)
- #871 | Sidebar says "To fix: 1" while the Issues panel says "0 to fix" (bug, muse)
- #872 | VAT of a single model line cannot be changed — all options are disabled (bug, muse)
- #876 | "Room by size" ignores the Name field — the room is always called "Room" (bug, muse)
- #877 | "Back to the drawing (F6)" is unreachable and Escape does not deactivate the Room tool (bug, muse)
- #879 | A room item's own plan never shows its floor tiles (bug, muse)
- #880 | "Ground floor in a room" shows no ground-floor context in the room item (bug, muse)
- #881 | Joining a room to the house discards its door and window (bug, muse)
- #882 | An invalid sheet scale is rejected with a raw developer error message (bug, muse)
- #883 | The stage slicer does not filter the floor plan at all (bug, muse)
- #884 | The stage slicer does not filter the room schedule (bug, muse)
- #885 | Drawing one interior wall creates two overlapping walls (bug, muse)
- #886 | The stages overview page lists no floor-plan elements and no quantities (bug, muse)
- #887 | Furniture placed in rooms does not appear in the main Building model (bug, muse)
- #888 | The Building model Level menu lists two identical "Living room" entries (bug, muse)
- #889 | The drawing-area status bar keeps showing "rotation 90.00" after the rotation is reset to 0 (bug, muse)
- #890 | The Delete key does not delete a selected wall (bug, muse)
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
- #905 | With a wall selected, the room dimension line shows the core-face distance instead of the room size (bug, muse)
- #906 | Move tool moves a wall rigidly and breaks the room outline (room becomes 0 m²) (bug, muse)
- #907 | Arrow keys do not move a selected wall despite the 'arrows move it by 10 mm' hint (bug, muse)
- #909 | Command search shows 'Slab SL1 (L1), 220 mm thick' but the slab tool defaults to 250 mm (bug, muse)
- #920 | Section says "Connect the building model" even though the building model is already connected (bug, muse)
- #924 | Reload with unsaved changes silently overwrites the other tab's save (conflict check bypassed) (bug, muse)
- #926 | View mode silently swallows arrow keys, tool shortcuts and dimension clicks (no "You are in View mode" message) (bug, muse)
- #930 | Dependencies dialog after saving shows only "Connections cannot be changed in a past version." (no connection list) (bug, muse)
- #949 | Variant card shows the to-buy count (30) as the total tile count, not the laid count (32) (bug, muse)
- #955 | Reducing a wall's inner plaster thickness breaks the room's closed outline (area drops to 0 m²) (bug, muse)
- #976 | [Claude] Flaky kernel perf test fails main builds and skips the deploy (bug)
- #986 | Move along a wall's own direction is silently swallowed — wall does not move, no message (muse)
- #1002 | 3D view error state covers its own focusable controls (bug)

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

- Closed issues were read by title only. Acceptance criteria and evidence of open issues were not read, and long behaviour texts were cut.
- The code was reviewed by folder and file headers, not line by line. Tests were not run and the live app was not opened.
- Counts in section 4 come from issue titles and labels, not from checking the behaviour.
- Project chats and notes of earlier sessions were read in part; thread contents mostly not. The chat of the zohelo project could not be read.
- Personal data of the owner is left out on purpose, since the repository is public.

## 12. Findings from reading the code

Added 29 December 2026, after the review above. Read at commit b5eb37d: the Installations and Building code. The other modules are not read yet, so step
2.1 is only partly done. These faults were seen in the code and not reproduced in the running app. Nothing is repaired here; they are input for the
specification.

- **Splitting a wall** does not move an opening placed from a room corner: it stays on the first piece even when it lies past the cut
  (`floorplan.splitWall` in `app/src/types/floorplan/commands.impl.ts`).
- **Deleting a wall** keeps annotations bound to its faces, which then point at a wall that no longer exists (`floorplan.deleteElements`, same file).
- **A wide door is drawn as a garage door** in 3D: any door 2200 mm or wider becomes a solid panel, so a wide terrace door would too (`isGarageDoor` in
  `app/src/types/model/scene3d.ts`).

Repaired since, under the lifecycle rule that only faults that do harm are repaired while the product catches up (pull request 1287, merged 29 December
2026): an unsaved rename or settings change was lost on reopening, an unsaved undo could wipe a save made in another tab, and a damaged backup could
replace a good workspace.
