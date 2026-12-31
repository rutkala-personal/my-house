# Feasibility study: my-house

31 December 2026, for the specification closed that day (646 requirements). It replaces the study of 29 December. All choices are Claude's decisions under the owner's standing rule, not the owner's approval, except where "owner" stands. Compared for each part: fit, licence, cost, upkeep, and what happens when it disappears.

**Result:** the product can be built. The part most likely to fail, two people working live on one house, was tried on Cloudflare and works ([risk-trial.md](risk-trial.md)). Nothing paid is needed for the first release.

## 1. What was tried on 31 December
All of it on the real Cloudflare account, with invented data, then deleted.

| Question | Answer |
|---|---|
| Can the account be used without paying? | Yes. It is on the free plan: Cloudflare refuses a paid-only setting with "not supported for the Free plan". Workers, Durable Objects with SQLite, D1 (also with its data kept in the EU) and text AI all ran. |
| Do two people on one house work? | Yes, all 43 checks of the last run passed: [risk-trial.md](risk-trial.md). |
| Do the drawing rules run in the server? | Yes, the command code of today's application, unchanged, 1.5 MB with React in it, started in 44 to 65 ms. |
| Does sign-in (better-auth) run on D1? | Yes, on the free plan. |
| Is there an assistant that costs nothing? | Yes, see section 3. |

## 2. What costs money or needs the owner
Nothing here is started. None of it blocks the design or release 1.

| When | What | Cost |
|---|---|---|
| Before the first account of anyone | Who runs the service: name and address (PF-064) | - |
| Before the first account of anyone | A domain of our own: e-mail normally needs one as sender, and accounts should not start at an address that changes | not looked up |
| Before the first account of anyone | The paid Cloudflare plan, for e-mail to any address. It also lifts the daily limits that the account shares with other projects | $5 a month |
| Before sign-in with Google | A Google sign-in key; sign-in by password works without it | free |
| Before anything is sold | An account at Paddle, and whether the owner may sell | 5% + $0.50 per payment |

The documented limits of the free plan: 100,000 requests, 100,000 written rows and 13,000 GB-s of running objects a day for the whole account, and 10 ms of computing for each call. In the trial, commands that take 80 ms on this computer were not refused, but that is not promised. A change writes about four rows, so roughly 25,000 changes a day fit when nothing else uses the account. **Good for trials, not for the public.** What an exceeded limit does to a person who is drawing must be in the design: the work stays on the device and is sent later (PF-049).

## 3. AI service
**Decision: Cloudflare Workers AI, with the model Gemma 4 26B for the assistant.** The owner allows at most $5 a month for AI. On the free plan this costs $0, and at the limit calls are refused, so the limit cannot be passed. No new access is needed. Cloudflare [keeps no content and does not train on it](https://developers.cloudflare.com/workers-ai/platform/data-usage/).

Tried with 8 requests about an invented flat, half of them in Polish, for example "Podziel sypialnię na pół ścianką ze wschodu na zachód". Right means exactly the expected commands, or a question back when the request cannot be carried out.

| Model | Right | Time for an answer | Price per million tokens, in / out |
|---|---|---|---|
| Gemma 4 26B, Cloudflare | 7 of 8 | 3 to 28 s | $0.10 / $0.30 |
| gpt-oss 20B, Cloudflare | 5 of 8 | 9 to 15 s, once no answer | $0.20 / $0.30 |
| Mistral Small 3.1, Cloudflare | 3 of 8 | 14 to 39 s | not looked up |
| Claude Haiku 5.5 | not tried: needs a key and a [first purchase of $5](https://platform.claude.com/docs/en/about-claude/pricing) | - | $0.10 / $0.50 |

1. The miss of Gemma: on "Make it nicer" it proposed new windows instead of asking. Nothing changes before the person accepts (PF-028), so this is a nuisance, not a danger.
2. Expected use: a request with 5,000 tokens in and 1,000 out uses about 73 of the 10,000 free units a day, so about 135 requests a day for all people together. Another project in the account may use the same units.
3. On the paid plan the free units stay and more would cost about $0.0008 a request. There the service no longer stops by itself: our own ledger must refuse at the limit (PF-030).
4. Eight requests are few. Before the release with AI: at least 50 real requests, in both languages, against Gemma and Claude Haiku. One adapter keeps the change small. Haiku costs about the same; the question is only quality and speed.
5. Gemini stays out: its [terms](https://ai.google.dev/gemini-api/terms) allow only paid services for users in the EEA, and it needs another key.

**Pictures of rooms (PF-029, DC-025): not proven.** First choice FLUX.2 klein 4B on Cloudflare, at most 126 units a picture, so up to 79 a day free, or $0.0014 a picture on the paid plan. Today's service, fal.ai, costs $0.08 a picture: 60 pictures would use up the $5. The access used here does not run picture models, so the quality, and whether walls and windows stay where they are, must be tried before the design promises more than "a picture made from your view". The input must be smaller than 512 x 512.

## 4. The way of each feature
- Workspace: Workspaces and items | build | Built for the greater part; the item model is the product itself.
- Workspace: Sharing and collaboration | build | Roles, links and comments are our own rules, checked in the same server object as live work. A ready comment service would hold the same people and rights a second time.
- Workspace: Templates and workflows | build | Built; five requirements, two repairs.
- Workspace: Stages | build | Built; the four changes are names and faults.
- Workspace: Dependencies | build | Built on our own engine that works out what follows from what.
- Workspace: Options and variants | build | Built for two of three; a scenario is one more stored list.
- Workspace: History and versions | build | Built on the stored list of commands; with an account the server log of the trial is the same list.
- Workspace: Live work together | build | Tried and works (risk-trial.md). A ready merge library (Yjs, MIT) settles a clash silently, and the owner wants the second person to choose; it would also replace the command model.
- Shell: Navigation | build | Built.
- Shell: Ribbon and panes | build | Built.
- Shell: View and Edit mode | build | Built; two repairs.
- Shell: Notifications and undo | build | Built for one person. For two, undo is a new command that names elements by id; tried in risk-trial.md.
- Shell: Issues and comments | build | Built; two repairs.
- Shell: Help and onboarding | build | Built.
- Shell: Language and units | build | Built as a keyed text list; the rest is translation.
- Shell: Accessibility and keyboard | build | Built; checked by script with the shared part named at PF-048.
- Shell: Every screen size | build | The layouts are ours; no part of others draws our editors on a phone.
- Shell: Design tool basics | build | Selection, copying, grid and alignment work on our own element model, once for all editors.
- Platform: Storage | build | Built and repaired in December.
- Platform: Commands and changesets | build | Built; the trial ran the same command code in the server unchanged.
- Platform: Contracts and plugins | build | Built.
- Platform: Recompute engine | build | Built.
- Platform: Performance budgets | build | Built.
- Platform: Quality gates | build | Built; the content check of published files is a small script.
- Platform: Accounts and sign-in | take better-auth 1.7 | Passwords and sign-in with Google are risky to write ourselves. Tried on 31 December on a real Worker with D1 on the free plan: sign-up, sign-in, two devices, sign-out, sign-out everywhere, 30 sign-ins, six at a time. Sign-in with Google was not tried: it needs a key. If the project stops, the accounts stay in our own tables and the code can be frozen or replaced. | MIT | free | https://github.com/better-auth/better-auth
- Platform: Paid extras | take Paddle | It is the seller, so it handles VAT and invoices (owner, 29 December). Its sign-up conditions are not checked; nothing is sold before the owner has settled who sells. If it goes, credit already bought stays in our own ledger. | service terms | 5% + $0.50 per payment, no monthly cost | https://www.paddle.com/compare/stripe
- Platform: AI assistant and images | take Cloudflare Workers AI | Runs in the account we have, needs no new key, does not keep or train on content, and on the free plan it stops by itself instead of costing money. See section 3. If a model goes, another takes its place behind one adapter. | service terms; Gemma under its own licence | free up to 10,000 units a day for the whole account, then refused; on the paid plan $0.011 per 1,000 units | https://developers.cloudflare.com/workers-ai/platform/pricing/
- Platform: Privacy and personal data | build | Our own duties: download, deletion and periods over our own tables. No ready part knows them.
- Platform: Running the service | take Cloudflare Workers, Durable Objects, D1 and R2 | Chosen by the owner; copies, logs and putting a version back come with it. The account is on the free plan and all four parts are in it. If it goes, the program is ordinary TypeScript and the data plain SQLite and files; the object of live work would have to be written again. | service terms | free plan, then from $5 a month; the account is shared with other projects | https://developers.cloudflare.com/workers/platform/pricing/
- Platform: Keeping work safe | build | Built in part in the browser; the durable outbox was tried in risk-trial.md.
- Platform: Public service basics | take Cloudflare Email Service | Confirming an address and recovering a password need e-mail to any address. The free plan sends only to addresses confirmed by the owner, so this waits for the paid plan. Sending is one function; another sender can replace it. | service terms | 3,000 e-mails a month in the $5 plan, then $0.35 per 1,000 | https://developers.cloudflare.com/email-service/platform/pricing/
- Ideas: Sketch notebook | build | Shapes, pages, scale and strokes to walls belong to our item model. A ready whiteboard would keep its own store, history and undo beside ours.
- Ideas: Brief | build | A small form that others read.
- Ideas: Mood board | build | A simple board on the canvas of the notebook; pins land in the products we have.
- Land: Exterior design item | build | Built as parts in one item with pages; the change joins them.
- Land: Building placement and north | build | Built.
- Land: Plot and parcels | build | Built with the free state services for parcels.
- Land: Plot rules and checks | build | Rules of Polish law in our own words with a source each; the research names no ready free part.
- Land: Terrain | build | Built with the free state height data.
- Land: Map and base layers | build | Built; OpenStreetMap and the state orthophoto are sources, not parts. Utility lines (LD-068) can be read from a browser: tried on 31 December from a browser in Poland, see 02_ARCH.md, section 3.
- Land: Garden | build | Objects on our own drawing kit.
- Land: Surroundings | build | Built with open data.
- Land: Sun and shadow | build | Built; the sun position is a formula.
- Land: Land file exchange | build | Built, our own readers and writers.
- Land: Local plan | build | A form with source and date; the state map of plans is read already.
- Building: Walls | build | Our own geometry core, built for the greater part and used by every other module.
- Building: Wall types and layers | build | Our own geometry core, built for the greater part and used by every other module.
- Building: Doors and windows | build | Our own geometry core, built for the greater part and used by every other module.
- Building: Rooms | build | Our own geometry core, built for the greater part and used by every other module.
- Building: Storeys and heights | build | Our own geometry core, built for the greater part and used by every other module.
- Building: Dimensions and annotations | build | Our own geometry core, built for the greater part and used by every other module.
- Building: Selection and transforms | build | Our own geometry core, built for the greater part and used by every other module.
- Building: Drawing over an underlay | build | Built.
- Building: Roofs | build | Our own geometry core, built for the greater part and used by every other module.
- Building: Stairs | build | Built; two repairs.
- Building: Structure and other elements | build | Our own geometry core, built for the greater part and used by every other module.
- Building: 3D model view | take three.js | Used already. If it stopped, the version in use goes on working. | MIT | free | https://github.com/mrdoob/three.js
- Building: Construction stages | build | Built.
- Building: Building and storeys | build | New grouping over the plans we have; the ready example house is invented by us.
- Building: Rooms item | build | A view of rooms we already work out.
- Building: Spaces | build | A view of rooms we already work out.
- Building: View modes | build | Built.
- Building: Flats | build | The same editors with fewer items.
- Building: Which building rules apply | build | Two sets of rules side by side, chosen by date; our own table.
- Installations: Lighting and electrical | build | Built.
- Installations: Plumbing | build | Built in part.
- Installations: Electrical | build | Points and routes on our own drawing kit. The app sizes nothing, so no calculation package is needed.
- Installations: Water and sewage | build | Points and routes on our own drawing kit. The app sizes nothing, so no calculation package is needed.
- Installations: Heating | build | Points and routes on our own drawing kit. The app sizes nothing, so no calculation package is needed.
- Installations: Ventilation | build | Points and routes on our own drawing kit. The app sizes nothing, so no calculation package is needed.
- Installations: All installations | build | Points and routes on our own drawing kit. The app sizes nothing, so no calculation package is needed.
- Installations: Designing the installations | build | Points and routes on our own drawing kit. The app sizes nothing, so no calculation package is needed.
- Interior: Room start | build | Built for the greater part. The comparison of room planners in December ended with building, not licensing.
- Interior: Furniture placement | build | Built for the greater part. The comparison of room planners in December ended with building, not licensing.
- Interior: Built-in joinery | build | Built for the greater part. The comparison of room planners in December ended with building, not licensing.
- Interior: Space blocks and real products | build | Built for the greater part. The comparison of room planners in December ended with building, not licensing.
- Interior: Styles and prices | build | Built for the greater part. The comparison of room planners in December ended with building, not licensing.
- Interior: Kitchen | build | Built for the greater part. The comparison of room planners in December ended with building, not licensing.
- Interior: Bathroom | build | Built for the greater part. The comparison of room planners in December ended with building, not licensing.
- Interior: Finishes and tiles | build | Built for the greater part. The comparison of room planners in December ended with building, not licensing.
- Interior: Interior design | build | Joins the editors above in one item.
- Products: Catalogue and products | build | Built.
- Products: Prices | build | Built; two repairs.
- Products: Adding products | build | Built: one page at a time, on the action of the person.
- Products: External connectors | build | A reader for files and addresses. Bimstore (PR-022) joins only if its terms and its products for Poland pass; its interface needs a sign-up, so this is not checked.
- Products: Products | build | A list per workspace over the products we have.
- Products: Catalog | build | Our own list.
- Analysis: Regulation checks | build | Every rule needs its source, its date and the answer "could not be judged"; the research names no ready free part for Polish rules.
- Analysis: Schedules | build | Built.
- Analysis: Shopping and order lists | build | Built in part.
- Analysis: Cost estimate | build | Built; Sekocenbud is out (Q-57).
- Analysis: All analyses | build | One frame for the lists we have.
- Analysis: Checks against the wishes | build | Compares the Brief with rooms we count already.
- Analysis: Checks of the plot | build | Every rule needs its source, its date and the answer "could not be judged"; the research names no ready free part for Polish rules.
- Analysis: Checks of installations | build | Every rule needs its source, its date and the answer "could not be judged"; the research names no ready free part for Polish rules.
- Analysis: Checks of rooms and furnishing | build | Every rule needs its source, its date and the answer "could not be judged"; the research names no ready free part for Polish rules.
- Analysis: One count and one price | build | Replaces several counts of our own with one; only we can do it.
- Documents: Sections and elevations | build | Built.
- Documents: Sheets and print | build | Built, with our own PDF writer.
- Documents: Renders and images | build | Built; AI pictures use the service of section 3.
- Documents: Exports | build | DXF and IFC 4 are text files that we write from our own model. The ready package for IFC (web-ifc, MPL-2.0) is 25 MB; it is used in the tests to read our files back, not in the app.
- Documents: All documents | build | One scope filter over our own data.
- Documents: Export | build | Built in part.
- Documents: Permit design set | build | Polish rules for the drawings, on our own sheets.
- Documents: Room sheets and wall views | build | Built; four changes.
- Files: Documents and photos | build | Built in part.
- Files: Measurements | build | Built.
- Files: PDF and image underlays | take pdf.js | Used already to read PDF pages and lines. DWG (FL-014) has no free reader with a licence that fits; the design tells the person to save as DXF. | Apache-2.0 | free | https://github.com/mozilla/pdf.js
- Neighbourhood plan: Neighbourhood plan | build | A second view of plots and buildings that exist, hidden until it is wanted.
- Neighbourhood plan: Area around the plots | build | Same drawing kit as the plot.

Single requirements that go their own way:
- ID-003 | take perfect-freehand | A stroke whose width follows the pressure is a solved piece of geometry: points in, outline out. If it stops, the small code is copied in. | MIT | free | https://github.com/steveruizok/perfect-freehand
- DC-029 | take three.js | Its own writers for GLB and OBJ work on the 3D model that is there already. If it stopped, the version in use goes on working. | MIT | free | https://github.com/mrdoob/three.js
- PF-048 | reuse spec-engine-template accessibility check, test users and scenario steps | Shared parts of our own lab; my-house already uses two of them.

## 5. The way of each requirement on the whole product
- QU-001 | build | Met by how the application and its server are built, and checked by script.
- QU-002 | build | Met by how the application and its server are built, and checked by script.
- QU-003 | build | Met by how the application and its server are built, and checked by script.
- QU-004 | build | Built in the existing application; the logic is our own.
- QP-001 | build | Met by how the application and its server are built, and checked by script.
- SH-034 | build | Built in the existing application; the logic is our own.
- SH-031 | build | Built in the existing application; the logic is our own.
- SH-030 | build | Built in the existing application; the logic is our own.
- SH-026 | build | Built in the existing application; the logic is our own.
- SH-025 | build | Built in the existing application; the logic is our own.
- BL-150 | build | Built in the existing application; the logic is our own.
- BL-134 | build | Built in the existing application; the logic is our own.
- BL-123 | build | Built in the existing application; the logic is our own.
- WS-006 | build | Built in the existing application; the logic is our own.
- PF-008 | build | Built in the existing application; the logic is our own.
- PF-002 | build | Built in the existing application; the logic is our own.
- WS-033 | build | Built in the existing application; the logic is our own.
- WS-038 | build | Built in the existing application; the logic is our own.
- SH-037 | build | Built in the existing application; the logic is our own.
- SH-032 | build | Built in the drawing editors and their shared drawing code; the logic is our own.
- SH-033 | build | Built in the drawing editors and their shared drawing code; the logic is our own.
- SH-039 | build | Built in the drawing editors and their shared drawing code; the logic is our own.
- SH-040 | build | Built in the drawing editors and their shared drawing code; the logic is our own.
- SH-041 | build | Built in the drawing editors and their shared drawing code; the logic is our own.
- SH-042 | build | Built in the drawing editors and their shared drawing code; the logic is our own.
- SH-043 | build | Built in the drawing editors and their shared drawing code; the logic is our own.
- SH-045 | build | Built in the drawing editors and their shared drawing code; the logic is our own.
- SH-047 | build | Built in the drawing editors and their shared drawing code; the logic is our own.
- QP-002 | build | Met by how the application and its server are built, and checked by script.
- QE-001 | build | Met by how the application and its server are built, and checked by script.

## 6. Not checked
1. Whether another of the owner's products has code to reuse beyond the list of the lab (CATALOG.md); this work reads only that list.
2. Sign-in with Google, e-mail sending, Paddle's conditions, the price of a domain.
3. How much computing time sign-in and live work take on Cloudflare: its statistics showed no figures yet.
4. The daily limits under real use, and what other projects in the account use.
5. The terms of Bimstore (PR-022); it stays out until they are checked.
