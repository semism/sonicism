setcpm(70/4)


piano: n(irand(24).seg("<2 4>").rib(128, 4).add("<0 2 3 4>/4"))
  .scale("g:major").s("piano")
  .vel(rand.range(.015,.17)).pan(1)
  .room(.8).size(10)

sine: n(irand(12).seg("<4 8>").rib(128, 4).early(.25))
  .scale("g:major").s("sine")
  .vel(rand.rib(12,4).range(.15,.5))
  .pan(0.25)


kick: s("sbd!2").clip(.4).vel(rand.rib(22,4).range(.3,.5)).room(.025)

white: s("- - - <white [cr!2]>").vel(.2).clip(.3).early(.25)
  .pan(1).env({ c: "pan", da: -.5, a: .2, s: 1 , rel:0 })
  .lpf(500).env({ c: "lpf", da: 12000, a: .2, s: .5, rel:0 })

rim: s("- - - - rim - rim rim?").early(.05).vel(.15).pan(.25) .room(.025)

snare: s("- sd - sd").clip(.1)
  .vel(rand.rib(122,4).range(.2,.4))
  .room(.025)
  .pan(.25)

hat: s("hh!8")
.vel(rand.rib(122,4).range(.2,.4).add("[.5 0 0 -]!3"))
  .room(".025 .1")
  .pan(.7)


// sawsup: n("-14!16".add("<0 -2 5 3>")).scale("g:major").s("supersaw")
//   .unison(4)
//   .clip(wchoose([.8,.2],[1,.8])).fm(2).fmh(2)
//   .vel(rand.rib(22,4).range(.3,.5))


waves: n("-14").scale("g:major").s("saw")
  .clip(.4).fm(2).fmh(.12)
  .vel(rand.rib(22,4).range(.23,.45)).room(2)
  .lpf(5000).lfo()


// const farstring =  n("<0 4 0 2>".add("<0 2 3 4>/4")).scale("g:major").s("saw")
//   .vel(rand.rib(22,4).range(.1,.125));

// strl: farstring.hpf(100).pan(.01)
// strr: farstring.hpf(2400).early(.125).pan(.99)


bass: n("<0 -2 5 3>!8".add(-14)).scale("g:major").s("sine")
  .gain(".1 .3 .2 - .3 .1 .1 .3 - .3 .2 .1").soft(2)


// oj hon e zbeht
// a u folish kitve
// a u folish nisoj
// nisoj si mu

// oj non e njer
// a va falish kitve
// a va falish nisoj
// nisoj si mu

// shembullor i shqkelqyeshem
// mbaje mend se sije i gjithefuqishem
// de gaboj, de gaboj prap, de gaboj
// de gaboj, de gaboj mfal, de gaboj


// shekullor i rendsishem
// mbaje mend se sije i gjitheperhershem
// de harroj, de harroj prap, de harroj
// de harroj, de harroj prap, de harroj
