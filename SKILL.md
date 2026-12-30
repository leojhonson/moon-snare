---
name: sheet-to-fight
description: "Turns a character sheet or a written character prompt into an anime style action sequence made completely from code: bodies built from math, a skeleton, cloth and hair that move by themselves, brush and pen texture that stays put, and hits you can feel. Use when someone has a character (pictures or just words) and wants a fight, a chase, a leap, a sword move or any fast action scene, or when an action scene exists but feels weak, floaty or hard to follow. Not for photoreal video, and not for copying a character somebody else owns."
license: MIT
---

# Sheet to fight

So somebody hands you a character sheet and says "make her fight". Cool. Here's the thing though. A character sheet tells you what she looks like when she's standing still, and she's not going to be standing still.

Your job is to turn a picture into somebody who can throw a kick. This is how we did it for Moon Snare, including the bits we got wrong.

## The short version

1. Read the sheet and write down numbers, not adjectives.
2. Work out what makes each person easy to spot as a black shape.
3. Build bones, then body, then clothes, then hair.
4. Make the texture stick.
5. Write the fight as a list of cause and effect.
6. Pose it, time it, hold the hit.
7. Look at it, be rude about it, fix it.

Don't jump to 5. Everyone wants to jump to 5.

## 1. Read the sheet like a tailor

A tailor doesn't write "elegant". They write 1.72.

Go through the sheet and fill this in for each person:

| Ask | Ours, for the sword dancer |
|---|---|
| How tall? | 1.72 m (and 18 cm when she's a figurine) |
| Leg bones? | thigh 43.5 cm, shin 41.5 cm |
| Arm bones? | upper 26.5 cm, lower 24.5 cm |
| How wide are the shoulders? | 30 cm between the joints |
| What's loose? | ponytail, skirt, sash ends, sleeves |
| What's stiff? | sword, boots |
| Which hand holds what? | sword in the right, left is free, and she needs it free later to catch the moon |
| What can never change? | face, ponytail, sash, sword |

If the sheet doesn't say, pick a normal human number and write it down anyway. A written down guess is fine. A guess that changes every shot isn't.

Got words and no picture? Same table. "Tall skinny guy in a long coat" turns into 1.83 m, narrow, coat to the shins, and off you go.

## 2. The black shape test

Fill each person in with solid black. Can you still tell who's who?

She's a triangle with a whip coming off the top. He's a rectangle with a round lid. Even two centimetres tall on a phone, you know which one just got kicked.

If you can't tell them apart, change something big: hair, hat, coat length, shoulders. Don't add buttons. Nobody has ever recognised anyone by their buttons.

## 3. Build them from the inside out

**Bones.** You only place hands, feet, hips and chest. Knees and elbows come from triangle math, because if you know the thigh, the shin and the distance from hip to foot, there's only one place the knee can be. You just say which way it points.

**Body.** Put rings round the bones and join them. Make the rings fatter at the calf, thinner at the ankle. Bend the elbow with a round corner, or the arm looks like a drinking straw.

**Head.** Squashed balls melted together. Skull, jaw, chin, cheeks, brow, nose. The melting part matters: hard joins look like a potato with things stuck to it. Do one head per person and never touch it again.

**Face.** Draw it flat and wrap it on. Eyes, brows, mouth. New mood means a new drawing on the same head. That's how she can shout in one shot and still be her in the next.

**Clothes and hair.** Pin them where they're attached and let them fall. Don't pose them by hand. They'll be late to everything, and being late is what makes them look real.

There's more in [guide 2](guides/02-characters-from-math.md) and [guide 4](guides/04-the-rig.md).

## 4. Make the texture stick

The brush marks belong to the jacket. When the arm moves, they go with it. If they stay still while the arm slides under them, it looks like she's walking behind a dirty window.

So measure the cloth in centimetres along the sleeve and round the sleeve, and paint using those. Not using the position on the screen. Not using the position in the room.

Two more things:

- Keep the strokes about the same width on screen, close up or far away. A pen doesn't get fatter because you leaned in.
- Let the outline wobble a tiny bit every two drawings, like a hand drew it again. Leave the inside alone. If both wobble, it looks like static.

[Guide 3](guides/03-keeping-the-texture.md) has the how.

## 5. Write the fight as "so then"

Bad fight: she kicks, **and then** he punches, **and then** she spins.

Good fight: he punches, **so** she steps inside it, **so** his arm's stuck out, **so** she can hit his wrist, **so** his hand opens.

If you can shuffle your moves around and nothing breaks, you've got a dance, not a fight.

Ours goes: he pulls the dragon back hard. She hooks her knee in it. So his own pull drags her straight at him. So the harder he pulls, the harder he gets kicked. He basically kicks himself. That's a much better kick than one where she just runs over.

Before any posing, write this for every shot:

```
Shot 20. Kick.
Wants:    she wants to end it, he's still pulling
Where:    her on the left moving right, him on the right by the door
Camera:   side on, chest height, doesn't shake
Wind up:  frame 6, knee up to her chest
Contact:  frame 12, left heel, middle of his chest, 1.31 m up
Hold:     frames 12 to 15
After:    he folds round the heel, THEN flies back. His hat goes up, not back.
So then:  he's outside, she's not
```

If you can't fill in "so then", cut the shot.

## 6. Make it hit

A hit has four parts. Skip one and it'll feel like nothing.

**Wind up.** Go the wrong way first. Knee to chest before the leg goes out. No wind up means the viewer's looking somewhere else when it lands.

**Go.** Fast. Six frames from bent to straight. Start slow and finish quick.

**Hold.** Stop everything for three frames right at contact. An eighth of a second. You'd think it looks like a bug, but it looks like it hurts.

**What it did.** The other person bends round the hit first, then travels. If they just slide back in the same pose, she kicked a cardboard cutout.

Then the small stuff that does a lot:

- **Hips first.** Hips turn, then chest, then shoulder, then hand. All together looks like a door opening.
- **Late things.** Hair, coat and sash arrive after the body stops.
- **Feet stay put.** If a foot's down, it's down. Sliding feet kill it faster than anything.
- **Bright behind dark.** A black boot on a black wall is no boot. Put something white behind it: a slash, a moon, a splash of ink.
- **Give the eye a break.** After a big one, let somebody stand still. Two seconds of nothing makes the next kick bigger.
- **Go quiet first.** Drop the music right before the big hit.

Pick your weapon:

| It feels | Do this |
|---|---|
| floaty | shorter fall, and bend the knees more on landing |
| weak | bigger wind up, hold contact for 3 frames, make the other one fold |
| messy | fewer things moving, camera side on, white behind the limb |
| stiff | turn hips and shoulders in opposite directions |
| slow | don't speed it up. Cut two drawings out of the middle |
| fake | something's not late. Usually the hair |

[Guide 5](guides/05-making-it-hit.md) has the real code for the kick.

## 7. Be rude about it

After each shot, look at it. Really open the pictures. Check these moments: first frame, wind up, contact, two frames after contact, last frame.

For each one, answer:

1. If I'd never seen the script, would I know what's happening?
2. Who's hitting who?
3. Is any arm or leg bent a way that arms and legs don't bend?
4. Is something growing out of someone's head? (We had a lamp post.)
5. Is anything hidden that I need to see?
6. Does it join up with the shot before? Same side, same hand, same direction?

Say what's wrong before you say what's good. "The best block in the film is filmed from behind her" is worth ten "looks great"s.

Fix the biggest thing, look again. Stop when all you've got left is a thing nobody would spot at full speed.

If you've got helpers, have one build and a different one check. People who made a thing can't see the thing. Same goes for agents.

## Rules that aren't up for debate

1. **One head per person** for the whole film.
2. **No borrowed people.** Make your own characters. If the sheet belongs to someone else, get a yes first.
3. **No words on screen** unless they asked for some.
4. **Nothing random.** If you need messy, use messy with a fixed seed, so frame 300 comes out the same every time you make it.
5. **Everyone keeps their side.** She's left, he's right. If they swap, show the swap.
6. **Every hit changes something.** Position, who's winning, or what's in someone's hand.
7. **Say it when it's not working.** "The rope looks like a bicycle wheel" is a useful sentence. "Finalising the dynamic tether" isn't.

## When are you done?

Watch it with the sound off. If you can follow the story, the pictures work.

Then listen with your eyes shut. If you can point at every hit, the sound works.

Then watch it properly, once, like a normal person. If you forgot to check anything because you were watching the film, you're done.
