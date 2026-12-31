# Proof of the trial of 31 December 2026

Two browsers (Chromium: a computer window and an emulated iPhone 13) on a throwaway page at Cloudflare. "Ala" and "Olek" are invented, so is the house: a grid of rooms of 4 x 4 m. The Worker, its objects and its data were deleted afterwards.

## First try: 27 of 32
Failed: "keep the first", "put in mine", "history keeps the accepted values", "change on a deleted wall is listed" (it was listed, between questions that should have been settled), "no page errors" (a message sent while connecting). The output below is of the second try.

## Second try: 43 of 43
Seven independent parts, each with its own house, run at the same time.

```
PASS presence: Ala sees Olek and the wall 
PASS both draw a wall at once: two walls, two ids w-76605e51,w-7678ce35
PASS same house on both devices and server: draw d6aed3b761aab547 d6aed3b761aab547 d6aed3b761aab547
PASS the other person sees a change within 2 s median 82 ms, slowest 95 ms of 30
PASS different properties of one wall: both stay, no question 
PASS same house on both devices and server: different properties cccc4f4f086674df cccc4f4f086674df cccc4f4f086674df
PASS two walls that meet moved at once: both moved, no question about the corner 
PASS same house on both devices and server: neighbours 7fad0029c603f73a 7fad0029c603f73a 7fad0029c603f73a
PASS no page errors, no state that differs from the server 
  part 1 entries 36 rows written 126 loads 2 db KB 152
9/9
PASS same property: Olek sees both values V-2-0 position: Ala was first with 8300, you wanted 7800Keep the first Put in mine
PASS until he chooses the first value counts on both 
PASS Ala is not asked 
PASS he can go on drawing meanwhile 
PASS the question survives a reload 
PASS keep the first 
PASS put in mine 
PASS same house on both devices and server: clash 8fb995c799625299 8fb995c799625299 8fb995c799625299
PASS history keeps the accepted values 
PASS history keeps the value that was not chosen (7800) 
PASS no page errors, no state that differs from the server 
  part 2 entries 4 rows written 34 loads 2 db KB 56
11/11
PASS work without connection survives a reload 
PASS change on a deleted wall is listed, not dropped Your change no longer fits: floorplan.setThickness: No wall V-2-1Drop mine Try again // Your change no longer fits: floorplan.addOpening: No wall V-2-1Drop mine Try again
PASS the change that fits went through 
PASS same house on both devices and server: offline and deleted a905843c0e16f0a a905843c0e16f0a a905843c0e16f0a
PASS deleting what the other just changed asks first H-1-1 : Ala changed it, you wanted to delete itKeep the first Put in mine
PASS no page errors, no state that differs from the server 
  part 3 entries 3 rows written 35 loads 2 db KB 56
6/6
PASS undo takes back my own last change only 
PASS undo of a value the other changed since is refused with the reason somebody changed layers core since
PASS undo of a wall that carries the other person's door is refused something stands on mine-1
PASS same house on both devices and server: undo 2adc87775321663e 2adc87775321663e 2adc87775321663e
PASS no page errors, no state that differs from the server 
  part 4 entries 7 rows written 40 loads 2 db KB 60
5/5
PASS the same change sent twice counts once 
PASS a viewer cannot change, the server refuses you can only look
PASS a removed person gets nothing more and the copy on the device is gone You no longer have access. The copy on this device was deleted.
PASS removal reaches an open connection at once 
PASS no page errors, no state that differs from the server 
  part 5 entries 2 rows written 26 loads 2 db KB 48
5/5
PASS 120 random actions on 3 devices, breaks in the connection and one server restart: every change is in the house or in a list 120 changes, 98 entries, 22 listed, server started 1x since restart
PASS all three devices and the server hold the same house f05861f4580d55ba,f05861f4580d55ba,f05861f4580d55ba
PASS no device ever differed from the server 
PASS no page errors, no state that differs from the server 
  part 6 entries 98 rows written 176 loads 1 db KB 200
4/4
PASS large house (48 rooms, 111 KB): change seen within 2 s median 175 ms, slowest 326 ms of 40
PASS same house on both devices and server: large dcee6ce3206f575b dcee6ce3206f575b dcee6ce3206f575b
PASS no page errors, no state that differs from the server 
  part 7 entries 40 rows written 168 loads 3 db KB 232
3/3
```

Part 6 was run a second time with another order of random actions, now with undo among them: 103 changes, 83 entries in the log, 24 in the lists of their authors, the same house on three devices and the server, 4 of 4.

The question as the second person saw it on the phone page of the trial (a trial page, not the design):

![The question on the phone](risk-trial-phone.png)
