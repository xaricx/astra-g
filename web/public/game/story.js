// The stories: what's written in them. What they do is in main.js.
export const TALES = {
  fl: { title: 'Fluffles', chapters: ['A free crate', 'It feeds itself', 'No, thank you', 'What to do with them', 'A good home'] },
};
export const FL = {
  offer: 'A man at the dock pushes a crate at you and hurries off. The label says: <b>“Free to a good home. Feeds itself.”</b><br>Something inside is purring.',
  begin: 'It climbs out, looks up at you, and falls asleep on the controls. You seem to have a fluffle.',
  ate: n => [`<b>A crate of food is empty.</b> There are ${n} fluffles now.`, `<b>Somebody ate the food.</b> You count ${n} fluffles. You count again.`, `<b>${n} fluffles.</b> None of them will say who ate the food.`][n % 3],
  grew: n => `<b>There are ${n} fluffles now.</b> Nobody saw how.`,
  many: 'They’re in the hold, the locker and your left boot. They’re lovely. There are just a lot of them. <b>Somebody at a port must want a few.</b>',
  sold: 'They pay well, and hold them like something precious. “Do they make more of these?” Yes. <b>Yes, they do.</b>',
  banned: at => `“No. Absolutely not.” Word has come from ${at}: <b>the docks are knee-deep in fluffles.</b> They’re banned here, and everywhere with a radio. “Ask a scholar. Something must eat them, back where they come from.”`,
  scholar: 'The scholar lets one sleep in her sleeve while she talks. “They come from a long way out. Everything there is quiet, they say, because of <b>the Grumble</b>. I suppose it eats them.”<br>So. What will you do?',
  sell: 'You’ll leave a few at each of three ports, and let them sort it out.',
  ship: 'You’ll slip them aboard somebody else’s ship. Get right beside a freighter, a courier or a miner of any faction.',
  hum: at => `You’ll go and find the Grumble. The scholar marks a spot in ${at}, and wishes the fluffles luck.`,
  left: k => ['', 'The dockmaster says no. Then he sees their faces. Three stay.', 'You leave the box by the door, knock, and walk away quickly. You hear somebody say “Oh!”', 'The last few go to a school.'][k],
  slipped: f => `You match their speed, open the hatch, and the whole warm heap rolls across. Somebody on the ${f} ship starts to laugh. <b>Then they stop.</b>`,
  endSell: 'By now every port has one asleep in the window, and every port is short of food. Three of them pay extra for it, and will for good.<br>One fluffle wouldn’t leave. <b>It’s been in your coat the whole time.</b>',
  endShip: f => `A ${f} warship falls in beside you with every light on. You reach for the guns. “We surrender,” says a very tired voice. “Please. <b>It’s full.</b>”<br>They’ve found homes for most of them. One has come back for you.`,
  endHum: 'It’s as big as a moon and covered in moss, and it isn’t eating anybody. <b>It hums.</b> One low note, so deep you feel it in the hull. All over the ship, the fluffles sit down, and sleep.<br>You leave them there, warm and quiet. All but one, who is already humming along.',
  name: 'It takes up no room, eats what you eat, and looks at you as if you hung the stars. What’s its name?',
  keep: n => `<b>${n}</b> is yours. When a pirate or a patrol stops you, show them. Nobody has ever said no to that face.`,
  cop: ['“Is that a… oh. <b>Oh, look at its feet.</b> Carry on, captain. We didn’t see a thing.”', '“Sir, this is a serious… does it do that with its nose <b>all the time?</b> On your way, captain.”', '“Nothing to report. <b>Nothing at all.</b> Could you hold it up again?”'],
  pirate: ['“Nobody said there’d be <b>a little one aboard</b>. Lads, guns down. Guns down!”', '“This is a robb… <b>is it sleepy?</b> It’s sleepy. Right. Engines on quiet.”', '“We were never here,” says the pirate, and then, much softer, <b>“bye-bye.”</b>'],
};
export const clean = s => String(s || '').replace(/[<>&"'`\\]/g, '').replace(/\s+/g, ' ').trim().slice(0, 14);
