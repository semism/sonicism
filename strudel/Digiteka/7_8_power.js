setcpm(135/3.5)

const scale = "e:minor"

kick: s("bd bd - - - - bd")
snare: s("- - - sd - sd -")
hat: s("hh!7")

guitar: note(`<
  [0,4]!5
  [0,1,4]!1
  [-2,2]
 <[-3,1] [-1,3] [-3,1] [-1,3]>!5
  [0,1,4]!1
  [-2,2]
>*7`.add(-7))
  .scale(scale)
  .s("supersaw")
  .att(.005).dec(.4).rel(.05)
  .fm(1.5).fmh("<.999!2 .998!2>")
  .distort("5:.2").lpf(1900).pan(.15)
  .hpf(100)
  .room(.1).roomsize(1).orbit(2)
  .penv(.4).pdec(.03)
  .velocity("1 .8 .8 1 .8 1 .8".mul(rand.seed(15).range(.75, 1)))
  .late(rand.seed(10).range(0, .006).segment(8))
  .superimpose(x => x.fmh("<1.01!2 1.02!2>")
    .pan(.85)
    .velocity("1 .8 .8 1 .8 1 .8".mul(rand.seed(50).range(.75, 1)))
    .late(rand.seed(55).range(.003, .012).segment(8)))
