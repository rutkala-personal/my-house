# Two-person trial before backlog approval (2026-12-29)

Asked for by the design (Undo). Run on the floor plan item with the demonstration plan, in a throwaway test.

| Question | Result |
| --- | --- |
| Do two people's new elements keep their own ids? | **No.** Both new walls got `P2`. Replayed after the other, the second became `P3`, and its author's later "delete `P2`" deleted the other person's wall. |
| Does today's undo (recorded patches) survive the other person's change? | **No.** Undoing the first wall also removed the second, because a patch replaces the whole list. |
| Do the floor plan rules run without a browser? | **Yes**, they load and run in plain Node. **But** the bundle (525 KB) pulls in React and the screen kit through the shared `sdk` barrel. |
| Does the largest real house fit the 2 MB row limit? | **Yes.** The largest of four real project files is 164 KB as a whole. |

Not tried: the other item types, a real Worker, and D1 itself.

What follows:
- Undo as a new command (already in the design) is confirmed as needed.
- New element ids must travel inside the command, so that a replay creates the same id, and must not be a shared counter. Added to the design.
- Splitting the rules from the screen kit is work for the release with shared accounts. Nothing in release 1a depends on any of this.
