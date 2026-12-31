# Proof of the trial of the realistic picture, 31 December 2026

Pictures: [risk-trial-picture.jpg](risk-trial-picture.jpg). A living room with kitchen of 6.0 × 4.4 m, invented, with 51 things in it, given to the real 3D scene code of today's application (`composer.ts`, unchanged), then to three-gpu-pathtracer 0.0.23 with three.js 0.170 and three-mesh-bvh 0.7.8. One "round" sends one ray of light through each point of the picture. The throwaway page is deleted.

## Which figures are measured, and on what
| Device | Kind of figure |
|---|---|
| Chrome and Safari, 1,280 × 720, on a Mac with an Apple M1 (GitHub's test computer) | **Measured** on a real graphics chip. The M1 is of 2020; the computer is a virtual one that shares the chip, with 3 cores and 7 GB, so a Mac of its own should not be slower |
| iPhone 16 Pro in Apple's simulator on the same Mac | **Simulated.** The browser engine is the iPhone's, with its limits; the graphics chip is the Mac's. It shows that it runs, not how fast a phone is |
| Chrome on a computer without a graphics chip | **Simulated** by the processor; used for finding faults, no times taken from it |
| A real phone, a tablet, a Windows computer of the middle class | **Not measured.** No such device could be reached from here |

## Times
| | Round | 16 rounds | 32 rounds | 64 rounds | 128 rounds | Smoothing |
|---|---|---|---|---|---|---|
| Mac M1, Chrome, day | 0.58 s | 10 s | 19 s | 37 s | 74 s | 0.25 s |
| Mac M1, Chrome, day, repeated in the third run | 0.99 s | | 32 s | | | 2.4 s, in strips |
| Mac M1, Chrome, evening with three lamps | 0.51 s | 9 s | 17 s | 33 s | 65 s | 0.22 s |
| Mac M1, Chrome, day, with 500,000 triangles more | 0.80 s | | 25 s | | | 0.4 s |
| iPhone engine (simulated), day | 1.1 s | 19 s | 36 s | 70 s | | 1.3 s |
| iPhone engine (simulated), day, third run | 1.2 s | | 38 s | | | 4.5 s, in strips |
| Mac M1, Safari | 0.8 to 1.2 s | | **no picture** | | | |
| iPhone engine (simulated), evening | 1.0 s | | 34 s | 65 s | | 1.1 s |

Before the first round: unpacking the scene 6 to 150 ms (3.4 s in the simulator the first time), preparing the library 2 to 5 s the first time and below 1 s after that, sorting the triangles 10 to 170 ms, 1.9 s with 500,000 more.

## How good it is
Difference from a picture with 768 rounds, smoothed in the same way for the smoothed ones (average difference of a point, 0 to 255; 480 × 270; by day):

| Rounds | 16 | 32 | 64 | 128 | 256 |
|---|---|---|---|---|---|
| As the library gives it | 38 | 27 | 18 | 12 | 8 |
| With our smoothing | 12 | 9.5 | 6.5 | 4.4 | 2.9 |

So 16 smoothed rounds equal 128 plain ones. Claude looked at the pictures: 32 rounds are good to look at, with faint clouds on the big white wall; at 128 these are gone. Tiles, joints, wood grain and handles stay sharp. The view through the window glass keeps some grain. No person other than Claude has judged them.

## What went wrong on the way
1. **Packed scene:** the library stopped with an error in the browser. With the scene unpacked every thing stood in its place, 0 mm off.
2. **First run on the Mac:** all three browsers did the rounds, but the day picture was still grainy after 2,048 rounds and nearly five minutes. The cause was a mistake in the trial: the lamps and the window light stood on the wrong side of the wall, because the scene counts one direction the other way round. The picture looked plausible all the same.
3. **Second run:** lights corrected, own smoothing added; Chrome and the iPhone engine gave the times above. Safari on the Mac gave up the graphics part after the smoothing. The sky in the window was dark in the iPhone engine, because it cannot smooth full-precision pictures.
4. **Third run:** smoothing in strips with pauses, sky in half precision. The sky in the iPhone engine is right now. **Safari on the Mac still gives no picture:** it does the rounds, but the picture read out of it was empty in all three runs, twice with the graphics part given up. The same engine in the iPhone simulator, on the same Mac, works each time. The cause is not found; it may be the virtual Mac. The two Chrome times differ because the test computer is shared.

So: it works in Chrome on a Mac and in the iPhone engine. It is open for Safari on a Mac, and the design has to notice an empty picture and give the ordinary one.
