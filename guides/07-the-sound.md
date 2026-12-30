# 7. The sound

Everything lines up because the sound reads from the same frame numbers as the picture. If the kick's on frame 12 of shot 20, so is the boom.

## The music

Made with ElevenLabs Music. We asked for an instrumental in the style of a Japanese sword fight anime: big taiko drums, shamisen and strings, fast, about 48 seconds, starting nearly silent and going off at 12 seconds when the fight does.

We made two versions and kept the second, because the quiet and loud bits fell in better places.

Then we rode the volume. The loud and quiet spots are just a list of times:

```python
MUSIC = [(0,-13), (4,-11), (7.4,-9), (8.0,-5), ... (12,0), ... (36.9,1), (37.25,-7), (38.1,0), ...]
```

At 36.9 seconds it's at its loudest. At 37.25 it drops, because that's when her heel lands. You hear the kick because the drums got out of the way.

## The effects

20 short sounds, also from ElevenLabs. One clear thing each:

> boom, chime, china, clang, crackle, hinge, hiss, ink, leap, roar, runaway, scrape, slap, slide, step, stomp, swish, tear, thunder, twang

The trick is asking for **one** thing. "Katana blocking a heavy hit, one strike, no music" gives you something you can use. "Epic sword fight" gives you mush.

And you don't need 200 of them. The one `step` is every footstep in the film, a bit higher or lower each time. The `boom` at 0.45 volume is a landing, and at 1.25 it's the kick.

## The ones made from math

Some sounds are sums as well:

- **thump**: a low note that falls from about 120 to 30. That's the bit you feel in your chest.
- **riser**: hiss that climbs before a hit
- **breath**: soft noise with a shape on it, so she's alive between fights
- **tone**: a bell, for the moon

## Placing a sound

```python
put('boom', 20, 12, 1.25, .1, verb=.35)
#    what  shot frame loud  left/right  echo
```

That line is the kick. About 130 of those make the film. They're all in `sound/cues.py`.

One thing that caught us out: sound files have a bit of silence at the start. So every hit was a hair late, and it felt soft, and we blamed the animation for ages. Now each sound gets trimmed to where it actually begins.

## Making your own

The audio files aren't in this repo, since the point is that you can make your own. Put 20 short files with those names in `sound/fx/` and your music at `sound/music/b.mp3`, then:

```
python3 sound/mix.py
```

You'll need `numpy`, `scipy` and `ffmpeg`.
