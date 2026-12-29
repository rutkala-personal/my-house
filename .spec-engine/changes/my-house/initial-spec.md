# Initial specification: my-house

29 December 2026. Step 2 of `LIFECYCLE.md`, written from [input.md](input.md) alone. It names every module and what each does, to show what to
research. Nobody approves it, and it is no requirement yet. Research may add modules.

my-house lets people design and fit out a single-family house as structured data: a few authored facts, everything else derived. The core is the
model, its history and the rules for how items refer to each other. Every module stands alone and works with a missing input.

## Module: Workspace
Source: issue #238, issue #184, existing app/src/shell
Workspaces as sandboxes holding independent items; the gallery of new items; logical links between items and a view of them; optional task flows;
construction stages; variants and scenarios; history, saved versions and milestones; sharing, comments and roles.

## Module: Ideas
Source: issue #756, issue #250
What comes before walls: a brief with rooms wanted, budget and style; a sketch notebook whose strokes can become walls; mood boards.

## Module: Land
Source: issue #185, owner https://claude.ai/code/project/chan_01S86adQzN7gmme4HyAwyGTa?thread=cmsg_01S86adQzN7gmme4HyAwyGTaPyDtkwWSEpDVTh7iHmWnjF, existing app/src/types/site
Parcels and boundaries, placement of buildings, local plan rules, base maps, terrain, surroundings, and the garden with paving, fences and planting.

## Module: Building
Source: issue #197, existing app/src/types/floorplan, existing app/src/types/model
The physical building: walls and their layers, openings, levels, slabs, roof, stairs and structure; rooms and spaces derived over it; plan, 3D and
the other view modes; existing, new and demolished elements.

## Module: Installations
Source: issue #757, existing app/src/types/lighting, existing app/src/types/plumbing
Electricity, water and sewage, heating and ventilation as four separate item types, each owning its connection points, including connections to the
plot.

## Module: Interior
Source: issue #212, existing app/src/types/furnishing, existing app/src/types/kitchen, existing app/src/types/bathroom, existing app/src/types/cladding
Designing one room or space: starting from a room, a shape or a plan; furniture and fixtures; kitchen; bathroom; finishes and tile layouts; fittings
on installation points; style.

## Module: Products
Source: issue #224, existing app/src/types/library, existing worker/link-proxy
Products with real sizes, materials and dated prices; a catalogue across workspaces and the products a project uses; adding them from a link, a
file, by hand or from outside sources.

## Module: Analysis
Source: issue #758, existing app/src/types/schedule, existing app/src/types/costs
Schedules, cost estimate against the budget, regulation and good-practice checks, shopping and order lists, purchases. All read the derived data
through a filter.

## Module: Documents
Source: issue #230, existing app/src/types/section, existing app/src/types/sheet, existing app/src/types/render
Sections, elevations, 3D views and images, drawing sheets and print, exports to PDF, CAD and BIM formats.

## Module: Files
Source: issue #759, existing app/src/types/documents, existing app/src/types/underlay, existing app/src/types/survey, existing app/src/types/photos
Source documents, scaled underlays for tracing, measurements taken on site, photos placed on the plan.

## Module: Shell
Source: issue #251, existing app/src/shell, existing app/src/sdk
The interface shared by all items: navigation, ribbon and panes, view and edit modes, messages and undo, search, help, language and units, phone
and accessibility.

## Module: Platform
Source: issue #261, existing app/src/core, existing app/src/engine, existing app/src/store, existing app/src/runtime, existing app/src/commands, existing app/src/contracts
The model underneath: versioned data and contracts, commands, dependency and recalculation engine, storage and sync, importers and data sources,
performance, privacy, AI that writes ordinary editable data.

## Module: Neighbourhood plan
Source: issue #341
An optional module, hidden by default, for the area around several plots. Built after the core, if at all.
