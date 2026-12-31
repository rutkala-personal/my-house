# What changed in the specification on 31 December 2026

Compared with the text the owner approved on 29 December (main at 2d56f45). Made by script from both texts. "Tasks" are the entries of `03_BACKLOG.json` that name the requirement. The tasks and issues are not changed in this step.

623 requirements before, 646 now: 32 added, 9 dropped, 257 with a new text, 125 with a new status, 26 moved to another module, 96 with a new source only.

**For the backlog step:** 110 of the 255 tasks name a requirement that was changed, moved or dropped and must be read again. 151 requirements that are not built have neither a task nor a release yet (they are at the end).

## Where each settled question went

Q-13 (BL-151), Q-14 (AN-042, SH-021), Q-15 (AN-043), Q-16 (AN-018), Q-17 (not followed, WS-049), Q-18 (SH-015), Q-19 (WS-044, SH-037), Q-20 (WS-053), Q-21 (BL-156), Q-22 (WS-005), Q-23 (WS-033), Q-24 (name not followed, WS-028), Q-25 (WS-039), Q-26 (SH-014), Q-27 (SH-018), Q-28 (PF-034, PF-062), Q-29 (WS-015), Q-30 (PF-020), Q-31 (PF-050), Q-32 (PF-025), Q-33 (SH-051), Q-34 (SH-024, SH-025), Q-35 (ID-001), Q-36 (ID-010), Q-37 (ID-004), Q-38 (ID-005), Q-39 (ID-009), Q-40 (not followed, LD-001), Q-41 (LD-016), Q-42 (LD-048), Q-43 (LD-043), Q-44 (LD-053), Q-45 (LD-055), Q-46 (LD-060, LD-032), Q-47 (LD-037), Q-48 (not followed, NB-001), Q-49 (BL-013, BL-014), Q-50 (BL-119), Q-51 (IR-011), Q-52 (IR-056), Q-53 (IR-006), Q-54 (PR-029), Q-55 (PR-007), Q-56 (PR-025, PR-028), Q-57 (PR-021), Q-58 (AN-030), Q-59 (AN-040), Q-60 (AN-031), Q-61 (DC-038), Q-62 (DC-021), Q-63 (FL-015), Q-64 (BL-087), Q-65 (PF-064), Q-66 (PF-064), Q-67 (PF-057), Q-68 (section 4), Q-69 (WS-016).

## Dropped

| Requirement | Why | Tasks |
| :--- | :--- | :--- |
| SH-016 | Joined with SH-014, which now holds the mode an item opens in and comes back to. | SHELL-001 |
| SH-019 | Decided (Q-27): redo ends with the page. Undo after a reload stays, in SH-018 and WS-040. | CORE-039, CORE-024, CORE-040 |
| PF-019 | Joined with PF-027, which says the same with what the person sees. | none yet, release 4 |
| BL-118 | Joined with BL-153, which has the height of railings in a single-family house. | BUILD-012 |
| AN-011 | Joined with BL-151: the project holds the choice of rule set. | none yet, release 5 |
| AN-012 | Joined with BL-152: every remark names its paragraph; AN-007 has the "verify" label. | none yet, release 5 |
| IR-007 | Decided (Q-53): a photo does not become an editable room for now. It can be pinned to a room (IR-006, FL-004). | none yet, release 6 |
| PR-023 | Decided (Q-57): BIMobject's terms forbid it without an agreement (R-336). | none yet, release 6 |
| PR-024 | Decided (Q-57): Sekocenbud needs a paid licence. Prices are typed or imported with their date. | none yet, release 6 |

## Added

| Requirement | What |
| :--- | :--- |
| WS-053 | When the item or element of a comment is deleted, the comment stays in the list, marked "the item was deleted" |
| SH-052 | A command that cannot be done says what is missing in words, on screen; it is never a grey button without a re |
| SH-051 | A typed number is read by one rule |
| PF-062 | An owner who deletes a shared project is told who works in it; the others are told too and have 30 days to tak |
| PF-060 | Until the new version takes its place, the version people use today stays at its address and gets no new featu |
| PF-061 | The new version never changes or deletes anything the present version stored in the browser, and stores everyt |
| PF-063 | Before stored data takes a new form, a copy of the old form is kept until the new one is proven |
| PF-064 | Before the first account of anyone is opened, the site shows who runs the service, with the name and address t |
| PF-065 | Anyone can report a shared project that holds illegal content; the reporter gets a confirmation and an answer. |
| ID-018 | Each partner marks wishes alone; then both see where they agree and where they differ, before a budget is set. |
| BL-157 | A person starts a house from a ready 3D model: a new building offers a few complete example houses, shown in 3 |
| BL-156 | A person joins a room made on its own to a house, also from another workspace: the room is placed against the  |
| IN-019 | A person plans points, routes and wishes; the app sizes no pipe, cable, protection or air flow and says at tha |
| IR-069 | When the wall or room of a placed item is gone, the item stays in a visible list "without a place", with "choo |
| PR-029 | Two products are the same when maker and maker's number agree, or the barcode number; never by name alone or b |
| AN-042 | A check has three answers: passed, a remark, or "could not be judged" with the fact that is missing |
| AN-043 | The height of bathrooms and toilets is checked: at least 2.5 m, or 2.2 m with mechanical exhaust |
| AN-048 | Existing parts that nobody touches are not judged by the rules for new work; the app says how many it left out |
| AN-047 | The estimate is complete before products are chosen: a typical price stands in, and a chosen product takes its |
| LD-076 | The program checks distances on the plot that need more than the house: to a neighbour's building and to a for |
| IN-020 | The program checks that lighting, sockets, bathroom sockets and kitchen appliance sockets of a dwelling have c |
| IR-070 | The program checks that the side of a gas cooker is at least 0.5 m from a window. |
| AN-044 | What is bought is counted once, in one place, and the estimate, the order list, the schedules, the price total |
| AN-045 | The cost of a purchase is whole packs times the price of a pack, from the latest dated price, with VAT added o |
| AN-046 | A test makes one home with tiles, wallpaper, two colours of paint, furniture, a kitchen and two estimates, and |
| DC-038 | There is one item "Drawing set" |
| DC-039 | Every placed drawing or schedule has a status with a word: up to date, changed, source missing, or not known |
| DC-040 | An issued revision is closed: its PDF is kept as it was issued and can be opened again, and a later change sta |
| DC-042 | A picture (photo, render, mood board) can be put on a sheet (fault DO13). |
| DC-041 | The permit set is made as PDF files with vector drawings, each up to 150 MB, with the file names and page numb |
| DC-043 | Drawings use symbols that a legend explains, and no text says that a drawing follows a Polish Norm until that  |
| FL-015 | There is one item "Files" for documents, plans to draw over, photos and measurements on site; a photo or plan  |

## Moved

| Requirement | From | To | Tasks |
| :--- | :--- | :--- | :--- |
| ID-016 | Ideas | Analysis, Checks against the wishes | none yet, release 6 |
| LD-029 | Land | Analysis, Checks of the plot | none |
| LD-030 | Land | Analysis, Checks of the plot | none |
| LD-031 | Land | Analysis, Checks of the plot | none |
| LD-032 | Land | Analysis, Checks of the plot | none |
| LD-055 | Land | Analysis, Checks of the plot | none yet, release 6 |
| LD-074 | Land | Analysis, Checks of the plot | none yet, release 5 |
| LD-075 | Land | Analysis, Checks of the plot | none yet, release 5 |
| BL-043 | Building | Analysis, Regulation checks | none |
| BL-106 | Building | Analysis, Regulation checks | none yet, release 5 |
| BL-149 | Building | Analysis, Regulation checks | none yet, release 5 |
| BL-152 | Building | Analysis, Regulation checks | none yet, release 5 |
| BL-153 | Building | Analysis, Regulation checks | none yet, release 5 |
| BL-154 | Building | Analysis, Regulation checks | none yet, release 5 |
| BL-155 | Building | Analysis, Regulation checks | none yet, release 5 |
| PR-012 | Products | Building, Wall types and layers | none |
| PR-013 | Products | Building, Wall types and layers | none |
| IN-015 | Installations | Analysis, Checks of installations | none yet, release 5 |
| IR-060 | Interior | Documents, Room sheets and wall views | none |
| IR-061 | Interior | Documents, Room sheets and wall views | none |
| IR-062 | Interior | Documents, Room sheets and wall views | none |
| IR-063 | Interior | Documents, Room sheets and wall views | none |
| IR-016 | Interior | Analysis, Checks of rooms and furnishing | none |
| IR-040 | Interior | Analysis, Checks of rooms and furnishing | none |
| IR-044 | Interior | Analysis, Checks of rooms and furnishing | none |
| IR-068 | Interior | Analysis, Checks of rooms and furnishing | none yet, release 5 |

## New status

| Requirement | Before | Now | Tasks |
| :--- | :--- | :--- | :--- |
| WS-004 | change | new | CORE-017 |
| WS-007 | built | change | none |
| WS-021 | built | change | none |
| WS-022 | built | change | none |
| WS-025 | built | change | none |
| WS-026 | built | change | none |
| WS-027 | built | change | none |
| WS-028 | new | change | CORE-027 |
| WS-043 | built | change | none |
| WS-044 | built | change | none |
| WS-045 | change | new | none yet, release 3 |
| SH-004 | built | change | none |
| SH-005 | built | change | none |
| SH-013 | built | change | none |
| SH-014 | built | change | CORE-007 |
| SH-017 | built | change | none |
| SH-018 | built | change | none |
| SH-021 | built | change | none |
| SH-022 | built | change | none |
| SH-027 | built | change | none |
| SH-044 | built | change | none |
| PF-009 | built | change | none |
| PF-011 | built | change | none |
| PF-015 | built | change | none |
| PF-018 | built | change | none |
| LD-001 | built | change | none |
| LD-002 | built | change | none |
| LD-007 | built | change | none |
| LD-012 | built | change | none |
| LD-017 | built | change | none |
| LD-022 | built | change | none |
| LD-024 | change | new | none yet, release 6 |
| LD-026 | built | change | none |
| LD-037 | built | change | none |
| LD-044 | built | change | none |
| LD-045 | built | change | none |
| LD-050 | built | change | none |
| LD-064 | built | change | none |
| LD-066 | built | change | none |
| LD-069 | built | change | none |
| LD-070 | built | change | none |
| LD-071 | built | change | none |
| LD-072 | built | change | none |
| BL-010 | built | change | none |
| BL-013 | built | change | none |
| BL-014 | built | change | none |
| BL-020 | built | change | none |
| BL-024 | built | change | none |
| PR-013 | built | change | none |
| BL-029 | built | change | none |
| BL-034 | built | change | none |
| BL-036 | built | change | none |
| BL-055 | built | change | none |
| BL-056 | built | change | none |
| BL-087 | built | change | none |
| BL-102 | built | change | none |
| BL-104 | built | change | none |
| BL-107 | built | change | none |
| BL-119 | built | change | none |
| IN-001 | built | change | none |
| IN-003 | built | change | none |
| IR-004 | built | change | none |
| IR-006 | built | change | none |
| IR-013 | built | change | none |
| IR-015 | built | change | none |
| IR-017 | built | change | none |
| IR-019 | built | change | none |
| IR-028 | built | change | none |
| IR-029 | built | change | none |
| IR-032 | built | change | none |
| IR-035 | built | change | none |
| IR-037 | built | change | none |
| IR-043 | built | change | none |
| IR-045 | built | change | none |
| IR-047 | built | change | none |
| IR-050 | built | change | none |
| IR-051 | built | change | none |
| PR-001 | built | change | none |
| PR-005 | built | change | none |
| PR-007 | built | change | none |
| PR-011 | built | change | none |
| PR-018 | built | change | none |
| AN-001 | built | change | none |
| AN-002 | built | change | none |
| AN-004 | built | change | none |
| AN-005 | built | change | none |
| AN-006 | built | change | none |
| AN-007 | built | change | none |
| AN-013 | built | change | none |
| AN-019 | built | change | none |
| AN-021 | built | change | none |
| AN-022 | built | change | none |
| AN-029 | built | change | none |
| AN-030 | built | change | none |
| AN-036 | built | change | none |
| AN-037 | built | change | none |
| AN-038 | built | change | none |
| LD-029 | built | change | none |
| LD-030 | built | change | none |
| LD-032 | built | change | none |
| IR-016 | built | change | none |
| IR-044 | built | change | none |
| DC-001 | built | change | none |
| DC-002 | built | change | none |
| DC-009 | built | change | none |
| DC-010 | built | change | none |
| DC-013 | built | change | none |
| DC-014 | built | change | none |
| DC-016 | built | change | none |
| DC-017 | built | change | none |
| DC-019 | built | change | none |
| DC-021 | built | change | none |
| DC-024 | built | change | none |
| IR-060 | built | change | none |
| IR-061 | built | change | none |
| IR-062 | built | change | none |
| IR-063 | built | change | none |
| FL-001 | built | change | none |
| FL-002 | built | change | none |
| FL-004 | built | change | none |
| FL-006 | built | change | none |
| FL-007 | built | change | none |
| FL-008 | built | change | none |
| FL-010 | built | change | none |
| SH-037 | new | change | CORE-019, CORE-020 |

## New text, same status

| Requirement | Tasks |
| :--- | :--- |
| WS-005 | CORE-018 |
| WS-008 | none yet, release 3 |
| WS-014 | none yet, release 3 |
| WS-015 | none yet, release 3 |
| WS-016 | none yet, release 3 |
| WS-018 | none yet, release 3 |
| WS-034 | none |
| WS-035 | none |
| WS-036 | none |
| WS-039 | CORE-028, CORE-029 |
| WS-041 | CORE-001 |
| WS-048 | none yet, release 3 |
| WS-049 | none yet, release 3 |
| WS-050 | none yet, release 3 |
| SH-015 | none yet, release 3 |
| SH-024 | SHELL-007, SHELL-008 |
| SH-048 | CORE-013, CORE-014 |
| PF-003 | none |
| PF-004 | none |
| PF-005 | none |
| PF-016 | none |
| PF-020 | none yet, release 3 |
| PF-057 | none yet, release 3 |
| PF-025 | none yet, release 4 |
| PF-058 | none yet, release 4 |
| PF-027 | none yet, release 4 |
| PF-028 | none yet, release 4 |
| PF-029 | none yet, release 4 |
| PF-030 | none yet, release 4 |
| PF-031 | none yet, release 4 |
| PF-032 | none yet, release 3 |
| PF-034 | none yet, release 3 |
| PF-042 | none yet, release 3 |
| PF-050 | none yet, release 3 |
| PF-053 | none yet, release 3 |
| ID-001 | none yet, release 6 |
| ID-002 | none yet, release 6 |
| ID-003 | none yet, release 6 |
| ID-004 | none yet, release 6 |
| ID-005 | none yet, release 6 |
| ID-006 | none yet, release 6 |
| ID-009 | none yet, release 6 |
| ID-010 | none yet, release 6 |
| ID-014 | none yet, release 6 |
| ID-015 | none yet, release 6 |
| ID-017 | none yet, release 6 |
| LD-003 | none yet, release 6 |
| LD-004 | none |
| LD-005 | none yet, release 6 |
| LD-016 | none yet, release 6 |
| LD-023 | none |
| LD-025 | none yet, release 6 |
| LD-034 | none |
| LD-042 | none yet, release 6 |
| LD-043 | none yet, release 6 |
| LD-048 | none yet, release 6 |
| LD-053 | none yet, release 6 |
| LD-060 | none yet, release 6 |
| LD-065 | none |
| LD-067 | none yet, release 6 |
| LD-068 | none yet, release 6 |
| LD-073 | none yet, release 6 |
| PR-012 | none |
| BL-058 | BUILD-002, BUILD-018 |
| BL-060 | none |
| BL-091 | none yet, release 2 |
| BL-100 | BUILD-022 |
| BL-124 | BUILD-009, BUILD-011, BUILD-028, BUILD-029 |
| BL-131 | none yet, release 2 |
| BL-135 | none yet, release 2 |
| BL-137 | none yet, release 2 |
| BL-138 | none yet, release 2 |
| BL-151 | none yet, release 5 |
| IN-009 | none yet, release 5 |
| IN-013 | none yet, release 5 |
| IN-014 | none yet, release 5 |
| IN-016 | none yet, release 5 |
| IR-008 | none yet, release 6 |
| IR-011 | none yet, release 6 |
| IR-012 | none yet, release 6 |
| IR-056 | none yet, release 6 |
| IR-059 | none yet, release 6 |
| IR-066 | none yet, release 6 |
| IR-067 | none yet, release 6 |
| PR-010 | none yet, release 6 |
| PR-016 | none yet, release 6 |
| PR-021 | none yet, release 6 |
| PR-022 | none yet, release 6 |
| PR-025 | none yet, release 6 |
| PR-028 | none yet, release 6 |
| AN-010 | none yet, release 5 |
| AN-014 | none yet, release 5 |
| AN-016 | none yet, release 5 |
| AN-017 | none yet, release 5 |
| AN-018 | none yet, release 5 |
| BL-106 | none yet, release 5 |
| BL-149 | none yet, release 5 |
| BL-152 | none yet, release 5 |
| BL-153 | none yet, release 5 |
| BL-154 | none yet, release 5 |
| BL-155 | none yet, release 5 |
| AN-031 | none yet, release 5 |
| AN-032 | none yet, release 5 |
| AN-040 | none yet, release 5 |
| AN-041 | none yet, release 5 |
| ID-016 | none yet, release 6 |
| LD-055 | none yet, release 6 |
| LD-074 | none yet, release 5 |
| IR-040 | none |
| IR-068 | none yet, release 5 |
| DC-011 | none yet, release 5 |
| DC-023 | none |
| DC-025 | none yet, release 5 |
| DC-027 | none yet, release 5 |
| DC-028 | none yet, release 5 |
| DC-030 | none yet, release 5 |
| DC-032 | none yet, release 5 |
| DC-034 | none yet, release 5 |
| DC-036 | none yet, release 5 |
| DC-037 | none yet, release 5 |
| FL-003 | none |
| FL-005 | none yet, release 6 |
| NB-001 | none yet, release 6 |
| NB-002 | none yet, release 6 |
| QU-001 | SHELL-060, PLAT-032, SHELL-051, CORE-036, CORE-037, CORE-038, INT-013, LAND-009, LAND-010, FILES-006, DOCS-007 |
| SH-033 | PLAT-010, INT-009, INT-010, INT-011, DOCS-006 |
| SH-047 | CORE-015 |
| WS-033 | CORE-004, SHELL-052 |
| PF-002 | CORE-021 |
| PF-008 | CORE-022, CORE-023 |
| SH-025 | PLAT-034, SHELL-054, PLAT-024, PLAT-025, PLAT-026, PLAT-027, PLAT-028, PLAT-029, PLAT-030, SHELL-009, SHELL-010, SHELL-011, CORE-032, CORE-033, CORE-034, SHELL-007, SHELL-008, ANA-001, ANA-002, BUILD-041, BUILD-042, BUILD-043, BUILD-044, BUILD-045, BUILD-046, BUILD-047, BUILD-048, DOCS-001, DOCS-002, DOCS-003, DOCS-004, DOCS-005, FILES-002, FILES-003, FILES-004, FILES-005, INST-001, INST-002, INST-003, INST-004, INT-001, INT-002, INT-003, INT-004, INT-005, INT-006, INT-007, INT-008, LAND-001, LAND-002, LAND-003, LAND-004, LAND-005, LAND-006, LAND-007, PROD-001, PROD-002, PROD-003, PROD-004, PROD-005, PROD-006, PROD-007, BUILD-049, BUILD-050 |
| SH-026 | FILES-002, FILES-003, FILES-004, INT-008, DOCS-010, PROD-002, BUILD-050 |

## New source only

WS-003, WS-013, WS-017, WS-030, WS-047, WS-051, PF-021, PF-022, PF-024, PF-026, PF-033, PF-055, ID-007, ID-008, ID-012, LD-009, LD-035, LD-041, LD-046, LD-047, LD-054, LD-056, LD-057, LD-058, LD-059, LD-061, LD-062, LD-063, BL-016, BL-017, BL-025, BL-026, BL-031, BL-037, BL-038, BL-039, BL-040, BL-041, BL-042, BL-048, BL-054, BL-061, BL-062, BL-063, BL-064, BL-070, BL-071, BL-072, BL-081, BL-094, BL-095, BL-097, BL-098, BL-099, BL-101, BL-105, BL-110, BL-111, BL-112, BL-113, BL-114, BL-115, BL-116, BL-117, BL-130, BL-148, IN-005, IN-007, IR-010, IR-020, IR-024, IR-025, IR-036, IR-038, IR-046, IR-053, IR-057, IR-058, PR-008, AN-015, AN-023, AN-025, DC-007, DC-026, DC-029, DC-033, FL-013, FL-014, QU-002, QU-004, SH-032, WS-038, WS-006, SH-030, SH-031, BL-123.

Nearly all of these got the word "proposal", because no source but an issue of Claude's stands behind them, or a finding of the research.

## Not built, without a task or a release

AN-001, AN-002, AN-004, AN-005, AN-006, AN-007, AN-013, AN-019, AN-021, AN-022, AN-029, AN-030, AN-036, AN-037, AN-038, AN-042, AN-043, AN-044, AN-045, AN-046, AN-047, AN-048, BL-010, BL-013, BL-014, BL-020, BL-024, BL-029, BL-034, BL-036, BL-055, BL-056, BL-087, BL-102, BL-104, BL-107, BL-119, BL-156, BL-157, DC-001, DC-002, DC-009, DC-010, DC-013, DC-014, DC-016, DC-017, DC-019, DC-021, DC-024, DC-038, DC-039, DC-040, DC-041, DC-042, DC-043, FL-001, FL-002, FL-004, FL-006, FL-007, FL-008, FL-010, FL-015, ID-018, IN-001, IN-003, IN-019, IN-020, IR-004, IR-006, IR-013, IR-015, IR-016, IR-017, IR-019, IR-028, IR-029, IR-032, IR-035, IR-037, IR-043, IR-044, IR-045, IR-047, IR-050, IR-051, IR-060, IR-061, IR-062, IR-063, IR-069, IR-070, LD-001, LD-002, LD-007, LD-012, LD-017, LD-022, LD-026, LD-029, LD-030, LD-032, LD-037, LD-044, LD-045, LD-050, LD-064, LD-066, LD-069, LD-070, LD-071, LD-072, LD-076, PF-009, PF-011, PF-015, PF-018, PF-060, PF-061, PF-062, PF-063, PF-064, PF-065, PR-001, PR-005, PR-007, PR-011, PR-013, PR-018, PR-029, SH-004, SH-005, SH-013, SH-017, SH-018, SH-021, SH-022, SH-027, SH-044, SH-051, SH-052, WS-007, WS-021, WS-022, WS-025, WS-026, WS-027, WS-043, WS-044, WS-053.

## Later on 31 December: the wish to be better than four rivals

Compared with the text above, which stays as it was. 646 requirements before, 685 now: 39 added, none dropped, 10 changed. The release of each job, with the reason, is in section 1.8 of the specification.

### Where each settled question went

Q-70 (PF-025, section 5), Q-71 (section 5), Q-72 (QU-005), Q-73 (SH-055), Q-74 (IR-071, IN-021), Q-75 (IR-072), Q-76 (SH-053, SH-054), Q-77 (IR-073, IR-051, IR-056), Q-78 (IR-074), Q-79 (IR-075), Q-80 (IR-076), Q-81 (IR-077), Q-82 (IR-078), Q-83 (PR-030), Q-84 (PR-003, PR-031), Q-85 (PR-032), Q-86 (BL-158, AN-049, BL-117, PR-019), Q-87 (BL-159, BL-160, BL-161), Q-88 (BL-121), Q-89 (DC-049, WS-015), Q-90 (LD-069, LD-075, LD-077), Q-91 (DC-044), Q-92 (PR-033), Q-93 (DC-045), Q-94 (DC-046, DC-047), Q-95 (DC-048), Q-96 (DC-050), Q-97 (DC-051), Q-98 (IR-079), Q-99 (FL-016, FL-017), Q-100 (ID-019, ID-020), Q-101 (PF-066), Q-102 (AN-050).

IR-080 (accessories by one command, R-496) comes from no question. It was missed there and is decided in the specification, after the second reader found it. The ready library of furniture and tiles was missed too; section 1.8 says what is taken and what is not.

### Added

SH-053, SH-054, SH-055, PF-066, ID-019, ID-020, LD-077, BL-159, BL-160, BL-161, BL-158, IN-021, IR-080, IR-071, IR-072, IR-079, IR-073, IR-074, IR-075, IR-076, IR-077, IR-078, PR-031, PR-033, PR-030, PR-032, AN-050, AN-049, DC-048, DC-044, DC-045, DC-046, DC-047, DC-049, DC-051, DC-050, FL-016, FL-017, QU-005.

### Changed

| Requirement | Status before | Status now | Tasks that name it |
| :--- | :--- | :--- | :--- |
| WS-015 | change | change | none |
| PF-025 | new | new | none |
| LD-069 | change | change | none |
| BL-117 | new | new | none |
| BL-121 | built | change | none |
| IR-051 | change | change | none |
| IR-056 | new | new | none |
| PR-003 | built | change | none |
| PR-019 | built | change | none |
| LD-075 | new | new | none |

### For the backlog step

The release that `releases.json` holds today, and the one that section 1.8 asks for. The file is not changed in this step.

| Requirement | Today | Asked for | Tasks that name it |
| :--- | :--- | :--- | :--- |
| IR-013 | 6 | 2 | none |
| IR-015 | 6 | 2 | none |
| IR-025 | 6 | 2 | none |
| PR-019 | none | 2 | none |
| BL-121 | none | 5 | none |
| PR-003 | none | 6 | none |
| FL-010 | 6 | 2 | none |
| BL-087 | 6 | 2 | none |
| IR-047 | 6 | 5 | none |
| IR-050 | 6 | 5 | INT-015 |
| IR-051 | 6 | 5 | none |
| IR-056 | 6 | 5 | none |
| IR-058 | 6 | 5 | none |
| IR-059 | 6 | 5 | none |
| LD-069 | 6 | 5 | none |

### Looked at and left as it is

BL-077 (copy properties between walls) works on types and sizes, IR-078 on finishes. BL-085 (tracing a PDF by hand) stays beside FL-016. BL-105 (winder stairs) stays in release 2, the curved and spiral ones are BL-161 in release 6. BL-122 (walls, openings and rooms chosen in 3D) stays, furniture is IR-071. DC-017 and DC-024 stay and are used by DC-050 and DC-045. IR-033 stays, its units are what IR-079 proposes. PR-018 (reading the name of a photo) stays, making a finish from it is PR-030.
