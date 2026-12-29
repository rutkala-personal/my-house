# Architecture and design: my-house

29 December 2026. Step 6 of `LIFECYCLE.md`, from [01_SRS.md](01_SRS.md) and [feasibility.md](feasibility.md). Reviewed once by a second AI and corrected. Approved by the owner on 29 December, including Google sign-in beside e-mail and password. Open: the paid Cloudflare plan before public launch; the Google sign-in key is created later by the owner.

## 1. Goals
The goals are the requirements of `01_SRS.md`. The three that shape the design: work is never lost, two people can work on one house at the same time, and everything works on a phone.

## 2. Constraints
Browser application, installable, no native app. Cloudflare hosting, one account shared with the owner's other projects (owner). Public repository: no personal data or keys in it. The existing item model stays: authored facts, derived layer, modules that work with missing inputs.

## 3. Context
People (owner, editor, viewer, link visitor) use the browser application. It talks to our server. The server talks to the payment service, the AI services, the e-mail service and, for sign-in, an identity provider. The browser reads map and parcel services and product pages (the latter through the link reader).

## 4. Solution
| Part | Choice | Why |
|---|---|---|
| Application | The existing React and TypeScript application | 324 requirements are already built in it |
| Server | One Cloudflare Worker that serves the application and an API | One deployment, one address, no cross-site setup |
| Database | D1 | Accounts, members, the list of changes |
| Files | R2, private | Uploads, pictures, project snapshots |
| Live work | One Durable Object per workspace | It puts the changes of all people in one order |
| Sign-in | better-auth (to be tried on D1 first) | Not written by ourselves |
| Payments | Paddle | Legal seller, handles VAT (owner) |
| Offline | IndexedDB stays the first place work is written | Drawing without account and without connection |

**Without an account** nothing changes: the browser store is the only store. **With an account** the browser store is a copy; changes go to the server as the same commands the application runs today.

**Live work (revised after review).** Before any sync work: element and component ids become unique and never reused (readable numbers stay as labels), with a data migration. The Durable Object of a workspace keeps the ordered log, the ids of commands already applied and the current state in its own SQLite, written in one transaction; D1 holds accounts and membership; snapshots and large payloads go to R2. Each command carries a unique id, the sequence number it was made on and the fields it read and wrote; the server stamps author and time from the session, rejects a repeat, and refuses a command whose fields changed meanwhile, including whole-part replacements. The client takes back its unsent commands, applies the server's, and replays. Unsent commands live in a durable outbox apart from drafts; a refused one goes to a "not applied" list, never discarded. Client and server exchange protocol and schema versions first; an old tab is told to reload. The server returns the resulting patches and a state hash.

**Undo (revised).** Today's undo applies recorded patches and blocks after later changes by others, so it cannot serve two people. Undo becomes a new command built from the person's before and after values by element id, refused only where the same field has changed since. A two-client trial of ids, replay and undo comes before the backlog is approved; it also checks that the type rules run in the Worker without screen code, and measures the largest real house against the 2 MB row limit. Trial result ([trial.md](trial.md)): the id of every new element is chosen by the person's client, is random rather than a shared counter, and travels in the command; the type rules get an entry point without the screen kit before they run in the Worker.

**Rights.** The server decides rights from the session only; the `agent:` bypass of the current command bus does not exist on the server, and assistant proposals are sent as the person with a marker. Per-item rights are checked against every part a command's patches touch. Open connections are closed on removal, role change or sign-out. A link to another workspace's output is a pinned copy.

**Moving work into an account.** New server ids with all references rewritten, the local `owner` mapped to the account, files uploaded per workspace and verified by hash, history and named versions included (today's export holds only the latest version, so it is not used).

**Moving to the new address.** Browser storage belongs to one address. The old address first serves a hand-over page that copies the whole store to the new one, verifies it and deletes stored AI keys; only then does it forward. The old copy stays; a file download is the fallback.

**View-only link.** A random secret in the address, stored only as a hash, switchable off. It serves a read-only snapshot without personal data of the members.

**AI.** Only the server holds the keys. Before a call it reserves the worst-case cost in one step, then settles the real cost; the owner's $5 and each user's paid credit are separate ledgers. Prompt and output size are capped (Haiku costs five times more above 100,000 tokens), and hard spending limits are also set at the providers. The owner's money pays at most $5 of AI a month (owner, 29 December). Claude subscriptions cannot be used: Anthropic does not permit it in other developers' products. The assistant returns proposed commands; nothing changes until the person accepts.

**Payments.** A webhook is accepted only with a valid signature, stored by its event id so a repeat or a late one does no harm, and refunds and chargebacks take credit back.

**Running.** Daily copy of D1 and workspace states with a quarterly restore trial (PF-044); a scheduled job deletes what has passed its time (PF-033) and empties the 30-day bin; erasure removes personal data and replaces the author in shared history with "removed person"; an outside check alerts within 5 minutes (PF-043); sign-up, sharing, link and upload calls are rate-limited; share links are long random codes. Presence is sent over the same connection and not stored. Free daily limits fail hard and are shared, so the paid Cloudflare plan is needed before public launch.

**Behaviour the specification now fixes.** The first accepted change stays and the second person chooses; a view-only link shows drawings unless the owner adds files and comments; a removed person's local copy is deleted at next connection; the browser copy stays read-only after a move; free accounts get a one-time assistant trial; paid AI is bought in packs from $5.

**Drawing basics shared by all item types** (feature Design tool basics). Selection of several objects, copy and paste, grouping, alignment, the grid and the menu at an object live once in the drawing kit (`sdk`, Platform); each item type says which of its objects take part. A group is a stored fact of its item; copying between items goes through the versioned contracts and refuses what the target cannot hold. The saved-state indicator, light and dark look and the browser check belong to Shell; colours come only from the existing design tokens, and printed sheets stay light. A deleted workspace is marked and removed after 30 days, on the device and on the server. The largest supported project is fixed by a measured trial before release 1.

## 5. Modules
The modules are those of the specification; folders are in [design.json](design.json). Core: Workspace, Shell, Platform. A module imports only what `mayImport` names, and no module imports another module; they meet through contracts in Platform. Wiring places that belong to no module: the entry files (`boot.ts`, `main.tsx`), the server entry (`worker/api/index.ts`) and the type registry (`sdk/catalog.ts`, `pipeline.ts`, `scaffold.ts`), which also gets a form without screen code for the server. AI proposals that need the command bus belong to Workspace (`worker/api/workspace`), so Platform keeps importing nothing; sharing, comments and uploads belong to Workspace. New folders: `worker/api/*`, `types/brief`, `notebook`, `mood`, `heating`, `ventilation`, `checks`, `permit`, `neighbourhood`.

Today's code breaks this in a few places, to be cleaned up as issues: `flows` (Workspace) imports `shell/canvas/graph.ts`; Shell imports from the room, furnishing and floorplan types; `migrate/synthetic.ts` imports the runtime, the drafts and a Shell template; `sdk/fuzz.ts` imports the command bus.

## 6. Runtime
Sign-up: e-mail confirmed, session cookie (HttpOnly). First sign-in offers to move the browser's workspaces into the account; the browser copy stays until the server confirms. Opening a shared workspace: load the last snapshot, then the changes after it, then listen. Payment: the service calls our server; only its signed message changes what an account may use.

## 7. Deployment
The Worker replaces GitHub Pages as the address of the application; the old address forwards. The old address keeps the hand-over page for several months before it only forwards. A merge goes live, a script opens the main pages, and a failure is rolled back. Resources carry the prefix `myhouse-`, because the account is shared. Database changes are numbered migrations; a copy is taken before each.

## 8. Rules that apply everywhere
The server checks rights on every request. All input is validated with the same schemas in browser and server. No personal data in logs. Interface texts in Polish and English. Every screen has an empty, a loading and an error state.

## 9. Decisions
0. AI models: Claude Haiku for the assistant, pictures decided after a quality trial (see [feasibility.md](feasibility.md)).
1. Own order of commands, ids and state in a Durable Object, not a merge library (Yjs): the command and version model exists and would be replaced by it.
2. One Worker for application and API, not two.
3. Browser store first, server second: keeps use without an account.
4. Cloudflare and better-auth, see [feasibility.md](feasibility.md). Hosting is the owner's choice.

## 10. Screens
New or changed. Built screens that do not change are not listed.

Pictures of the main ones, as mock-ups: [sign in](screens/sign-in.png), [share](screens/share.png), [assistant](screens/assistant.png), [phone editor](screens/phone.png), [plan and usage](screens/plan.png). Limits and prices shown in them are examples.

| Screen | Empty | Loading | Error |
|---|---|---|---|
| Sign up, sign in, recover | The form | Button busy | Says what is wrong without telling whether an address is registered |
| Account: data, download, delete | Nothing to show yet | Preparing the download | Retry; nothing is deleted on failure |
| Move browser work to account | No browser work found | Progress per workspace | Which one failed; the browser copy stays |
| Workspaces home, shared with me | New workspace and task flows | Placeholders | Offline: browser workspaces still open |
| Share: members and view link | Only you | Saving the change | Invitation not sent, with retry |
| View through a link | Empty project | Placeholders | Link switched off or unknown |
| Editor with others present | Only you | Joining | Connection lost: keep drawing, shown as not yet sent |
| Assistant panel | Example requests | Working, can be stopped | Limit reached or service down; nothing changed |
| AI picture of a room | No pictures yet | In progress | Failed; not charged |
| Plan, usage, billing | Free plan | Waiting for the payment service | Payment failed; projects untouched |
| Editor on a phone | Draw the first wall | Placeholders | Same as computer |
| Start a flat | Outline first | None | None |
| Rule set of the project | Question not yet answered | None | Date outside both sets |
| Permit set: what is missing | All items open | Checking | Check could not run |
| Privacy, terms, support | Fixed text | None | None |

## 11. Quality
Speed, availability and accessibility targets are in the specification; scripts measure size on every change and speed nightly.

## 12. Risks
Live work against today's Save and undo behaviour. better-auth on D1 untried. Free-tier limits shared with other projects; public sign-up needs the paid Workers plan for e-mail. Phone editing of walls is unproven and needs a trial. The specification has few researched facts on variants and cost estimating.

## 13. Words
See section 1.9 of the specification.
