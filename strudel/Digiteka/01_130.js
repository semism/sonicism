setcpm(130/4)

const scale = "<b:minor!3 g:minor>"
const bank = "d70"

register('lift', (pat) => pat.room(.5).size(4).roomfade(.12).postgain(1.3).slow(1))


kick: s(`
         bd - bd -
         - - - - 
         - - bd bd
         - - - -
         `).bank(bank).lift().distort(1)

snare: s(`
- <-!16 sd> - -
~ - - sd
- sd - -
~ - <-!16 sd> sd
`.n(3)).bank(bank)
  .velocity(rand.range(.35,.4).rib(799,16))
  .lift().distort(1)

snare_accent: s(`- sd - sd`.n(3)).bank(bank)
  .velocity(rand.range(.7, 1).rib(799,16))
  .lift().distort(1)

oh: s("- - - -  - - - -  - - <oh> -  - - - -").bank(bank).lift()

hat: s("hh!8").bank(bank).lift()
  .velocity(rand.range(.5,1).rib(499,16).mul("[.6 .9]*4")).pan(.25)

acid: n("0 [0 0] 3 0 2 7 0 7".fast(2).add(-14)).scale(scale).s("saw")
  .lpf(300).lpenv(3).lpq(12).lfo({r:.075})
  .delay(.15)
  .dec(.4)
  .velocity(`.4@4 1`)
  .distort("3:.8")
  // .clip(rand.range(.4,1.2).rib(22,4)) //on off


guitar: n("[0,4]!16".add(-7))
  .scale(scale).s("saw")
  .att(.005).dec(.4).rel(.05)
  .fm(1.2).fmh("<.999!2 .998!2>")
  .distort("5:.2").lpf(2500).pan(.15)
  .hpf(100)
  .room(.1).roomsize(1).orbit(2)
  .penv(.4).pdec(.03)
  .velocity("[1 .8]*4".mul(rand.range(.9, 1)))
  .superimpose(x => x.fmh("<1.01!2 1.02!2>").late(.008).pan(.85))


pulse: n("[0,4]!16".late(.01)).scale(scale).s("supersaw")
  .clip(rand.range(.8,1.2).rib(22,4))
  .fm(5).fmh(5.04)
  .gain(rand.range(.4,.7).rib(22,4)).pan(.65)


subbass: n("0!16".add(-14)).scale(scale).s("sine")
  .fm(.5).fmh(1.01).att(.05)
  .velocity("[1 .8]*4".mul(rand.range(.9, 1).seed(2)))
  .soft(3)
