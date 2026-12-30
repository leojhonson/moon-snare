# How the pieces fit (working notes for builders)
World: metres, Y up, x west→east, z north→south (cameras sit south, +z, and look north). See set/plan.js for the room.
A frame is `{list, cam:{eye,at,up,fov}, light:{dir|pos,at,size|fov,rim,rimK,k,shadow}, moon 0..1, ripple, amb, speed:[type,amount,x|angle,y], reflect, invert, lineW}`.
`fov` is vertical radians: `fovOf(mm)` in shots/kit.js. `list` holds draws `{g:Geo, m:mat4, id, glaze, tone, line, flash, seed, noShadow, noReflect}`. Unique `id` per object splits outlines (dancer 10-19, thief 20-29, dragon 30-39, fx 60-69, set 100+).
Geo (engine/geo.js): Static geometry is built once and kept; dynamic Geo: `clear()` then refill each frame. uv in metres: u across the brush strokes, v along them. `ext` per material, see engine/ink.wgsl.js.
Actors: `new Dancer({wind})`, `actor.pose(P,t,dt)` in time order, then `actor.draws({eye,m,glaze,flash})`. Poses: engine/rig.js (`track`, REST). Actor faces +Z, +X is its left; yaw 90 = faces east, -90 = west, 180 = north.
Nothing may be random between runs: use rng(seed), n1, h1. No Math.random, no Date.
Look: ink-black night, paper-white shapes, few greys. Thin things need mat 0 (flat, no pen line). Black things get white rim lines on their own.
