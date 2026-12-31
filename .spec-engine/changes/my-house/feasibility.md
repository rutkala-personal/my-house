# Feasibility study: my-house

31 December 2026, for the specification closed that day (685 requirements). It replaces the study of 29 December. The jobs taken over from the four rivals (39 new and 10 changed requirements) were added the same day; section 5a holds what was tried for them. All choices are Claude's decisions under the owner's standing rule, not the owner's approval, except where "owner" stands. Compared for each part: fit, licence, cost, upkeep, and what happens when it disappears.

**Result:** the product can be built. The part most likely to fail, two people working live on one house, was tried on Cloudflare and works. Of the jobs taken over from the rivals the riskiest, a realistic picture made on the person's own device, was tried too ([risk-trial.md](risk-trial.md) has both). Nothing paid is needed for the first release, and none of the jobs from the rivals costs the owner money except the two that use AI.

## 1. What was tried on 31 December
All of it on the real Cloudflare account, with invented data, then deleted.

| Question | Answer |
|---|---|
| Can the account be used without paying? | Yes. It is on the free plan: Cloudflare refuses a paid-only setting with "not supported for the Free plan". Workers, Durable Objects with SQLite, D1 (also with its data kept in the EU) and text AI all ran. |
| Do two people on one house work? | Yes, all 43 checks of the last run passed: [risk-trial.md](risk-trial.md), part 2. |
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

The jobs taken over from the rivals, one line for each requirement. "Tried" means section 5a.
- SH-053 | build | Measuring needs the corners, edges and faces that snapping knows already; in 3D the pick gives the point.
- SH-054 | build | One more list in the item of the plan and of the wall view, which nothing publishes, so it cannot reach a print or a count.
- SH-055 | build | A rule on where our tools show; a script compares the gallery and the start page before and after.
- PF-066 | take Cloudflare Workers AI | The same service, adapter and ledger as PF-029. Our own code pastes only the marked part into the earlier picture, so the rest stays the same to the point even when the model changes it. Not tried: it stays closed with PF-029 until the trial of AI pictures. | service terms | not known before the trial; the price is shown before each try | https://developers.cloudflare.com/workers-ai/platform/pricing/
- ID-019 | build | By rules, free, on the device; not by AI. Tried: rules that divide a rectangle freely give lawful but poor plans, so the rules start from a collection of base layouts of our own. See section 5a, point 4.
- ID-020 | build | A variant is there already; a proposal is one command that makes one.
- LD-077 | build | The position of the sun and the shadows of the 3D view are built; the sun has to enter through the window openings and the place has to come from LD-069.
- LD-069 | build | Built; a missing place gets no answer instead of a guess, and the home keeps town and north.
- BL-159 | build | One more number at a wall. No ready part knows our walls.
- BL-160 | build | Each tool gets an answer; the table is in 02_ARCH.md, section 4.10.
- BL-161 | build | Two more shapes in the stairs we have.
- BL-158 | build | An outline and a height are pieces the 3D scene draws today.
- BL-117 | build | Boxing is the own shape of BL-158 with a start value.
- BL-121 | build | Saved views exist; they get the sun, the variant and the list of hidden parts.
- IN-021 | build | The same movement as IR-071; the command goes to the installation.
- IR-071 | build | Moving, picking and snapping belong to our item model. First the two 3D scenes become one.
- IR-072 | build | A small calculation on outlines, the same for plan and 3D.
- IR-080 | build | One more step of "Furnish this room", which works by rules today.
- IR-079 | build | Rules over our own units, with the distances of the research (R-309, R-311, R-312).
- IR-073 | build | Our own tile layout runs on a copy, and the one count (AN-044) compares.
- IR-074 | build | The state of the order is in our own list.
- IR-075 | build | Strips exist as bands; frames, corners and the checkerboard are added to the same layout.
- IR-076 | build | A stored list of rules that surfaces point to.
- IR-077 | build | Joints exist for each product; now also for a surface, a room and the home.
- IR-078 | build | Reads the finish of a surface and gives the command for another.
- IR-051 | build | Built; it learns to skip and to act as a replacement.
- IR-056 | build | Our own surfaces and their finishes.
- PR-031 | build | A count of the colours of a picture, about a hundred lines; a package would only add the names, and ours must be these thirteen in two languages.
- PR-003 | build | Built; two more filters.
- PR-033 | build | Three numbers and a small text file. The realistic picture reads IES through the part taken for DC-045.
- PR-030 | build | Moving the picture by half and blending the seam is a small piece of image work on the device. Not tried on real photos.
- PR-032 | build | The definition moves out of the placed thing; bought products work this way already.
- PR-019 | build | Built; a shape can also be an own outline.
- AN-050 | build | The parts are worked out for the 3D view of a built-in today.
- AN-049 | build | Rules over our own model.
- DC-048 | build | The unevenness is a few lines of code on our own drawings. Rough.js (MIT) draws flat shapes only, would not help in 3D, and could not keep written sizes apart.
- DC-044 | build | The lamps are in the lighting item; the 3D scene lights them.
- DC-045 | take three-gpu-pathtracer 0.0.23 with three-mesh-bvh | Following light through a room on the graphics chip is years of work and exactly what this part does. Tried, see risk-trial.md. It works with the three.js we have, and with the older graphics interface that every browser has. The version stays fixed: 0.0.24 needs a newer three.js, and the newest one needs WebGPU and calls itself not yet stable. If it stops, the version in use goes on working; if a browser breaks it, the ordinary picture stays. | MIT, both | free | https://github.com/gkjohnson/three-gpu-pathtracer
- DC-046 | take three-gpu-pathtracer 0.0.23 with three-mesh-bvh | The same part has a camera that looks all around; the viewer is a sphere in our own 3D view, and the data for other viewers is a short text in the file. Not tried by itself. | MIT, both | free | https://github.com/gkjohnson/three-gpu-pathtracer
- DC-047 | build | The browser records the picture of the 3D view by itself (MediaRecorder); tried. No package for making videos is needed.
- DC-049 | build | Moves the camera we have between stored scenes.
- DC-051 | take three.js | It writes the file for iPhone and iPad (USDZ) and opens the camera view of Chrome on Android from the page itself. Tried up to the file, not on a phone, see section 5a. model-viewer (Apache-2.0) does the same but brings a second 3D program of its own into the application. | MIT | free | https://github.com/mrdoob/three.js
- DC-050 | build | Our own pages, wall views and legends.
- FL-016 | build | Tried on invented plans, see section 5a. The lines come from pdf.js, which is used already; turning them into walls is ours.
- FL-017 | build | Tracing by hand is built. For the proposal by AI no model is chosen: general ones find the right number of doors and windows in about half of the cases (R-581). It stays closed until a trial shows that correcting is quicker than tracing.
- WS-015 | build | Two more switches at a link.
- PF-025 | build | Our own list of what is free.

## 5. The way of each requirement on the whole product
- QU-001 | build | Met by how the application and its server are built, and checked by script.
- QU-002 | build | Met by how the application and its server are built, and checked by script.
- QU-003 | build | Met by how the application and its server are built, and checked by script.
- QU-005 | build | Test users and scenario steps of our lab (see PF-048), run for each job on the live product.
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

## 5a. What was tried for the jobs from the rivals
All with invented data on 31 December; the code is thrown away.

1. **Realistic picture (DC-044 to DC-046):** works, better than expected. A furnished room of 1,280 × 720 points is good to look at after 17 to 32 seconds, by day and in the evening, in Chrome on a Mac with an M1 chip (measured), and after 34 to 38 seconds in the browser engine of the iPhone (simulated on the same Mac). Safari on that Mac gave no picture, and the cause is not found; such a browser gets the ordinary picture. For that the scene is unpacked first and the picture smoothed by about 60 lines of our own. No real phone and no Windows computer was measured. Pictures, times and what went wrong: [risk-trial-picture.md](risk-trial-picture.md).
2. **Walls from a PDF with lines (FL-016): works on our own test drawings.** One house of 10 walls and 16 openings, drawn in six ways: plain double lines, hatched walls, filled walls, door swings made of short lines, broken lines, and a sheet turned by 12 degrees. Each time every wall was found in its right place; two pairs in one line came out as one wall each. 15 of 16 openings were found (missed: one door at the end of a wall), and nothing was invented: furniture, floor tiles and rows of sizes were not taken for walls. It took at most 0.2 seconds. The reader we have must first give curves as well, not only straight lines. **Not tried: a drawing of a real developer,** curved or slanting walls. So the person sees and corrects every proposal, as FL-016 asks, and the test set of the release needs real drawings whose owners allow it.
3. **Camera view (DC-051): the file works, the phone is not tried.** A sofa of the 3D scene became a USDZ file on the device in 5 ms, 18 KB, 60 triangles, in metres and in its true size; the limits are 10 MB and 100,000 triangles (R-574). iPhone and iPad open such a file from the page itself. Chrome on Android shows it from the page through WebXR. Only Google's own viewer, for Android browsers without WebXR, wants an [address with HTTPS](https://developers.google.com/ar/develop/scene-viewer), and [people report](https://discourse.threejs.org/t/passing-a-glb-model-from-three-js-to-model-viewer-ar-scene/30861) that it does not take a file from the page. The same people report changes between iOS versions. So the public address for an hour is the exception, not the rule. Before the tasks of release 6 are written it is tried on one real iPhone and one real Android phone.
4. **Plans from a brief (ID-019): rules work, but not alone.** Free division of a rectangle into rooms, checked for sizes, windows and access. A house of 110 m² gave 23 lawful plans out of 20,000 tries in 0.1 seconds, and all of them were the same idea turned around: long narrow bedrooms in a row beside a corridor. A flat of 58 m² gave none. **Decision: rules, starting from a collection of at least 20 base layouts of our own, which are stretched to the wished areas; no AI.** Paid AI would cost money for each try, and a third of the plans of one generator had rooms of a shape hardly ever built (R-578). Fewer than three proposals is an allowed answer, and none is one with a reason. Whether a couple would keep such a plan is not shown. A trial with the base layouts comes before the tasks of release 6; if no tester would go on from a proposal, the job is changed or left out in the specification.
5. **Film (DC-047): works.** The browser recorded five seconds of the ordinary 3D view to a video file (WebM; MP4 was offered too) without any package. Recording runs in real time, so a slow device drops pictures: 111 were kept of 120 at 24 a second. Tried in Chrome on a computer without a graphics chip only.

## 6. Not checked
1. Whether another of the owner's products has code to reuse beyond the list of the lab (CATALOG.md); this work reads only that list.
2. Sign-in with Google, e-mail sending, Paddle's conditions, the price of a domain.
3. How much computing time sign-in and live work take on Cloudflare: its statistics showed no figures yet.
4. The daily limits under real use, and what other projects in the account use.
5. The terms of Bimstore (PR-022); it stays out until they are checked.
6. For the jobs from the rivals: a real phone and a Windows computer of the middle class (the realistic picture and the camera view), a developer's PDF, real photos as a finish (PR-030), changing part of an AI picture (PF-066), a scan read by AI (FL-017).
