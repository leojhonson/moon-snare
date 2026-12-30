# The prompt

Paste this into an AI agent that can write and run code. Fill in the bits in `[square brackets]`. Give it your character sheet as pictures if you've got one, or just describe people in words, both work.

Under the prompt there's a bit about why it's worded like this, because the first version wasn't.

---

```
Make me a short anime action film, and make all of it with code.

THE STORY
[Two or three lines. Who wants what, who stops them, how it ends.]

THE PEOPLE
[For each one:]
- name and height in metres
- the outline: what would you recognise if they were a solid black shape?
- hair, clothes, shoes, and what they carry in which hand
- the one thing that must never change from shot to shot
- how they move: [quick and low / heavy / like a cat / like someone late for a train]

THE LOOK
Black ink on white paper, Japanese anime style. A few greys and no colours.
Dry brush marks inside the shapes, pen lines round the edges.

HOW TO MAKE THE PEOPLE
- Build them from math. No image generators, no video generators, no downloaded models.
- Start with bones, then the body, then clothes, then hair. Show me each one from four
  sides before you put them in a scene.
- The head is one shape for the whole film. Change the face drawing, never the skull.
- The brush marks have to stick to the clothes when they move. They must not slide
  about or flicker.
- Hair and cloth move by themselves and arrive late.

THE FIGHT
- Write the shots as a list first: what happens, where everyone stands, where the camera
  is, and on which frame the hit lands.
- 24 drawings a second. Quiet moments get a new drawing every second frame. Hits get a new
  drawing every single frame.
- Every hit has four parts: wind up, go, hold, and what it did to the other person.
- Hold the moment of contact for three frames. One frame isn't enough to see.
- Every hit has to push the story on. If you can cut it and nothing changes, cut it.
- I should be able to read each pose from the black outline alone.
- Keep each person on their own side of the picture unless they cross where I can see it.

THE SOUND
- Fast music with Japanese drums and strings. It gets out of the way for the big hits.
- Go quiet just before the biggest one.

NOT ALLOWED
- No title, no tagline, no captions, no words on screen.
- Nobody else's characters.

HOW TO WORK
- You can change angles, order and timing if it makes a better film.
- Look at every shot with your own eyes. For each one, tell me what's wrong with it before
  you tell me what's good, then fix it.
- Don't show me the broken ones. Show me the film.
```

---

## Why it's worded like that

Our first version was basically "follow the script, make it anime, make the fights good". That gets you something that's technically a fight. These are the lines we wish we'd had on day one.

**"What would you recognise if they were a solid black shape?"** The film is black and white. If two people have the same outline, you've got one person twice. The bowler and the ponytail do most of the work.

**"The one thing that must never change."** For her it's the ponytail, sash and sword. For him it's the hat and the white tie. Say it once, up top, and every shot gets checked against it.

**"The head is one shape for the whole film."** This one line gets rid of the biggest problem with AI video, which is that the person in shot 9 is the cousin of the person in shot 3.

**"Hold the moment of contact for three frames."** We had a punch that landed for one frame. It looked great paused. Playing, you'd never know it happened.

**"Tell me what's wrong before you tell me what's good."** Ask an agent "is this good?" and it says yes. Ask "what's wrong with it?" and it says the dragon looks like noodles. The second one's useful.

**"No words on screen."** An early plan for this film had a title at the start. It got thrown out, and the film's better for it. The painting and the footsteps tell you everything.

## Smaller prompts for when you're stuck

**The pose looks weak**
```
Draw this pose as a solid black shape on white. Can you tell what's happening?
If not, move the hands and the sword away from the body, turn the hips one way and
the shoulders the other, and try again.
```

**The hit doesn't feel like anything**
```
Show me the six frames before and six after contact, side by side.
Is there a wind up? Does the contact hold for three frames? Does the other person
fold round the hit, or just slide backwards like furniture?
```

**It looks like a computer made it**
```
List five things here that are too clean. Hair all the same length? Cloth moving at
the same time as the body? Everything lit the same? Fix the worst two.
```
