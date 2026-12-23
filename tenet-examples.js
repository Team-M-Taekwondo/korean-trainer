// ======================= TENET "WEEKLY EXAMPLE" QUIZ CONTENT =======================
// This is the ONLY file you need to touch to change the "5 Tenets Weekly
// Examples" game's questions -- nothing in the main trainer file needs to
// change.
//
// Must stay in the same folder as index.html (that file loads this one
// with <script src="tenet-examples.js">). If this file is
// missing or fails to load, the "5 Tenets Weekly Examples" game category
// just won't show up in the games list -- everything else, including the
// separate "5 Tenets Definitions" game, still works fine either way.
//
// HOW IT WORKS: there's exactly ONE example per tenet at a time -- this is
// meant to be replaced wholesale each week, not grown into a big bank.
// Every game session asks all 5 (one per tenet that has an entry, in
// shuffled order). To update for a new week, just edit the text/hint below
// for whichever tenet(s) you want to refresh -- nothing else needs to
// change, and you don't need to touch the main app file at all.
//
// tenetId must match one of the 5 ids below (don't rename these):
//   tenet-1 = Yeui             / Courtesy
//   tenet-2 = Yeomchi          / Integrity
//   tenet-3 = Innae            / Perseverance
//   tenet-4 = Geukgi           / Self-Control
//   tenet-5 = Baekjul Boolgool / Indomitable Spirit
//
// Each entry is { text, hint }:
//   text -- the everyday scenario shown as the quiz question. Keep it
//           short, concrete, and kid-friendly -- something a color belt
//           could picture happening at school, home, or the dojang.
//   hint -- shown only after a wrong answer, as a gentle nudge. It should
//           describe the TENET's idea in plain words, but never say the
//           tenet's name outright (that would give away the answer).
//
// A couple of alternates are kept commented out under each live entry, in
// case you want a quick swap some week without writing a brand new one
// from scratch. Just uncomment one and comment out (or delete) the one
// it's replacing.

const TENET_EXAMPLE_BANK = {
  "tenet-1": {
    text: "You notice a classmate struggling to carry their books, so you walk over and help without being asked.",
    hint: "Think about treating the people around you the way you'd want to be treated -- that's the idea here.",
  },
  // { text: "You hold the door open for the person walking in right behind you at the dojang.", hint: "This is about showing real respect for others, in ways big and small." },
  // { text: "You bow and say \"yes, sir\" or \"yes, ma'am\" to your instructor, even when you're in a hurry to get to the water fountain.", hint: "This tenet is about genuine respect and good manners toward everyone -- not just when it's convenient." },

  "tenet-2": {
    text: "A cashier accidentally gives you too much change back, and you tell them right away instead of keeping it.",
    hint: "Think about doing the right thing even when no one would notice if you didn't.",
  },
  // { text: "You told a friend you'd help them study, and you show up even though you'd rather be playing video games.", hint: "This tenet is about keeping your word and staying honest, even when it's inconvenient." },
  // { text: "You accidentally break a lamp at a friend's house, and you tell them the truth right away instead of hiding it.", hint: "This is about being honest and doing what's right, even when it's hard." },

  "tenet-3": {
    text: "You fall off your bike for the tenth time, but you get back on and keep trying anyway.",
    hint: "Think about what it takes to keep going, even when things don't work out right away.",
  },
  // { text: "You keep practicing a poomsae even after messing it up in front of the whole class.", hint: "This tenet is about not giving up, even when progress feels slow." },
  // { text: "You redo a messy homework assignment to make it better instead of turning in the first try.", hint: "This is about sticking with something and continuing to improve." },

  "tenet-4": {
    text: "Someone cuts in front of you in line, and you take a breath instead of yelling at them.",
    hint: "Think about staying calm and in control of your emotions, even under pressure.",
  },
  // { text: "You hold back from losing your temper during a tough sparring match.", hint: "This tenet is about managing your reactions, especially when you're frustrated." },
  // { text: "Your sibling keeps bothering you while you're trying to focus, and you stay calm instead of snapping at them.", hint: "This is about staying disciplined and in control, even when it's tempting not to be." },

  "tenet-5": {
    text: "You lose a tournament match but get right back to training the next day, even harder than before.",
    hint: "Think about having the courage to keep going, no matter the setback.",
  },
  // { text: "An inventor fails thousands of times before finally getting something to work.", hint: "This tenet is about treating every failure as a chance to learn and try again." },
  // { text: "You've struggled with a move for months, but you still believe you'll get it eventually.", hint: "This is about never giving up, no matter how many times you've struggled." },
};
