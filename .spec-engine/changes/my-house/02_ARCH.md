# Architecture and design: my-house

29 December 2026. Step 6 of `LIFECYCLE.md`, from [01_SRS.md](01_SRS.md) and [feasibility.md](feasibility.md). Draft, not approved. Open: the element list for browser design tools (template issue 120).

## 1. Goals
The goals are the requirements of `01_SRS.md`. The three that shape the design: work is never lost, two people can work on one house at the same time, and everything works on a phone.

## 2. Constraints
Browser application, installable, no native app. Cloudflare hosting, one account shared with the owner's other projects (owner). Public repository: no personal data or keys in it. The existing item model stays: authored facts, derived layer, modules that work with missing inputs.

## 3. Context
People (owner, editor, viewer, link visitor) use the browser application. It talks to our server. The server talks to the payment service, the AI services, the e-mail service and, for sign-in, an identity provider. The browser reads map and parcel services and product pages (the latter through the link reader).

## 4. Solution
| Part | Choice | Why |
|---|---|---|
| Application | The existing React and TypeScript application | 321 requirements are already built in it |
| Server | One Cloudflare Worker that serves the application and an API | One deployment, one address, no cross-site setup |
| Database | D1 | Accounts, members, the list of changes |
| Files | R2, private | Uploads, pictures, project snapshots |
| Live work | One Durable Object per workspace | It puts the changes of all people in one order |
| Sign-in | better-auth (to be tried on D1 first) | Not written by ourselves |
| Payments | Paddle | Legal seller, handles VAT (owner) |
| Offline | IndexedDB stays the first place work is written | Drawing without account and without connection |

**Without an account** nothing changes: the browser store is the only store. **With an account** the browser store is a copy; changes go to the server as the same commands the application runs today.

**Live work.** A client applies its command at once and sends it with the version it was made on. The Durable Object accepts it in order, runs the same validation, and sends it to the others. A command that no longer applies is returned to its author with the reason; nothing is silently dropped. Undo sends the reverse of the person's own command. Save and Don't save keep their meaning only for work without an account; in a shared workspace every accepted change is saved and history gives the way back. This changes built behaviour (SRS: View and Edit mode) and is the biggest design risk.

**View-only link.** A random secret in the address, stored only as a hash, switchable off. It serves a read-only snapshot without personal data of the members.

**AI.** Only the server holds the keys. Each call checks the account's limit and the service's monthly limit first and records the cost. The owner's money pays at most $5 of AI a month (owner, 29 December); beyond that AI runs only on credit that users have paid for. Claude subscriptions cannot be used: Anthropic does not permit it in other developers' products. The assistant returns proposed commands; nothing changes until the person accepts.

## 5. Modules
The modules are those of the specification; folders are in [design.json](design.json). Core: Workspace, Shell, Platform. A module imports only what `mayImport` names, and no module imports another module; they meet through contracts in Platform. Two wiring places belong to no module: the entry files (`boot.ts`, `main.tsx`) and the type registry (`sdk/catalog.ts`, `pipeline.ts`, `scaffold.ts`). New folders: `worker/api/*`, `types/brief`, `notebook`, `mood`, `heating`, `ventilation`, `checks`, `permit`, `neighbourhood`.

Today's code breaks this in a few places, to be cleaned up as issues: `flows` (Workspace) imports `shell/canvas/graph.ts`; Shell imports from the room, furnishing and floorplan types; a test data builder in `migrate` imports the runtime.

## 6. Runtime
Sign-up: e-mail confirmed, session cookie (HttpOnly). First sign-in offers to move the browser's workspaces into the account; the browser copy stays until the server confirms. Opening a shared workspace: load the last snapshot, then the changes after it, then listen. Payment: the service calls our server; only its signed message changes what an account may use.

## 7. Deployment
The Worker replaces GitHub Pages as the address of the application; the old address forwards. A merge goes live, a script opens the main pages, and a failure is rolled back. Resources carry the prefix `myhouse-`, because the account is shared. Database changes are numbered migrations; a copy is taken before each.

## 8. Rules that apply everywhere
The server checks rights on every request. All input is validated with the same schemas in browser and server. No personal data in logs. Interface texts in Polish and English. Every screen has an empty, a loading and an error state.

## 9. Decisions
1. Own order of commands in a Durable Object, not a merge library (Yjs): the command and version model exists and would be replaced by it.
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
