setcpm(130/4)

const scale = "<b:minor g:minor>"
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

yesterdays: n("<0!2 3 5>".add(-14).ply(4))
  .scale(scale).s("piano") //supersaw
  .room(2)
  .delay(.25)
  .unison(22)
  .rel(.25).velocity(rand.range(.8,.9))


// acid: n("0 [0 0] 3 0 3 7 0 7".fast(2).add(-14)).scale(scale).s("saw")
//   .lpf(300).lpenv(3).lpq(12).lfo({r:.075})
//   .delay(.15)
//   .dec(.4)
//   .velocity(`.4@4 1`)
//   .distort("3:.8")
//   .clip(rand.range(.4,1.2).rib(22,4)) //on off


saw: n("0!16").scale(scale).s("saw")
  .clip(rand.range(.8,1.2).rib(22,4))
  .lpf(sine.range(1600, 2000).slow(64)).lpenv(3)
  .fm(200).fmh(.2).pan(.3)


supersaw_right: n("0!16".late(.01)).scale(scale).s("supersaw")
  .clip(rand.range(.8,1.2).rib(22,4))
  .fm(2).fmh(5).clip(.4)
  .gain(rand.range(.2,.4).rib(22,4)).pan(.65)


subbass: n("0!16".add(-14).add("<0!2 3 5>")).scale(scale).s("sine")
  .gain(".1 .3 .2 - .3 .1 .1 .3 - .3 .2 .1").soft(3)

saw2: n("0!16").scale(scale).s("saw")
  .clip(rand.range(.8,1.2).rib(22,4))
  .lpf(sine.range(1600, 2000).slow(64)).lpenv(3)
  .fm(200).fmh(.2).pan(1).late(.05)


breaker:n(`
0 - 0 -
4 - - 4
- 4 - -
4 - <-!16 4> 4
`.add(14))
 .scale(scale).s("sine")
 .clip(".3 |.5 | .6 | 1 | 1.25 | 1.5".fast(8))
 .echo(4, 1/4, .5)
 .pan(.7)


beater:n(`
0 - 0 -
4 - - 4
- 4 - -
4 - <-!16 4> 4
`.add(0))
 .scale(scale).s("sbd")
 .clip(".3 |.5 | .6 | 1 | 1.25 | 1.5".fast(8))
.pan(.2).ply(2)



