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
const WEEK_LABEL = "Week of December 28";

// Three commands to practice in the This Week challenge.
const WEEK_COMMANDS = ["cmd-4", "cmd-5", "cmd-6"];

// One story per tenet, used in the challenge and the Story game.
// `hint` shows after a wrong answer.
const TENET_EXAMPLE_BANK = {
  "tenet-1": {
    text: "You bump into someone in the hallway, so you say sorry and help them pick up their papers.",
    hint: "Think about being kind and polite to the people around you.",
  },
  "tenet-2": {
    text: "Your mom asks if you brushed your teeth. You didn't, so you tell her the truth and go brush them.",
    hint: "Think about being honest, even when a little fib would be easier.",
  },
  "tenet-3": {
    text: "You can't tie your belt yet, so you practice a little every night. After a few weeks, you can do it.",
    hint: "Think about sticking with something, a little at a time, until you learn it.",
  },
  "tenet-4": {
    text: "The cookies smell so good, and you want one right now. You wait until after dinner and don't grab any.",
    hint: "Think about being the boss of your own hands, words, and feelings.",
  },
  "tenet-5": {
    text: "You have to do your form in front of a huge crowd. Your knees shake, but you step up and do your best.",
    hint: "Think about being brave when something feels too big or too hard.",
  },
};

// Actions for Tenet Match: 2 or more per tenet. `pic` is one emoji.
const TENET_MATCH_ACTIONS = {
  "tenet-1": [
    { pic: "👋", text: "Say hello to a new classmate" },
    { pic: "🖍️", text: "Share your crayons with a friend" },
  ],
  "tenet-2": [
    { pic: "🧸", text: "Turn in a lost toy you found" },
    { pic: "🎲", text: "Play fair, even if nobody is watching" },
  ],
  "tenet-3": [
    { pic: "🎹", text: "Practice piano every day to learn a song" },
    { pic: "🌱", text: "Water a plant each day until it blooms" },
  ],
  "tenet-4": [
    { pic: "🎮", text: "Stop playing a game when time is up" },
    { pic: "🪑", text: "Keep your body still when you feel wiggly" },
  ],
  "tenet-5": [
    { pic: "🥋", text: "Stand tall against a much bigger partner" },
    { pic: "⚽", text: "Stay strong when the other team is far ahead" },
  ],
};
