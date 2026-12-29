# Feasibility study: my-house

29 December 2026. One line for each feature of `01_SRS.md` and each requirement on the whole product.

Not checked: whether another of the owner's products has a part to reuse (this work could not read them); the sign-up conditions of Paddle; better-auth on D1 (to be tried).

- Workspace: Workspaces and items | build | Part of the existing application or follows from it; the logic is our own.
- Workspace: Sharing and collaboration | build | Roles and view-only links are our own rules, checked on our server.
- Workspace: Templates and workflows | build | Part of the existing application or follows from it; the logic is our own.
- Workspace: Stages | build | Part of the existing application or follows from it; the logic is our own.
- Workspace: Dependencies | build | Part of the existing application or follows from it; the logic is our own.
- Workspace: Options and variants | build | Part of the existing application or follows from it; the logic is our own.
- Workspace: History and versions | build | Part of the existing application or follows from it; the logic is our own.
- Workspace: Live work together | build | The app already records every change as a command on a versioned item; one Durable Object per workspace orders them. A ready merge library (Yjs, MIT) would replace that model.
- Shell: Navigation | build | Part of the existing application or follows from it; the logic is our own.
- Shell: Ribbon and panes | build | Part of the existing application or follows from it; the logic is our own.
- Shell: View and Edit mode | build | Part of the existing application or follows from it; the logic is our own.
- Shell: Notifications and undo | build | Part of the existing application or follows from it; the logic is our own.
- Shell: Issues and comments | build | Part of the existing application or follows from it; the logic is our own.
- Shell: Help and onboarding | build | Part of the existing application or follows from it; the logic is our own.
- Shell: Language and units | build | Part of the existing application or follows from it; the logic is our own.
- Shell: Accessibility and keyboard | build | Part of the existing application or follows from it; the logic is our own.
- Shell: Every screen size | build | Part of the existing application or follows from it; the logic is our own.
- Shell: Design tool basics | build | Part of the existing application or follows from it; the logic is our own.
- Platform: Storage | build | Part of the existing application or follows from it; the logic is our own.
- Platform: Commands and changesets | build | Part of the existing application or follows from it; the logic is our own.
- Platform: Contracts and plugins | build | Part of the existing application or follows from it; the logic is our own.
- Platform: Recompute engine | build | Part of the existing application or follows from it; the logic is our own.
- Platform: Performance budgets | build | Part of the existing application or follows from it; the logic is our own.
- Platform: Quality gates | build | Part of the existing application or follows from it; the logic is our own.
- Platform: AI features | build | Part of the existing application or follows from it; the logic is our own.
- Platform: Accounts and sign-in | take better-auth | Password, e-mail confirmation and provider sign-in are risky to write ourselves; its use with D1 has to be tried first. | MIT | free | https://github.com/better-auth/better-auth
- Platform: Paid extras | take Paddle | Charges cards, handles VAT and invoices as the seller (owner, 29 December). | service terms | 5% + $0.50 per payment | https://www.paddle.com/compare/stripe
- Platform: AI assistant and images | take Anthropic API and fal.ai | The app already uses both; in the product they run behind our server with limits. | service terms | per use; at most $5 a month from the owner, the rest paid by users | https://platform.claude.com/docs/en/about-claude/pricing
- Platform: Privacy and personal data | build | Part of the existing application or follows from it; the logic is our own.
- Platform: Running the service | take Cloudflare Workers, D1 and R2 | Hosting chosen by the owner; backups, logs and rollback come with the platform and our scripts. | service terms | free tier, then from $5 a month (account shared with other projects) | https://developers.cloudflare.com/workers/platform/pricing/
- Platform: Keeping work safe | build | Part of the existing application or follows from it; the logic is our own.
- Platform: Public service basics | take Cloudflare Email Service | Account recovery needs e-mail to any address, which needs the paid Workers plan. | service terms | 3,000 e-mails a month in the $5 plan, then $0.35 per 1,000 | https://developers.cloudflare.com/email-service/platform/pricing/
- Ideas: Sketch notebook | build | Part of the existing application or follows from it; the logic is our own.
- Ideas: Brief | build | Part of the existing application or follows from it; the logic is our own.
- Ideas: Mood board | build | Part of the existing application or follows from it; the logic is our own.
- Land: Land items family | build | Part of the existing application or follows from it; the logic is our own.
- Land: Building placement and north | build | Part of the existing application or follows from it; the logic is our own.
- Land: Plot and parcels | build | Part of the existing application or follows from it; the logic is our own.
- Land: Plot rules and checks | build | Part of the existing application or follows from it; the logic is our own.
- Land: Terrain | build | Part of the existing application or follows from it; the logic is our own.
- Land: Map and base layers | build | Part of the existing application or follows from it; the logic is our own.
- Land: Garden | build | Part of the existing application or follows from it; the logic is our own.
- Land: Surroundings | build | Part of the existing application or follows from it; the logic is our own.
- Land: Sun and shadow | build | Part of the existing application or follows from it; the logic is our own.
- Land: Land file exchange | build | Part of the existing application or follows from it; the logic is our own.
- Land: Local plan | build | Part of the existing application or follows from it; the logic is our own.
- Land: Distances from the boundary | build | Part of the existing application or follows from it; the logic is our own.
- Land: Sunlight | build | Part of the existing application or follows from it; the logic is our own.
- Building: Walls | build | Part of the existing application or follows from it; the logic is our own.
- Building: Wall types and layers | build | Part of the existing application or follows from it; the logic is our own.
- Building: Doors and windows | build | Part of the existing application or follows from it; the logic is our own.
- Building: Rooms | build | Part of the existing application or follows from it; the logic is our own.
- Building: Storeys and heights | build | Part of the existing application or follows from it; the logic is our own.
- Building: Dimensions and annotations | build | Part of the existing application or follows from it; the logic is our own.
- Building: Selection and transforms | build | Part of the existing application or follows from it; the logic is our own.
- Building: Drawing over an underlay | build | Part of the existing application or follows from it; the logic is our own.
- Building: Roofs | build | Part of the existing application or follows from it; the logic is our own.
- Building: Stairs | build | Part of the existing application or follows from it; the logic is our own.
- Building: Structure and other elements | build | Part of the existing application or follows from it; the logic is our own.
- Building: 3D model view | take three.js | Already used for 3D drawing. | MIT | free | https://github.com/mrdoob/three.js
- Building: Construction stages | build | Part of the existing application or follows from it; the logic is our own.
- Building: Building and storeys | build | Part of the existing application or follows from it; the logic is our own.
- Building: Rooms item | build | Part of the existing application or follows from it; the logic is our own.
- Building: Spaces | build | Part of the existing application or follows from it; the logic is our own.
- Building: View modes | build | Part of the existing application or follows from it; the logic is our own.
- Building: Flats | build | Part of the existing application or follows from it; the logic is our own.
- Building: Which building rules apply | build | Part of the existing application or follows from it; the logic is our own.
- Building: Checks from the regulation | build | Part of the existing application or follows from it; the logic is our own.
- Installations: Lighting and electrical | build | Part of the existing application or follows from it; the logic is our own.
- Installations: Plumbing | build | Part of the existing application or follows from it; the logic is our own.
- Installations: Electrical | build | Part of the existing application or follows from it; the logic is our own.
- Installations: Water and sewage | build | Part of the existing application or follows from it; the logic is our own.
- Installations: Heating | build | Part of the existing application or follows from it; the logic is our own.
- Installations: Ventilation | build | Part of the existing application or follows from it; the logic is our own.
- Installations: All installations | build | Part of the existing application or follows from it; the logic is our own.
- Installations: Heating checks | build | Part of the existing application or follows from it; the logic is our own.
- Installations: Designing the installations | build | Part of the existing application or follows from it; the logic is our own.
- Interior: Room start | build | Part of the existing application or follows from it; the logic is our own.
- Interior: Furniture placement | build | Part of the existing application or follows from it; the logic is our own.
- Interior: Built-in joinery | build | Part of the existing application or follows from it; the logic is our own.
- Interior: Space blocks and real products | build | Part of the existing application or follows from it; the logic is our own.
- Interior: Styles and prices | build | Part of the existing application or follows from it; the logic is our own.
- Interior: Kitchen | build | Part of the existing application or follows from it; the logic is our own.
- Interior: Bathroom | build | Part of the existing application or follows from it; the logic is our own.
- Interior: Finishes and tiles | build | Part of the existing application or follows from it; the logic is our own.
- Interior: Room sheet and wall elevations | build | Part of the existing application or follows from it; the logic is our own.
- Interior: Interior design | build | Part of the existing application or follows from it; the logic is our own.
- Interior: Bathroom checks | build | Part of the existing application or follows from it; the logic is our own.
- Products: Catalogue and products | build | Part of the existing application or follows from it; the logic is our own.
- Products: Prices | build | Part of the existing application or follows from it; the logic is our own.
- Products: Wall and opening types | build | Part of the existing application or follows from it; the logic is our own.
- Products: Adding products | build | Part of the existing application or follows from it; the logic is our own.
- Products: External connectors | build | Part of the existing application or follows from it; the logic is our own.
- Products: Products | build | Part of the existing application or follows from it; the logic is our own.
- Products: Catalog | build | Part of the existing application or follows from it; the logic is our own.
- Analysis: Regulation checks | build | Part of the existing application or follows from it; the logic is our own.
- Analysis: Schedules | build | Part of the existing application or follows from it; the logic is our own.
- Analysis: Shopping and order lists | build | Part of the existing application or follows from it; the logic is our own.
- Analysis: Cost estimate | build | Part of the existing application or follows from it; the logic is our own.
- Analysis: All analyses | build | Part of the existing application or follows from it; the logic is our own.
- Documents: Sections and elevations | build | Part of the existing application or follows from it; the logic is our own.
- Documents: Sheets and print | build | Part of the existing application or follows from it; the logic is our own.
- Documents: Renders and images | build | Part of the existing application or follows from it; the logic is our own.
- Documents: Exports | build | Part of the existing application or follows from it; the logic is our own.
- Documents: All documents | build | Part of the existing application or follows from it; the logic is our own.
- Documents: Export | build | Part of the existing application or follows from it; the logic is our own.
- Documents: Permit design set | build | Part of the existing application or follows from it; the logic is our own.
- Files: Documents and photos | build | Part of the existing application or follows from it; the logic is our own.
- Files: Measurements | build | Part of the existing application or follows from it; the logic is our own.
- Files: PDF and image underlays | take pdf.js | Already used to read PDF underlays. | Apache-2.0 | free | https://github.com/mozilla/pdf.js
- Neighbourhood plan: Neighbourhood plan | build | Part of the existing application or follows from it; the logic is our own.
- Neighbourhood plan: Area around the plots | build | Part of the existing application or follows from it; the logic is our own.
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
- SH-019 | build | Built in the existing application; the logic is our own.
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

## AI: Claude or Gemini

Prices and terms read on 29 December 2026 from stored copies of the providers' pages. No quality test has been run; a trial with real assistant requests and room pictures comes before the final choice.

| Use | Option | Price | Note |
|---|---|---|---|
| Assistant | Claude Haiku 5.5 | $0.10 in, $0.50 out per million tokens (prompts up to 100,000) | [price](https://platform.claude.com/docs/en/about-claude/pricing) |
| Assistant | Gemini 3.1 Flash-Lite, paid | $0.25 in, $1.50 out | shuts down 7 May 2027 at the earliest; 3.5 Flash-Lite replaces it, price not found |
| Assistant | Gemini 2.5 Flash-Lite, paid | $0.10 in, $0.40 out | [open only to past users](https://ai.google.dev/gemini-api/docs/deprecations), so not for us |
| Pictures | fal.ai Nano Banana 2, as built | $0.08 per 1K image | [price](https://fal.ai/models/fal-ai/nano-banana-2) |
| Pictures | Gemini 3.1 Flash Image, paid | $0.067 per 1K image | [price](https://ai.google.dev/gemini-api/docs/pricing); a cheaper lite image model exists, price not found |

Gemini's free tier is out: [the terms](https://ai.google.dev/gemini-api/terms) allow only paid services for users in the EEA, Switzerland and the UK, unpaid input may be used for training and read by people, and the free tier makes no images. Imagen 4 is shut down; Gemini 2.5 Flash Image shuts down in March 2027.

Recommendation: Claude Haiku for the assistant; decide pictures after the trial.

Age: the same Gemini terms require API users to be 18 or older and forbid use in an app likely to be accessed by people under 18. If Gemini is used, AI (or accounts) must be limited to adults, which is a change to the specification. The other providers' age terms are not checked yet.
