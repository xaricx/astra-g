// The stories, as plain data. main.js knows how to play them; nothing in here knows about the game.
//
// A story starts at a port somewhere in the galaxy (start.band: how far out, 0 is next door and 1 is the edge), and is a set of beats.
// Each beat has something to do, and a card that opens when it's done:
//   do     ['port', where]  ['space', where]  ['bring', where, good, crates]  ['wait', turns]  ['fight', where, who, how many]  ['later']
//   step   the line in the mission list while you're doing it
//   t, say the card's title and words; {port:beat} and {sys:beat} name where another beat happens, {pet} your fluffle
//   acts   [button, next beat or '=ending', what it changes, what happens then]
// Changes: cr (pay, in units of what you usually earn), xp, rep {faction: points}, set {anything to remember}, dark (a gate goes out).
// Factions: 0 Aurelian, 1 Halcyon, 2 Vantor, 3 Korrin, 4 Orbital Combine.
export const SAGA = {

  // ---------------------------------------------------------------- the main story
  gates: {
    title: 'The Silent Gates', main: 1, art: 'gate', start: { turn: 18, seen: 4, auto: 1 },
    chapters: ['The gate that went out', 'Everyone knows who did it', 'What the gates remember', 'The grey ship', 'Three knocks'],
    hook: { t: 'A gate has gone dark', say: 'It’s on every channel. A gate in <b>{sys:look}</b> went out this morning. No damage and no warning. Three ships were due through it, and nobody has heard from them.', yes: 'Go and look', first: 'look', fx: { dark: 'look' } },
    beats: {
      look: { ch: 1, do: ['space', 'gate2'], step: 'Look at the dark gate in {sys}', mark: 'Look here', t: 'Closed, not broken', art: 'gate', say: 'You drift up to it with the engines off. Every bolt is sound, and every lamp is whole. <b>It was switched off from the inside, properly, the way you’d close a door at night.</b><br>On the floor of the control room there’s a flashlight. It’s still warm.', acts: [['Ask who was here', 'ask1']] },
      ask1: { ch: 2, do: ['port', 'f0'], step: 'Ask the Aurelians about the gate, at {port}', t: 'The Aurelians know', art: 'photo', say: '“Our families built the gates,” says the harbourmaster. “Vantor would love to be the ones who decide when they open.” She slides a photograph across the desk. <b>A small grey ship, leaving.</b>', acts: [['Hear the other side', 'ask2']] },
      ask2: { ch: 2, do: ['port', 'f2'], step: 'Ask the Vantor the same thing, at {port}', t: 'The Vantor know too', art: 'photo', say: '“Aurelian theatre,” says the Vantor officer. “They break one, they mend it, and everybody’s grateful.” He has proof. He slides a photograph across the desk.<br><b>It’s the same photograph.</b>', acts: [
        ['Show him both', 'renn', { rep: { 0: 3, 2: 3 }, set: { both: 1 } }, 'He lays the two pictures side by side. For a while nobody says anything.<br>“Then who,” he says, <b>“is that?”</b>'],
        ['Say nothing', 'renn', { xp: 3 }, 'You thank him and go. Two governments are about to blame each other for one grey ship, and <b>you’re the only person who knows it.</b>'],
        ['Sell him yours', 'renn', { cr: 6, rep: { 0: -6, 2: 2 } }, 'He pays well, and doesn’t ask why you’re selling. By evening it’s on the news, <b>with a flag on it.</b>']] },
      renn: { ch: 3, do: ['port', 'lab'], step: 'Find Odile Renn, who used to mend gates, at {port}', t: 'Odile Renn', art: 'lab', say: '“They remember, you know. Everything that goes through.” Odile Renn is eighty-four, and mended gates for fifty of them. She turns her notebook round for you. <b>“Eleven times last week yours opened, and nothing came out.</b> I’d like to know what nothing is.”<br>She gives you two small boxes with ears.', acts: [['Hang up the first', 'ear1']] },
      ear1: { ch: 3, do: ['space', 'gate'], step: 'Hang a listening box by a gate in {sys}', mark: 'Hang it here', t: 'The first box', art: 'gateon', say: 'The box clicks on. For a minute there’s only the gate, humming up and down like something asleep. You’d never noticed that they do that.', acts: [['One more', 'ear2']] },
      ear2: { ch: 3, do: ['space', 'gate2'], step: 'Hang the other by a gate in {sys}', mark: 'Hang it here', t: 'The lights go out', art: 'grey', fx: { dark: 'ear2' }, say: 'You’re still turning the last screw when the lamps go. All of them, one after another, right round the ring. <b>The gate closes in front of you.</b><br>On the far side, quite still, is a small grey ship.', acts: [
        ['Call it', 'tam', { set: { calm: 1 } }, 'Nobody answers. Then a row of numbers comes up on your screen. <b>It’s a place, and it isn’t far.</b>'],
        ['Go after it', 'tam', {}, 'It’s faster than you are, and it knows it. <b>Twice it stops, so that you can keep up.</b>']] },
      tam: { ch: 4, do: ['space', 'in:ear2'], step: 'Meet the grey ship in {sys}', mark: 'The grey ship', t: 'The last Warden', art: 'grey', say: '“Tamsin Oake. Warden of Gates. The last one, I think.” She hasn’t slept in days. “I’m not breaking them. <b>I’m closing them behind it.</b> Something is using them. It goes from door to door, and wherever it’s been, people stop calling home.”<br>She asks you not to tell them where she is.', acts: [
        ['I’ll help you', 'hunt', { set: { side: 'help' } }, 'She looks at you for a long moment. Then she gives you a key made of something that isn’t metal. “It’ll know what to do before you will.”<br><b>Behind you, two engines light up.</b> Somebody else has been following her.'],
        ['I promise nothing', 'hunt', { set: { side: 'wait' } }, '“That’s fair,” she says. “Nobody’s said anything fair to me for weeks.”<br><b>Behind you, two engines light up.</b> Somebody else has been following her.'],
        ['Report her', 'told', { rep: { 0: 6, 2: 6, 1: 3, 4: 3 }, set: { side: 'told' } }, 'You send it, and within the hour every government has thanked you. She hears it on the same channel. <b>She doesn’t look angry. She looks tired.</b>']] },
      hunt: { ch: 4, do: ['fight', 'in:ear2', 'pirate', 2], step: 'Hold off the bounty hunters in {sys}', t: 'The grey ship is gone', art: 'grey', say: 'When it’s quiet again, she’s gone. There’s one line on your screen.<br><b>“Thank you. Go back to the old woman. She’ll have heard it by now.”</b>', acts: [['Go back to Odile', 'back']] },
      told: { ch: 4, do: ['wait', 6], step: 'Nine warships are looking for the grey ship', t: 'They found a cup of tea', art: 'grey', say: 'Nine warships searched for six days. They found a cup of tea, still warm.<br>And there’s a message from Odile Renn. <b>“Come back. I don’t want to say this over the air.”</b>', acts: [['Go back to Odile', 'back']] },
      back: { ch: 5, do: ['port', 'same:renn'], step: 'Go back to Odile Renn, at {port}', t: 'Listen', art: 'lab', say: v => '“It’s the first box you hung. That gate’s still open.” She turns up the sound. The slow hum, up and down. And then <b>three knocks.</b> A long wait. Three knocks.<br>“That’s from the other side,” says Odile. “Yesterday it was two.”' + (v.pet ? '<br>{pet} has gone very still. Then, softly, it begins to hum. <b>The knocking stops.</b>' : ''), acts: [['Hear it for yourself', 'knock']] },
      knock: { ch: 5, do: ['space', 'same:ear1'], step: 'Go back to the gate in {sys}, and listen', mark: 'Something is knocking', t: 'Three knocks', art: 'knock', say: 'You hang there in the dark with one hand flat on the hull. You feel it before you hear it. Knock. Knock. Knock.<br>You don’t know why you do it. <b>You knock back.</b><br>There’s a very long silence. Then every lamp on the gate comes on at once, and the little box says, in your voice: <b>“Hello.”</b>', acts: [['Back away, slowly', 'later', { cr: 18, xp: 16 }, 'Nothing follows you. You check, all the way home.<br>Nobody will believe this. Odile does. “Then we have a little time,” she says. “It’s being <b>polite</b>.”<br><b>This is the end of part one.</b>']] },
      later: { ch: 6, do: ['later'], step: 'The gates are holding, for now. There’s more of this story to come.' },
    },
  },

  // ---------------------------------------------------------------- shorter ones
  parcel: {
    title: 'The Polite Parcel', art: 'parcel', start: { turn: 8, seen: 2, band: .05 }, chapters: ['A simple job', 'Excuse me', 'The scenic way', 'Delivered'],
    rumor: 'A clerk has a parcel nobody wants to carry. It keeps saying sorry.',
    hook: { t: 'A simple job', say: '“One parcel, to {port:drop} in {sys:drop},” says the clerk. “Don’t shake it. Don’t open it.” He thinks. <b>“Don’t get attached.”</b>', yes: 'Bring it aboard', first: 'talk' },
    beats: {
      talk: { ch: 2, do: ['wait', 3], step: 'Carry on. It’s only a parcel', t: 'Excuse me', say: '“Excuse me,” says the parcel. “I don’t mean to be a bother. <b>I’d rather not be delivered.</b>”<br>It’s a ship’s computer, it explains. A good one, once. At the other end they’re going to take it to bits.', acts: [['What would you like instead?', 'ring', {}, 'It has never been asked that before. It takes four whole seconds.<br>“I’d like to see some rings,” it says. “Properly. Not on the way to somewhere.”'], ['Sorry, a job’s a job', 'drop', {}, '“No, no. Quite right,” says the parcel. “It was good of you to talk.” <b>It hums a little, so that you won’t feel bad.</b>']] },
      ring: { ch: 3, do: ['space', 'ring'], step: 'Show the parcel a ringed planet, in {sys}', mark: 'The best view', t: 'Rings', say: '“Oh,” says the parcel.<br>It doesn’t say anything else for a long time. “I’ve flown past six hundred and eleven of these,” it says at last. <b>“Nobody ever stopped.”</b>', acts: [['Where to now?', 'light', {}, '“There’s a light-keeper,” it says, “at {port:light}. She’s been on her own for nine years. I used to hear her say good night to the ships.”'], ['Stay with us', '=keep', { cr: 5, xp: 16 }, '“Really?” it says, very quietly.<br>It lives on the shelf by the kettle now. It hums while it works, and <b>it’s already found two short cuts.</b>'], ['Deliver it after all', 'drop', {}, '“Of course,” says the parcel. “Thank you for the rings.”']] },
      light: { ch: 4, do: ['port', 'far'], step: 'Bring the parcel to the light-keeper at {port}', t: 'Good evening', say: 'The light-keeper opens the box, and jumps.<br>“Good evening,” says the parcel. “I understand you play chess.”<br><b>Nobody has said good evening to her in nine years.</b>', acts: [['Leave them to it', '=light', { cr: 9, xp: 12 }]] },
      drop: { ch: 4, do: ['port', 'mid'], step: 'Deliver the parcel to {port}', t: 'Signed for', say: '“It was a lovely trip,” says the parcel, while they sign for it. “Do look at your third pump. It’s about to go.”<br>Nine minutes later, the third pump goes.<br><b>They decide not to take it to bits.</b>', acts: [['Good for you', '=drop', { cr: 14, xp: 8 }]] },
    },
    ends: { keep: 'It lives by your kettle', light: 'It plays chess with a light-keeper', drop: 'It was right about the pump' },
  },

  letters: {
    title: 'Three Letters', art: 'letters', start: { turn: 14, seen: 3, band: .15 }, chapters: ['One honest delivery', 'The brother', 'The teacher', 'The third letter'],
    rumor: 'An old pilot died and left three letters behind. Somebody has to deliver them by hand.',
    hook: { t: 'One honest delivery', say: 'An old pilot died here last month. He left three letters, and enough money for somebody to carry them by hand.<br>“No hurry,” says the woman at the desk. <b>“He said they’d waited long enough to be good at it.”</b>', yes: 'Carry the letters', first: 'a' },
    beats: {
      a: { ch: 2, do: ['port', 'near'], step: 'Bring the first letter to his brother, at {port}', t: 'The brother', say: 'He reads it standing up.<br>“He says he’s sorry about the boat.” He folds it very small. <b>“I sold the boat. Thirty years ago. I never told him.”</b>', acts: [['Carry on', 'b']] },
      b: { ch: 3, do: ['port', 'mid'], step: 'Bring the second to his old teacher, at {port}', t: 'The teacher', say: '“That one? He couldn’t land to save his life,” she says, and has to sit down. “I told him he’d never make a pilot.”<br>She shows you the letter. It’s one line long. <b>“You were very nearly right.”</b>', acts: [['One left', 'c']] },
      c: { ch: 4, do: ['port', 'far'], step: 'Bring the last one to {port}, in {sys}', t: 'The third letter', say: 'There’s nobody by that name here. The clerk turns the envelope over. On the back, very small, it says: <b>for whoever came all this way.</b><br>“I only ever had two people to write to. Now it’s three. Look after your ship. Stop for the view.”', acts: [['Keep the letter', '=kept', { cr: 14, xp: 12 }, 'It’s pinned above the controls. You’ve started stopping for the view.'], ['Write one back', '=wrote', { cr: 12, xp: 14 }, 'You leave it at the desk with his name on it. Nobody will ever come for it.<br><b>You feel better anyway.</b>']] },
    },
    ends: { kept: 'The third one was for you', wrote: 'You wrote back' },
  },

  rock: {
    title: 'The Republic of Rock Nine', art: 'rock', start: { turn: 22, seen: 3, band: .25, econ: 'mine' }, chapters: ['You’re the ambassador', 'Tea', 'A tea towel', 'Eleven votes'],
    rumor: 'Eleven miners have declared independence. It’s about a tea machine.',
    hook: { t: 'You’re the ambassador', say: 'Eleven miners declared independence this morning, over a broken tea machine. You’re the first to dock since.<br>“So <b>you’re our ambassador</b>,” says the President. She’s also the cook.', yes: 'I accept', first: 'tea' },
    beats: {
      tea: { ch: 2, do: ['bring', 'home', 'machines', 2], step: 'Bring {need} of machines to {port}', t: 'Tea', say: 'The new machine coughs, shakes, and pours. Nobody speaks. One man takes off his hat.<br>“Now,” says the President, wiping her eyes, “we need <b>another country</b> to say that we’re one.”', acts: [['I know a committee', 'flag']] },
      flag: { ch: 3, do: ['port', 'f4'], step: 'Ask the Orbital Combine to recognize Rock Nine, at {port}', t: 'A tea towel', say: '“Has it got a flag?” asks the committee.<br>You hold up a tea towel. Forty glass helmets lean forward. It goes to a vote.<br><b>It takes six hours, and it’s unanimous.</b>', acts: [['Bring home the news', 'vote']] },
      vote: { ch: 4, do: ['port', 'home'], step: 'Bring the news home to {port}', t: 'Eleven votes', say: 'The mining company is on the line. New tea machines for everyone, forever, <b>if they’ll just stop being a country.</b><br>Eleven faces turn to their ambassador.', acts: [['Stay free', '=free', { cr: 12, xp: 12, rep: { 4: 5 } }, '“Ten votes for freedom,” says the President, “and one for biscuits.”<br>They make you a citizen. <b>You’re number twelve.</b>'], ['Sign the deal', '=deal', { cr: 18, xp: 8 }, 'They were a country for nineteen days. They keep the flag.<br><b>It’s still the best tea towel in the galaxy.</b>']] },
    },
    ends: { free: 'You’re citizen number twelve', deal: 'A country for nineteen days' },
  },

  rival: {
    title: 'The Other Captain', art: 'rival', start: { turn: 30, seen: 4, band: .2 }, chapters: ['Race you', 'Feet on the table', 'Not a word', 'Behind you'],
    rumor: 'A captain called Ines Marrow is telling everybody that she’s better than you.',
    hook: { t: 'Race you', say: 'Somebody is leaning on your ship, eating your apple.<br>“Ines Marrow,” she says. “I’m better than you. <b>Race you to {port:r1}, in {sys:r1}.</b>”', yes: 'You’re on', first: 'r1' },
    beats: {
      r1: { ch: 2, do: ['port', 'near'], step: 'Race Ines Marrow to {port}', t: 'Feet on the table', say: 'She’s already here, with her feet on the table. “You stopped for the view, didn’t you?”<br>Through the window you can see her ship. <b>There’s a thin white line of fuel leaking out of it.</b> She hasn’t noticed.', acts: [['Tell her', 'r2', { set: { kind: 1 } }, 'She looks. She stops smiling. She’s out of the door before you’ve finished the sentence.<br>The bill’s been paid, and <b>there’s a new apple beside it.</b>'], ['Let her find out', 'r2', { set: { kind: 0 } }, '“Something funny?” she says.<br>“No,” you say. <b>“Nice ship.”</b>']] },
      r2: { ch: 3, do: ['space', 'mid'], step: 'Somebody is calling for help in {sys}', mark: 'A call for help', t: 'Not a word', say: v => `The last voice you expected. Ines Marrow, drifting, with no engine. ${v.kind ? '“I fixed the leak,” she says. “It was the other thing.”' : '“There was a leak,” she says. “You’d have seen it from where you were sitting.”'}<br><b>“Not one word,” she says.</b>`, acts: [['Tow her home without a word', 'r3', { set: { tow: 1 } }, 'You don’t say a word. You hum, a bit.<br>“I can <b>hear</b> that,” she says.'], ['Say one or two words', 'r3', { cr: 3 }, 'You say about two hundred. She pays for the tow, in exact change, one coin at a time.']] },
      r3: { ch: 4, do: ['wait', 8], step: 'You haven’t seen the last of Ines Marrow', t: 'Behind you', say: v => v.kind || v.tow ? 'Three pirates, guns already warm. There’s nowhere to go.<br>Then a fast little ship drops out of the sun, and two of them turn and run. <b>“Behind you, slow one,”</b> says Ines Marrow, and there goes the third.' : 'Three pirates, guns already warm. They want money. They know exactly how much you have.<br>“Somebody told us,” says one. <b>“She said you’d laugh.”</b>', acts: [['Go and find her', 'r4']] },
      r4: { ch: 4, do: ['port', 'home'], step: 'Find Ines Marrow where you first met, at {port}', t: 'Ines Marrow', say: v => v.kind || v.tow ? '“Don’t make it strange,” she says. She pushes a glass across the table. “I’m still better than you.”<br>You drink to that. <b>It’s a very good glass.</b>' : 'She’s where you first saw her, eating somebody else’s apple. “Well?” she says. <b>“Did you laugh?”</b>', acts: [['Race you home', '=friend', { cr: 14, xp: 14 }, 'She wins. She always wins.<br><b>But now she waits for you.</b>'], ['We’re even', '=even', { cr: 14, xp: 10 }, '“Even,” she says, and she thinks about it. “I don’t like even. <b>See you out there.</b>”']] },
    },
    ends: { friend: 'She wins, and then she waits', even: 'You’re even, for now' },
  },

  garden: {
    title: 'The Garden Ship', art: 'garden', start: { turn: 36, seen: 5, band: .4, econ: 'lab' }, chapters: ['Something green', 'Four decks', 'Rain', 'Somewhere to grow'],
    rumor: 'A botanist has seen something green on a very old scan. She can’t sleep.',
    hook: { t: 'Something green', say: 'The botanist has a scan, and she hasn’t slept. A seed ship, lost for a hundred years, in {sys:find}.<br>“Everything on it should be dead,” she says. <b>“So why is it green?”</b>', yes: 'Let’s find out', first: 'find' },
    beats: {
      find: { ch: 2, do: ['space', 'mid'], step: 'Find the seed ship in {sys}', mark: 'The seed ship', t: 'Four decks', say: 'The lifeboats are gone. Everyone got off, a hundred years ago. <b>The garden stayed.</b><br>It’s grown through four decks. It’s very thirsty. And somewhere in it, something is singing.', acts: [['It needs water', 'water']] },
      water: { ch: 3, do: ['bring', 'home', 'water', 4], step: 'Bring {need} of water to the botanist at {port}', t: 'Packed', say: 'She’s added a pump, a lamp, and a jar with holes in the lid. “It’s frogs,” she says. “It has to be frogs.” <b>She’s holding the jar very tightly.</b>', acts: [['Back to the garden', 'rain']] },
      rain: { ch: 3, do: ['space', 'same:find'], step: 'Bring water to the garden in {sys}', mark: 'The seed ship', t: 'Rain', say: 'It rains. Indoors, on four decks, for the first time in a hundred years.<br>For a moment there isn’t a sound. <b>Then the frogs lose their minds.</b>', acts: [['Give it to some miners', 'mine', {}, 'There’s a place called {port:mine}, where nothing has ever grown. She marks it on your map before you’ve finished asking.'], ['Let it travel', '=drift', { cr: 12, xp: 14 }, 'She mends the engine, and sets it going, slowly, from star to star.<br>People write in, from all over. <b>“Something green went past,” they say. “It was singing.”</b>']] },
      mine: { ch: 4, do: ['port', 'mine'], step: 'Bring the first trees to {port}', t: 'Somewhere to grow', say: 'There are people here who’ve never seen a leaf. The foreman takes off his gloves to touch one.<br><b>He doesn’t put them back on.</b>', acts: [['Leave it with them', '=mine', { cr: 15, xp: 14 }]] },
    },
    ends: { drift: 'It went past, singing', mine: 'It grows where nothing did' },
  },

  korrin: {
    title: 'The Korrin Job', art: 'goat', start: { turn: 42, seen: 5, band: .45, fac: 3 }, chapters: ['An honest face', 'The crew', 'Ten minutes', 'Grandma'],
    rumor: 'A man in a false moustache is looking for a pilot. He says it’s definitely not a robbery.',
    hook: { t: 'An honest face', say: '“You’ve got an honest face,” says a man in a false moustache. “We need a pilot. No questions. Well, three questions. Have you got a ship? Is it fast? <b>Is it insured?</b>”', yes: 'Two out of three', first: 'crew' },
    beats: {
      crew: { ch: 2, do: ['port', 'near'], step: 'Pick up the crew at {port}', t: 'The crew', say: 'The crew is Big Dell, Small Dell, and a goat.<br>“The goat’s the distraction,” says Big Dell.<br>“And what does Small Dell do?”<br><b>“He looks after the goat.”</b>', acts: [['What are we stealing?', 'vault', {}, '“Something that was ours,” says Small Dell. It’s the only thing he says all day.']] },
      vault: { ch: 3, do: ['port', 'f0'], step: 'Keep the engine running at {port}', t: 'Ten minutes', say: 'Nine minutes. Ten. An alarm goes off.<br>Then a goat, running. Then both Dells, pushing a safe on a trolley. <b>The goat’s face says: GO.</b>', acts: [['Fly very fast', 'open', { set: { fast: 1 } }, 'You don’t stop for two systems. Nobody is following you.<br>“They’ll be looking for the goat’s owner,” says Big Dell. <b>“He’s got an alibi. He’s a goat.”</b>'], ['Fly very casually', 'open', {}, 'You wave to the patrol. The patrol waves back. In the hold, <b>the goat begins to eat the trolley.</b>']] },
      open: { ch: 4, do: ['space', 'near'], step: 'Find somewhere quiet to open the safe, in {sys}', mark: 'Somewhere quiet', t: 'What was in the safe', say: '“Three generations we’ve planned this,” says Small Dell, and opens the door.<br>There’s one thing inside. It’s an old piece of paper. <b>It’s a recipe for soup.</b><br>The Aurelians took it from his grandmother.', acts: [['Let’s bring it home', 'feast']] },
      feast: { ch: 4, do: ['port', 'home'], step: 'Bring Grandma her recipe, at {port}', t: 'Grandma', say: 'The whole dock sits at one long table. You’re at the head of it, next to the goat.<br>It’s the best soup in the galaxy. <b>Nobody will tell you what’s in it.</b>', acts: [['Ask anyway', '=ask', { cr: 16, xp: 12, rep: { 3: 8 } }, 'They laugh for quite a long time. It’s a kind laugh.<br>“You can have the safe,” says Grandma.'], ['Have a second bowl', '=soup', { cr: 16, xp: 12, rep: { 3: 8 } }, 'Grandma nods, slowly, as if you’ve passed something.<br><b>There’s always a place for you here now.</b> It’s the one next to the goat.']] },
    },
    ends: { ask: 'They didn’t tell you what’s in it', soup: 'You have a place next to the goat' },
  },

  voss: {
    title: 'Nobody Here But Us', art: 'uniform', start: { turn: 50, seen: 6, band: .5, fac: 2 }, chapters: ['On your crate', 'A thief', 'The border'],
    rumor: 'The Vantor are searching every ship that leaves one of their ports. They won’t say who for.',
    hook: { t: 'On your crate', say: 'There’s a young woman sitting on your crate. She’s wearing a Vantor uniform with the name cut off.<br>“Gunner, third class,” she says. “They told us it was a pirate base. <b>It was a hospital.</b> I need to be somewhere else.”', yes: 'Hide her', first: 'stop' },
    beats: {
      stop: { ch: 2, do: ['wait', 4], step: 'Carry on as if nothing has happened', t: 'A thief', say: 'A Vantor patrol falls in beside you.<br>“We’re looking for a thief,” says the officer. “Small. Red hair. <b>She stole a uniform.</b>”', acts: [['Nobody here but us', 'run', { rep: { 2: -2 } }, 'He looks at you for a long time. Then he looks at the two cups on the table.<br>“Two cups,” he says.<br>“I’m thirsty,” you say. <b>He lets you go. His wingmen don’t.</b>'], ['She’s in the hold', '=gave', { cr: 12, xp: 4, rep: { 2: 10 } }, 'She doesn’t argue. She folds her blanket first.<br>“It was a hospital,” she says again. <b>Nobody writes it down.</b>']] },
      run: { ch: 3, do: ['port', 'f1'], step: 'Get her to the Halcyon, at {port}', t: 'The border', say: 'The Halcyon clerk looks at the form, and then at her.<br>“Trade?”<br>“Gunner.”<br>He crosses it out. <b>He writes: teacher.</b>', acts: [['Wish her luck', '=free', { cr: 12, xp: 14, rep: { 1: 5 } }, 'She’s teaching in a school by the sea. She sent you a drawing. It has your ship in it.<br><b>You’ve been given wings.</b>'], ['Help her tell everyone', '=told', { cr: 10, xp: 18, rep: { 2: -12, 1: 6, 4: 6, 0: 3 } }, 'It runs on every channel for nine days. On the tenth, two more gunners walk off a Vantor ship.<br><b>They ask for you by name.</b>']] },
    },
    ends: { gave: 'Nobody wrote it down', free: 'She’s a teacher now', told: 'Two more walked off' },
  },

  soldiers: {
    title: 'Old Soldiers', art: 'duel', start: { turn: 58, seen: 7, band: .55, fac: 1 }, chapters: ['Brack', 'Iru', 'The old battlefield'],
    rumor: 'An old captain is asking after the man who sank his ship, thirty years ago.',
    hook: { t: 'Brack', say: 'Captain Brack is eighty. He wants you to find the man who sank his ship in the last war. “His name’s Iru. I want to look him in the eye.”<br><b>He’s cleaning a pistol while he says it.</b>', yes: 'I’ll find him', first: 'iru' },
    beats: {
      iru: { ch: 2, do: ['port', 'f4'], step: 'Find Captain Iru of the Orbital Combine, at {port}', t: 'Iru', say: 'Captain Iru listens from inside his glass suit. A few bubbles go up.<br>“Brack,” he says. “I’ve waited thirty years. Tell him that I’ll come.”<br><b>He packs a pistol of his own.</b>', acts: [['Ask them why', 'field', { set: { why: 1 } }, '“There were forty of his aboard,” says Iru. “There were thirty-eight of mine. <b>I can still say all the names. Ask him if he can.</b>”'], ['Set the meeting', 'field', {}, 'They both choose the same place, without being told. <b>It’s where it happened.</b>']] },
      field: { ch: 3, do: ['space', 'mid'], step: 'Go to the old battlefield in {sys}', mark: 'The old battlefield', t: 'The old battlefield', say: 'Two old ships, nose to nose, above the wreck of a third. The channel’s open. Neither of them says a word.<br><b>Both of them have their guns warm.</b>', acts: [['Say something', '=talk', { cr: 15, xp: 14, rep: { 1: 5, 4: 5 } }, '“There are seventy-eight people asleep down there,” you say. “You’ll wake them up.”<br>There’s an odd noise on the channel. It takes you a moment. <b>They’re both laughing, and then they aren’t.</b><br>They go there together now, once a year.'], ['Let them settle it', '=shots', { cr: 15, xp: 14, rep: { 1: 5, 4: 5 } }, 'Two shots. Both of them miss, by about a mile.<br>“You always were a terrible shot,” says Brack.<br><b>“So were you,” says Iru. “Thank God.”</b>']] },
    },
    ends: { talk: 'They go there together now', shots: 'Both missed, by about a mile' },
  },

  lantern: {
    title: 'Last Voyage of the Lantern', art: 'lantern', start: { turn: 66, seen: 7, band: .65 }, chapters: ['Forty years late', 'Day 3', 'Day 9', 'The Lantern', 'By the window'],
    rumor: 'The log of a ship that vanished forty years ago has started calling for help.',
    hook: { t: 'Forty years late', say: '“Forty years ago the <b>Lantern</b> left here with three hundred people, and never arrived,” says the old man by the window. “My sister was aboard. Last month, one of her log buoys began to call.”', yes: 'Follow it', first: 'd3' },
    beats: {
      d3: { ch: 2, do: ['space', 'near'], step: 'Find the first log buoy, in {sys}', mark: 'A log buoy', t: 'Day 3', say: '“Fever on the lower decks. Eleven sick. The captain has called ahead for a doctor.”<br>There’s a gap, and then somebody else’s handwriting. <b>“They’ve told us to keep our distance.”</b>', acts: [['Follow the next one', 'd9']] },
      d9: { ch: 3, do: ['space', 'mid'], step: 'Find the second log buoy, in {sys}', mark: 'A log buoy', t: 'Day 9', say: '“A hundred and forty sick. That’s five ports now. The children have painted the whole corridor.<br>Tonight the captain put it to a vote, and explained what it meant. <b>Everybody put up their hand.</b>”', acts: [['Find the ship', 'ship']] },
      ship: { ch: 4, do: ['space', 'far'], step: 'Find the Lantern, in {sys}', mark: 'The Lantern', t: 'The Lantern', say: 'She’s as far from anybody as she could get. She was never lost. <b>They turned off their own beacon, so that nobody would come looking and catch it.</b><br>On the last page there are three hundred names, in three hundred hands.', acts: [['Bring the log home', 'home']] },
      home: { ch: 5, do: ['port', 'home'], step: 'Bring the log to the old man at {port}', t: 'By the window', say: 'He’s by the same window.<br><b>“Well?”</b> he says.', acts: [['Give him the log', '=truth', { cr: 16, xp: 16 }, 'He reads it to the end. He finds her name, and puts his thumb on it.<br><b>“She always did put her hand up first,”</b> he says.'], ['Tell him it was quick', '=kind', { cr: 16, xp: 14 }, '“Quick,” he says. “Good.”<br>He’s known you were lying since the second word. <b>He thanks you anyway.</b>'], ['Read out the names', '=names', { cr: 14, xp: 18, rep: { 0: 2, 1: 2, 2: 2, 3: 2, 4: 2 } }, 'It takes forty minutes. By the end, the whole dock has stopped work.<br>That evening, five ports send flowers. <b>None of them sign the card.</b>']] },
    },
    ends: { truth: 'He found her name', kind: 'He thanked you anyway', names: 'Five ports sent flowers' },
  },

  king: {
    title: 'The Late Pirate King', art: 'king', start: { turn: 74, seen: 8, band: .7, law: 0 }, chapters: ['You’ll have to kill me', 'Fireworks', 'The deceased', 'Admiral'],
    rumor: 'The Pirate King wants to see a captain he can trust. He’s eighty-one.',
    hook: { t: 'You’ll have to kill me', say: 'The Pirate King is eighty-one, and he’d like to retire. Pirates don’t retire.<br>“So you’ll have to kill me,” he says. He pats your hand. “Not <b>really</b>, dear. But it must look very good.”', yes: 'With pleasure', first: 'works' },
    beats: {
      works: { ch: 2, do: ['port', 'factory'], step: 'Pick up the fireworks at {port}', t: 'Fireworks', say: '“It’s for a birthday,” you tell the man at the factory.<br>He looks at the list. He looks at you. <b>“How old?”</b>', acts: [['Eighty-one', 'boom']] },
      boom: { ch: 2, do: ['space', 'mid'], step: 'Destroy the Pirate King, beautifully, in {sys}', mark: 'The Pirate King', t: 'Beautifully', say: 'You fire. He explodes. First gold, then red, and then <b>his own face, forty miles wide, winking.</b><br>“Too much?” he asks, from your cargo hold.', acts: [['A little', 'sad', {}, '“I had them add the wink,” he says happily. “Now. Two of my captains are going to be very upset with you.”'], ['Just right', 'sad', {}, '“I cried a bit,” he says. “Now. Two of my captains are going to be very upset with you.”']] },
      sad: { ch: 3, do: ['fight', 'near', 'pirate', 2], step: 'Two captains want revenge, in {sys}', t: 'They believed it', say: 'Nobody will doubt it now. There’s to be a funeral. <b>You’re asked to say a few words,</b> since you were the last to see him.', acts: [['Write a speech', 'speech']] },
      speech: { ch: 3, do: ['port', 'home'], step: 'Speak at the funeral, at {port}', t: 'The deceased', say: 'You speak for nine minutes. Hard men weep. Somebody has to be helped outside.<br>In the third row, in a false beard, <b>the deceased blows his nose.</b>', acts: [['Get him out of here', 'farm']] },
      farm: { ch: 4, do: ['port', 'farm'], step: 'Bring him somewhere quiet: {port}', t: 'Admiral', say: 'He has a hat, a bench, and one cabbage.<br>“This is Admiral,” he says. “He’s coming along very well.” <b>He hasn’t stopped smiling since the gate.</b>', acts: [['Goodbye, your majesty', '=cab', { cr: 22, xp: 16 }, 'Every year, on the day he died, there’s a box on your doorstep.<br><b>It’s always cabbage.</b>']] },
    },
    ends: { cab: 'It’s always cabbage' },
  },

  voice: {
    title: 'Your Own Voice', art: 'voice', start: { turn: 82, seen: 9, band: .9 }, chapters: ['Nine years ago', 'You always do', 'Somebody has to say it'],
    rumor: 'There’s a message waiting for you, far out. It was left nine years ago.',
    hook: { t: 'Nine years ago', say: '“This is for you,” says the clerk. “It’s been here nine years.”<br>It’s a recording. <b>It’s your voice.</b><br>“Don’t go to {sys:go},” you say. “I know that you’re about to.”', yes: 'I’m about to', first: 'go' },
    beats: {
      go: { ch: 2, do: ['space', 'mid'], step: 'Find out what’s in {sys}', mark: 'An old beacon', t: 'You always do', say: 'It’s an old beacon, with your ship’s name scratched into it, in your handwriting.<br>“You came,” you say. “I always do. Listen. In a minute something will call for help. <b>Don’t answer.</b>”<br>Something calls for help.', acts: [['Answer it', 'trap', { set: { brave: 1 } }, 'You turn towards it. Behind you the beacon sighs, in your voice.<br><b>“Yes,” it says. “I did that, too.”</b>'], ['Do as you say', 'still', {}, 'You switch off the radio. <b>It’s the longest hour of your life.</b>']] },
      trap: { ch: 2, do: ['fight', 'in:go', 'pirate', 2], step: 'It was a trap. Fight your way out, in {sys}', t: 'Two days of air', say: 'They’d been using a wreck as bait. You nearly leave it. Then you look inside.<br>There’s a boy in there, with two days of air left. <b>That wasn’t in the message.</b>', acts: [['Go back to the beacon', 'rec']] },
      still: { ch: 2, do: ['wait', 5], step: 'Don’t answer', t: 'Engines still warm', say: 'After an hour it stops. Later, you pass the place. There’s a wreck, and behind it two pirates, waiting for somebody kinder than you.<br><b>And there’s a light on, inside the wreck.</b> You get him out while they’re asleep.', acts: [['Go back to the beacon', 'rec']] },
      rec: { ch: 3, do: ['space', 'same:go'], step: 'Go back to the beacon in {sys}', mark: 'An old beacon', t: 'Somebody has to say it', say: 'The tape is blank. The clock is set to nine years ago. There’s a microphone.<br><b>Somebody has to say it.</b>', acts: [['Say the same words', '=loop', { cr: 18, xp: 16 }, '“Don’t go,” you say. “I know that you’re about to.”<br>You nearly tell yourself about the boy. <b>Then you remember that nobody told you.</b>'], ['Say something else', '=new', { cr: 16, xp: 20 }, '“Hello,” you say. “It’s all right. Go and see for yourself.”<br>You play it back, to check. <b>It isn’t your voice any more.</b>']] },
    },
    ends: { loop: 'You said the same words', new: 'You said something else' },
  },
};
