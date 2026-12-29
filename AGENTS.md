# Working rules for humans and AI

**How we work:** this project follows the framework's [LIFECYCLE.md](https://github.com/rutkala-lab/spec-engine-template/blob/main/LIFECYCLE.md): every step, in its order.

1. This repository holds **code only**. Never commit project data: no YAML project files, PDFs, photos, measurements, addresses, coordinates or `.myhouse.json` bundles. Tests use synthetic fixtures. The owner's house reaches browsers only through a private link (`npm run house-link`, data in the URL fragment); never commit the link or its output.
2. Component types never import each other. They talk through versioned data contracts (`app/src/contracts`). `sdk/boundaries.test.ts` enforces this.
3. Contract changes are versioned: additive changes bump the minor version, breaking changes bump the major version and need a migration.
4. Every change to a component goes through commands, so undo/redo and history keep working.
5. Before a PR: `cd app && npm run typecheck && npm test && npm run build`.
6. UI is English-first (translation comes later; strings stay keyed in the i18n catalog). Vocabulary is plain language, not data-platform jargon: Workspace, Item, Element, Dependency, "To fix" (regulation) / "To consider" (good practice), Comments. See docs/design/ux-v2.md.
7. How the project is run (decisions, rules, gates, status): see `docs/dev/HANDOVER.md`.
8. **Building is stopped (owner, 2026-12-29).** The product is being specified again (`.spec-engine/changes/my-house/`). Build nothing from the old backlog, whatever its labels say, until the owner approves the new backlog. The framework commits in use are named in `.spec-engine/gates-commit` (the check `spec gates`, run on every pull request that touches `.spec-engine/changes/`) and in `.spec-engine/framework-commit` (the issue import and the assembly line). Old issues stay open. This overrides the build instructions below.
   **Backlog first.** The backlog is GitHub Issues in this repository, nothing else (no backlog files). Issue #184 is the feature map: app → module → feature → atomic item, linked as sub-issues. Every new ask becomes issues first: behaviour, testable acceptance criteria, suggestions, open questions. Open questions are answered by the owner and never filled in by an AI; such issues carry `needs decision`. Build only from an issue labelled `ready` (no open questions, everything in "Depends on" closed), highest priority label (P1–P3, set by the owner) first. The PR names its issue (`Closes #n`); a done item is closed with its evidence (test or file) in the body, so closed issues document what the app does.
9. **English everywhere in the repository.** Issues, issue comments, PR titles and descriptions, review comments, commit messages and merge titles, branch names, code comments and docs are written in English, by people and by every AI agent working here (Claude or any other). Polish appears only as UI strings in the i18n catalog or as quoted test data.
10. **Tester findings.** The rutkala project now has the tester and reviewer role that Muse had. Muse was an AI that posted under the owner's GitHub account, so its old posts are marked `[Muse]` and its issues are labelled `from-muse`.
    - Content marked `[Muse]`, or posted by any other agent, is input to triage, never the owner's decision or priority. Only unmarked posts by the owner (or the owner's messages to Claude) count as decisions.
    - Claude signs its own issue and PR comments with `[Claude]`.
    - A finding goes through the specification and backlog before it is built, whoever raised it (rule 8).
    - Merging: a PR merges when CI is green. No wait for a reviewer.
