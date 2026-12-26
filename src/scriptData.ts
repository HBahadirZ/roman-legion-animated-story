// Narration text per scene. Must match what was sent to ElevenLabs (public/vo/<id>.mp3).
export const SCENES: { id: string; text: string }[] = [
  {
    id: "s01",
    text: "It's the year 9 AD. You are twenty-four years old. You're standing ankle-deep in German mud, rain hammering on your helmet. And within the next few days, almost every man you know is going to be dead. To understand how you got here, we need to go back six years, to the day you signed your life away to Rome. This is life as a Roman legionary, seen through two lenses. Yours... and the man waiting for you in the forest.",
  },
  {
    id: "s02",
    text: "You're eighteen, the son of a farmer in northern Italy. The farm goes to your older brother, so you have two choices: stay poor, or join the legions. You choose the legions. At the recruiting station, an officer checks that you're a Roman citizen, that you're tall enough, that your eyes work, and that you have all your fingers. Then you swear the sacramentum: an oath to obey your commander and never desert. You've just signed up for twenty years of service, plus five more as a veteran on lighter duty. Many of the men who swear that oath beside you will never live to see the end of it.",
  },
  {
    id: "s03",
    text: "Training is brutal. You march with full kit three times a month. You practise against a wooden post with a wicker shield and a wooden sword, both about twice as heavy as the real thing. Then you get the real thing. A gladius: a short sword built for stabbing, not swinging. Two pila: heavy javelins with soft iron shanks that bend on impact, so the enemy can't throw them back. A big curved shield called a scutum. An iron helmet. Hobnailed sandals. And on top of all that, you carry your food, a cooking pot, a saw, a pickaxe, stakes for the camp wall, and a basket for moving dirt. Around thirty kilos, every single day. The soldiers had a nickname for themselves: Marius's mules.",
  },
  {
    id: "s04",
    text: "A standard day's march is about twenty Roman miles, roughly thirty kilometres, in five hours. And when you stop, you don't rest. You build. Every night in enemy territory, the army digs a ditch, piles up a rampart, and plants a wall of stakes. Inside, the tents go up in the same layout every time, so any soldier could find his way in the dark. You sleep in a leather tent with seven other men. That's your contubernium, your tent group. You eat together, march together, and share a mule. These eight men are the closest thing you'll have to a family. Because officially, you're not allowed one. A legionary can't legally marry while he serves.",
  },
  {
    id: "s05",
    text: "So what do you get for all this? Two hundred and twenty-five denarii a year. Not bad, until the army deducts your food, your clothing, your boots, your bedding, and a contribution to the burial fund, so your friends can afford to bury you. Step out of line, and the centurion's vine stick finds your back. Fall asleep on guard duty, and the men you were supposed to protect may beat you to death. And if a whole unit runs from battle, there's decimation: one man in ten, chosen by lot, killed by his own comrades. It's rare. But everyone knows the stories.",
  },
  {
    id: "s06",
    text: "Six years later, it's the summer of 9 AD. Your legion, the Eighteenth, is stationed deep in Germania, east of the Rhine. Rome believes this land is nearly tamed. Your general, Publius Quintilius Varus, is running it like a province: collecting taxes, holding courts, treating proud tribes like subjects. His most trusted local adviser is a young Germanic noble named Arminius. Arminius has served in the Roman army. He speaks Latin. He's a Roman citizen. Varus trusts him completely. That is a mistake.",
  },
  {
    id: "s07",
    text: "Now, let's switch lenses. You are a man of the Cherusci tribe. You're a farmer first. You live in a long wooden house, your family at one end and your cattle at the other. Your wealth is counted in cows. There's no professional army here. When war comes, every free man picks up a spear, called a framea, and a wooden shield. Most of you have no armour at all. What you do have is loyalty: to your family, your tribe, and the chief you've sworn to follow. And lately, the Romans have been taking. Taxes. Tribute. Roman judges deciding your disputes. Arminius has been visiting the villages, quietly. He has a plan.",
  },
  {
    id: "s08",
    text: "In September, Arminius brings Varus news: a tribe to the west has risen up. Varus decides to deal with it on the way to winter quarters. Three legions, the Seventeenth, Eighteenth and Nineteenth, plus auxiliaries, servants, wagons and mules. A column stretching for kilometres through unfamiliar forest. Arminius rides off, promising to gather allied warriors. He does gather warriors. Just not for Rome.",
  },
  {
    id: "s09",
    text: "Back to you, legionary. It's been raining for days. The track is narrow, the wagons sink into the mud, and the column has stretched so thin you can't see the front. Then the spears start coming out of the trees. Warriors hit the column, vanish, and strike again somewhere else. You can't form a line. Your rain-soaked shield is now dead weight. You try to break out toward open country. Near today's Kalkriese, the path squeezes between a hill and a bog, and along that hill, the Germans have built a wall. They're waiting behind it. Over several days, the forest swallows Rome's army. Varus, wounded, takes his own life. Three legions, somewhere between fifteen and twenty thousand men, simply cease to exist.",
  },
  {
    id: "s10",
    text: 'For the Cherusci farmer, it\'s the victory of a lifetime. The legions\' sacred eagle standards are carried off as trophies. Rome sends revenge campaigns, and over the following decades it even recovers the lost eagles. But it never again makes Germania a province. The Rhine becomes the edge of the empire for centuries. In Rome, the historian Suetonius tells us, Emperor Augustus beat his head against a door, crying: "Quintilius Varus, give me back my legions!" The numbers seventeen, eighteen and nineteen were never used for a legion again.',
  },
  {
    id: "s11",
    text: "Two men. The same forest. One was a professional soldier serving the most powerful state on Earth. The other was a farmer defending his land. Which one was the hero depends entirely on which lens you look through. Next time on Two Lenses: life as a medieval peasant, and the lord who owned the ground beneath your feet. Subscribe, so you don't miss it.",
  },
];

// Split on sentence-ending punctuation followed by a space. "9 AD." stays intact because the
// split requires a capital letter or quote after the space.
export const splitSentences = (text: string): string[] =>
  text.split(/(?<=[.!?])\s+(?=[A-Z"])/).map((s) => s.trim());
