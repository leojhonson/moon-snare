# 1. From prompt to plan

## What we got

Two things. A written shooting script with 24 shots, and a character sheet with two people and a dragon on it. Neither is in this repo, because they aren't ours to hand out. Everything here is what we made after reading them.

And a request, which went more or less like this: follow the script, make the action better, make it proper Japanese anime, make the characters from math, no AI pictures, and don't show me every little step.

Good brief, actually. It says what to keep, what to improve and what not to do.

## Turning a sheet into numbers

A drawing of a woman with a sword is lovely, but code can't do anything with lovely. So the first job was going through the sheet and turning everything into either a number or a rule.

| The sheet shows | We wrote down |
|---|---|
| a porcelain figurine that comes alive | two sizes, 18 cm and 1.72 m, exactly the same shape |
| long ponytail | 7 strands doing the thinking, 58 locks and 84 fine hairs following them |
| skirt with an open front | one long sheet round the back, two short flaps in front |
| bowler, white tie, long coat | those three have to show in every shot he's in |
| a dragon coming out of a sleeve | it always joins up with his **right** cuff, no matter what |
| black and white ink | two paints and a few greys. If something needs a new grey, it needs a better shape |

That right cuff rule sounds small. It saved about six shots, because any time we weren't sure where the dragon's body should go, the answer was "back to his cuff".

## Turning a script into a floor plan

Before any animation we drew the room as numbers. The painting is on the back wall. The lilies are on the left. The street door is on the right. She fights from the left, he fights from the right, and the camera stays on one side of them.

Then we made a table of who stands where at the start and end of each shot. It's here: [who stands where](who-stands-where.md). If she finishes one shot at -1.9 m and starts the next one at -1.9 m, the cut works and nobody notices it. When we skipped that, people teleported.

## What we changed from the script

We were allowed to, so we did.

- **Shape.** The script was wider than a normal video. We went 16:9, because it's going on X and people hold phones.
- **Cameras.** About half the camera positions moved once we saw them. A script can't tell you a boot is in front of a black wall. You have to look.
- **The hits.** Contact is held longer than you'd write on paper, three frames for the big one.
- **The rope kick.** On paper she hooks a loop with her knee. In the film it's the real dragon body that wraps her knee, because the simple loop looked like a bicycle wheel.
- **No title.** An early version of the plan had a title and a tagline on screen. Both went. The tagline lives in the README now and it's happier there.

## How the prompt changed

Version one was one sentence: follow the script, make it anime.

Then every time something came out bad, we asked "what would the prompt have needed to say for this not to happen?" and added that. Floating lips turned into "one skull for the whole film, only the face drawing changes". A punch nobody could see turned into "hold contact for three frames". A dragon made of noodles turned into "read every pose as a black shape first".

That's what [PROMPT.md](../PROMPT.md) is. It's a list of our mistakes, written politely.
