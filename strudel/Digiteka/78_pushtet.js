//bam bam bam bam bam bam bam ba ba bam
//bababa bam bam

//i etet jom
//uj kom plot
 
//i unet jom
//buk kom plot

//i erret jom
//ah drit kom kot

// Une nuk jom si ju
// Une du pushtet
// Kom ardh ktau vec
// Tva plotsoj kushtet
// Une nuk jom si ju
// Une du pushtet
// Une nuk jom si taj
// De bojsh grushtshtet


// thom sa shom kom paj sot
// sa i etet jom

// thom sa shom buk ha plot
// sa i unet jom

// thom sa shom pun kom sos
// sa i manget jom

// thom sa shom drit shof kot
// prap i verber jom



setcpm(154/3.5)

const scale = "e:minor"

register('drm', x=>x.room(.2).size(4))

kick: s("bd bd bd - - - bd").drm()
snare: s("- sd:1 - sd - sd -").drm()
  .speed(.7)
  .velocity(rand.range(.9,1.3).seed(5))
  // .superimpose(x=>x.speed(.8).late(1/56))

hat: s("<hh!16 rd!16>").struct("x!7").drm()
  .pan("<.25!16 .75!16>").drm()
  .velocity(".8 .8 1 .8 .8 1 .8".mul(rand.seed(44).range(.6, .8))).drm()
cr: s("<cr -!7> - - - - - -").drm()
  .speed(.8).lpf(5000).pan(.2)
  .superimpose(x=>x.lpf(5000).speed(.7).pan(.9).late(.005))

bass: n("<0!12 5!2 <0!4 6!3 4>!10 0!2 5!2>*7".add(-14)).scale(scale).s("supersaw")
.lpf(110).lpenv(2).soft(2.5)
.att(0.016).rel(.15).fm(2).fmh(.99).detune(.5)
.room(.4)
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
  .mask("<1!15 0>")
  .superimpose(x => x.fmh("<1.01!2 1.02!2>")
    .pan(.85).lpf(1800)
    .velocity("1 .8 .8 1 .8 1 .8".mul(rand.seed(50).range(.75, 1)))
    .late(rand.seed(55).range(.003, .012).segment(8)))
