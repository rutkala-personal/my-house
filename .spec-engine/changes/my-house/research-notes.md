# What the research means for the product

Beside research.md, for the questions and the specification. "Our proposal" and "our reading" are not sources. Law: our reading, not legal advice.

## Building, Land, Installations

### What changes the product
1. **Two sets of building rules are valid side by side until about 20 March 2028** (R-177). The investor chooses, and the choice holds for the whole project. Each project needs one fact "which rules", and each check needs both versions. Research so far, and the open question in the specification, knew only projects filed before 1 December 2026. The two sets give different answers, for example for a wall with windows parallel to the boundary (R-179 against R-66, R-67), for small plots (R-180 against R-146) and for low space under a roof (R-135).
2. **The boundary check needs more than the outline of the house**: eaves, terraces, outside stairs and each window count on their own (R-145), and what lies behind each boundary matters: a road, a house, an empty plot or a forest (R-147, R-148).
3. **Green area has a legal definition** (R-154): count each piece of ground once by what it is, planted roofs half from 10 m2, pools not. The share is counted over another area with a local plan than with a decision on building conditions (R-155).
4. **Two different "heights of the house"** (R-157, R-158), and one stored number between the house's 0.00 and sea level (R-189).
5. **Existing or new is a legal fact, not a drawing style**: untouched old parts are not judged by the rules (R-140).
6. **Installations: the couple plans points and wishes, the licensed designer sizes and signs** (R-173, R-174, R-206). The law sets which circuits must be separate (R-163) but no number of sockets (R-164), so numbers are advice.
7. **Downloaded map data can never be the base of the permit drawing**; that needs a surveyor's map (R-161). For planning, parcels, buildings and terrain are free (R-183); Google content must not be stored (R-185).
8. **A balustrade in a house must be at least 0.9 m, not 1.1 m**, in the new rules (R-25) and in the old ones (§ 298). The app uses 1.10 m for every railing (`RAIL_MM` in app/src/types/model/railings.ts). That is allowed, since 0.9 m is a minimum, but a check must not ask for 1.1 m in a house.

### Answers to "Look at"
**Building**
- Walls split, moved, deleted: neighbours stay attached when a wall moves, also with a typed distance (R-196, R-197); that openings go with a deleted wall, and the user is told, is our proposal (R-21; R-199 speaks only of a wall made invisible). Split wall: no manual says where the opening goes; proposal for the design: it stays at its place in the building and belongs to the piece that holds it; a cut through an opening is refused.
- Joining a room to a house: two working models, bump together or snap on, doors kept and walls merged (R-198, R-211, R-212). None found that joins rooms across two projects; whether joining moves or copies (#897) is a decision.
- Courtyards, L-shapes, attics: courtyard is a hole (R-202, R-156); L-stair needs a landing or winders with their own sizes (R-133, R-134); attic height is an average with a floor of 1.9 m (R-135), usable area is counted by height (R-30).
- A flat in a building that is not designed here: what a flat must hold (R-138), stairs inside it (R-131). No finding on how products show shared walls and shafts that the couple may not touch. Unknown.

**Land**
- Holes and several plots: R-144, R-186. Whether several own plots count as one building plot depends on the legal definition of "działka budowlana", not researched. Unknown.
- Green area: R-154, R-155. Ground against sea level: R-157, R-188, R-189.
- Which map data may be stored: R-183, R-184, R-185. File formats: R-186, R-187. GML shapes (K19) have no finding.

**Installations**
- Couple or designer: R-173, R-174, R-206. Rules for points, circuits and air: R-163 to R-170, R-176.

### Stays unknown
- **Polish Norms** are sold and were not read: air flow for each kitchen and bathroom, pipe sizes, electrical protection, heat load, chimney heights, structure. No value from them may stand in the product as a rule. (No official page with the ventilation figures was found, so they are left out.)
- Exceptions for a municipality that still has no general plan. By our reading it can decide on building conditions only for applications filed by 31 August 2026 at the latest; for later ones it needs the general plan first (R-160, R-441).
- Whether the Urban Register can be read by a program, and whether it already holds the plan of a given plot.
- The changes of 2023 and 2024 to the old technical conditions were compared only for the paragraphs named in the findings: § 12 is changed (R-179); § 57, 68, 72, 77, 79, 83, 298 and 301 are not. The rest must be compared before the old rule set is built.
- The parcel service ULDK and geoportal pages do not answer the script here, so formats and limits of the live services are not confirmed.
- Annexes 2 to 5 of the new conditions are drawings; only their existence was read, not the pictures.
- No finding for ventilation planned by a couple in any product; vendor claims were not tried by us.

## Interior, Products, Analysis, Documents

### What changes the product
1. **Height of bathrooms and toilets is a rule and the product does not check it** (R-300): 2.5 m, or 2.2 m in a home with mechanical exhaust. The app judges only rooms marked "habitable" (app/src/kernel/rules/building.ts, line 174, read, not run). The old rules say the same (§ 77).
2. **Many "kitchen and bathroom rules" are advice, not law** (law R-300 to R-309, advice R-311 to R-316). Each check must say which of the two it is. Rules for flats in multi-family buildings (corridor 1.2 m, at least 25 m2, what a bathroom must fit) do not bind a single-family house (R-307).
3. **A check needs a third answer: "could not be judged"** (R-353, R-354), listed on its own with the reason. Answers K1, K4 and PD6, where the app is silent.
4. **Furniture whose wall is gone stays, in a visible list "without a place"**, with "choose a new wall" or "delete" (R-317, R-318, R-319). Until then it is not ordered. Answers I11.
5. **Two products are the same when maker and maker's number, or the barcode number, agree; never by name or by an id the app made up** (R-325 to R-328). Overwriting at import is an explicit choice, off at first (R-329). Answers PD1, PD4.
6. **A shop price in Poland already contains VAT** (R-330). A price needs four facts: amount, with or without VAT, for how much (piece, m2, pack), and date (R-331, R-332). Answers AL2, AL3, AL6, PD9.
7. **One count feeds every list** (R-347 to R-352): net need, then waste, then whole packs. Money is always whole packs times the pack price; strips, corners and litres are explanation, never a second priced line. Answers AL1 to AL3.
8. **VAT 8 % depends on who does the work and on the size of the home** (R-343 to R-345), so one rate for the whole estimate can be wrong; rates are settings with a date.
9. **The permit set has an exact form** (R-363 to R-380): PDF, vector drawings, at most 150 MB a file, fixed file names, a title block with set fields, numbered pages. A script can check this. The product can prepare it; licensed designers prepare the parts and sign.
10. **A placed drawing has a status of its own: up to date, changed, missing, not known** (R-381, R-382), and an issued revision is closed and can be opened again (R-383). Answers DO9, DO10, DO11, DO14.

### Answers to "Look at"
**Interior**
- Rooms of two storeys (S6, I10): a room has a hidden identity that never changes; the number is only a label. IFC asks for a unique name from the plan (R-321); numbers that start again at R01 on each storey break that.
- Room or wall changed or gone (I11, I15): point 4. Store the wall itself, not its label.
- Door swings, windows, corners (I12, I16, I17): doors must not hit appliances nor appliance doors each other (R-312); sills R-306; gas hob and window R-309. A doorway stays free whichever way the leaf opens (our reasoning, no source). Wall units overlapping in a corner: no source found.
- Overlapping finishes (I1 to I4): in IFC a covering is an element of its own with its own material (R-320). So each band carries its own product and colour, and a split makes two coverings. That bands may not overlap is our proposal.
- Kitchens and bathrooms: law R-300 to R-309, advice R-311 to R-316. Swap of a product: R-322.
**Products**
- Same product: point 5. VAT: point 6. Packs, cans, waste: R-333, R-347 to R-352. The freeze K21 is a fault of our calculation; no source needed.
- What shops and makers allow: reading one page the user pastes is a small part of a database; repeated and systematic copying is not allowed (R-334, R-335). BIMobject forbids building its service into another product (R-336); Bimstore offers a free interface (R-337); Poly Haven is free for all uses (R-338). So: one link at a time on the user's action, no crawling; bulk only through a feed or an agreed interface. This is our reading, not legal advice.
- 3D models (PD7): glTF is metres, +Y up (R-339, R-340). STL and OBJ do not say (our knowledge, no source opened); the user must be able to turn and scale the model, and the size is compared with the typed one (R-341).
**Analysis**
- One count and one price: point 7. Building rules: the part on Building, Land and Installations, R-177, plus R-302/R-303 and R-308, where new and old rules differ. Third answer: point 3.
- Polish Excel (AL8): semicolon between columns goes with a comma in numbers (R-355). Text that starts with "=" must be made harmless (R-356). XLSX does not have the separator problem; offer it first (our advice).
- Purchases, budget, two people agreeing: R-357, R-358, R-359. Made-to-size goods cannot be returned like others (R-346). Bank: R-360.
**Documents**
- What the permit set holds, and its form: R-363 to R-380. Changed source and revisions: point 10. Elevations must name facade materials and colours (R-373); today the app cannot.
- Letters outside Latin (K16): the app already embeds a font, but one cut down to Latin letters (app/src/sdk/drawing/fonts/README.md). The repair is more letters in the font plus a warning when one is missing (R-384), not another way of making PDFs.

### Stays unknown
- Polish Norms, paid, not read: PN-ISO 9836 (areas), PN-B-01025, PN-B-01027, PN-B-01029 (symbols, dimensions), PN-EN ISO 4157 (room numbers), PN-EN 14411 (tiles), electrical zones in bathrooms. The permit rules demand norms for symbols, dimensions and areas (R-367, R-379). The product may not claim that a drawing follows them until someone has read them.
- Terms of Leroy Merlin (page refused the script) and IKEA (no usable words on the page read) not confirmed; OBI and Castorama not looked at; terms of Bimstore's interface not read.
- What the portal e-Budownictwo accepts beyond the regulation: its pages gave no words on files.
- Whether 8 % VAT holds for kitchen and wardrobe built-ins: not researched. The product must not promise a rate.
- Whether a plain renovation without "przebudowa" falls under the technical conditions (R-310); the border is for a designer.
- Real use: nobody watched couples furnish a room or buy from a list; vendor claims not tried by us; no tool found that shows how two people agree on a product apart from the approval in Houzz Pro (R-358).
- Current unit prices of works and materials: no free, dated, reliable source was looked for.

## Workspace, Ideas, Files, Neighbourhood plan, Shell, Platform

### What changes the product
1. **Without an account the house is not safe on an iPhone or iPad.** Safari deletes a site's data after seven days of Safari use without a visit (R-458), and our app never asks the browser to keep it (R-459). An app added to the Home Screen is not under this rule (R-458). Asking for lasting storage may be refused in a plain Safari tab and is not promised to lift the seven-day rule (R-459), so it is no protection by itself. So: ask for it anyway at the first save, say plainly "only on this device", and offer the Home Screen, a file or an account at that moment. The account stays optional (R-466).
2. **Live work needs a smaller unit than an item.** In Figma two people collide only on the same property of the same object, and the last value wins (R-402, R-403). Our proposal: the same, with the replaced value kept in history and shown to the person who lost it. Undo takes back only one's own changes (R-405, R-406).
3. **"Live together" does not set us apart:** Planner 5D has it on web and phones, with view, comment and edit (R-400, R-401). What we found nowhere is help to agree. Couples argue most about budget, then products and finishes (R-420), so wishes marked apart and compared (R-422) and a budget held against the first estimate (R-423) are worth more.
4. **A shared link must be a switch, not a copy.** Today the whole house is packed into the address (app/src/shell/share/share.test.ts), so it cannot be taken back and does not follow changes. W3C: links can be revoked and expire (R-410, R-411). Needs a server, so it comes with accounts; until then the dialog must say it is a copy that cannot be taken back.
5. **AI for $5 a month: text and a few images, never unlimited.** One paid model gives about 148 images a month for all users together (R-481). Cloudflare's own small model has a free daily amount, some 170 images (R-480), but nobody has shown that it can redraw a real room. Cloudflare's cost limit lets calls through when it fails (R-479), so our own counter must reserve the cost before each call and refuse when unsure.
6. **Phones and tablets can draw, with their own way of pointing:** a cursor beside the finger, then a tap (R-445); touch areas of about 1 cm (R-443); layouts by width (R-447); a button for every pinch or swipe (R-444). A pencil draws and a finger moves the sheet; without a pencil the finger draws (R-424 to R-426).
7. **Polish must be complete before anything is sold** (R-456). Mixed languages are then a legal matter, not only an ugly one.
8. **Going back to an older version needs a copy made beforehand:** the browser refuses to open a newer store with older code (R-462). Every change to stored data: copy, add the new form, move, remove the old form later (R-460).
9. **A file is the same file because the user says so, not because the name matches** (R-429). Answers FI6, FI7.
10. **A variant is a part of the house, not a copy of it** (R-416, R-417), and choosing one should not delete the others from history (R-415).

### Answers to "Look at"
**Workspace**
- Undo, "Don't save", going back (S1 to S3): a change remembers who made it and in which edit; undo and "Don't save" take back only that (R-405, R-406). This answers S3: changes in other items made outside the edit stay. Going back to a version is a new version, not a deletion (our proposal; Figma's history, R-51). Fewer questions, a clear "take it back" (R-414); ask only when the partner's work would go.
- History of deleted things (F4, F5): a bin with an end date that is shown (R-413); history hangs on a hidden identity, not on the name, so a new workspace never shows an old one's history (our reasoning, as with rooms in the part on Interior). History must page, not stop at 200 saves.
- Workflows that disappear (W2 to W4): faults of our own limits; no source needed. Rule from R-451: refuse with a reason or show, never hide.
- Comments: on a point or region, tied to the item below (R-407), long press on a phone (R-408). What happens to a comment when its item is deleted: no source found.
- Duties of a host: a way to report illegal content once projects are on our server (R-418).
**Ideas**
- Stylus and finger: point 6. Palm rejection is given by the device, not by us (R-424, R-425); drawing must stay easy to undo.
- From sketch to walls: Planner 5D turns a drawn plan into a model (R-419); no source says how exact. Our proposal: strokes become proposed walls that the couple confirms and sizes; the sketch stays below.
- Agreeing on wishes and budget: point 3. Mood boards: others' pictures are fine between the couple, not in a link open to all (R-427).
**Files**
- Versions (FI6, FI7): point 9. An item that uses a file keeps its version and says "newer version" with a button (as with drawings, R-381).
- Scale of an underlay already traced (FI3): programs set it by two points and a length (R-431); none says what happens to traced walls. Our proposal: walls are true, the picture moves under them around a fixed point; ask "scale the walls too?" when walls were traced.
- Rooms that are not rectangles, storeys (FI5, FI10, FI11): corners first, lengths after (R-432), judge only when closed, diagonals fix angles (R-433), choose the storey first (R-435), a corrected value replaces the old one and the old one goes to history.
- Large files: big pictures can come out empty on iPhones (R-437, old source); files in the browser are never the only safe copy (R-438); limits are told before the upload. Photos lose their place data before sharing (R-439).
**Shell**
- Drawing on phone and tablet: point 6. The keyboard can cover the field (R-448).
- Comma and point (K10, K15, AL7): no source gives one right reading. Our proposal: in Polish the comma is always decimal and a space parts thousands; in English "2,650" is 2650; the field shows at once how it was read ("2 650 mm"); a value that makes no sense for the field is asked about, never dropped (R-449 to R-451). A wall typed in millimetres as "2,650" in Polish gives such a question.
- Saying why something is refused: R-451 to R-453. Depth without fright: R-454; no tour at the start (R-455).
- Accessibility: the law leaves out micro-enterprises (R-457); WCAG 2.2 AA stays our aim.
**Platform**
- Never losing work, also for two: points 1, 2, 8. Cloudflare can restore a whole database for 7 days (free) or 30 (paid), not one house (R-463); history per house is ours.
- Accounts: tied to Google's fixed number, not the e-mail (R-465); what must be told, deleted, handed over and reported: R-468 to R-472. Adults only is the simple way (R-485).
- Payments: consent before digital content starts, the words on the button (R-473, R-474), a payment company as the seller (R-476).
- AI: point 5; the couple accepts each change (R-482); say it is AI and mark images (R-483, R-484).
- Layout "none" no longer holds: accounts, payments, limits and "saved where?" have screens (R-467). Take the old "none" line out.
**Neighbourhood plan**
- Nothing found shows that a couple needs it. The tools found are for professionals (R-112, R-113). What a couple needs, what may be built on their plot and what stands next door, belongs to Land (R-160, R-441). Recommendation for the specification: leave the module out until someone asks, and keep the two facts in Land.

### Stays unknown
- Who runs the service (person or company, name and address shown to users) and whether the owner may sell without a registered business: only the owner knows. Nothing paid can start before.
- The Polish law on the EU withdrawal button (R-475): not in the act we read; a report on it refused the script. Look again before payments.
- Read on copies, because EUR-Lex refused the script: AI Act art. 50, Digital Services Act art. 16. GDPR on gdpr-info.eu. Whether a small host of private projects has more duties was not read, nor the Polish age for consent, the electronic services act (terms of service), cookies, or the contracts of Cloudflare, Google and AI makers.
- Real prices of the text assistant: Anthropic's price page opened but showed the script no price table. Quality of free image models on a real room: needs a small trial in the design step (risk-trial.md), inside the $5.
- Stripe's price and conditions for the owner; Paddle and others not compared.
- Refused the script: help of RoomSketcher, Miro, Leica, Dwell, Houzz UK, podatki.gov.pl.
- Real use: no study of couples designing together was found, only a survey by Houzz read second-hand (USA, UK). No Polish figures.
- Limits on current iPhones and iPads (picture size, clearing of storage) not tried on a device. Apple's guidelines were not read.

## The wish of 31 December: better than four rivals (V1 to V26)

Findings R-486 to R-591. The jobs V1 to V26 are in section 13 of input.md, their owners in initial-spec.md. No rival was tried by hand; what a maker says about its own quality is a claim.
Nothing is decided here: the questions step does that.

### What changes the product
1. **A realistic picture without AI is possible in a browser, but nobody shows how long a furnished room takes** (V16). The library fits: three-gpu-pathtracer 0.0.23 is free, works with the three.js version of the product and with its materials (R-562). It does not take the scene as it is: the product packs parts by material, and this version overlooks where each packed part stands, so the scene must be unpacked first and get another light from the sky (R-562). The only times found are for single products on strong computers (R-564), and there is none for a phone. The newest version is faster on paper but needs WebGPU, which current phones mostly have but not every computer browser (R-563, R-566); it takes packed parts, but asks for a newer three.js and calls itself not yet stable. **This is the riskiest part of the wish, so the trial of step 2.6 should be this one:** one furnished room by day and in the evening, on a mid-range computer and on a phone; unpacking the scene is part of it. The picture all around (V17) comes from the same part (R-562, R-567).
2. **Furniture in 3D needs only two movements: along the floor and around the upright axis.** Free turning is what people find hard (R-529). WCAG asks for a way without dragging for each move (R-530), which on a phone is the more exact way anyway: tap, tap, or type the distance (R-535, V8).
3. **Helper lines are clutter as soon as the drawing is done** (R-532, R-533). SketchUp leaves it to the person to hide them. Ours are never printed or exported (our proposal); measuring leaves nothing behind, as in Homestyler (R-534) and unlike SketchUp (R-504).
4. **Replacing a tile is not only a change of picture.** Tiles on one surface need the same calibre and shade (R-523), and a decor has a size of its own (R-524). CAD Decor swaps only tiles of the same size (R-486). Ours should count the surface again for another size and say what changes; when the old tile is ordered, it warns first (our proposal).
5. **A photo becomes a finish without AI** when edges are joined and the person types the size (R-492, R-536, R-537). It works for even patterns; one striking knot shows its repeat, so the product shows the surface with several repeats before saving (our proposal). A glazed tile or another shiny surface mirrors light, and soft daylight alone does not cure that (R-537); there the picture of the maker is better than an own photo.
6. **An evening picture shows mood, not whether the light is enough** (R-561). The product then needs two numbers for a lamp, lumen and kelvin. They stand in the EU data sheet and on the box (R-543, R-544), and three.js takes lumens directly (R-558). Real light shapes from IES files do not work in today's ordinary 3D view, but they do in the realistic picture (R-559, R-562); CAD Decor has them (R-511). The estimate in lux stays beside the picture; today it guesses the lumens from the watts (app/src/types/lighting/compute.ts).
7. **An arc costs more than it looks.** The formats are no obstacle: IFC and DXF both hold it (R-545, R-547), and one extra number on a wall is enough. But every tool has to answer for it; even Archicad leaves arcs out of a helper (R-549). So arcs only with a list of what each tool does with them.
8. **Reading a plan is a draft that a person corrects** (R-580). General AI models count doors and windows right only about half of the time (R-581); a plan without a dimension has no true size (R-583). Vector PDFs are the better start (R-582), and the product reads their lines already. The best-known training set is not free for a product that is sold; another one is (R-585). So the licence does not rule out an own recognition model. We still advise against it for now: training costs money that is not set aside, that set holds clean drawings only, and the lines of a PDF come first (our view).
9. **Proposed plans must be checked, not trusted** (V20): in one study a third of the generated plans had a room of a shape that built homes hardly have (R-578). Checking each proposal against the building rules and room proportions before it is shown is where my-house can be better than Homestyler, whose page promises no such check (R-506).
10. **AI that costs money for each use:** $5 a month pay about 100 changed pictures (R-586) or 14 to 20 models from a photo (R-587) for all users together. The free model of Microsoft needs a computer hardly any couple has, and smaller ones have to be installed (R-589), and the results have weak spots (R-588). Our advice: V23 only as a paid extra, V24 not at all for now.

### Answers to "Look at for the wish"
**Workspace.** A scene names the variant it shows and keeps no copy (our reasoning from R-552). Proposals not chosen stay as variants until the person deletes them (R-415, R-416).
**Ideas.** Homestyler asks only for the number of rooms (R-506); that this is enough for a good plan is not shown. Checks: point 9. When none passes, the product says which rule stopped them (R-451 to R-453).
**Land.** The sun needs a place, a date and north (R-193, R-556). A flat without a plot is asked for its town and where north is (our proposal); the hour is a slider (R-195, R-512).
**Building.**
- Arcs: point 7. Plasterboard has least radii (R-548), good for a hint. How tiles are counted on an arc: no source; unknown. Treads of curved stairs: R-134.
- An own shape is exported as what it is, or else as IfcBuildingElementProxy (R-551); it carries a material and is counted like the rest (our proposal).
- A scene stores "all but these parts", so new walls appear and a missing part does no harm (R-552). It changes only when the person says so (R-553).
- Sun through windows: one parallel light gives the sharp part (R-557); light coming back from walls comes only with the realistic picture.
- Walls read or proposed arrive as ordinary walls in one step to undo: our rule; no source needed.
**Installations.** The connection point keeps the place, the product keeps lumen, kelvin and angle (point 6).
**Interior.** One scene and the same command as in the plan: our rule; parts for it R-590, R-591. Distances: Archicad prefers grid lines, then walls, beams and columns (R-528), Homestyler six directions (R-527); for furniture on the floor at most four, to the nearest wall or thing (our proposal). Replacing: point 4. A saved layout on a wall of another size: CAD Decor says nothing (R-488); unknown, our decision. Kitchen proposals: IKEA shows several, then lets the person change them (R-525); Planner 5D fills a drawn line (R-526); the rules are there already (R-309, R-311, R-312).
**Products.** Photo: point 5. Colours: groups by calculation (R-540), a chip with its word (R-539), words such as "grey" in the search too (R-538). Copies: a copy made its own no longer follows (R-500, R-541). Figma's middle way (R-542) is more than couples need. Light data: point 6; under which terms the EU register may be read by a program is unknown.
**Analysis.** Difference in cuts, packs and cost before a replacement: the count exists (R-347 to R-352). For the joiner: net size, number, board, edges with banding, direction of the grain (R-575 to R-577); waste, saw cut and cutting plan are the joiner's (our proposal; the source on this contradicts itself). A proposed plan without materials is judged on rooms, light and stairs, the rest says "could not be judged" (R-353).
**Documents.** Pictures: points 1 and 6. A film from the ordinary 3D view can be made where the browser allows it (R-569). Playing scenes: length of move and stay (R-554), and a pause; WCAG demands it only when the film starts by itself (R-555). A hand-drawn look: clean lines, not rough ones (R-570), from ready parts (R-571). Drawing set: R-386, R-572. Camera: one GLB file serves Android and iPhone (R-573), for single things; a furnished home is too heavy (R-574). A picture that no longer fits the house says so (R-381).
**Files.** Point 8.
**Shell.** With a finger: a copy of the covered spot beside it (R-531) or a cursor apart from the finger (R-445). Two dozen tools: show by need (R-454), no tour (R-455).
**Platform.** Costs: point 10. A 3D scene that stays fast on a phone while it is edited: no measured source for a home; to be seen in the trial.

### Topics that do not apply
- V3, V11, V25 have no rule of law of their own. V1 to V6 and V22 have no standard that was read; the norm for tiles, PN-EN 14411, is sold.
- V23 and V24: marking of AI pictures is covered by R-483 and R-484.

### Stays unknown
- Time and quality of a realistic picture of a furnished room on a mid-range computer and on any phone. No source; the trial has to show it.
- How far the lines of a PDF lead to walls without AI, and how exact the rivals' recognition is.
- Whether rules alone, without AI, give plans a couple would keep.
- Which pages a tiler, a kitchen maker and an electrician really use: two texts of one price portal, no tradesperson. The order form of a Polish board supplier was not found (page gone).
- Terms of the EU light register; least radius for tiles; the shape of the glow of real fittings.
- Refused the script here: W3C pages (the same text was read in the W3C's own source), RoomSketcher's help on failed recognition, TU Eindhoven's study on how true pictures of light are, Knauf on bendable boards.
- Prices of the rivals were not compared, and no person of the target group was watched.
