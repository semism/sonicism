//meri kit 
//mbaje mend so nuk o per taj
//kjo dynja




//shaum e du
//kompjuterin tem
//mkallxon ku shkojn qeret

//kompjuteri mkallxon xhi mbrojn njerzit
//kompjuteri mkallxon ku tshkoj un
//komjuteri msosen pun
//kompjuteri ma bon qifin
//me spat njer per muhabet

//komjuteri mngjon
//mledhaton mve nxhum
//mperkunden mkendon

//kompjuteri mnjef
//kompjuteri mi din epshet
//mpranon si xhi jom

//e harroj nesrin e harroj vitin
//kompjuteri nervat mi qetson

//kompjuteri mshqetson



setcpm(140/4)

const scale = "f:minor"

register('lift', (pat) => pat.room(.1))


horn: n("-7").scale(scale).s("supersaw")
  .unison(22)
  .room(.2)
  .fm(2).fmh(1)
  .distort(.5).pan(.5).lfo()

the_earth: n("-14!8").scale(scale).s("supersaw")
  .unison(22).fm(2).fmh(1)
  .att(0).rel(0.05).room(1).size(4).scope()

kick: s("<bd -!3 bd bd -!2 bd -!3>*8")
  .lift().distort(1).duck(2)

snare_accent: s("- sd:1 - sd:1")
  .velocity(rand.range(.7, 1).rib(799,16))
  .lift().distort(1)

snare_ghost: s("<-!17 sd:1!2 -!5>*16")
  .velocity(rand.range(.05, .3).rib(799,16))
  .lift().distort(1)

hat: s("<hh:4!4 rd!4>!8").lift().clip(.2)
  .velocity(rand.range(1,1.5).rib(199, 16).mul("[.7 .9 1.5]*2")).pan("<.25!4 .8!4>")

cr: s("<cr -!7>").lift().room(1.5)

computer: n("7!8").scale(scale).s("saw")
  .unison(22)
  .lpf(250).lpenv(2)
  .delay(.25).fm(22).fmh(.125)
  .velocity(rand.range(.2,1).rib(200, 16))
  .room(.5)
  .distort(1.5)
  .pan(.6)

bass: n("<0!7 3!1 2!8 -1!7 3!1 1!8>*8".add(-14)).scale(scale).s("saw").orbit(2)
  .unison(22)
  .room(.2)
  .lpf(250).att(.02).decay(.35).rel(.25)
  .delay(".125")
  .distort(1.4)

the_machine: n("0!8".struct("x@5 - x@2 - x@3").add(0))
  .scale(scale).s("supersaw").orbit(2)
  .att(0).rel(0.05).room(1).size(4)
  .fm(20).fmh(.5)
  .velocity(rand.range(.5,1).rib(32,4).seed(3))
  .degrade().seed(1)
  .pan(rand.rib(32,4).seed(2))
  .lpf(5600)


padding_right: n("7!8").scale(scale).s("saw")
  .unison(22)
  .room(.2)
  .att(.01).decay(.25).rel(.125)
  .lpf(5500).lpenv(3)
  .distort(.5).pan(1)

strum: n(`<
[0,4]!7 [0,3,4]!1
[0,2,4]!8
[-1,3]!7 [0,3,4]!1
[-1,1,3]!8
>*8`).scale(scale).s("supersaw")
.soft(1)
.delay(.25)

