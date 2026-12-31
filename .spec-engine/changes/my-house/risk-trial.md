# The riskiest part, tried for real

Two trials of 31 December 2026, both Claude's choice and Claude's judgement. Part 1 is the riskiest part of the change "best features of the four rivals". Part 2 is the riskiest part of the product, closed before; its points stay valid.

## Part 1: a realistic picture made in the browser

- riskiest | A realistic picture of a furnished room, by day and in the evening, made by the person's own computer or phone in the browser | Nobody had shown that the ready part (three-gpu-pathtracer) can read our 3D scene, how long a room takes, or that a phone can do it at all. If it failed, DC-045, DC-046 and the best of DC-044 would have to go, or a paid picture service would be needed. Every other job from the rivals is our own code on things that exist. | DC-044, DC-045, DC-046, PR-033
- tried | 2026-12-31 | Chrome, Safari and the iPhone simulator on a real Apple M1 chip (GitHub's test Mac) | fails | risk-trial-picture.md | An invented living room with kitchen and 51 things went from today's 3D scene, unpacked, through the ready part. It ran everywhere, but by day the picture was still grainy after 2,048 rounds and nearly five minutes. Part of it was a mistake of the trial (lamps on the wrong side of the wall), part the method itself.
- tried | 2026-12-31 | the same place, after the design was changed (light in every window, own smoothing, brightness and white set from the picture) | works | risk-trial-picture.md | By day and in the evening the picture was good to look at after 32 rounds: 17 to 32 seconds in Chrome on the Mac, measured, and 34 to 38 seconds in the iPhone engine, simulated. Tiles, joints and wood grain stayed sharp, every thing stood in its place. Safari on the Mac gave no picture; the design answers that with the ordinary picture until the cause is found.

Pictures, times and what is measured or simulated: [risk-trial-picture.md](risk-trial-picture.md).

### What the design takes over from it
All of it stands in 02_ARCH.md, section 4.10, "Realistic picture". The three points that would be missed most easily: the scene must be unpacked; lights must find their place with the same function as walls; and the device has to show by a short test, picture read out included, that it can do it.

### Not tried in it
A real phone, a tablet, a Windows computer of the middle class, an Android phone; a room with many real product models and their pictures; mirrors and much glass; the picture all around (DC-046); a light file (PR-033); the judgement of anybody but Claude. Before the tasks of release 5 are written it runs on one real iPhone, one Android phone and one Windows computer, and the cause in Safari is looked for on a real Mac.
## Part 2: two people working live on one house (the trial of the first design)
This was the riskiest part of the whole product, and it was tried and closed the same morning; output in [risk-trial-proof.md](risk-trial-proof.md). It decides how every change is written down, sent, stored and undone (WS-047, WS-048, WS-049, WS-050, WS-052, PF-022, PF-049). Tried at Cloudflare (Worker and Durable Object, free plan) with a computer browser and an emulated phone.

**First try: fails, 27 of 32 checks.** Two people drew walls, changed, deleted and undid things on one invented house, with and without a connection. A tap on "Keep the first" before the connection was back was lost, so the question came back again and again; the values not chosen vanished from the history once a question was settled.

**Second try, after the design was changed (points 5 and 6 below): works, 43 of 43.** The same from start to end, plus three devices with random changes, breaks in the connection and a restart of the server, and a house with 48 rooms. The other person saw a change after 0.06 to 0.33 seconds, every device and the server held the same house, and every change was in the house or in the list of its author. The throwaway page used the real command code and the real floor plan rules of today's application, but not its editor screens.

### What the design has to take over from it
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

### Not tried in it
The editor screens of the application; other item types and links between items; files and pictures; more than three devices; two devices with different versions of the program; a real phone; a connection from Poland or a slow mobile network (measured from a data centre with 0.04 seconds to Cloudflare); an object that slept for days; keeping these objects in the EU; sign-in together with live work.
