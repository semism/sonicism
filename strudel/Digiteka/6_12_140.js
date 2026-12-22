setcpm(140/6)

const scale = "f:minor"

register('lift', (pat) => pat.postgain(1))

kick: s(`
         bd - bd -
         - - - - 
         bd - bd -
         - - - -
         bd - bd -
         - - - -
         `).lift().distort(1).duck(2)

snare_accent: s(`- sd:1 - sd:1 - sd:1`)
  .velocity(rand.range(.7, 1).rib(799,16))
  .lift().distort(1)

snare_ghost: s(`- - - - <[sd:1!2] -> -`).swing(4)
  .velocity(rand.range(.05, .1).rib(799,16))
  .lift().distort(1)

hat: s("white!12").lift().clip(.2)
  .velocity(rand.range(1,1.5).rib(199, 16).mul("[.7 .9 1.5]*2")).pan(.25)

cr: s("<cr -!7>").lift().pan(.9).room(1.5)

computer: n("7!12").scale(scale).s("saw")
  .unison(22)
  .lpf(250).lpenv(2)
  .delay(.25).fm(22).fmh(.125)
  .velocity(rand.range(.2,1).rib(200, 16))
  .room(.5)
  .distort(1.5)
  .pan(.6)

bass: n("-14!16").scale(scale).s("saw").orbit(2)
  .unison(22)
  .room(.2)
  .lpf(250).att(.01).decay(.25).rel(.125)
  .delay(".25 | .5")
  .distort(2)








