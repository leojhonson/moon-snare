# Moon Snare

**A sword dancer. A thief. A dragon with the moon between its teeth.**

![She meets the thief halfway, heel first](guides/pictures/kick.jpg)

A man in a bowler hat walks into a gallery at night to steal the moon out of a painting. He has a dragon up his sleeve. There's a little porcelain figure on the table by the lilies, and she's not having it.

It's 48 seconds, 24 shots, black ink on white paper, Japanese anime style. **[Watch it here](film/moon-snare.mp4)** and put the sound on.

Nobody drew this and no image or video AI made it. Every face, sleeve, hair and tooth is worked out with math, by code you can read in this repo. The music and most of the sound effects were made with ElevenLabs.

## Who's in it

![The sword dancer from four sides](guides/pictures/dancer-turnaround.jpg)

**The sword dancer.** 18 cm of china when nobody's looking. 1.72 m of trouble when they are. White jacket, black sash, long ponytail, lace-up boots, one sword.

![The thief from four sides](guides/pictures/thief-turnaround.jpg)

**The thief.** 1.83 m, bowler, white tie, long black coat. Measures things with his left hand. Keeps a dragon in his right sleeve.

![The dragon](guides/pictures/dragon.jpg)

**The dragon.** One skull, two horns, and a body that's really 240 brush strokes hanging off one wavy line.

## How math turns into a person

![Five steps: bones, body, clothes and face, hair and skirt and sword, then the pose](guides/pictures/steps.jpg)

Left to right, that's the whole trick:

1. **Bones.** Just points and lengths. You say where the hands and feet go and the code works out the knees and elbows.
2. **Body.** Rings around the bones, joined up like a stack of bangles. The head is a pile of squashed balls melted together.
3. **Ink and face.** Black, white, a few greys, brush marks. The face is drawn on flat like a sticker, then wrapped round the head.
4. **Hair, skirt and sword.** The hair and skirt aren't posed by anyone. They hang, swing and catch up by themselves.
5. **Attitude.** Same girl, new numbers.

The long version is in [guide 2](guides/02-characters-from-math.md), and yes, it has the sums in it.

## What's in the box

| Read this | If you want to know |
|---|---|
| [PROMPT.md](PROMPT.md) | what to paste into your own AI agent to get a film like this |
| [SKILL.md](SKILL.md) | the skill: how an agent turns a character sheet into a fight |
| [1. From prompt to plan](guides/01-from-prompt-to-plan.md) | what we started with and how it grew |
| [2. Characters from math](guides/02-characters-from-math.md) | how a ball becomes a face, step by step |
| [3. Keeping the texture](guides/03-keeping-the-texture.md) | why the ink sticks to her and doesn't swim about |
| [4. The rig](guides/04-the-rig.md) | bones, knees, cloth, hair, dragon |
| [5. Making it hit](guides/05-making-it-hit.md) | the action, with the real code |
| [6. Scene by scene](guides/06-scene-by-scene.md) | all 24 shots, what happens and what we changed |
| [7. The sound](guides/07-the-sound.md) | music, clangs, silence |
| [8. The mistakes](guides/08-the-mistakes.md) | the floating lips, the noodle dragon, all of it |

## Where the code is

| Folder | What lives there |
|---|---|
| `engine/` | the math: shapes, bones, cloth and hair, flying ink, the pen and brush look |
| `cast/` | the three of them: heads, faces, hands, clothes, horns |
| `set/` | the gallery, the painting, the lilies, the door, the street |
| `shots/` | one file per shot, `s01.js` to `s24.js`. This is where the acting is |
| `film.js` | which shot plays when |
| `sound/` | which sound goes on which frame, and the mix |
| `tools/` | draw a frame, draw the character sheet, the 15 tested poses |

## Have a play

You need Node 20 or newer. Then:

```
npm install
node tools/draw.mjs 20 --frames 0,6,12,20 --sheet kick.png
```

That draws four moments from the kick and lines them up in one picture (it uses `ffmpeg` for the lining up). Now open `shots/s20.js`, move a number, and do it again. That's honestly how the whole film got made.

To draw the character sheet:

```
node tools/charsheet.mjs
```

It runs on WebGPU. On a Linux machine with no graphics card you also need a software driver (`mesa-vulkan-drivers`), and it'll work, just slower.

## Who did what

The story came from a written shooting script with 24 shots and a character sheet. Those belong to the script's owner, so they're not in here. What's in here is everything we built after reading them: the characters, the staging, the code, and our own character sheet, drawn by the code itself.

Music and sound effects: made with [ElevenLabs](https://elevenlabs.io). The raw audio files aren't in the repo, but [guide 7](guides/07-the-sound.md) says how to make your own.

Code is MIT, so take what you like.
