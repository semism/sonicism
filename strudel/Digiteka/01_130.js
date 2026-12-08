setcpm(130/4)

const scale = "<b:minor g:minor>"

kick: s("bd:1!4")
snare: s("- sd - sd").velocity(rand.range(.7,1).rib(799,16))
hat: s("<rd [rd!2]> rd [rd!2] [rd!2]").velocity(rand.range(.7,1).rib(199,16))


acid: n("0 [0 0] 3 0 3 7 0 7".fast(2).add(-14)).scale(scale).s("saw")
  .lpf(300).lpenv(3).lpq(12).lfo({r:.075})
  .delay(.15)
  .dec(.4)
  .velocity(`.4@4 1`)
  .distort("3:.8")
  .clip(rand.range(.4,.5).rib(22,4)) //on off


saw: n("0!16").scale(scale).s("saw")
  .clip(rand.range(.8,1.2).rib(22,4))
  .lpf(sine.range(1600, 2000).slow(64)).lpenv(3)
  .fm(200).fmh(.2).pan(.3)


supersaw_right: n("0!16".late(.01)).scale(scale).s("supersaw")
  .clip(rand.range(.8,1.2).rib(22,4))
  .fm(2).fmh(5).clip(.4)
  .gain(rand.range(.2,.4).rib(22,4)).pan(.65)


subbass: n("0!16".add(-7)).scale(scale).s("sine")
  .gain(".1 .3 .2 - .3 .1 .1 .3 - .3 .2 .1").soft(2)

saw2: n("0!16").scale(scale).s("saw")
  .clip(rand.range(.8,1.2).rib(22,4))
  .lpf(sine.range(1600, 2000).slow(64)).lpenv(3)
  .fm(200).fmh(.2).pan(1).late(.05)





