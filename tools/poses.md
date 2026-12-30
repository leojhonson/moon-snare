# Tested poses
Spread them into a key: `track([[0,{...D.guard,o:[-1,0,0],yaw:90}],[8,{...D.run,o:[0,0,0]},'in'],...])`. They live in tools/testposes.mjs as `D` (dancer) and `H` (thief), so you can import them.

How to read one (actor space, metres and degrees):
- o = floor point under the actor, yaw = facing (0 south, 90 east, 180 north, -90 west). +Z is forward, +X is the actor's LEFT, so right-hand x values are negative.
- hip = pelvis height and shift. hipR / spine / neck = [lean forward +, turn to own left +, tilt]. Counter-turn hips and spine for power.
- aL aR ankles (.075 dancer, .08 thief = standing on the floor), tL tR = [toe turn, toe pitch: + points toes down, - lifts them], kL kR knee direction.
- hL hR wrists, eL eR elbow direction, fL fR finger direction, nL nR palm direction, gL gR grip 0..1 (or five values, index to little then thumb), sL sR finger spread.
- wL wR + wLw wRw = pull a wrist to a WORLD point (contacts). look + lookW = aim the face at a WORLD point.
- sw = blade direction with swW:1. two:1 puts the left hand on the hilt by itself.
- flip = [somersault, cartwheel] turns the whole actor about a point .95 m up. Cartwheel over the left hand is negative.
- face: calm 0, blaze 1, shut 2, shout 3, thief 4, grit 5, side-eye 6, hurt 7, soft 8, shock 9.
- Arm reach is about .51 (dancer) and .565 (thief) from the shoulder. Further targets give a locked straight arm.
- Moving feet: change o and keep the planted foot still by moving its ankle the opposite way.

## Dancer (D)
- **stand**: calm, blade low
  `{hip:[0,0.93,0],swW:1,sw:[-0.25,-0.75,0.6],hR:[-0.3,0.92,0.1],hL:[0.27,0.9,0.05]}`
- **guard**: two-handed guard, side on. Raise hR and tilt sw for high guard
  `{hip:[0,0.8,-0.02],hipR:[6,-28,0],spine:[6,14,0],neck:[-6,18,0],aL:[0.1,0.075,0.36],aR:[-0.13,0.075,-0.36],tL:[6,0],tR:[-48,0],kL:[0.15,0,1],kR:[-0.7,0,0.8],two:1,hR:[-0.04,1.04,0.4],sw:[0.02,0.62,0.78],swW:1,eR:[-0.8,-0.6,-0.4],eL:[0.8,-0.7,-0.2]}`
- **lunge**: deep crouch landing, fingers on the floor (shot 5)
  `{hip:[0,0.5,-0.06],hipR:[44,10,0],spine:[14,-6,0],neck:[-44,0,0],aL:[0.13,0.075,0.36],aR:[-0.16,0.1,-0.66],tL:[5,0],tR:[-24,38],kL:[0.25,0.2,1],kR:[-0.25,-0.25,1],hL:[0.14,0.06,0.66],fL:[0.1,-0.35,1],nL:[0,-1,-0.15],gL:0.04,sL:0.45,hR:[-0.42,0.78,-0.42],swW:1,sw:[-0.2,-0.38,-0.9],eR:[-0.7,0.6,-0.3]}`
- **cartwheel**: upside down on the left palm. Animate flip [0,0] -> [0,-360], keep hL on the floor with wL
  `{o:[0,0,0],flip:[0,-168],hip:[0,0.9,0],hipR:[0,0,0],aL:[0.52,0.28,0.1],aR:[-0.6,0.42,-0.12],tL:[30,55],tR:[-30,55],kL:[0.6,0.2,1],kR:[-0.6,0.2,1],hL:[0.2,1.92,0.02],fL:[0.5,0.75,0.2],nL:[-0.1,1,0],gL:0.05,sL:0.5,hR:[-0.62,1.55,0.12],swW:1,sw:[-0.95,0.12,0.2],neck:[-25,20,0]}`
- **kick**: flying heel kick with the left leg (shot 20). o.y lifts the whole body
  `{o:[0,0.12,0],hip:[0,0.98,0],hipR:[-22,-62,0],spine:[2,34,0],neck:[8,26,0],aL:[0.02,1.13,0.9],tL:[-20,-72],kL:[0.5,0.8,0.2],aR:[-0.12,0.66,-0.12],tR:[-40,60],kR:[-0.55,-0.2,1],hL:[0.22,1.36,0.42],gL:0.7,hR:[-0.4,1.1,-0.46],swW:1,sw:[-0.25,-0.05,-0.95],eR:[-0.6,0.5,-0.4]}`
- **run**: full stride, blade trailing
  `{hip:[0,0.84,0.02],hipR:[24,-10,0],spine:[10,16,0],neck:[-24,0,0],aL:[0.07,0.36,0.52],tL:[0,-10],aR:[-0.08,0.22,-0.58],tR:[0,65],hL:[0.22,1.02,-0.34],eL:[0.6,0.2,-1],gL:0.6,hR:[-0.34,1.02,0.1],swW:1,sw:[-0.45,0.1,-0.88],eR:[-0.8,0.1,-0.7]}`
- **palm**: left palm strike
  `{hip:[0,0.76,0.06],hipR:[14,30,0],spine:[10,22,0],neck:[-12,-40,0],aL:[0.1,0.075,0.4],aR:[-0.16,0.075,-0.34],tR:[-50,0],kR:[-0.7,0,0.8],hL:[0.02,1.26,0.66],fL:[0,0.75,0.65],nL:[0,-0.2,1],gL:0.08,sL:0.15,hR:[-0.42,0.8,-0.18],swW:1,sw:[-0.35,-0.55,-0.75]}`

## Thief (H)
- **stand**: standing
  `{hip:[0,0.965,0],hL:[0.3,0.88,0.06],hR:[-0.3,0.88,0.06],face:4}`
- **measure**: left hand spread over the moon
  `{hip:[0,0.965,0],hL:[0.16,1.72,0.5],fL:[0.1,0.95,0.25],nL:[0,0.1,1],gL:0.04,sL:0.55,eL:[0.9,-0.5,-0.2],hR:[-0.3,0.88,0.06],neck:[-14,0,0]}`
- **punch**: right arm cast, dragon leaves this cuff
  `{hip:[0,0.84,0.05],hipR:[14,26,0],spine:[10,20,0],neck:[-14,-42,0],aL:[0.13,0.08,0.44],aR:[-0.14,0.08,-0.5],tR:[-40,20],kR:[-0.5,0,0.9],hR:[-0.06,1.42,0.86],eR:[-0.8,-0.5,0],gR:0.95,hL:[0.34,1.05,-0.22],eL:[0.7,0.2,-1],gL:0.7,face:5}`
- **haul**: digging in and pulling back with the right fist
  `{hip:[0,0.8,-0.14],hipR:[-16,-24,0],spine:[-6,-16,0],neck:[14,36,0],aL:[0.14,0.08,0.46],aR:[-0.16,0.08,-0.34],tL:[8,-12],kR:[-0.6,0,0.8],hR:[-0.2,1.24,0.3],eR:[-1,0.1,-0.6],gR:1,hL:[0.42,0.96,-0.26],gL:0.25,sL:0.4,face:5}`
- **knee**: flying left knee
  `{o:[0,0.42,0],hip:[0,0.95,0],hipR:[12,-14,0],spine:[12,6,0],neck:[-10,0,0],aL:[0.07,0.52,0.16],kL:[0.1,1,1],tL:[0,55],aR:[-0.1,0.16,-0.36],tR:[0,60],hL:[0.4,1.42,-0.2],gL:0.3,hR:[-0.38,1.3,0.12],gR:0.8,face:5}`
- **sit**: on his coat on the street
  `{o:[0,0,0],hip:[0,0.15,0],hipR:[-30,0,0],spine:[10,0,0],neck:[14,30,0],aL:[0.14,0.085,0.7],kL:[0.12,1,0.3],tL:[14,-8],aR:[-0.13,0.1,0.88],kR:[-0.15,1,0.2],tR:[-20,-28],hL:[0.34,0.05,-0.36],nL:[0,-1,0],fL:[0.4,-0.05,-0.8],gL:0.05,sL:0.4,hR:[-0.36,0.05,-0.32],nR:[0,-1,0],fR:[-0.4,-0.05,-0.8],gR:0.05,sR:0.4,eL:[0.3,0.4,-1],eR:[-0.3,0.4,-1],face:9}`
- **flight**: flying backwards after the kick
  `{o:[0,0.45,0],hip:[0,0.95,0],hipR:[-62,0,0],spine:[24,0,0],neck:[26,0,0],aL:[0.12,0.78,0.72],aR:[-0.14,0.56,0.62],tL:[10,20],tR:[-10,35],kL:[0.1,1,0.2],kR:[-0.1,1,0.1],hL:[0.42,1.42,0.46],hR:[-0.44,1.3,0.4],gL:0.15,gR:0.2,sL:0.4,sR:0.4,eL:[0.6,-0.8,0],eR:[-0.6,-0.8,0],face:7}`
- **run**: sprint
  `{hip:[0,0.88,0.02],hipR:[24,10,0],spine:[10,-14,0],neck:[-22,0,0],aR:[-0.08,0.34,0.54],tR:[0,-10],aL:[0.09,0.26,-0.6],tL:[0,65],hR:[-0.28,1.02,-0.32],eR:[-0.6,0.2,-1],gR:0.7,hL:[0.2,1.22,0.34],eL:[0.5,-0.8,-0.3],gL:0.8,face:5}`
