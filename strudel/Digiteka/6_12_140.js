setcpm(140/6)

const scale = "f:minor"

register('lift', (pat) => pat.room(.1))


horn: n("-7").scale(scale).s("supersaw")
  .unison(22)
  .room(.2)
  .fm(2).fmh(1)
  .distort(.5).pan(.5).lfo()

the_earth: n("-14!12").scale(scale).s("supersaw")
  .unison(22).fm(2).fmh(1)
  .att(0).rel(0.05).room(1).size(4).scope()


kick: s(`
         bd - - -
         - - - - 
         bd - bd -
         - - - -
         bd - - -
         - - - -
         `).lift().distort(1).duck(2)

snare_accent: s(`- sd:1 - sd:1 - sd:1`)
  .velocity(rand.range(.7, 1).rib(799,16))
  .lift().distort(1)

snare_ghost: s(`- - - - <[sd:1!2]> -`).swing(4)
  .velocity(rand.range(.05, .3).rib(799,16))
  .lift().distort(1)


hat: s("<hh:4!4 rd!4>!12").lift().clip(.2)
  .velocity(rand.range(1,1.5).rib(199, 16).mul("[.7 .9 1.5]*2")).pan("<.25!4 .8!4>")

cr: s("<cr -!7>").lift().room(1.5)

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

the_machine: n("0!12".struct("x@5 - x@2 - x@3").add(0))
  .scale(scale).s("supersaw").orbit(2)
  .att(0).rel(0.05).room(1).size(4)
  .fm(20).fmh(.5)
  .velocity(rand.range(.5,1).rib(32,4).seed(3))
  .degrade().seed(1)
  .pan(rand.rib(32,4).seed(2))
  .lpf(5600)


padding_right: n("7!12").scale(scale).s("saw")
  .unison(22)
  .room(.2)
  .att(.01).decay(.25).rel(.125)
  .lpf(5500).lpenv(3)
  .distort(.5).pan(1)





setcpm(140/6)

const scale = "f:minor"

register('lift', (pat) => pat.room(.1))


horn: n("-7").scale(scale).s("supersaw")
  .unison(22)
  .room(.2)
  .fm(2).fmh(1)
  .distort(.5).pan(.5).lfo()

the_earth: n("-14!12").scale(scale).s("supersaw")
  .unison(22).fm(2).fmh(1)
  .att(0).rel(0.05).room(1).size(4).scope()


kick: s(`
         bd - - -
         - - - - 
         bd - bd -
         - - - -
         bd - - -
         - - - -
         `).lift().distort(1).duck(2)

snare_accent: s(`- sd:1 - sd:1 - sd:1`)
  .velocity(rand.range(.7, 1).rib(799,16))
  .lift().distort(1)

snare_ghost: s(`- - - - <[sd:1!2]> -`).swing(4)
  .velocity(rand.range(.05, .3).rib(799,16))
  .lift().distort(1)


hat: s("<hh:4!4 rd!4>!12").lift().clip(.2)
  .velocity(rand.range(1,1.5).rib(199, 16).mul("[.7 .9 1.5]*2")).pan("<.25!4 .8!4>")

cr: s("<cr -!7>").lift().room(1.5)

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

the_machine: n(irand(12).rib(432, 4).struct("x@5 - x@2 - x@3").add(-7))
  .scale(scale).s("supersaw").orbit(2)
  .att(0).rel(0.05).room(1).size(4)
  .fm(20).fmh(.5)
  .velocity(rand.range(.5,1).rib(32,4).seed(3))
  .degrade().seed(1)
  .pan(rand.rib(32,4).seed(2))
  .lpf(5600)


padding_right: n("7!12").scale(scale).s("saw")
  .unison(22)
  .room(.2)
  .att(.01).decay(.25).rel(.125)
  .lpf(5500).lpenv(3)
  .distort(.5).pan(1)





