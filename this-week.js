// ======================= THIS WEEK'S CONTENT =======================
// The only file that changes each week. The app code never needs to.
// Keep it in the same folder as index.html.
//
// Keep TWO weeks here: the one kids are on now, and the next one. The app
// switches by itself on Monday (San Jose time), so next week can be published
// on Saturday while kids finish this week's homework. Delete older weeks.
//
// For each week:
//   start    the Monday, like "2027-01-04". The app shows it the same way as the
//            Homework Assignments page in Slack: "1/4 to 1/7".
//   dates    only for an odd week, like "9/8 to 9/10" after a Monday holiday.
//            Leave it out the rest of the time.
//   game     the homework game: "match" (Tenet Match) or "stories" (Story game).
//            Pick a different one than the week before.
//   stories  one per tenet. `hint` shows after a wrong answer.
//            The hint is used in Tenet Match too, so make it about the tenet,
//            not about the story.
//   actions  for Tenet Match, 2 or more per tenet. `pic` is one emoji.
// Stories and actions are also used in the 5 Tenets section, so fill in both.
//
// Tenet ids (don't rename these):
//   tenet-1 Courtesy, tenet-2 Integrity, tenet-3 Perseverance,
//   tenet-4 Self-Control, tenet-5 Indomitable Spirit
//
// Writing tips: the players are 6 to 12. Use short everyday sentences about
// school, home or class. Each one should fit only ONE tenet, and should never
// say the tenet's name.

const HOMEWORK_WEEKS = [
  {
    start: "2026-12-28",
    game: "match",
    stories: {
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
    },
    actions: {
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
    },
  },
  {
    start: "2027-01-04",
    game: "stories",
    stories: {
      "tenet-1": {
        text: "A new kid sits alone at lunch. You smile, say hi, and ask if they want to sit with you.",
        hint: "Think about being kind and polite to the people around you.",
      },
      "tenet-2": {
        text: "You got one answer wrong, but your teacher marked it right. You show your teacher the mistake.",
        hint: "Think about being honest, even when nobody else would know.",
      },
      "tenet-3": {
        text: "You keep missing the kick pad. You practice every day for a month, and now you hit it every time.",
        hint: "Think about sticking with something, a little at a time, until you learn it.",
      },
      "tenet-4": {
        text: "Your little brother knocks over your block tower. You want to yell, but you count to ten first.",
        hint: "Think about being the boss of your own hands, words, and feelings.",
      },
      "tenet-5": {
        text: "Your team is losing by a lot, and everyone wants to quit. You stand up tall and keep fighting.",
        hint: "Think about being brave when something feels too big or too hard.",
      },
    },
    actions: {
      "tenet-1": [
        { pic: "🎒", text: "Help someone carry a heavy bag" },
        { pic: "🧹", text: "Help a friend clean up their mess" },
      ],
      "tenet-2": [
        { pic: "🍪", text: "Say it was you who ate the last cookie" },
        { pic: "📝", text: "Do your own work and never copy" },
      ],
      "tenet-3": [
        { pic: "🧩", text: "Work on a big puzzle all week until it's done" },
        { pic: "🏊", text: "Go to swim class each week until you can swim" },
      ],
      "tenet-4": [
        { pic: "🎁", text: "Wait to open a present until it's time" },
        { pic: "🙋", text: "Raise your hand and don't shout out" },
      ],
      "tenet-5": [
        { pic: "🎤", text: "Sing on stage even when you feel scared" },
        { pic: "🏔️", text: "Face the tallest climbing wall bravely" },
      ],
    },
  },
];
