# Which line builds my-house, and its settings

Step 2, point 8 of [LIFECYCLE.md](https://github.com/rutkala-lab/spec-engine-template/blob/main/LIFECYCLE.md). **Closed on 31 December 2026 by a decision of Claude.** It is not the owner's approval; the owner has not read it. The step check has no command for this point, so this file is its record. Read at template commit 490674c, tried at the pinned commit 5ba6ae2. Nothing was started, bought or set as a secret.

## Decisions
1. **my-house runs on the existing assembly line with its own settings.** No dedicated line. Reason: the line knows products of the type `web`, the closed backlog passes its scripts (321 tasks, 0 faults), and a line of our own would have to follow the same rule on the coder.
2. **The coder is `claude-haiku-5-5`, paid by use.** LIFECYCLE.md, section 3: "The coder is Haiku on the Claude platform (owner, decided 28 Dec 2026) ... in every product", and "The first limit, more money and a dearer model are the owner's decision." No limit is set, so no run starts.
3. **The line stays at 5ba6ae2** for the step check, the import and the run, until the lab recommends a commit that reads steps closed with it. The recommended ae90302 finds 69 faults in the closed questions step, because it does not know answers that are decisions of Claude.
4. **Repairs of faults that change or lose saved work go by ordinary pull requests now**, outside the line (below).
5. **Nine tasks are written by Claude, not by the coder:** PLAT-001, PLAT-012, PLAT-041, PLAT-054 (they change `app/package.json`), CORE-026, SHELL-014, SHELL-018, SHELL-076, SHELL-077 (they change an existing test). LIFECYCLE.md: "Rules, workflows, secrets, existing tests, test and release settings ... no cheap model may change them. The architect writes them." Their files go to `.assembly/solved/<task>/` and the line tests and lands them. In front of the coder they would cost money and be refused.

## Can the subscription alone build it?
Not under today's rules. Claude on the subscription is level 3: "Coding it is allowed only as level 3", after the paid coder has failed, or for what no cheap model may change. The setting for the coder has to hold a limit above 0. The free Google models are no way either: "No product of the owner does so any more."

| Way | Allowed | Money | Load on the subscription |
| :--- | :--- | :--- | :--- |
| Paid coder, Claude for the nine tasks and the failed ones | yes | table below | the checks, the nine, and a guess of 25 to 50 failed tasks |
| Claude writes all tasks | no; only the owner can change his decision on the coder | $0 | about 300 more sessions; at a guess of 0.2 to 0.4 million tokens each, 60 to 120 million on top of the checks |

Recommendation: the paid coder. A few dollars replace the largest part of the load on a weekly limit that other projects share.

## What it costs
Prices: $0.10 for a million tokens in, $0.50 out, five times that for a question above 100,000 tokens ([Anthropic](https://platform.claude.com/docs/en/about-claude/pricing), read 31 December 2026). The largest question here is about 94,000 characters, so the higher price does not apply. Questions were measured from the files each task names, at 3 characters a token; the files around them, which the line adds, are not in it.

| | Tasks | Likely | High | How sure |
| :--- | :--- | :--- | :--- | :--- |
| First part, after the repairs | 5 for the coder, 1 for Claude | $0.10 to $0.20 | $1.20 | High that it stays under $2: that is every try used up with the longest answer |
| Whole release 1 | 299 for the coder | $5 to $12 | $20 | Low to middle. One measured round exists, of another product in Python: 40 tasks asked, 23 passed, $0.93 (LIFECYCLE.md, "Not proven"). That is $7 by tasks asked and $12 by tasks passed |

The old estimate ($6, up to $15) stands in its lower half; its upper end was too low. Every try of every task used up with the longest answer would be about $60; the limit prevents that. New credit is bought for at least $5 (same page). Whether the organisation still holds credit is not known here.

**Proposed limit: $15 for the whole release, once, not monthly.** `coder.dollars` counts over all parts together. The first part runs with 2, later parts raise it up to 15. At the limit the line stops asking; finished work stays.

## Repairs without the line
The rule is LIFECYCLE.md, step 2, **"What works stays online"**: "Until the product has caught up, only faults that do harm are repaired: those that harm users, lose data or open a security hole ... Each repair is written into the review or the backlog afterwards. Nothing new is built." my-house has not caught up: points 11 and 12 and the run are open. Pull requests 1287 and 1289 to 1293 went the same way.

| Tasks | Fault | Repair now? |
| :--- | :--- | :--- |
| ANA-005, PROD-009, SHELL-084 (price part) | AL7: "1,200" is saved as 1.20 | yes, seen in the app |
| SHELL-082, SHELL-083 | S3: "Don't save" takes back work in other items | yes, shown by a script |
| LAND-014, LAND-015 | a second terrain file replaces the first | yes; LAND-014 only moves code and goes with it |
| INT-015 | I7: another skirting resets the typed height | yes, shown by a script |
| PROD-010, PROD-012, SHELL-084 (identity part) | PD4: a new product takes the identity of a removed one | only when a test shows the fault first; so far it was only read in the code |
| PROD-011, PROD-013, PROD-014 | PD5: a type in use can be removed | the same |

- Each repair does exactly what its task says, with a test that fails before it, and closes its issue as completed (`Closes #n`). The line takes a closed issue as done. What does not show its fault stays in the backlog for the line.
- They come before the branch "today" is made, as the backlog already says.
- The publishing under `/next/` (PLAT-050 to PLAT-060) is new and repairs nothing, so this rule does not cover it.
- The step check now gets the list of finished tasks. Without it a new file of a repair counted as a fault of the backlog (tried with LAND-014: F-06).

## Settings
`.assembly/config.json` and `.assembly/context.md` are in the repository; the line's own reader accepts them. One setting is left out on purpose, and no workflow of the line exists, so nothing can start:

| Left out | Until |
| :--- | :--- |
| `coder` | the owner has set a limit. Never write `build.yml` without it: the line would then turn to the free models |

**The undo was tried live on 31 December 2026** (`undoTried`): #1387 added a description to the head of the page, #1388 took it out again ([the deploy of the undo](https://github.com/rutkala-personal/my-house/actions/runs/52919949061)). Looked at before, between and after, in a separate browser with an invented saved project: the description came and went, the project showed its room each time, and none of its stored records changed. The page is the same again except for the build stamp (commit and time) and the names of the files that hold it.

**The 18 tasks that touch folders with stored data** (PLAT-041, 043 to 048 and 050 to 060 without 049; 81 tasks wait for PLAT-059) are held back by a round unless the setting `stored` names a workflow. It does now: `.github/workflows/stored-projects.yml`, with `docs/dev/stored/`.
- **What it does:** `save` makes invented projects in a browser with the program of main (a saved room, a PDF file with Polish letters in its name, a room with unsaved changes) and keeps them with that program; `check` opens them with the changed program and compares every stored record; `restore` opens what is left with the program from before; `end` deletes what was kept. There is nothing to build.
- **Decision: the same three steps also run on every pull request, as the check `stored`.** The line checks stored data only after a change is live, and what a program did to the projects in somebody's browser cannot be taken back then. Today there is one stored form; a change that brings a new one adds the projects of the form before it.
- **When `restore` fails the line stops.** That is right here: something was removed that no undo of the code brings back.
- **What it cannot do:** the projects of real people are in their own browsers, and no workflow reaches them. They are protected by the new version having a database of its own (PF-061) and by the full copy before each new form (PF-063).
- Moving the files to another folder would also get past the lock. Not done: it would go around the rule instead of meeting it.

**Also needed before a run:** the four `ANTHROPIC_` variables (`docs/runbook.md` and `docs/new-organisation.md` of the template) and the workflows of the line. The variables cannot be read from here, so whether they are set is not checked.

## Order from here
1. The repairs above, by ordinary pull requests. Done.
2. Point 11: the checks of the first part (PLAT-050, 051, 053, 054, 057, 058), `stored-projects.yml`, the trial of the undo. Done on 31 December 2026 (#1385 to #1388).
3. Point 12: the plan of the first part and `build.yml`; this needs the limit. #1384 becomes a task of the backlog here, before PLAT-059. Then the branch "today" and `app.yml`, then PLAT-059 and PLAT-060, then the rest in parts.

The backlog notes name the repairs as item 1 of the first part of the run; this file replaces that item.
