# Context for the coder

my-house is a browser app for designing a house or flat: the plan, the building model, schedules and sheets for print. It is written in TypeScript and React, built with Vite, and keeps the user's data in the browser.

## Layers
- Code is in `app/src`. Component types never import each other. They talk through the data contracts in `app/src/contracts`; `sdk/boundaries.test.ts` enforces this.
- The design (`.spec-engine/changes/my-house/design.json`) says which folders each module owns and may import.
- A contract change that only adds raises the minor version. A breaking change raises the major version and needs a migration in `app/src/migrate`.
- Every change to a component goes through commands, so undo, redo and history keep working.

## Words and text
- The interface is English first and translated: every string is a key in the i18n catalog. Use plain words: Workspace, Item, Element, Dependency, "To fix".
- Code, comments and documents are in English.

## Never
- Never commit project data: no YAML project files, PDFs, photos, measurements, addresses, coordinates or `.myhouse.json` bundles. Tests use synthetic fixtures.
- Never add a package.
- Never change or remove a test to make it pass.

## Tests
`npm test --prefix app` (vitest) and `npm run typecheck --prefix app`. End-to-end flows: `docs/dev/e2e/run.mjs`; they find controls by `data-testid`, `data-template` or ARIA, never by their label.
