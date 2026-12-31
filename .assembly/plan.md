# Which issue waits for which

Written by the assembly line with the workflow of the backlog (src/plan.ts there). A change of the backlog writes it again.

9 open issues in 6 steps. 3 can be worked on at the same time now.
9 links join two issues that share no file. Without them it would be 5 at the same time and 5 steps, so each of these links needs a reason.

| Step | Issues at the same time |
| ---: | ---: |
| 1 | 3 |
| 2 | 2 |
| 3 | 1 |
| 4 | 1 |
| 5 | 1 |
| 6 | 1 |

## Step 1

| Issue | | Wait behind it | Waits for |
| --- | --- | ---: | --- |
| #1311 | Copy the projects of the present version into the new one | 6 |  |
| #1391 | Give the store its own copying of a project under a new name | 3 |  |
| #1310 | Give the new version names of its own for everything stored | 2 |  |

## Step 2

| Issue | | Wait behind it | Waits for |
| --- | --- | ---: | --- |
| #1313 | Add the old projects beside projects already in the new version | 4 | #1311 |
| #1312 | Test that the two versions never touch each other's data | 1 | #1310, #1311 |

## Step 3

| Issue | | Wait behind it | Waits for |
| --- | --- | ---: | --- |
| #1314 | Call a project copied only when every record agrees | 3 | #1313 |

## Step 4

| Issue | | Wait behind it | Waits for |
| --- | --- | ---: | --- |
| #1392 | Add an old project whose id the new version uses under a free id | 2 | #1314, #1391 |

## Step 5

| Issue | | Wait behind it | Waits for |
| --- | --- | ---: | --- |
| #1393 | Bring the unsaved changes of a renamed project and check its copy | 1 | #1392 |

## Step 6

| Issue | | Wait behind it | Waits for |
| --- | --- | ---: | --- |
| #1315 | Assemble the site with the new version under /next/ | 0 | #1310, #1311, #1313, #1314, #1312, #1393 |

## Not in this part

303 open issues of the backlog wait for a later part. The backlog is done when these are closed too.

- #1316 Hold the rest of release 1 until the publish workflow is in place
- #1317 Write down how the two versions are published
- #1029 Move history and conflicts out of the runtime
- #1030 Move connections and pins out of the runtime
- #1031 Move saving, export and import out of the runtime
- #1032 Move search and refresh-all out of the runtime
- #1033 Move workspace open and create out of the runtime
- #1034 Move draft saving, undo and redo out of the runtime
- #1035 Move the diagram cards and dialogs out of the canvas
- #1036 Move the diagram controls out of the canvas
- #1037 Show the diagram controls on a phone
- #1038 Move the editor frame out of the editor host
- #1039 Let any code ask for the current language
- #1040 Copy a whole workspace in the runtime
- #1041 Offer Duplicate on each workspace in the list
- #1042 Take the per-room cards out of the New item gallery
- #1043 Add a dark screen theme
- #1044 Let a person choose light or dark in Settings
- #1045 Grid and keep-to-grid in the drawing kit
- #1046 Copy and paste in the drawing kit
- #1047 Line up and space evenly in the drawing kit
- #1048 Groups in the drawing kit
- #1049 A resting palm does not draw while a pen is used
- #1050 Search every workspace
- #1051 Group items in folders
- #1052 Announce the helper items that were created
- #1053 Deleted workspaces are kept for 30 days
- #1054 Bring back a deleted workspace from the list
- #1055 Move the conflict finder out of the runtime
- #1056 A reload never overwrites a newer save
- #1057 Find draft conflicts per field
- #1060 Come back to an item in the mode you left
- #1061 Say that unsaved work is kept on this device
- #1062 Tell the code which language was chosen
- #1063 Tell a person whose browser cannot run the program
- #1064 Help for every tool and where to get support
- #1065 Mark a model built from a room as a room view
- #1066 Show keyboard focus on the demonstration canvas
- #1067 Open the help for the tool on screen
- #1068 Measure the largest project and warn before memory runs out
- #1069 A flat shows only the stages that apply to it
- #1070 Start a single flat without a plot
- #1071 Offer "A flat" among the start cards
- #1072 One Building card in New item
- #1073 Call the old design stages "Project phase"
- #1074 Scenarios that pick one variant of every item
- #1075 Choose and compare scenarios on the workspace page
- #1076 Workspace milestones record the version of every item
- #1077 Keep a history for each option of an item
- #1078 Add and read milestones on the workspace page
- #1079 A script that finds text without Polish
- #1080 Polish in sdk/ui/interiors/InteriorsEditor.tsx, external/providers/files.ts
- #1081 Polish in external/providers/gugik.ts, external/bindings.ts
- #1082 Polish in sdk/options.ts, sdk/storeys.ts
- #1083 Polish in kernel/library.ts, external/http.ts
- #1084 Polish in external/registry.ts, sdk/ui/FloatingValueBox.tsx
- #1085 Polish in external/providers/osm.ts, external/ogc.ts
- #1086 Polish in sdk/ui/interiors/chrome.ts, external/providers/google.ts
- #1087 Polish in shell/overlays.tsx, main.tsx
- #1088 Polish in shell/sources/SourcesPage.tsx, shell/import/ImportDialog.tsx
- #1089 Polish in shell/owner/house.ts
- #1090 Polish in commands/core.ts, shell/stages/StageSlicer.tsx
- #1091 Polish in shell/flows/WorkflowPicker.tsx, shell/stages/StagesPage.tsx
- #1092 Polish in runtime/partUndo.ts, commands/drafts.ts
- #1093 Move the editing lock out of the editor frame
- #1094 A phone is no longer view only
- #1095 Move the phone viewer branch out of the editor host
- #1096 Stop showing the view-only viewer on a phone
- #1097 Open the real editor on a phone
- #1098 Go back from the editor on a phone
- #1099 Editor toolbar fits a phone
- #1100 Editor panes open as a bottom sheet
- #1101 Type measurements on a phone
- #1102 Finish and cancel a drawing by touch
- #1103 Select several objects by touch
- #1104 Open every management screen on a phone
- #1105 Use adding an item on a phone
- #1106 Use the Dependencies diagram and table on a phone
- #1107 Use editing connections on a phone
- #1108 Use workspace history on a phone
- #1109 Change every setting on a phone
- #1110 Use Catalog on a phone
- #1111 Use people and sharing on a phone
- #1112 Offer the workspace list actions on a phone
- #1113 Edit a floor plan on a phone
- #1114 Edit a building model on a phone
- #1115 Edit a plot on a phone
- #1116 Edit a map and surroundings on a phone
- #1117 Edit a garden and terrain on a phone
- #1118 Edit a lighting on a phone
- #1119 Edit a plumbing on a phone
- #1120 Edit a room on a phone
- #1121 Edit a furnishing on a phone
- #1122 Edit a kitchen on a phone
- #1123 Edit a bathroom on a phone
- #1124 Edit a finishes on a phone
- #1125 Edit a catalog item on a phone
- #1126 Edit a room schedule on a phone
- #1127 Edit a cost estimate on a phone
- #1128 Edit a section on a phone
- #1129 Edit a sheet on a phone
- #1130 Edit a render on a phone
- #1131 Edit a documents on a phone
- #1132 Edit a underlay on a phone
- #1133 Edit a survey on a phone
- #1134 Edit a photos on a phone
- #1135 The diagram draws every link the table lists
- #1136 A screen that fails to load says so and offers to retry
- #1137 Measure first screen and input delay on a mid-range phone
- #1138 Show keyboard focus on the bathroom and kitchen drawing
- #1139 Show keyboard focus on switches and selected entries
- #1140 Connection editor pane and buttons work by keyboard
- #1141 Dependency and stage buttons are named as they read
- #1142 Stage chips are named as they read
- #1143 One quiet banner when a change needs a decision
- #1144 Compare shows names, not codes
- #1145 Select several objects in the interior editor at once
- #1146 Grid, copy, group and align for units and fixtures in the interior editor
- #1147 Polish for the general interface texts
- #1148 Polish for editor, catalog, workspace and phone texts
- #1149 Search finds "Quantities & costs"
- #1150 Sidebar and Issues count the same
- #1151 Stage overview lists plan elements
- #1152 One ceiling height after joining a house
- #1153 Joining a bathroom sets the room use
- #1154 Joining across workspaces does not hang
- #1155 Joining across workspaces moves the room
- #1157 Warn when a room is already used
- #1318 Every rail icon has a visible label
- #1319 A tab with a value being typed stays open
- #1320 List commands that appear twice in one ribbon
- #1321 Each command appears once in the ribbon
- #1322 Repeated messages merge while an editor is open
- #1323 A refused undo offers to show the change
- #1324 A command that cannot be done says what is missing
- #1325 The tests refuse a text that has one language
- #1326 The tests refuse a remark that has one language
- #1327 Read typed numbers by one rule
- #1328 Number fields show how they read a number
- #1329 The shortcut list is made from the shortcuts that work
- #1330 Errors in land items count in the project phases
- #1331 The Next step points to errors in land items
- #1332 Every saved workflow task is kept and shown
- #1333 Deleting a task keeps the workflow
- #1334 Two estimates for one house are not added together
- #1335 History reaches every save
- #1336 A new workspace with an old name starts with empty history
- #1337 An export carries the unsaved changes
- #1338 The bin shows when an item is removed for good
- #1339 No contract carries placeholder text as a code
- #1340 A large area of one paint is counted at once
- #1341 Measure the plan speed on a phone-like run
- #1342 The publish check reads file contents for house data
- #1343 Make stored test projects of every earlier form
- #1344 Refuse to write into newer data
- #1345 Keep a tested copy before stored data takes a new form
- #1346 Trial: join today's plot items and get back to before
- #1347 Trial: join floor plans and 3D model and get back to before
- #1348 Trial: join the items of one room and get back to before
- #1349 Touch areas on a phone are at least 1 cm
- #1350 The field being typed in stays above the keyboard
- #1351 Compare two scenarios by area and cost
- #1352 The export returns the names of the files it leaves out
- #1353 After an export say which files stayed behind
- #1354 Lengths typed on the drawing follow the same number rule
- #1355 Offer the way back to the copy made before a new form
- #1356 Remove an old copy only after 30 days and three openings
- #1357 A new form of stored data cannot forget the form number
- #1358 Move the saved canvases out of the diagram
- #1359 Storing a card place keeps the task of a new item
- #1394 Let "Keep both" use the renaming of the store
- #1158 Move the keyboard handling out of the plan editor
- #1159 Move the house-wide actions out of the plan editor
- #1160 Move the on-drawing panels out of the plan editor
- #1161 Move the links to the plot, stairs and furniture out of the plan editor
- #1162 Move the offer to rescale walls with the underlay out of the plan editor
- #1163 Move the building of the drawing lists out of the plan editor
- #1164 Move the setup of the drawing tools out of the plan editor
- #1165 Move the 3D viewer setup out of the model editor
- #1166 Move the 3D quality settings out of the model editor
- #1167 Move the selected-element facts out of the model editor
- #1168 Move the on-view controls out of the model editor
- #1169 Railing height message matches the house rule
- #1170 Typing a name right after placing a room names it
- #1171 Thicker insulation grows the wall outward
- #1172 Start a wall at typed coordinates
- #1173 Edit the layers of several walls at once
- #1174 Select every door or every window at once
- #1175 Copy the outer walls when a storey is added
- #1176 Wrap long room names on the plan
- #1177 Shorten room labels when zoomed out
- #1178 A partition never runs through an outer wall
- #1179 Ask for the roof shape when the first storey is drawn
- #1180 A ribbon tab for the selected element
- #1181 Move the view-mode effect out of the model editor
- #1182 Dollhouse cuts the model so the rooms show
- #1183 Layers: what is hidden or locked
- #1184 Show, hide and lock layers from View options
- #1185 Hidden layers stay out of printed sheets
- #1186 Walking at eye height: movement and walls
- #1187 Walk through the house in 3D
- #1188 Show a grid on the plan and draw to it
- #1189 Turn the grid on from View options
- #1190 Copy and paste between storeys and plans
- #1191 Group objects on the plan
- #1192 Upload a file from Home goes straight to tracing
- #1193 Heights agree between the plan and 3D
- #1194 Roof windows cut the inner sloped ceiling too
- #1195 Say where each value comes from
- #1196 Say where each roof, slab and stair value comes from
- #1197 Declare the "wall cannot be removed" mark
- #1198 Walls that cannot be removed
- #1199 Set the cannot-be-removed mark on a wall
- #1200 Polish in costs/editor.tsx, schedule/labels.ts
- #1201 Polish in costs/compute.ts, schedule/model.ts
- #1202 Polish in floorplan/editor/PropsPane.tsx, model/editor/ListPane.tsx
- #1203 Polish in floorplan/compute.ts, floorplan/editor/CatalogPane.tsx
- #1204 Polish in model/compute.ts, floorplan/editor/StageProps.tsx
- #1205 Polish in model/editor/PropsPane.tsx, floorplan/editor/ListPane.tsx
- #1206 Polish in floorplan/commands.ts, model/editor/objectActions.ts
- #1207 Polish in floorplan/editor/chrome.ts, model/roofplan.ts
- #1208 Polish in model/commands.ts, floorplan/editor/objectActions.ts
- #1209 Polish in floorplan/plan-model.ts, model/editor/chrome.ts
- #1210 Polish in sheet/editor/SheetEditor.tsx, sheet/index.ts
- #1211 Polish in sheet/editor/PropsPane.tsx, section/commands.ts
- #1212 Polish in sheet/compute.ts, render/commands.ts
- #1213 Polish in sheet/editor/drawings.ts, sheet/editor/chrome.ts
- #1214 Polish in sheet/commands.ts, sheet/model.ts
- #1215 Polish in underlay/editor.tsx, survey/compute.ts
- #1216 Polish in survey/editor.tsx, underlay/compute.ts
- #1217 Polish in photos/editor.tsx, underlay/commands.ts
- #1218 Polish in documents/editor.tsx
- #1219 Polish in lighting/compute.ts, lighting/model.ts
- #1220 Polish in lighting/editor.tsx, plumbing/commands.ts
- #1221 Polish in plumbing/compute.ts, plumbing/editor.tsx
- #1222 Polish in lighting/commands.ts
- #1223 Polish in furnishing/compute.ts, room/commands.ts
- #1224 Polish in furnishing/editor.tsx, furnishing/elevation.tsx
- #1225 Polish in cladding/editor.tsx, cladding/editor/chrome.ts
- #1226 Polish in bathroom/editor.tsx, cladding/editor/views.tsx
- #1227 Polish in kitchen/editor.tsx, bathroom/compute.ts
- #1228 Polish in room/editor.tsx, cladding/compute.ts
- #1229 Polish in kitchen/compute.ts, furnishing/commands.ts
- #1230 Polish in cladding/commands.ts, cladding/editor/PropsPane.tsx
- #1231 Section fields follow the chosen unit
- #1232 Polish in site/ui/PropsPane.tsx, site/ui/ListPane.tsx
- #1233 Polish in site/compute.ts, site/ui/balance.ts
- #1234 Polish in site/commands.ts, site/drawing.ts
- #1235 Polish in site/View3D.tsx, site/search.ts
- #1236 Polish in site/boundary.ts, site/land.ts
- #1237 Polish in site/model.ts, site/checks.ts
- #1238 Polish in site/ui/chrome.ts, site/split.ts
- #1239 Polish in library/editor/AddFrom.tsx, library/sources/fetchers.ts
- #1240 Polish in library/editor/ProductProps.tsx, library/sources/licence.ts
- #1241 Polish in library/sources/pageparse.ts, library/editor/chrome.ts
- #1242 Polish in library/editor/Editor.tsx, library/assemblies.ts
- #1243 Polish in library/commands.ts, library/compute.ts
- #1244 Polish in library/assemblies-editor.tsx, library/starter.ts
- #1245 Polish in library/model.ts, library/legacy.ts
- #1246 Polish in floorplan/editor/EditorPanels.tsx, floorplan/editor/houseActions.ts
- #1247 Polish in model/editor/ModelOverlays.tsx
- #1248 Move the texts of floorplan/editor/Editor.tsx into a two-language file
- #1249 Move the texts of model/editor/ModelEditor.tsx into a two-language file
- #1250 Move the texts of site/editor.tsx into a two-language file
- #1251 Move a piece of furniture without dragging
- #1252 Move a kitchen unit without dragging
- #1253 Move the tile start point without dragging
- #1254 Move a view on a sheet without dragging
- #1255 Opening size fields behave like normal fields
- #1256 The storey panel shows what a home designer needs first
- #1257 The building model panel uses plain words first
- #1258 Tile settings show the simple choices first
- #1259 Guide a first room with a door and a window
- #1260 Show keyboard focus on the finishes drawing
- #1261 Site map focus is visible and not covered
- #1262 Site property list is valid for screen readers
- #1263 Move selection and keys out of the plot editor
- #1264 Survey table has a correct structure
- #1265 Sheet move buttons are named as they read
- #1266 A room's 3D view opens cut open
- #1267 Select several views on a sheet at once
- #1268 Grid, copy, group and align for views on a sheet
- #1269 Grid, copy, group and align for objects on the plot
- #1270 Place a scheme point into a room
- #1271 Keep the name typed for a schedule
- #1272 PDF name carries the sheet set title
- #1273 One minimum setback for a boundary
- #1274 Say why "Add price" is disabled
- #1275 Warn about two basins in one place
- #1276 Change the VAT of a single model line
- #1278 Escape leaves the current tool
- #1279 Explain a refused sheet scale in plain words
- #1280 Tell levels with the same name apart
- #1156 "Create room" works with the shown sizes
- #1281 Command search shows the real slab thickness
- #1282 Say what is missing when a section is empty
- #1283 Say why a wall cannot move along itself
- #1370 A wall move that empties a room is refused with the reason
- #1371 Splitting a wall keeps corner-placed openings in their place
- #1372 Deleting a wall removes the annotations tied to it
- #1373 A door and a window never land on each other
- #1374 A wide door is not drawn as a garage door
- #1375 Say how much went with a deleted wall
