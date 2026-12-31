# Initial specification: my-house

First written 29 December 2026, checked again and corrected on 30 December 2026 after the review of all code, and extended on 31 December 2026 by the
owner's wish to be better than four rivals. Step 2 of `LIFECYCLE.md`, written from [input.md](input.md). It names
every module and what each does, to show what to research. Nobody approves it, and it is no requirement yet. Research may add modules. Fault
numbers such as K1 are explained in section 12 of the input, and V1 to V26, the jobs a rival does and my-house does not, in section 13.

my-house lets people design and fit out their own home, a house or a flat, as structured data: a few authored facts, everything else derived. It goes
from the first idea to permit drawings and purchases. Couples and creative people come first; professional depth lies behind plain screens. Every item
stands alone and works with a missing input. No fact is stored twice.

Each module below says what it does, what exists today, and what the research has to look at besides the four topics that every module gets.

## Module: Workspace
Source: issue #238, issue #184, existing app/src/shell/pages, existing app/src/shell/share, existing app/src/shell/stages, existing app/src/shell/canvas, existing app/src/flows, existing app/src/types/decision, owner https://claude.ai/code/project/chan_01S86adQzN7gmme4HyAwyGTa?thread=cmsg_01S86adQzN7gmme4HyAwyGTaKrruN45WphuUZ7sbqLf1FD
Workspaces as sandboxes holding independent items; the gallery of new items; logical links between items and a view of them; optional task flows;
design and construction stages; variants, scenarios and choosing between them; history, saved versions and milestones; live work of two people on one
house, sharing by link, comments and roles.
**Today:** built for one person in one browser. No accounts, roles or live work, and no way to write a comment. The board for decisions is a placeholder.
**Look at:** what undo, "Don't save" and going back to a version do when changes touch several items (S1 to S3) or two people; what History keeps of a
deleted item or workspace (F4, F5); workflows that disappear (W2 to W4).
**Look at for the wish:** how a picture or a scene names the variant it shows (V13); how several proposed plans stand side by side as variants, and
what becomes of those not chosen (V20).

## Module: Ideas
Source: issue #756, issue #250, owner https://claude.ai/code/project/chan_01S86adQzN7gmme4HyAwyGTa?thread=cmsg_01S86adQzN7gmme4HyAwyGTaKrruN45WphuUZ7sbqLf1FD
What comes before walls: a brief with rooms wanted, budget and style; a sketch notebook whose strokes can become walls; mood boards. The brief gives
the budget to the cost estimate and the wishes to the checks.
From the brief it also proposes several plans of a home, each an ordinary variant that can be changed (V20).
**Today:** nothing is built.
**Look at:** drawing with a stylus and a finger in a browser; how a sketch becomes walls; how couples agree on wishes and budget.
**Look at for the wish:** which facts of a brief are enough for a first plan; whether rules alone, without AI, give plans a couple would keep; how a
proposal is checked against the building rules and the plot before it is shown, and what is said when none passes (V20).

## Module: Land
Source: issue #185, existing app/src/types/site, existing app/src/external, owner https://claude.ai/code/project/chan_01S86adQzN7gmme4HyAwyGTa?thread=cmsg_01S86adQzN7gmme4HyAwyGTaKrruN45WphuUZ7sbqLf1FD
Parcels and boundaries, placement of buildings and north, local plan rules, base maps, terrain, surroundings, sun and shadow, and the garden with paving,
fences and planting. It gives the plot and the distances to the checks.
It owns the one sun of the product: place, north, day and hour (V14).
**Today:** Plot, Map, Terrain, Surroundings and Garden exist as separate items. The local plan has no item of its own. Loading map files, plots or
surroundings again can remove work (LA1 to LA5).
**Look at:** plots with holes and several own plots (LA6, LA10, K17); how the green area is counted (LA7); ground level against sea level (LA8); which map
data may be stored; file formats of maps and heights (K18 to K20).
**Look at for the wish:** the sun for a flat or a room without a plot, which has no place and no north yet (V14).

## Module: Building
Source: issue #197, existing app/src/types/floorplan, existing app/src/types/model, owner https://claude.ai/code/project/chan_01S86adQzN7gmme4HyAwyGTa?thread=cmsg_01S86adQzN7gmme4HyAwyGTaKrruN45WphuUZ7sbqLf1FD
The physical building: walls, wall types and their layers, openings, levels, slabs, roof, stairs and structure; existing, new and demolished elements;
plan, 3D and the other view modes. Over it one Rooms item per building: rooms that follow the walls, and spaces as named sets of rooms. It covers houses,
flats and single rooms, and joining rooms into a house.
It also covers walls in an arc, curved and spiral stairs (V12), and simple own shapes that are part of the house, such as a platform, a half wall or a
boxing (V11). A saved view becomes a scene that also keeps the sun and the variant (V13).
**Today:** plan, storeys, roof, stairs and 3D exist. Rooms still live inside the floor plan. Wall types are kept twice,
in the catalogue and in each floor plan, so a change does not reach every storey (#894).
**Look at:** what happens to openings, dimensions and rooms when walls are split, moved or deleted (B1, B2, #906, #955); joining a room to a house (S5,
#896, #897); courtyards, L-shapes and attics (K2, K3, K9); a flat inside a building that is not designed here.
**Look at for the wish:** what an arc does to openings, layers, rooms, areas, roofs, tiles and exports, all made for straight walls today; the rules
for treads of curved stairs (V12); how an own shape gets a material, a quantity and a place in the checks, beside the boxing already planned (V11,
BL-117); what a scene keeps and what it does when a part it hides or shows is gone (V13); how sunlight enters through the windows in the 3D view
(V14); how walls read from a plan or proposed from the brief arrive as ordinary walls in one step that can be undone (V19, V20).

## Module: Installations
Source: issue #757, existing app/src/types/lighting, existing app/src/types/plumbing, owner https://claude.ai/code/project/chan_01S86adQzN7gmme4HyAwyGTa?thread=cmsg_01S86adQzN7gmme4HyAwyGTaKrruN45WphuUZ7sbqLf1FD
Electricity, water and sewage, heating and ventilation as four separate item types, each owning its connection points, including connections to the
plot. They target a room, a set of rooms or the whole building.
**Today:** lighting with sockets and circuits, and water supply with drains. Heating and ventilation do not exist.
A lamp has its power in watts; how much light it gives is an estimate from the watts, and no colour of light is kept.
**Look at:** how much a couple can plan themselves and where a licensed designer takes over; which rules set points, circuits and air flow.
**Look at for the wish:** which data of a lamp the evening picture needs, and whether the product or the connection point holds each of them (V15).

## Module: Interior
Source: issue #212, existing app/src/types/furnishing, existing app/src/types/kitchen, existing app/src/types/bathroom, existing app/src/types/cladding, existing app/src/shell/rooms, owner https://claude.ai/code/project/chan_01S86adQzN7gmme4HyAwyGTa?thread=cmsg_01S86adQzN7gmme4HyAwyGTaKrruN45WphuUZ7sbqLf1FD
Designing one room or space: starting from a room, a shape, a plan or a description in words; furniture and fixtures; kitchen; bathroom; finishes and tile
layouts; fittings on installation points; style.
It also covers changing a finish or a product in one place, one room or the whole home with the layout kept (V1), with decors and saved layouts (V2),
joints (V3) and picking up a material (V4); placing, moving, turning and swapping furniture in 3D as well as in the plan (V7), with free distances
that can be typed (V8); and proposing a whole kitchen or wardrobe for a wall (V21).
**Today:** all of these exist in a first form, as separate items instead of one interior item.
The 3D view of the furniture can only be looked at, and it is a scene of its own beside the one that the house model and the images use.
**Look at:** rooms of two storeys (S6, I10); what happens to furniture when its room or wall changes or goes (I11, I15); door swings, windows and corners
(I12, I16, I17); overlapping finishes and zones (I1 to I4); real sizes and rules of kitchens and bathrooms.
**Look at for the wish:** one 3D scene in which everything can be edited, by mouse and by finger, with the same command as in the plan (V7); which
distances help and which only clutter (V8); what a replacement does when the new tile has another size, when a surface does not take it, or when the
old one is already ordered (V1); where a saved layout lives and what happens on a wall of another size (V2); good rules for a proposed kitchen (V21).

## Module: Products
Source: issue #224, existing app/src/types/library, existing app/src/shell/pages/catalog, existing worker/link-proxy, owner https://claude.ai/code/project/chan_01S86adQzN7gmme4HyAwyGTa?thread=cmsg_01S86adQzN7gmme4HyAwyGTaKrruN45WphuUZ7sbqLf1FD
Products with real sizes, materials, 3D models and dated prices; the products a project uses, each kept in the project as a dated copy with its source;
adding them from a link, a file, by hand or from outside sources.
A product also holds what the wish needs: the grout with its colour (V3), a finish made from the person's own photo and its typed size (V5), the light
a lamp gives (V15), and a definition shared by equal copies until one is made its own (V10). Loose furniture of an own shape is a product too (V11).
Tiles are found by colour and collection (V6).
**Today:** one catalogue with import. The reader of product pages is written but not deployed. Importing or clearing the catalogue can remove the user's
own products (PD1 to PD3).
Colour and collection are stored, and the words of the search find the collection, but there is no filter for either. Grout is counted by weight and
is no product with a colour.
**Look at:** what makes two products the same (PD1, PD4); prices with and without VAT (AL6, PD9); packs, cans and waste (K21, PD8); what shops and
manufacturers allow; how 3D models are read (PD7).
**Look at for the wish:** how a photo becomes an even, repeating surface without AI (V5); how colours are grouped so that "light grey" finds what
people mean (V6); how a person sees that a change touches all copies, and what a copy that was made its own still shares (V10); from which source
light data comes and under which licence (V15).

## Module: Analysis
Source: issue #758, existing app/src/types/schedule, existing app/src/types/costs, existing app/src/kernel/rules, existing docs/design/standards, owner https://claude.ai/code/project/chan_01S86adQzN7gmme4HyAwyGTa?thread=cmsg_01S86adQzN7gmme4HyAwyGTaKrruN45WphuUZ7sbqLf1FD
Schedules, cost estimate against the budget, regulation and good-practice checks, shopping and order lists, purchases. All read the derived data through
a filter, never an item directly.
It also lists the parts of built-in furniture for a joiner (V22).
**Today:** schedules, an estimate, an order list and rules exist. The estimate and the order list disagree, and neither can be used to buy by (AL1 to AL7, I18, I19).
**Look at:** one way to count a quantity and a price for every list; the building rules in force since 1 December 2026 and the older ones; what a check says
when it cannot judge; checks that skip what they should judge (K1, K4); files that open well in a Polish Excel (AL8).
**Look at for the wish:** the difference in cuts, packs and cost shown before a replacement is accepted (V1); what a joiner needs in a parts list, and
where the joiner's own planning begins (V22); which checks can judge a proposed plan that has no materials yet (V20).

## Module: Documents
Source: issue #230, existing app/src/types/section, existing app/src/types/sheet, existing app/src/types/render, existing app/src/types/room, owner https://claude.ai/code/project/chan_01S86adQzN7gmme4HyAwyGTa?thread=cmsg_01S86adQzN7gmme4HyAwyGTaKrruN45WphuUZ7sbqLf1FD
Sections, elevations, 3D views and images, room sheets, drawing sheets and print up to the level of a permit design, exports to PDF, CAD and
building-model formats. A licensed designer signs the permit design; the product never claims to replace that.
It also covers scenes played one after another as a presentation (V13); a room in the evening by its planned lamps (V15); a realistic picture without
AI (V16); a picture all around and a film along a path (V17); a hand-drawn look (V18); the whole set of drawings of a room in one step (V25); and a
thing or a room seen at its place through the phone camera (V26).
**Today:** sections, elevations, room sheets, PDF sheets and images exist. There is no DXF, IFC or GLB export and no permit set. Sheets can carry wrong
titles and units (DO1, DO2), and stairs are missing from sections (DO5).
Images have simple light: a sun at a fixed angle and an even glow. An image refers to a saved view of the house model and does not copy it.
**Look at:** what a Polish permit design must hold and in which form; how a drawing says that its source changed (DO9, DO10, DO14); issued revisions (DO11);
letters outside the Latin alphabet in PDF (K16).
**Look at for the wish:** whether a browser can calculate a realistic picture on a mid-range computer and on a phone, how long it takes, and under
which licence the libraries come (V16, V17); how honest an evening picture is about brightness (V15); how a scene or a picture travels in a view-only
link and says that the house has changed (V13, V17); what phones need to show a model at its place (V26); which pages a tiler, a kitchen maker and an
electrician really use (V25).

## Module: Files
Source: issue #759, existing app/src/types/documents, existing app/src/types/underlay, existing app/src/types/survey, existing app/src/types/photos, owner https://claude.ai/code/project/chan_01S86adQzN7gmme4HyAwyGTa?thread=cmsg_01S86adQzN7gmme4HyAwyGTaKrruN45WphuUZ7sbqLf1FD
Source documents, scaled underlays for tracing, measurements taken on site, photos placed on the plan.
It also reads the walls, doors and rooms of a drawn plan, from a picture or a PDF, and proposes them (V19).
**Today:** all four exist. Uploading a file again wipes its versions and notes (FI1).
**Look at:** versions of one file and the items that use it (FI6, FI7); scaling an underlay that is already traced (FI3); measuring rooms that are not
rectangles and several storeys on a phone (FI5, FI10, FI11); large files.
**Look at for the wish:** how far the lines of a PDF lead without AI, and how often recognition of a picture is wrong; how the person checks and
corrects a proposal, and why no size from it is taken as measured (V19).

## Module: Shell
Source: issue #251, existing app/src/shell, existing app/src/sdk/ui, owner https://claude.ai/code/project/chan_01S86adQzN7gmme4HyAwyGTa?thread=cmsg_01S86adQzN7gmme4HyAwyGTaKrruN45WphuUZ7sbqLf1FD
The interface shared by all items: navigation, search, ribbon and panes, view and edit modes, how much is shown (Basic and Pro), messages and undo, help,
language and units, accessibility, and full use on computer, tablet and phone.
Measuring anywhere in a drawing or in 3D, and helper lines to draw by, work the same in every item (V9).
**Today:** built for the computer. The phone measures, views and comments only. Polish and English are mixed (AL13, LA13, PD10). 56 known accessibility
faults are let pass by the tests.
There is no measuring tool and there are no helper lines.
**Look at:** drawing on a phone and a tablet; typing sizes and prices with a comma or a point (K10, K15, AL7); saying why something is refused; showing
depth without frightening beginners.
**Look at for the wish:** measuring and helper lines with a finger, which has no hover and hides the point; whether helper lines belong to the drawing
they were made in, and how they stay out of prints and exports (V9); how two dozen new tools stay out of the way of a couple on the first evening.

## Module: Platform
Source: issue #261, issue #640, issue #268, existing app/src/core, existing app/src/engine, existing app/src/store, existing app/src/runtime, existing app/src/commands, existing app/src/contracts, existing app/src/kernel, existing app/src/external, existing app/src/doc, existing app/src/migrate, existing app/src/sdk, existing app/src/types/assistant, owner https://claude.ai/code/project/chan_01S86adQzN7gmme4HyAwyGTa?thread=cmsg_01S86adQzN7gmme4HyAwyGTaKrruN45WphuUZ7sbqLf1FD
The model underneath: versioned data and contracts, commands, dependencies and recalculation, geometry, storage and sync, importers and data sources,
performance. The service around it: accounts, privacy, paid extras, and AI that writes ordinary editable data and makes images.
AI also changes a marked part of a picture (V23) and makes a 3D model of a thing from its photo or a few words (V24).
**Today:** the model underneath exists and keeps everything in the browser. There are no accounts, no sync and no payments. The AI assistant is a
placeholder, and two functions still take a person's own AI key.
**Look at:** never losing saved work, also when two people change the same thing; moving stored projects to a new version and back; what personal data and
paid services ask of the operator; what AI costs for each user and how to cap it.
**Look at for the wish:** what V23, V24 and the AI way of V19 and V20 cost for each use, against the 5 US dollars a month the owner allows for AI in
all; how good and how large models made from a photo are (V24); how the 3D scene stays fast on a phone when it is edited and lit (V7, V14, V15).

## Module: Neighbourhood plan
Source: issue #341, issue #196
An optional module, hidden by default, for the area around several plots. Built after the core, if at all.
**Today:** nothing is built, and the input says no more about it than this.
**Look at:** whether couples who design one home need it at all, and what it would add to the surroundings in Land.

## Where the wish of 31 December goes
Each job has one owner. The other modules named only give it facts or show its result; they keep no second copy. That a job stands here says where it belongs, not
that it will be built: the questions step decides that, and the backlog step in which release.

| Job | Owned by | What the others do |
| :--- | :--- | :--- |
| V1 replace, V2 decors and layouts, V3 joints, V4 pick up a material | Interior | Products holds tiles and grout; Analysis counts cuts, packs and cost |
| V5 photo as finish, V6 find by colour and collection | Products | Interior uses the result |
| V7 edit furniture in 3D, V8 free distances | Interior | Building and Documents show the same scene |
| V9 measuring and helper lines | Shell | Every item with a drawing uses them; a helper line is kept in its item |
| V10 equal copies | Products | Interior places the copies |
| V11 own shapes | Building when part of the house, Products when loose | Analysis counts both |
| V12 arcs, curved stairs | Building | Analysis checks them; Documents draws and exports them |
| V13 scenes | Building, as an extended saved view | Documents plays them, Workspace owns the variants, Land the sun |
| V14 sun in the rooms | Land | Building gives the windows and shows the light |
| V15 evening light | Documents | Installations gives the place of each lamp, Products its light |
| V16 realistic picture, V17 all around and film, V18 hand-drawn look | Documents | Interior, Building and Land give what is seen |
| V19 plan recognised | Files | Building makes the walls; Platform runs AI if any |
| V20 proposed plans | Ideas | Building makes the walls, Workspace keeps the variants, Analysis checks |
| V21 proposed kitchen or wardrobe | Interior | Products gives the units |
| V22 parts list | Analysis | Interior gives the parts, Documents prints |
| V23 change part of an AI picture, V24 model from a photo | Platform | Documents keeps the picture, Products the model |
| V25 drawing set of a room, V26 seen through the camera | Documents | Interior and Analysis give the content |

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

Claude's decisions of 31 December 2026, on the wish to be better than four rivals:

6. **The wish needs no new module.** Each of the 26 jobs belongs to a module that is there. A module of its own would become a second place for tiles, furniture or
   views, against the rule that each thing is owned once.
7. **Measuring and helper lines belong to Shell,** not to Building: they have to work the same on a plot, a plan, a wall view and in 3D.
8. **A scene is the saved view of today with more in it,** not a new thing beside it. Its data already has room for the storey, the cut, the parts shown and the
   chosen options; the sun and the way to play scenes are missing. So V13 is smaller than the input makes it look.
9. **A proposal is never a special kind of data.** Proposed plans, kitchens and recognised walls become ordinary items that can be changed and undone.

## Changed since the first version
Today's state, the known weak points and the questions for research were added to every module. Flats, live work, accounts, payments, spaces and design stages
were missing. Room sheets moved to Documents. The sources name the exact folders.

On 31 December 2026 the wish to be better than four rivals was added to twelve modules, with its own table and decisions 6 to 9. Everything else stayed as it was.
