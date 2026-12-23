// ======================= THIS WEEK'S CONTENT =======================
// The only file that changes each week. The app code never needs to.
// Keep it in the same folder as index.html.
//
// Tenet ids (don't rename these):
//   tenet-1 Courtesy, tenet-2 Integrity, tenet-3 Perseverance,
//   tenet-4 Self-Control, tenet-5 Indomitable Spirit
// Command ids:
//   cmd-1 Charyeot (attention), cmd-2 Kyungnae (bow), cmd-3 Joonbi (ready),
//   cmd-4 Shijak (begin), cmd-5 Geuman (stop), cmd-6 Baro (back to ready),
//   cmd-7 Swieo (relax)
//
// Writing tips: the players are 6 to 12. Use short everyday sentences about
// school, home or class. Each one should fit only ONE tenet, and should never
// say the tenet's name.

// Shown on the This Week button and on the finish screen.
const WEEK_LABEL = "Week of December 21";

// Three commands to practice in the This Week challenge.
const WEEK_COMMANDS = ["cmd-1", "cmd-2", "cmd-3"];

// One story per tenet, used in the challenge and the Story game.
// `hint` shows after a wrong answer.
const TENET_EXAMPLE_BANK = {
  "tenet-1": {
    text: "You notice a classmate struggling to carry their books, so you walk over and help without being asked.",
    hint: "Think about treating the people around you the way you'd want to be treated -- that's the idea here.",
  },
  "tenet-2": {
    text: "A cashier accidentally gives you too much change back, and you tell them right away instead of keeping it.",
    hint: "Think about doing the right thing even when no one would notice if you didn't.",
  },
  "tenet-3": {
    text: "You fall off your bike for the tenth time, but you get back on and keep trying anyway.",
    hint: "Think about what it takes to keep going, even when things don't work out right away.",
  },
  "tenet-4": {
    text: "Someone cuts in front of you in line, and you take a breath instead of yelling at them.",
    hint: "Think about staying calm and in control of your emotions, even under pressure.",
  },
  "tenet-5": {
    text: "You lose a tournament match but get right back to training the next day, even harder than before.",
    hint: "Think about having the courage to keep going, no matter the setback.",
  },
};

// Actions for Tenet Match: 2 or more per tenet. `pic` is one emoji.
const TENET_MATCH_ACTIONS = {
  "tenet-1": [
    { pic: "🚪", text: "Hold the door for someone" },
    { pic: "🙏", text: "Say please and thank you" },
  ],
  "tenet-2": [
    { pic: "💵", text: "Give back extra change" },
    { pic: "🏺", text: "Tell the truth when you break something" },
  ],
  "tenet-3": [
    { pic: "🚲", text: "Practice riding a bike until you can do it" },
    { pic: "📚", text: "Study a little every day" },
  ],
  "tenet-4": [
    { pic: "😤", text: "Take a deep breath when you feel mad" },
    { pic: "🤫", text: "Stay quiet while your coach is talking" },
  ],
  "tenet-5": [
    { pic: "🥊", text: "Face a really tough match with courage" },
    { pic: "🦁", text: "Be brave when something feels impossible" },
  ],
};
