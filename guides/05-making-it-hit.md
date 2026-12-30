# 5. Making it hit

This is the good bit. Here's the kick from shot 20, for real, and then the tricks we used everywhere else.

![The kick](pictures/kick-strip.jpg)

## The kick, frame by frame

A move is a list. Frame number, what changes, and how it gets there.

```js
const D = track([
  // flying in, knee coming up
  [0,  { o: [-.02, .36, .2] }, 'lin'],
  // knee tucked to the chest. This is the wind up
  [6,  { o: [.56, .36, .2], hipR: [2, -56, -4], spine: [6, 34, 0],
         aL: [.20, 1.02, .10], tL: [-10, -30] }, 'lin'],
  // CONTACT. Hips open, leg straight, heel first
  [12, { o: [1.02, .30, .2], hipR: [-52, -58, 0], spine: [4, 26, 0],
         aL: [.0, 1.03, 1.05], tL: [-20, -80] }, 'in'],
  // HOLD. Three frames, and she only drifts 1.5 cm
  [15, { o: [1.035, .30, .2] }, 'lin'],
  // leg folds back in
  [20, { o: [1.20, .22, .2], hipR: [-6, -46, 0], aL: [.14, .82, .34] }, 'io'],
  // down, one knee
  [33, { o: [1.32, 0, .2], hip: [0, .56, -.04] }, 'out'],
]);
```

(Trimmed a bit so you can read it. The full one's in `shots/s20.js`.)

Look at `aL`, that's her left ankle. On frame 6 it's 10 cm in front of her. On frame 12 it's 1.05 m in front of her. That's 95 cm in a quarter of a second, and the `'in'` means it starts slow and ends fast, so most of that trip happens in the last two drawings.

Now look at `hipR`. The first number goes from 2 to -52. She's leaning right back as the leg goes out. Try kicking a door without leaning back. Don't, actually.

## And him

```js
[11.6, { hip: [0, .80, -.14] }, 'lin'],                    // still pulling, no idea
[12,   { hip: [0, .88, -.36], spine: [34, 4, 0],
         neck: [-52, 26, 0], face: 7 }, 'lin'],            // folded in half
[15,   { spine: [38, 4, 0] }, 'lin'],                      // still folded. The hold
[19,   { o: [R0 + .44, .20, .2], spine: [-10, 0, 0] }, 'out'], // NOW he flies
```

He goes from "pulling" to "folded in half" in less than half a frame. No in between. If you ease into being kicked, it looks like you agreed to it.

And he bends **round** her heel before he goes anywhere. Fold, hold, fly. Always in that order.

## The three frame hold

At 24 drawings a second, one frame is 0.04 of a second. You can't see that. Three is 0.125, and you can. During the hold:

- both bodies stop
- the ink star behind the heel keeps growing
- his hat keeps going up
- the music's gone and there's only the thud

So it's not a freeze. Two things stop and everything else carries on, and that's why your brain reads it as force.

We hold for three on the kick. The knee on the blade and the palm strike get their own holds too.

## You can only hit what people can see

Her kicking leg is in black trousers, in front of a dark wall. First version: invisible leg. Great pose, wasted.

So there's a white brush stroke behind it. It follows her knee and foot, remembers the last six spots they were in, and paints between them:

```js
trail.push([kneeL, footL]);
if (trail.length > 6) trail.shift();
fx.slash(trail.slice(-5), f - 12, { life: 6, inner: 0, ink: 1.3 });
```

Six frames and it's gone. It's how she kicked, drawn as one lick of paint.

Same rule everywhere: the black glove gets hit in front of the white moon. The white dragon goes over the black wall. He runs away under a street lamp.

## Flying ink

Every splash is worked out from its age. Give it "this happened 4 frames ago" and it tells you where every drop is. No drop remembers anything.

```js
fx.splash(point, direction, f - 16, { n: 46 });
```

The nice part is that you can draw frame 400 on its own and it's exactly right, without playing the 399 before it.

There's a small set and it covered the whole film: burst, splash, sparks, slash, bolt, ring, speed lines, skid and swirl. They're in `engine/fx.js`.

## Running up a dragon

Shot 14. She runs left while the dragon's back slides right underneath her. Two things going opposite ways, so it feels twice as fast as it is.

What makes it work is that the dragon **gives**. Every time a boot lands, its back sinks 17 cm under the foot and springs up again:

```js
.17 * Math.sin(Math.PI * howFarThroughTheStep) ** .8
```

Without the sag she was jogging in the air slightly above it. With it, she weighs something.

## Slow, then quick

Quiet moments get a new drawing every two frames. Fights get one every frame. You don't notice it, you just feel that something's started.

The camera's the same. It drifts in the gallery. In the fight it picks a spot and holds still, because if the camera's moving and the people are moving, nobody can tell what hit what. On the biggest hit in the film there's no camera shake at all. We tried some. It hid the kick.

## Checklist before you call it a hit

- [ ] Does it go the wrong way first?
- [ ] Is it fast at the end and not the start?
- [ ] Does contact hold for at least three frames?
- [ ] Does the other person fold before they fly?
- [ ] Can I see the thing that's hitting?
- [ ] Is something still moving during the hold?
- [ ] Is the story different afterwards?
