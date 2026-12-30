# 4. The rig

A rig is just the answer to "if I move her hand, what else moves?"

## You place the ends, math does the middle

You never set a knee. You say where the hip is and where the foot is. The knee has to be somewhere that's one thigh away from the hip and one shin away from the foot, and that's a triangle, so there's a school sum for it.

```
x = (thigh² + L² - shin²) / (2 x L)       how far down the line the knee sits
y = square root of (thigh² - x²)          how far it pokes out
```

`L` is hip to ankle. Her thigh is 0.435 and her shin is 0.415. Say she crouches so the ankle's 0.75 from the hip:

- x = (0.189 + 0.5625 - 0.172) / 1.5 = 0.386
- y = root of (0.189 - 0.149) = 0.20

So the knee is 39 cm down and 20 cm out. Out which way? You say. `kL: [.25, .2, 1]` means "left knee mostly forwards, a bit out". Same sum for elbows.

If you ask for a foot that's too far away, the leg goes straight and stops. It never stretches.

## A pose is a short list

This is her guard:

```js
guard: {
  hip:   [0, .8, -.02],        // hips 80 cm up, so the knees are bent
  hipR:  [6, -28, 0],          // hips turned right
  spine: [6, 14, 0],           // chest turned back left
  neck:  [-6, 18, 0],          // eyes on him
  aL:    [.1, .075, .36],      // left foot forward
  aR:    [-.13, .075, -.36],   // right foot back
  hR:    [-.04, 1.04, .4],     // right hand
  sw:    [.02, .62, .78],      // where the blade points
  two:   1                     // left hand finds the grip by itself
}
```

Hips go one way, chest goes the other. That twist is the difference between someone ready to swing and someone waiting for a bus.

We made 15 of these, 7 for her and 8 for him, and checked every one from the front before using it anywhere. They're in [tools/poses.md](../tools/poses.md). The whole fight is built from those 15 with changes.

## Hands that stay on things

When she plants a palm on the floor or a thief grabs a hat, the hand has to stick to a spot in the **room** while the body moves. So each hand has a second target, in room numbers, and a dial from 0 to 1 for how much to listen to it. Turn it up as the hand lands and down as it leaves.

Feet work the same way, but simpler: if she slides forward 10 cm, the planted foot goes back 10 cm.

## Hair

Seven strands do the real moving. Each one is a chain of 15 points. The first two are glued to her head and the rest have to keep up.

Every point remembers where it was a moment ago. Where it is, minus where it was, is how fast it's going. Keep going that way, add gravity, add wind, then pull it back so it's still the right distance from its neighbour. Do that 6 times per drawing.

That's it. That's hair. The whip at the end when she stops isn't animated, it's just the last point finding out late.

The other 58 locks and 84 fine hairs don't do any thinking, they follow the seven. When all of them did their own thing, the ponytail exploded.

## Skirt and coat

Same idea on a grid. Her skirt is 26 points across and 14 down, pinned at the sash. Each point's tied to its neighbours, sideways, down and across the corners. Then we stop it going through her legs by pushing any point that ends up inside a leg back out.

When she cuts from one shot to the next, the cloth gets 14 pretend frames to settle before we look at it. Otherwise it drops into place on camera like a tablecloth.

## The dragon

You give it a handful of points, usually six to ten. The first one's his cuff, the last one's its head, and a smooth line runs through the lot. That line is the spine.

Then a wave rolls along it, small at the cuff and bigger further out:

```js
sideways = amp * sin(waves * howFarAlong - rate * time)
```

The wave travels, so the body never just hangs there. After that, the 240 brush strokes each grab a spot on the spine and trail away from the head. When the head whips round, the spine turns first and the strokes swing in after it.

So for a whole shot of dragon you move about six points and one jaw. The rest is on it.

## Coming alive

The figurine and the woman are the **same rig**. At 18 cm she's got a shine on her and thin cracks, and nothing moves. In the air she gets scaled up to 1.72 m inside a white flash, the shine's turned off, and the hair and cloth get turned on. When she lands, the ponytail's still up there.
