
/*
She said, "I'll throw myself away
They're just photos after all"
I can't make you hang around
I can't wash you off my skin
Outside the frame is what we're leaving out
You won't remember anyway
I can go with the flow
Don't say it doesn't matter (with the flow)
Matter anymore
I can go with the flow (I can go)
Do you believe it in your head?
It's so safe to play along
Little soldiers in a row
Falling in and out of love
Something sweet to throw away
I want something good to die for
To make it beautiful to live
I want a new mistake
Lose is more than hesitate
Do you believe it in your head?
I can go with the flow
Don't say it doesn't matter (with the flow)
Matter anymore
I can go with the flow (I can go)
Do you believe it in your head?
Do you believe it in your head?
Do you believe it in your head?
Oh, oh
Oh, oh
Oh, oh
Oh, oh
*/


setcpm(160/4)

const scale = "e:minor";
const bank = "sr16"

register('dtk', x=>x.bank(bank))

register('wail', x => x
  .s("saw")
  .distort(2.5).lpf(2500)
  .delay(.3).room(.3).gain(.35)
  .fm(.2).fmh("<4.999!2 5.998!2>")
  .vib(5.5).vibmod(.3))

intro_lead: note(`- - - g4 e5@2 g5
         e5@5 e5@2 [e5 b4]@2 b4@4 b4@2 b4@2
         b4 c5 d5 c5@2 b4@6
         g4 e5 f#5@2 g5@6 f#5 e5 
         b5@9 b5@1.5 b5@1.5 b5 b5@4
         `.slow(8))
  .wail()
  .penv(`0 0 0 0 0@2 -3
         3@5 0@2 [0 5]@2 0@4 0@2 0@2
         0 0 0 0@2 0@6
         0 0 -2@2 -1@6 0 0
         -2@9 0@1.5 0@1.5 0 0@4`.slow(8))
  .pdec(`.1@14 [.1 .17]@2 .1@19
         .1@4 .4@6 .1@2 .6@9 .1@8`.slow(8))
  .clip(`1@7
         .9@5 .8@2 [1 .85]@2 .9@4 .9@2 .9@2
         1@40`.slow(8))
  .late(2)
  .filterWhen(t => t >= 2 && t < 10)

kick: s(`<
        [bd bd - bd bd bd - bd]!2
        [bd bd - bd - bd bd bd]
        [- bd - bd - bd bd -]>`).dtk()


cr_left: s("< - - <cr -> ->").dtk().pan(.25).vel(".2 | .3 | .5 | .6")
cr_right: s("< - - <- cr:2> ->").dtk().pan(.85).vel(".2 | .3 | .5 | .6")

snare: s(`<
  [- sd - sd]!2
  [sd sd sd - ]
  [sd - sd - sd - - sd]>`).dtk()

snare2: s(`<
  -
  -
  [- sd sd -]
  [sd sd sd -]>`).dtk()
  .late(1/56)

hat: s("<hh!4 rd:1!4>").struct("<[1*8]!2 - ->").dtk()

// chorus_kick: s(`<
//   [bd bd - bd bd bd - bd]!2
//   [- bd - bd - - - bd]
//   [- bd - bd - bd bd -]>`).dtk()

// chorus_snare: s(`<
//   [- sd - sd]!2
//   [sd - sd -]
//   [sd - - - sd - - sd]>`).dtk()

// chorus_crash: s("<[cr*4]!2 [cr - cr -] [- - cr -]>")
//   .dtk().velocity(.5)

pulse: n("0*8".add("-14,-7")).scale(scale).s("saw").lpf(700).distort("2:.2")

piano: n("7*8".add("7,14")).scale(scale).s("piano")
       .velocity("[1 .8]*4".mul(rand.range(.7,1))).clip(rand.range(.9,1))
       .room(.2).roomsize(1).orbit(4)
       .att(0).pan(1)

guitar: n(`<
    [-7,-3,0]*8
    [[-7,-3,0]!7 [-5,-1,2]]
    [[-5,-2,2,5]!7 [-7,-3,0]]
    [-7,-4,0,3]*8
  >`)
  .scale(scale).s("saw, gm_overdriven_guitar:2:.2")
  .att(.005).dec(.4).rel(.05)
  .fm(1.5).fmh("<.999!2 .998!2>")
  .distort("5:.2").lpf(2500).pan(.15)
  .hpf(100)
  .room(.1).roomsize(1).orbit(2)
  .penv(.4).pdec(.03)
  .velocity("[1 .8]*4".mul(rand.range(.75, 1)))
  .late(rand.range(0, .006).segment(8))
  .superimpose(x => x.fmh("<1.01!2 1.02!2>")
    .pan(.85)
    .velocity("[1 .8]*4".mul(rand.seed(50).range(.75, 1)))
    .late(rand.seed(55).range(.003, .012).segment(8)))

// short_lead: note(`-@8
//          b4 c5 d5 c5@2 b4@6
//          -@13
//          `.slow(4))
//   .wail()
//   .penv(-.5).pdec(.06)
//   .pan(.65)
