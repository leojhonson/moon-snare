# 2. Characters from math

People hear "made from math" and picture something scary. It's mostly circles.

![Bones, body, ink, hair and cloth, pose](pictures/steps.jpg)

## Step 1: a ball you can squash

Here's the only idea you really need. For any point in space, ask: **how far is it from the surface of the ball?** Outside is a plus number, inside is a minus number, and zero is the skin.

For a round ball that's "distance to the middle, take away the size". Squash the ball and you've got a skull, 14.9 cm wide, 17.6 cm tall and 18.6 cm front to back:

```js
let d = ell(q, [0, .034, -.014], [.0745, .088, .093]);
```

First bracket is where the middle is. Second bracket is half the width, height and depth, in metres.

## Step 2: melt the next one into it

If you just stick two balls together you get a hard crease, like a snowman. So we cheat a bit near the join and add some filler:

```js
const sm = (a, b, k) => {
  const h = clamp(.5 + .5 * (b - a) / k);
  return lerp(b, a, h) - k * h * (1 - h);
};
```

`a` and `b` are the two distances. `k` is how gooey the join is.

Try it with real numbers. You're standing 1 cm from the skull and 1 cm from the jaw, and `k` is 3 cm. Then `h` is 0.5, the blend is 1 cm, and the filler is 0.03 x 0.5 x 0.5 = 7.5 mm. So the answer isn't 1 cm any more, it's 2.5 mm. The skin came out to meet you. That's the soft bit under a cheekbone.

## Step 3: keep going till it's a face

This is her head, in order. You can read the whole thing in `cast/heads.js`, it's about 20 lines.

| Add this | and you get |
|---|---|
| squashed ball | skull |
| flatter ball in front | somewhere to put a face |
| a tapered stick down each side | jaw line |
| tiny ball | chin |
| ball behind the mouth | muzzle. **Do not skip this one** |
| ball each side | cheeks |
| a stick over the eyes | brow |
| **take away** a ball each side | eye hollows |
| thin stick, tiny ball | nose |
| two flat little balls | lips |

Only half of it is written down. The code flips left to right, so both sides match.

Now make the jaw wider, the chin bigger and the brow heavier, and the same recipe gives you him. Same function, about a dozen different numbers. Two people, one page of code.

## Step 4: find the skin

Right now it's just a rule, there's nothing to look at. So we fill a box with a grid of points 3.6 mm apart and ask each one "inside or outside?". Anywhere the answer flips between neighbours, the skin goes through there. Put a dot in each of those spots, join the dots, done.

Then we nudge each dot onto the skin properly, twice, because the first guess is a bit off and you can see it on a nose.

## Step 5: a face you draw, not build

![Six faces on two heads](pictures/faces.jpg)

Eyes, brows and mouths are **drawn flat**, with strokes, like you would on paper. Then the drawing wraps round the head like a sticker.

It's drawn on a sheet 16 cm wide and 22 cm tall, and the strokes are in real sizes. Her eyelid line is about 3 mm thick and gets thinner towards the end. Her iris has 26 little spokes in it, every third one darker. There are 7 lashes on top and 5 underneath. You won't count them, but you'd miss them.

There are 10 faces: calm, blazing eyes, shut, shouting, his normal face, gritted teeth, side eye, hurt, soft and shocked. New feeling, new sticker. The skull never changes. That's why she's the same person in every shot.

## Step 6: arms, legs, clothes

A sleeve is a stack of rings along a line. Give each ring a size:

```js
curve([[0,.102],[.12,.098],[.35,.080],[.55,.066],[.80,.056],[1,.050]], t)
```

That's her thigh and shin. 10.2 cm at the top of the leg, 6.6 at the knee, 5 at the ankle. Add a small bump for the kneecap and a few slow waves so the trousers aren't plastic pipes.

The torso is the same thing with 11 rings that are wider than they are deep.

The boots have laces. Zigzag, up the front, thin little tubes. They took ages and they're on screen for about a second.

## Step 7: the sword

A long thin sliver with a 3 cm sag. That's the curve. A round guard with 8 little bars in it, and a grip with a wavy outline so it looks wrapped. It starts 9.8 cm in front of her hand and finishes at 80 cm.

## Step 8: the dragon

The head is the same trick as the people, just meaner. A long snout, a jaw on a hinge, 5.8 to 6.4 cm for the big fangs, and hollows for the eyes. The horns are six points each with a smooth line through them.

The body isn't a snake with scales. It's a tube you hardly ever see, with 240 brush strokes growing off it and trailing backwards. 105 more make the mane. When it flies, they stream. When it's angry, they spread out. That's the whole reason it looks like ink and not like a sausage.

## Do it yourself

```
node tools/charsheet.mjs faces
```

Then open `cast/heads.js`, find the line that says `// chin`, make a number bigger, and run it again. You'll get the idea in about a minute.
