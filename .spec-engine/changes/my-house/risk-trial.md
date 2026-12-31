# The riskiest part, tried for real

- riskiest | Two people working live on one house, with the rule that the first change stays and the second person chooses | It decides how every change is written down, sent, stored and undone. If it failed after the build, all commands, the storage, the history and undo of every module would have to change, and saved work would be at risk. Sign-in, payments and AI sit beside the product and can be replaced one by one. | WS-047, WS-048, WS-049, WS-050, WS-052, PF-022, PF-049
- tried | 2026-12-31 | Cloudflare (Worker and Durable Object, free plan), a computer browser and an emulated phone | fails | risk-trial-proof.md | Two people drew walls, changed, deleted and undid things on one invented house, with and without a connection. 27 of 32 checks passed. A tap on "Keep the first" before the connection was back was lost, so the question came back again and again; the values not chosen vanished from the history once a question was settled.
- tried | 2026-12-31 | the same place, after the design was changed (points 5 and 6 below) | works | risk-trial-proof.md | The same from start to end, plus three devices with random changes, breaks in the connection and a restart of the server, and a house with 48 rooms. All 43 checks passed: the other person saw a change after 0.06 to 0.33 seconds, every device and the server held the same house, and every change was in the house or in the list of its author.

Claude's judgement and Claude's trial. The throwaway page used the real command code and the real floor plan rules of today's application, but not its editor screens.

## What the design has to take over
1. **Each command says which properties the person means to change.** Moving a wall also moves the ends of its neighbours. Those follow-ups are worked out again and never raise a question; only a meant property does. With this, two walls that meet were moved at the same moment without a question. A command that names nothing counts with everything it writes.
2. **Differences go by element id, never by place in a list.** A value with its history of claims is one unit.
3. **The device chooses the id of every new element and sends it.** Today the commands of floor plan, furnishing, kitchen, library, lighting, sheet and site can take the next free number, which differs between two devices.
4. **A drag is sent as the final position, not as "move by".** Otherwise "put in mine" lands in the wrong place. Today `floorplan.moveWall`, `moveOpening` and `transform` say "move by".
5. **Everything a person does goes through the stored list of things to send**, also the answer to a question. (Fault of the first try.)
6. **The value that was not chosen is kept with its author and time** and shown in the history. (Fault of the first try.)
7. **The server decides, the device guesses.** The server runs the command on its newest house, sends the resulting differences and a checksum; the device takes them over and runs its own unsent commands again on top. A command sent twice counts once.
8. **Undo is a new command.** It is refused, with the reason in words, when somebody changed the same thing since or built on it (a door in my wall). It never touches the change of another person.
9. **Delete against change asks first.** Who deletes a wall that the other has just changed is asked; who changes a wall that the other deleted finds the change in the list.
10. **Questions that belong together are shown together.** One deleted wall gave two questions, one for the thickness and one for the window.
11. **Removing a person closes their connection at once.** A device that was away deletes its copy when it comes back.
12. **Long work without a connection has to stay quick.** Adding a wall to a house of 48 rooms takes 80 ms on this computer, and all unsent commands run again after each message. Fifty unsent walls would take four seconds. Run them again only when something they touch has changed.
13. The rules need no version without screen code to run in the server; this corrects trial.md of 29 December. It stays good housekeeping, not a condition.

## Not tried
The editor screens of the application; other item types and links between items; files and pictures; more than three devices; two devices with different versions of the program; a real phone; a connection from Poland or a slow mobile network (measured from a data centre with 0.04 seconds to Cloudflare); an object that slept for days; keeping these objects in the EU; sign-in together with live work.
