# Initial specification: my-house

First written 29 December 2026, checked again and corrected on 30 December 2026 after the review of all code. Step 2 of `LIFECYCLE.md`, written from
[input.md](input.md). It names every module and what each does, to show what to research. Nobody approves it, and it is no requirement yet. Research may
add modules. Fault numbers such as K1 are explained in section 12 of the input.

my-house lets people design and fit out their own home, a house or a flat, as structured data: a few authored facts, everything else derived. It goes
from the first idea to permit drawings and purchases. Couples and creative people come first; professional depth lies behind plain screens. Every item
stands alone and works with a missing input. No fact is stored twice.

Each module below says what it does, what exists today, and what the research has to look at besides the four topics that every module gets.

## Module: Workspace
Source: issue #238, issue #184, existing app/src/shell/pages, existing app/src/shell/share, existing app/src/shell/stages, existing app/src/shell/canvas, existing app/src/flows, existing app/src/types/decision
Workspaces as sandboxes holding independent items; the gallery of new items; logical links between items and a view of them; optional task flows;
design and construction stages; variants, scenarios and choosing between them; history, saved versions and milestones; live work of two people on one
house, sharing by link, comments and roles.
**Today:** built for one person in one browser. No accounts, roles or live work, and no way to write a comment. The board for decisions is a placeholder.
**Look at:** what undo, "Don't save" and going back to a version do when changes touch several items (S1 to S3) or two people; what History keeps of a
deleted item or workspace (F4, F5); workflows that disappear (W2 to W4).

## Module: Ideas
Source: issue #756, issue #250
What comes before walls: a brief with rooms wanted, budget and style; a sketch notebook whose strokes can become walls; mood boards. The brief gives
the budget to the cost estimate and the wishes to the checks.
**Today:** nothing is built.
**Look at:** drawing with a stylus and a finger in a browser; how a sketch becomes walls; how couples agree on wishes and budget.

## Module: Land
Source: issue #185, existing app/src/types/site, existing app/src/external
Parcels and boundaries, placement of buildings and north, local plan rules, base maps, terrain, surroundings, sun and shadow, and the garden with paving,
fences and planting. It gives the plot and the distances to the checks.
**Today:** Plot, Map, Terrain, Surroundings and Garden exist as separate items. The local plan has no item of its own. Loading map files, plots or
surroundings again can remove work (LA1 to LA5).
**Look at:** plots with holes and several own plots (LA6, LA10, K17); how the green area is counted (LA7); ground level against sea level (LA8); which map
data may be stored; file formats of maps and heights (K18 to K20).

## Module: Building
Source: issue #197, existing app/src/types/floorplan, existing app/src/types/model
The physical building: walls, wall types and their layers, openings, levels, slabs, roof, stairs and structure; existing, new and demolished elements;
plan, 3D and the other view modes. Over it one Rooms item per building: rooms that follow the walls, and spaces as named sets of rooms. It covers houses,
flats and single rooms, and joining rooms into a house.
**Today:** plan, storeys, roof, stairs and 3D exist. Rooms still live inside the floor plan. Wall types are kept twice,
in the catalogue and in each floor plan, so a change does not reach every storey (#894).
**Look at:** what happens to openings, dimensions and rooms when walls are split, moved or deleted (B1, B2, #906, #955); joining a room to a house (S5,
#896, #897); courtyards, L-shapes and attics (K2, K3, K9); a flat inside a building that is not designed here.

## Module: Installations
Source: issue #757, existing app/src/types/lighting, existing app/src/types/plumbing
Electricity, water and sewage, heating and ventilation as four separate item types, each owning its connection points, including connections to the
plot. They target a room, a set of rooms or the whole building.
**Today:** lighting with sockets and circuits, and water supply with drains. Heating and ventilation do not exist.
**Look at:** how much a couple can plan themselves and where a licensed designer takes over; which rules set points, circuits and air flow.

## Module: Interior
Source: issue #212, existing app/src/types/furnishing, existing app/src/types/kitchen, existing app/src/types/bathroom, existing app/src/types/cladding, existing app/src/shell/rooms
Designing one room or space: starting from a room, a shape, a plan or a description in words; furniture and fixtures; kitchen; bathroom; finishes and tile
layouts; fittings on installation points; style.
**Today:** all of these exist in a first form, as separate items instead of one interior item.
**Look at:** rooms of two storeys (S6, I10); what happens to furniture when its room or wall changes or goes (I11, I15); door swings, windows and corners
(I12, I16, I17); overlapping finishes and zones (I1 to I4); real sizes and rules of kitchens and bathrooms.

## Module: Products
Source: issue #224, existing app/src/types/library, existing app/src/shell/pages/catalog, existing worker/link-proxy
Products with real sizes, materials, 3D models and dated prices; the products a project uses, each kept in the project as a dated copy with its source;
adding them from a link, a file, by hand or from outside sources.
**Today:** one catalogue with import. The reader of product pages is written but not deployed. Importing or clearing the catalogue can remove the user's
own products (PD1 to PD3).
**Look at:** what makes two products the same (PD1, PD4); prices with and without VAT (AL6, PD9); packs, cans and waste (K21, PD8); what shops and
manufacturers allow; how 3D models are read (PD7).

## Module: Analysis
Source: issue #758, existing app/src/types/schedule, existing app/src/types/costs, existing app/src/kernel/rules, existing docs/design/standards
Schedules, cost estimate against the budget, regulation and good-practice checks, shopping and order lists, purchases. All read the derived data through
a filter, never an item directly.
**Today:** schedules, an estimate, an order list and rules exist. The estimate and the order list disagree, and neither can be used to buy by (AL1 to AL7, I18, I19).
**Look at:** one way to count a quantity and a price for every list; the building rules in force since 1 December 2026 and the older ones; what a check says
when it cannot judge; checks that skip what they should judge (K1, K4); files that open well in a Polish Excel (AL8).

## Module: Documents
Source: issue #230, existing app/src/types/section, existing app/src/types/sheet, existing app/src/types/render, existing app/src/types/room
Sections, elevations, 3D views and images, room sheets, drawing sheets and print up to the level of a permit design, exports to PDF, CAD and
building-model formats. A licensed designer signs the permit design; the product never claims to replace that.
**Today:** sections, elevations, room sheets, PDF sheets and images exist. There is no DXF, IFC or GLB export and no permit set. Sheets can carry wrong
titles and units (DO1, DO2), and stairs are missing from sections (DO5).
**Look at:** what a Polish permit design must hold and in which form; how a drawing says that its source changed (DO9, DO10, DO14); issued revisions (DO11);
letters outside the Latin alphabet in PDF (K16).

## Module: Files
Source: issue #759, existing app/src/types/documents, existing app/src/types/underlay, existing app/src/types/survey, existing app/src/types/photos
Source documents, scaled underlays for tracing, measurements taken on site, photos placed on the plan.
**Today:** all four exist. Uploading a file again wipes its versions and notes (FI1).
**Look at:** versions of one file and the items that use it (FI6, FI7); scaling an underlay that is already traced (FI3); measuring rooms that are not
rectangles and several storeys on a phone (FI5, FI10, FI11); large files.

## Module: Shell
Source: issue #251, existing app/src/shell, existing app/src/sdk/ui
The interface shared by all items: navigation, search, ribbon and panes, view and edit modes, how much is shown (Basic and Pro), messages and undo, help,
language and units, accessibility, and full use on computer, tablet and phone.
**Today:** built for the computer. The phone measures, views and comments only. Polish and English are mixed (AL13, LA13, PD10). 56 known accessibility
faults are let pass by the tests.
**Look at:** drawing on a phone and a tablet; typing sizes and prices with a comma or a point (K10, K15, AL7); saying why something is refused; showing
depth without frightening beginners.

## Module: Platform
Source: issue #261, issue #640, issue #268, existing app/src/core, existing app/src/engine, existing app/src/store, existing app/src/runtime, existing app/src/commands, existing app/src/contracts, existing app/src/kernel, existing app/src/external, existing app/src/doc, existing app/src/migrate, existing app/src/sdk, existing app/src/types/assistant
The model underneath: versioned data and contracts, commands, dependencies and recalculation, geometry, storage and sync, importers and data sources,
performance. The service around it: accounts, privacy, paid extras, and AI that writes ordinary editable data and makes images.
**Today:** the model underneath exists and keeps everything in the browser. There are no accounts, no sync and no payments. The AI assistant is a
placeholder, and two functions still take a person's own AI key.
**Look at:** never losing saved work, also when two people change the same thing; moving stored projects to a new version and back; what personal data and
paid services ask of the operator; what AI costs for each user and how to cap it.

## Module: Neighbourhood plan
Source: issue #341, issue #196
An optional module, hidden by default, for the area around several plots. Built after the core, if at all.
**Today:** nothing is built, and the input says no more about it than this.
**Look at:** whether couples who design one home need it at all, and what it would add to the surroundings in Land.

## Where the input and the owner's answers differ
The owner's answers of 29 December 2026 are in [questions.md](questions.md). They stay as given. Where the input says something else, the answer counts:

| The input says | The owner answered | Used here |
| :--- | :--- | :--- |
| A single-family house (sections 1 and 2) | Houses and flats (Q-6) | Houses and flats |
| The phone measures, views and comments (section 6) | Everything on all three (Q-3) | Full use on phone and tablet; the older rule falls |
| Accounts postponed; when is open (sections 5 and 10) | Anyone can sign up, an account is optional, a couple works live (Q-4, Q-7, Q-9) | Accounts and live work belong to the product. Their release is set with the backlog |
| Couples or professionals first is open (section 10) | Couples first, depth behind (Q-1) | Couples first |
| How far the drawings go is open (section 10) | Full permit-design level (Q-2) | Permit level, signed by a licensed designer |
| Two functions take a person's own AI key (section 12) | No, only our paid AI (Q-10) | A fault of today's app, not a wish |

## Decided by Claude in this step
These are Claude's decisions of 30 December 2026, not the owner's. Later steps can change them.

1. **The product ends at purchases.** The input names "as built" as part of the goal (owner, 8 December). The feature map (#184) records a later word of the
   owner, 14 December: build tracking, as-built and logbook are out of scope. The project goal the owner confirmed on 29 December also ends at purchases. The later
   words count. Measuring an existing home and marking existing walls stay. The first specification still names "the house as built" in its purpose; the
   specification step corrects that.
2. **Room sheets belong to Documents.** They derive a drawing from other items, and #212 moved them there. The first specification has them in Interior.
3. **Wall types belong to Building,** as #197 and #224 say, and opening types go with them. Today's app keeps wall types in the catalogue and in each floor
   plan, which breaks the rule that no fact is stored twice. The first specification has both in Products.
4. **Regulation checks belong to Analysis** (#197, #758), also those for the plot, rooms, bathrooms and installations. The other modules only give the facts.
   Each check exists once.
5. **No module was added or dropped.** Every code folder and every category of issues in the input has a module here.

## Changed since the first version
Today's state, the known weak points and the questions for research were added to every module. Flats, live work, accounts, payments, spaces and design stages
were missing. Room sheets moved to Documents. The sources name the exact folders.
