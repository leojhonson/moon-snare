# 3. Keeping the texture

The look is ink. White paper, black ink, dry brush marks in the shadows, pen lines round the edges. Making one picture look like that is easy. Making 1,152 of them look like the same person drew them is the actual job.

## Problem one: the marks slide

If you put brush marks on the **screen**, they stay still while she moves underneath. Looks like a dirty window.

If you put them in the **room**, she walks through them. Looks like fog.

They have to be on **her**. So every bit of cloth knows two things: how far round the sleeve it is, and how far along. Both in metres. The marks are painted using those two numbers, so when the arm swings, they swing.

```
uv.x   metres across the brush strokes (round the sleeve)
uv.y   metres along them (down the sleeve)
```

Brush strokes are long and thin, so the noise gets squashed in one direction. That's this, and it's the most useful line in the project:

```
vn(uv * vec2f(1., .06) + s)
```

`vn` is a soft random blob. Multiply one direction by .06 and the blob stretches out about 16 times longer. A blob that's 16 times longer than it is wide is a brush stroke.

For hair, "along" means from the hair tie outwards. For the dragon it runs head to tail.

## Problem two: close ups

Move the camera in and the strokes get huge. But a pen doesn't get fatter because you leaned closer.

So we check how big a pixel is on the cloth and pick a stroke size to match, going up in doubles: 1, 2, 4, 8. When you're between two sizes, mix them. Her jacket has the same line weight in a wide shot and in a close up, like someone drew both with the same pen.

## Problem three: too many greys

Smooth shading looks like plastic. Ink doesn't do smooth.

So for white cloth, the light only gets to pick from four tones: nearly black, dark grey, mid grey, paper. And the brush marks push the border between them around, so the edge of a shadow is scratchy and not a clean line.

Black cloth is the other way round. It's nearly all black, with a few brushed highlights on the folds and a broken white edge so you can see him at night.

## Problem four: the outline

Pen lines go wherever something changes suddenly: how far away it is, which way it's facing, or which thing it is. A sleeve in front of a jacket is the same white, but it's a different thing, so it gets a line.

And you have to say where you **don't** want lines. Boot laces and fine hair are thinner than the pen. The first time round, the outline ate them and she had a black smudge for a boot. Those bits are now just flat white with no line at all.

## Problem five: too clean

A real hand never draws the same line twice. So the outline gets a tiny wobble, new every second drawing. The brush marks inside **don't**. We tried both wobbling and it looked like an old TV.

## What to copy

1. Paint in the cloth's own centimetres.
2. Stretch the noise until it's a stroke.
3. Same pen weight at every distance.
4. Four tones, scratchy borders.
5. Lines where things change, and nowhere on thin stuff.
6. Wobble the line, leave the paint alone.

All of it is in `engine/ink.wgsl.js`.
