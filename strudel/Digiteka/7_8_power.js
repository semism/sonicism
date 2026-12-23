//

//Une nuk jom si ju
//Une du pushtet x3
//Un nuk jom si taj
//De bojsh grushtshtet

setcpm(154/3.5)

const scale = "e:minor"

register('drm', x=>x.room(.2).size(4).bank("sr16"))

kick: s("bd bd - - - - bd").drm()
snare: s("- - - sd - sd -").drm()
hat: s("<hh!16 rd!16>").struct("x!7").drm()
  .pan("<.25!16 .75!16>").drm()
  .velocity(".8 .8 1 .8 .8 1 .8".mul(rand.seed(44).range(.6, .8))).drm()
cr: s("<-!7 cr> - - - - - -").drm()
  .speed(.8).lpf(5000).pan(.2)
  .superimpose(x=>x.lpf(5000).speed(.7).pan(.9).late(.005))

bass: n("0!7".add(-14)).scale(scale).s("supersaw")
.lpf(110).lpenv(2).soft(2.5)
.att(0.016).rel(.15).fm(2).fmh(.99).detune(.5)
.velocity("1 .8 .8 1 .8 1 .8".mul(rand.seed(12).range(.75, 1)))

guitar: note(`<
  [0,4]!10
  [0,1,4]!2
  [-2,2]!2
 <[0,2]!4 [-1,3]!3 [-3,1]>!10
  [0,1,4]!2
  [-2,2]!2
>*7`.add(-7))
  .scale(scale)
  .s("supersaw")
  .att(.005).dec(.4).rel(.05)
  .fm(1.5).fmh("<.999!2 .998!2>")
  .distort("5:.2").lpf(800).pan(.15)
  .hpf(100)
  .room(.1).roomsize(1).orbit(2)
  .penv(.4).pdec(.03)
  .velocity("1 .8 .8 1 .8 1 .8".mul(rand.seed(15).range(.75, 1)))
  .late(rand.seed(10).range(0, .006).segment(8))
  .superimpose(x => x.fmh("<1.01!2 1.02!2>")
    .pan(.85).lpf(1800)
    .velocity("1 .8 .8 1 .8 1 .8".mul(rand.seed(50).range(.75, 1)))
    .late(rand.seed(55).range(.003, .012).segment(8)))
