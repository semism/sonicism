setcpm(130/4)

const scale = "b:major"

kick: s("bd:1!4")
snare: s("- sd - [sd sd]").speed(1)
hat: s("- hh - [oh hh]")


toms: s("lt!16").bank("dr220")
  .speed(rand.range(.55,.7).rib(22,2))
  .sometimesBy(.15, ply("2"))
  .gain(rand.range(.3,0).rib(55,2))
  .pan(rand.range(1,0).rib(55,2))
  .early(rand.range(-.001,.001)).room(.1)


acid: n("0 [0 0] 3 0 3 7 0 7".fast(2).add(-14)).scale(scale).s("saw")
  .lpf(300).lpenv(3).lpq(12).lfo({r:.075})
  .delay(.15)
  .dec(.4)
  .velocity(`.4@4 1`)
  .distort("3:.8")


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
  .fm(200).fmh(.2).pan(.7)





