setcpm(140/6)

const scale = "f:minor"

register('lift', (pat) => pat.postgain(1))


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

snare_ghost: s(`- - - - <[sd:1!2] -> -`).swing(4)
  .velocity(rand.range(.05, .1).rib(799,16))
  .lift().distort(1)


hat: s("white!12, hh!12").lift().clip(.2)
  .velocity(rand.range(1,1.5).rib(199, 16).mul("[.7 .9 1.5]*2")).pan(.25)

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

// the_machine: n(irand(24).seg(12)).scale(scale).s("supersaw").orbit(2)
//   .att(0).rel(0.05).room(1).size(4)
//   .fm(20).fmh(.5)
//   .velocity(rand)
//   .pan(rand.seed(1))
//   .degrade()
//   .lpf(5600)


padding_right: n("7!12").scale(scale).s("saw")
  .unison(22)
  .room(.2)
  .att(.01).decay(.25).rel(.125)
  .lpf(5500).lpenv(3)
  .distort(.5).pan(1)

// padding_left: n("7!12").scale(scale).s("saw").degrade().rib(12,4)
//   .unison(22)
//   .room(.2)
//   .att(.01).decay(.25).rel(.125)
//   .lpf(500).lpenv(2).lpq(12)
//   .distort(.5).pan(0)

// toms_up: s("mt!3 lt!3 mt!3 lt!3".fast(2))
//   .velocity(rand.range(.75, 1).rib(199, 16).mul("[.7 .9 1.5]*2"))
//   .pan(".35!3 .9!3 .35!3 .9!3")







