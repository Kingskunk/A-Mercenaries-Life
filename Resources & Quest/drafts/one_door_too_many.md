# One Door Too Many · Hartwell

Place this file in `Resources & Quest/drafts/` and open [the playable draft](http://localhost:8790/draft?file=drafts/one_door_too_many.md) while the Story Boards server is running. The file also appears in the draft picker. The first page and the later visit controls are for review.

Choose **Standard** for the ordinary contract or **Equipped** for every tool and spell. The side panel lets you change individual flags. The sample player is Rowan. Restart the preview for a new run. Choose the result when a roll or fight comes up. The draft shows the intended consequences. It does not call the game clock, inventory, combat engine or Insignia service.

```play
let name = Rowan
let known_names = Gault
let ending_ignores = hall_gault_registered, has_hall_insignia, ht_od_aura_checked, ht_od_bayed, ht_od_compensated, ht_od_cord, ht_od_crated, ht_od_heard_taps, ht_od_read, ht_od_sleeve, ht_od_wilf_left, opening, proof_held, retreat

# start
[b]One Door Too Many · Draft controls[/b]

All three starts use a level 3 character. For a quick run, take the standard start, skip the sleeve and go straight to the cellar after meeting the former night watchman.

- Standard. Gault registration, no special equipment or spells. -> standard
- Equipped. Gault registration, all four tools and all four spells. -> equipped
- Test the Hall counter, closed hours and returning to an offer. -> access

# standard
set has_hall_insignia
set hall_gault_registered
-> notice

# equipped
set has_hooded_lantern
set has_hemp_rope
set has_iron_crowbar
set has_tool_kit
set known_mage_hand
set known_minor_illusion
set known_detect_magic
set known_mending
-> standard

# access
set test_access
[b]Starting Insignia[/b]
- No Insignia. Carry enough coin to buy one. -> notice
- Carry a disc issued outside the Vale. -> foreign_disc
- Start registered and test the storehouse hours. -> standard

# foreign_disc
set has_hall_insignia
-> notice

# notice
[b]◈ HARTWELL HALL[/b]

A sheet of good writing paper hangs among the road contracts. Somebody has crossed out the words [i]For a carpenter[/i]. Beneath them, in a much smaller hand, someone else has written [i]Read the whole thing before you take it.[/i]

- Examine the notice about the second cellar door. -> read_notice
- Leave the board to the other contractors. -> leave_notice

# read_notice
[i]Goods missing from an oil storehouse off the climbing street. One cellar door fitted at my expense. There are now two. I require the safe use of my cellar and will pay eight Silver Marks upon completion.[/i]

At the bottom, just above the Hall's counterseal, the writer has squeezed in one more line.

[i]The carpenter has been paid in full.[/i]

- if has_hall_insignia and hall_gault_registered: Copy the address beneath the seal. -> address
- if not hall_gault_registered: Take the sheet to the clerks' counter. -> registration
- Leave the notice up. -> leave_notice

# leave_notice
The sheet stays on its peg. You can still read the small writing from the next place along the board.

- Look at the notice again. -> read_notice
- Step outside. -> board_exit

# board_exit
You step through the doors of Hartwell Hall and out onto the climbing street.

[b][No contract taken. The posting remains available.][/b]

# registration
"I'd like to take a look at those doors," you say. "What do you need from me?"

A human clerk with narrow spectacles and close-cropped grey hair turns the bottom corner of the sheet up so you can see the horse stamped in the wax.

? has_hall_insignia: "Your disc will do. I have to put you down in the House Gault register before you take the address. There's no charge for that."
? not has_hall_insignia: "A Contractor's Insignia, registered here in the Vale. One silver buys you the disc and I'll enter your name while you're here."

- if has_hall_insignia: Present the disc for registration. -> register_disc
- if not has_hall_insignia: Buy a registered Contractor's Insignia. [1 Silver Mark] -> buy_disc
- Leave it for another visit. -> board_exit

# buy_disc
set has_hall_insignia
You put a silver mark on the counter. The clerk takes a fresh brass disc from a wooden box and has you press your thumb to it.
-> register_disc

# register_disc
set hall_gault_registered
The clerk takes the impression from your disc, enters it beside your name and passes the brass back across the counter. "There you are, ${name}. You're listed."
-> read_notice

# address
set ht_od_stage = lead
The directions take you up the street from the stone water conduit, past the first olive press and in through a pair of blue loading doors. There's a sketch of an oil jar beside the last line.

- Visit the oil storehouse. [5 min] -> offer
- Take care of other business in Hartwell first. -> town
- if test_access: [Preview] Arrive as the shops close. -> closed

# town
[b]◈ HARTWELL[/b]

The wall of the first press runs uphill from the conduit. Beyond the corner you can see the painted jar on the loading doors.

- if not met_osbert: Visit the oil storehouse. [5 min] -> offer
- if met_osbert: Return to Osbert's storehouse. [5 min] -> return_offer
- if test_access: [Preview] Check the storehouse outside working hours. -> closed
- Leave Hartwell with the address in your journal. -> defer

# defer
The address stays in your journal. You have yet to agree to the work.

- [Preview] Return on a later working day. -> town

# closed
[b]Storehouse hours · Draft controls[/b]
- Night or before dawn. -> closed_night
- Rest day. -> closed_rest
- Dangerous weather. -> closed_weather

# closed_night
The shutters are fastened. A bar lies in its brackets across the little door beside the loading bay.
-> closed_return

# closed_rest
A bench stands on end across the small door beside the loading bay. The neighbouring press stands idle too.
-> closed_return

# closed_weather
The loading doors are braced from within. A loose corner of the awning snaps against the wall above the empty lane.
-> closed_return

# closed_return
- [Preview] Return when the shops open. -> town
- [Preview] Check another closure. -> closed

# offer
set met_osbert
[b]◈ THE OIL STOREHOUSE[/b]

The smell of crushed olives gives way to old straw as you step inside. Two men, a tall human with a shaved head and a broad dwarf with a forked beard, are testing the wheels of a low trolley on a pair of iron rails. It carries an iron-bound crate big enough to take a row of oil jars. The rails run down a shallow slope beside a flight of stairs to a barred gate.

At a desk outside a little office above the stairs, a stout human man of about fifty is working a splinter out of his thumb. He has a narrow fringe of sandy hair and a deep cleft in his chin.

"Osbert Waddon. I own the place. Have you come about the door?"

"${name}," you say. "I saw the notice. You paid for one door and somehow ended up with two?"

"That's about the size of it. I even had the carpenter back to look at them."

"That sounds strange, what exactly is the issue here?"

"He swore he fitted one oak door, just as I paid him to. Then he asked which of the two I'd like him to take off its hinges."

"And?"

"I had him look through the bars for his mark. He cut a little fish above the latch when he hung the door." Osbert works the splinter free. "He found his mark fish on both of them, same spot."

=== Look down the cellar steps…

The gate below is shut. A thick chain runs up from its top bar to a winding drum bolted to the floor, fitted with a large iron crank. Above it, a smaller drum and crank hold a coil of rope tied to a wide canvas sling.

"We can still sell what's up here," Osbert says. "Down there I've got most of a season's oil and something that's been helping itself to the food in the men's baskets."

"You think one of the doors is alive."

"I'd be delighted to hear a better explanation. Catch it or kill it, so long as my men can go down there again. Eight silver marks when that door opens safely."
-> terms

# return_offer
[b]◈ THE OIL STOREHOUSE[/b]

Osbert remembers you. He has the same terms for the work. Eight silver marks for a safe passage to the oil room, and he'll supply the men to work the gate.
-> terms

# terms
Once you start, the men will have to stay at the cranks until you're clear.

- "I'll take the job. Tell me what's happened down there." [~55–95 min, plus combat or rituals] -> commit
- "I'll leave you to it for now." -> later

# later
You leave the men to their work. The address stays in your journal.

- [Preview] Come back to Hartwell later. -> town

# commit
set ht_od_stage = active
"I'll take the job," you say. "Who was the last man through that gate?"

"I'd sooner he told you himself." Osbert turns towards the little room behind his desk. "Will you come out here a moment?"

A young human man ducks beneath the door frame. He's long in the arms, with a nose broken well over to one side. A thick dressing runs from his right wrist nearly to his elbow.

"Ellis Thacker. I carry the jars up here. Usually get a bit of help with the big ones." He looks down at his arm. "Took four of them to get me up."

"I'm ${name}, Ellis." You pull a stool over for him. "Give that arm a rest. How far did you get?"

"Put my hand on the latch. Next thing I knew it had my arm in its mouth up to here." He touches the inside of his elbow. "The lads got a sling round me and wound me back up the slope. Dropped the gate as soon as I was through."

"That was on his last shift," Osbert says. "Nobody's been below since."

Ellis calls over a freckled human boy stacking empty baskets. "Go round to the bakehouse. The man who used to work nights here lodges upstairs. Tell him what's happened to me. He'll come." Ellis pulls a wad of cloth out of his pocket. It's what's left of his sleeve.

- "May I see what's left of that sleeve?" [10 min] -> ellis
- "Stay this side of the bars and show me where it happened." -> gate

# ellis
set ht_od_sleeve
set ht_od_heard_taps
"May I see what's left of that sleeve?" you ask. "I want to know how it held on to you."

Ellis spreads the cloth over his knee. A clear strip of slime runs across the wool. When you lift a fold with a splinter from the stool, the whole sleeve comes up with it. After a few breaths the wood comes loose all at once.

"That happened to me," he says. "Slack for a moment, then it had me again. I can tell you what I heard just before it caught me, too. The spoon in my dinner pail hit the rim twice. Ting, ting. The latch turned towards the sound."

You try the wood in two more places. Each time you feel the grip ease just before the slime draws tight again.

=== Go down to the gate…
-> gate

# gate
set ht_od_stage = doors
[b]◈ THE CELLAR STEPS[/b]

Ellis follows you down to the last broad step. Light from a lamp on the wall falls through the bars onto two oak doors a few paces away. Both have a dark thumbprint above the latch. Both bear a little carved fish.

Ellis points to a crack in the stonework. "There was only one door when I came down," Ellis says.

"You're certain?"

"I've been opening the bloody thing six times a day for the better part of three years. I'd have noticed another one."

He points through the bars.

"When the lads pulled me loose, the whole door came away from the wall. There was another one underneath it. Same hinges, same handle, even that little fish."

"And the one that bit you?"

"Moved over there. Hasn't gone far since."

"Then one can move. Before I go near either of them I'd like to know how far it can reach."

Ellis opens his dinner pail. "It got a taste of this before it got a taste of me." He hands you a strip of bacon. There's a gap between the bars just wide enough to flick it through.
-> doors

# doors
- if known_detect_magic and not ht_od_aura_checked: [Detect Magic] Look for a spell on the oak. -> detect_source
- if not has_hooded_lantern: Compare the hinges in the lamplight. [Investigation DC 12] -> pass: hinges | fail: hinges_miss
- if has_hooded_lantern: [Hooded Lantern] Shine light along the hinges. [Investigation DC 12, advantage] -> pass: hinges | fail: hinges_miss
- if not ht_od_aura_checked: Toss the bacon between the doors and watch which latch moves. [Sleight of Hand DC 11] -> pass: bacon | fail: bacon_miss
- if ht_od_aura_checked: Flick the bacon just beyond the moving latch. [Sleight of Hand DC 11, advantage] -> pass: bacon | fail: bacon_miss
- Help Ellis retrace his steps. [Persuasion DC 12] -> pass: account | fail: account_miss
- if known_mage_hand: [Mage Hand] Lift the latches in turn. -> hand

# detect_source
You have a clear view of both doors between the bars.

- [Preview] The spell is already active. -> detect_active
- Cast Detect Magic. [1 spell slot] -> detect_cast
- Take the time to perform the ritual. [10 min] -> detect_ritual
- Examine the doors another way. -> doors

# detect_active
The spell is still on you. You turn your attention from the iron bars to the oak beyond them.
-> magic

# detect_cast
You cast the spell and look past the bars at the two doors.
-> magic

# detect_ritual
You sit on the last step and work through the slow form of the spell. Ellis cups a hand about the lamp to spare your eyes the glare.
-> magic

# magic
set ht_od_aura_checked
You search the grain of the oak, the carved fish and the iron fittings. Neither door carries a trace of enchantment.

"Then we can go in?" Ellis asks.

"Something with a mouth got hold of you. If it's alive, we might get it to follow its nose."

You rub the bacon between your fingers. A drop of fat lands on the step. The right latch tilts towards it. Now you have a clear target.
-> doors

# hinges
? has_hooded_lantern: You draw the shutter of your lantern down to a slit and turn the beam across the door frames.
? not has_hooded_lantern: You move down a step until the wall lamp shines across the hinges.

Grit lies in the joint between the left frame and the wall. On the right, a nail slowly sinks into the iron. The whole hinge bends towards a beetle crawling over the stone.
-> read

# hinges_miss
? has_hooded_lantern: The narrow beam slips across the polished iron and flashes back in your eyes.
? not has_hooded_lantern: You lean past the wall lamp for a closer look. Your shadow spreads across the right door.

By the time you catch sight of the lower hinge again it's halfway up the wall.
-> lost

# bacon
You flick the bacon through the bars. It lands halfway between the two doors. The right latch stretches down to the floor, hooks the strip by one end and feeds it into a crack in the oak.
-> read

# bacon_miss
You flick the bacon through the gap. It clips a bar and lands short, beside the nearest jar. The right door comes away from the wall in one piece.
-> lost

# account
"You said it got some of your dinner first. Show me where you held the pail. We can try it again from here."

Ellis lifts his good arm and turns sideways on the step. "Up here, out of the way. It got a piece of bacon clean over the rim before I even touched the wood."

You lift the strip of bacon to the same height. The right latch rises with your hand. You lower the bacon and the latch follows it down.
-> read

# account_miss
"Show me how you held the pail when you went for the latch, Ellis. We'll see if we can get it to reach for the bacon again."

He takes one step down and stops. "I had it in this hand. That's as much as I can tell you." His good hand is shaking against the bars. You help him sit down.

Behind you something heavy drags across the floor.
-> lost

# hand
A pale hand takes shape inside the gate. You curl a finger and it lifts the left latch. Iron clicks against iron. The door stays shut.

You move the hand across to the other latch. Two rows of small teeth close through its fingers. The pale hand comes away whole, leaving a long, clear thread dangling from the teeth above the flagstones.
-> read

# read
set ht_od_read
The right door bows out in the middle. A strip of oak shoots across the floor to the first rack of jars, sticks there and hauls the rest of the door after it. You see exactly how far it can reach before it has to let go.

Behind it is a blank stretch of wall.
-> track

# lost
unset ht_od_read
You catch a glimpse of oak folding over itself and a wet, pink underside. Then there's bare wall where the right door stood.

=== Watch the gaps between the jars… [10 min]

You stay behind the bars until you see it move again. A patch of wood grain shifts at the foot of the first rack. You know where it is now. How far it can reach is anybody's guess.
-> track

# track
"That's a mimic," you say. "Ever see anything down here that looked different from one day to the next?"

"His bloody money box," Ellis says. "Went missing two or three days before that second door turned up. Osbert had us looking under every jar in the place."

=== Survey the cellar from behind the bars… [20 min]

You follow the rails with your eye. They end in the aisle beside the first rack. Across from it there's an empty storeroom with a heavy sliding door raised clear of the floor.

"Could we shut it in there?" you ask.

"We used to lock the good wine in there. Stone all round. There's a bar you can drop across the door once it's down."

On the step under the lamp sits a shallow brass bowl. You turn it over. A running hare is stamped into the base. There are deep tooth marks all round the rim.

"I've washed that out for him a hundred times," Ellis says. "He told me he had a dog down here at night."

=== Take the bowl upstairs…
-> landing

# landing
set ht_od_stage = proof
set ht_od_proof = none
set ht_od_attempts = 0
[b]◈ THE OIL STOREHOUSE[/b]

A thickset human man with grey curls and a deep notch in one ear is waiting at the head of the steps. At the sight of the dressing he takes Ellis by the wrist.

He looks down at the bandages around Ellis's arm.

"Gods, Ellis. The boy said you'd been bitten. How bad is it?"

"Hurts like hell, but I can still move my fingers." He opens and closes his hand to demonstrate.

"Well, that's something. Have you had anyone look at it?"

"Already seen to." Ellis nods towards you. "This is Rowan. He's taken the job."

He turns to you. "Wilf Henshaw. Used to work nights here."
Wilf lets go of Ellis's wrist. "Where'd you get that bowl?" He turns it over to look at the hare. "I saw the fellow bring this in with a little oak chest. Months ago now. Osbert paid me off that very night, halfway through my shift."

You set the bowl on Osbert's desk. "Ellis says your money box went missing a few days before the second door showed up. There's a mimic down there big enough to pass for a door."

"That thing fit under my arm," Osbert says. "You're talking about a door."

"Did you ever have to feed a money box?" Wilf asks.

Osbert sets the bowl down on a stack of papers. "I hired you to clear my cellar. I'll thank you to get on with it."

One of the papers looks like a bill of sale and bears the same running hare as the bowl. Osbert's purchase book lies open beside it. The two men at the cranks are close enough to hear every word.

-> choose

# choose
- Match the dealer's bill to the purchase book. [Investigation DC 12, 15 min] -> pass: first_paper | fail: papers_miss
- Make Osbert explain the mark in front of his men. [Intimidation DC 13] -> pass: admission | fail: admission_miss
- Ask Wilf to tell you privately what he saw. [Persuasion DC 11] -> pass: first_wilf | fail: witness_miss
- "What you bought is your business. I want the men at the cranks." -> skip

# first_paper
set ht_od_attempts = 1
-> papers

# papers
set ht_od_proof = receipt
set proof_held
? not ht_od_wilf_left: "Let me see that bill. If we're going to catch this thing, I'd like to know who supplied the bowl." Osbert picks up the bill of sale and hands it to you.
? ht_od_wilf_left: While Osbert's outside, you work the bill out from under the bowl and turn the book round.

The bill lists a brass bowl and a charge for carriage. You work back through the book until you find a second entry against the same number, tucked in with the cost of locks.

[i]One young guard mimic, delivered in the form of an oak strongbox. Received in good order, Osbert Waddon.[/i]

You copy the entry and its number onto the back of the directions from the Hall. As you finish the last figure, Osbert reaches across the desk and closes the book.

"He showed me three different boxes it could turn into," Osbert says. "Oak, pine, even the little tin one I carried my change in. I thought that was all it did."

"You might have mentioned the teeth to Ellis."

"I thought somebody had stolen it. Ellis was the first one to notice we had an extra door."
-> proof_done

# papers_miss
set ht_od_attempts = 1
"Let me see what else came with that bowl," you say, turning the book round.

You spend a quarter of an hour matching the numbers in the margin to the bills on the desk. Two pages have come loose. By the time you put them in order, Osbert has his hand out for the book.

"That's enough of my accounts." He sweeps the lot into a drawer and turns the key.
-> try_wilf

# admission
set ht_od_attempts = 1
set ht_od_proof = admission
set proof_held
You lay the bill beside the bowl and call the men over from the cranks. "Same hare on both. Before you have to pull me out too, ask him what he paid for."

"Send them back to work," Osbert says.

"They pulled Ellis out. Go on. Tell them what was in the box."

"The box [i]was[/i] the damn thing!" His fist comes down on the desk. "I bought a mimic to guard the oil. The man showed me three kinds of box it could turn into. I thought that was all it did."

"Was it cheaper than paying Wilf?" you ask.

"For a while. Then it ate more in a week than I'd counted on for a month. I cut the feed. It went missing."

"And you let them carry on working down there?"

"I thought somebody had stolen it." Osbert looks from you to the two men beside him. "Then they brought Ellis up."

The dwarf pushes the bill back. "I had my hands in its mouth getting Ellis out, Osbert."
-> proof_done

# admission_miss
set ht_od_attempts = 1
You set the bowl over the hare on the bill. "Shall we call the men over and let them guess what you bought? I'll give them a start. It's got teeth."

"By all means. Then you can explain to them how you expect to get paid after you've accused me of feeding a man to a beast."

Osbert locks the book and the bills in his desk. "Ask me again when you've got something better than a picture of a hare."
-> try_wilf

# try_wilf
Wilf has moved out of Osbert's sight behind the stacked baskets. He beckons you over.

- Hear Wilf out and ask him to speak up. [Persuasion DC 11] -> pass: wilf_result | fail: last_wilf_miss
- Leave Wilf out of it and get on with the job. -> stop_inquiry

# first_wilf
set ht_od_attempts = 1
-> witness

# wilf_result
set ht_od_attempts = 2
-> witness

# witness
set ht_od_proof = witness
set ht_od_heard_taps
set proof_held
You step behind the baskets with Wilf. "He'll have an answer for everything if we ask him out there. What did you see the night he sent you home?"

"Dealer put a box on that desk. Osbert paid him. Then the fellow tapped the bowl twice with a spoon and dropped in a bit of liver. I watched the box grow a tongue long enough to lick the bottom clean."

"Osbert reckoned he could feed it for half my wages. Asked how much he owed me for the week."

"You saw him pay for it. Ellis might get something for that arm if you'll say so in front of the others."

"I'll do the talking." Wilf walks back to the desk and plants both hands on it. "I stood right here when you bought that mimic, Osbert. You sent me home the same night. I'll tell that to whoever wants to hear it."
-> proof_done

# witness_miss
set ht_od_attempts = 1
set ht_od_wilf_left
You draw Wilf aside. "You saw the fellow who brought the bowl. If you tell the others what he sold Osbert, it might help Ellis get paid while his arm heals."

"I came to see if he still had a hand. I've got to go tell his wife he has. You can do your own arguing."

Wilf leaves by the loading doors. Osbert follows him out to speak to a carter. His book still lies open, and the bill with the hare on it is sticking out from under the bowl.
-> try_book

# try_book
- Use the bill number to find the purchase. [Investigation DC 12, 15 min] -> pass: book_result | fail: last_book_miss
- Leave the book and go down to the cellar. -> stop_inquiry

# book_result
set ht_od_attempts = 2
-> papers

# last_book_miss
set ht_od_attempts = 2
You free the bill from under the bowl. The last figure could be a three or an eight. You spend a quarter of an hour following both numbers through a string of purchases for the press.

Osbert comes back with a key before you find the right one. "I think you've seen quite enough." He shuts the book in his desk.
-> stop_inquiry

# last_wilf_miss
set ht_od_attempts = 2
set ht_od_wilf_left
"He's locked the book away," you tell Wilf. "If you saw him buy that thing, Ellis could use somebody willing to say so."

"I've seen a man lose work for opening his mouth in here. I'd rather Ellis had a job to come back to." Wilf picks up his cap. "I'll go tell his wife he's all in one piece."

He slips out through the loading doors.
-> stop_inquiry

# stop_inquiry
You turn to the men at the cranks. "Let's get down there and clear that cellar before anybody else gets hurt. Give me whatever scraps you can spare for bait."
-> proof_done

# skip
"What you bought is your business," you say. "I want the men at the cranks. And whatever you'd be willing to spare from your dinner for bait."
-> proof_done

# proof_done
? proof_held: "We'll settle what you owe Ellis once the cellar's clear," you tell Osbert. "Right now I'm going down there to deal with it. Get me some food scraps for bait, and put your two men on the cranks."

Osbert fills a pan with meat and bread from the men's baskets. While Ellis checks the knots, you step into the canvas sling and cinch it around your chest so the men can pull you back up the stairs if the mimic catches you.

Ellis nods at the two men taking their places beside the drums. "The big crank raises the gate. The little one hauls the sling."

"Feed me slack once I'm through the gate," you tell them. "If I go down, wind me straight back out."

=== Get set up at the cellar steps… [15 min]
-> setup

# setup
set ht_od_stage = clear
[b]◈ THE CELLAR STEPS[/b]

You walk down to the bottom step and lean back against the canvas sling to test the line. Up at the top of the stairs, half a turn of the crank tugs you a pace backwards up the steps. "Easy! I'd like a look round before you drag me out." The dwarf eases off and feeds you slack.

The freight crate lies on its side on the trolley. The rails sink into the floor at the bottom of the slope so the mimic can crawl straight in. The lid hangs from hinges at the top. Kick out the stick propping it open and it'll fall shut, ready to bolt.

A cord runs from the catch holding up the storeroom door, over a pulley and back to a hook beside the gate. It's snapped near the hook. You can reach both ends.

"Join those ends and you can drop the door from here," Ellis says. "Otherwise you'll have to get at the catch beside the doorway."

A pink tongue slips out from under a jar beside a broken rack.
-> plan

# repair
set ht_od_cord
You open your tool roll, trim the frayed ends and weave the strands back through one another. The join holds under a gentle pull. You lay the loop of cord over a hook beside the gate and put your tools away.
-> plan

# mend
set ht_od_cord
You press the broken ends together. As you finish the spell the loose fibres wind back into the cord. You run a thumb over the spot where it parted and feel the same rough twist all the way along.
-> plan

# catch_info
"Show me how you'd get that door down if the cord broke while you were inside."

Ellis points between the jars. "There's a lever behind that rack. Press it down and it pulls the catch out. Or you can lift the door a touch and the catch falls free on its own."

You follow the cord back to the catch. A small iron pin holds the two together. There's room to get your fingers round it.
-> plan

# plan
? ht_od_read: [b][Known reach · Advantage on any capture check. You can also start a fight at Mid-Range.][/b]
? ht_od_sleeve: [b][You know when its grip eases · Advantage on either crate check.][/b]
? has_hemp_rope: [b][Hemp Rope · Pull the prop clear from the side for advantage on either crate check.][/b]
? ht_od_heard_taps and known_minor_illusion: [b][You know the feeding call · Sound lure available.][/b]
? ht_od_cord: [b][Cord restored · You can drop the storeroom door from the steps.][/b]

- once: "How else can I drop the storeroom door?" -> catch_info
- if has_tool_kit and not ht_od_cord: [Repair Kit] Splice the pull cord. [5 min] -> repair
- if known_mending and not ht_od_cord: [Mending] Join the broken cord. [1 min] -> mend
- Lure it into the crate with scraps and slam the lid. [Survival DC 14] -> pass: bait | fail: bait_miss
- if known_minor_illusion and ht_od_heard_taps: [Minor Illusion] Sound two taps inside the crate and shut the lid. [DEX DC 12] -> pass: sound | fail: sound_miss
- Lure it into the empty storeroom and shut it inside. -> screen
- Draw it into the aisle and fight it up close. [Close, you act first] -> aisle
- if ht_od_read: Stay beyond its reach and start the fight at a distance. [Mid-Range, you act first] -> distance

# bait
? has_hemp_rope: You tie your rope to the bottom of the prop and take the loose end in hand.
You spread a few scraps just inside the crate and push the pan to the back.

You signal for the gate to rise. The men ease the trolley down the slope until the wheels meet the stops. You follow it into the aisle.
? has_hemp_rope: You move well to one side and take up the slack in your rope.
? not has_hemp_rope: You crouch beside the crate, one foot close to the prop.

A long tongue sweeps the scraps off the floor of the crate. A broad slab of oak follows it in. The pan rattles against the back wall.
? ht_od_sleeve: Threads of slime stretch across the opening. You watch for the moment they go slack, just as they did on Ellis's sleeve.
? not ht_od_sleeve and ht_od_read: A strip of oak stretches across the sill. You've seen how far it can reach. You wait for it to draw back.
? not ht_od_sleeve and not ht_od_read: A wisp of straw clings to the last fold of hide at the edge of the crate. You watch for it to disappear.

? has_hemp_rope: You give your rope a sharp pull. The prop flies clear.
? not has_hemp_rope: You kick the prop away.
-> lid_shut

# bait_miss
? has_hemp_rope: You tie your rope to the bottom of the prop and take the loose end in hand.
You spread a few scraps just inside the crate and push the pan to the back.

You signal for the gate to rise. The men ease the trolley down the slope until the wheels meet the stops. You follow it into the aisle.
? has_hemp_rope: You move well to one side and take up the slack in your rope.
? not has_hemp_rope: You crouch beside the crate, one foot close to the prop.

A long tongue sweeps the scraps off the floor of the crate. A broad slab of oak follows it in. The pan rattles against the back wall.
? ht_od_sleeve: Threads of slime stretch across the opening. You watch for the moment they go slack, just as they did on Ellis's sleeve.
? not ht_od_sleeve and ht_od_read: A strip of oak stretches across the sill. You've seen how far it can reach. You wait for it to draw back.
? not ht_od_sleeve and not ht_od_read: A wisp of straw clings to the last fold of hide at the edge of the crate. You watch for it to disappear.

? has_hemp_rope: You give your rope a sharp pull. The prop flies clear.
? not has_hemp_rope: You kick the prop away.
-> bait_out

# sound
? has_hemp_rope: You tie your rope to the bottom of the prop and take the loose end in hand.

You signal for the gate to rise. The men ease the trolley down the slope until the wheels meet the stops. You follow it into the aisle.
? has_hemp_rope: You move well to one side and take up the slack in your rope.
? not has_hemp_rope: You crouch beside the crate, one foot close to the prop.

You cast the sound of a spoon striking brass twice, deep inside the crate. The mimic rushes in so fast the wheels jump against their stops. A tongue searches the back wall for the bowl.
? ht_od_sleeve: Threads of slime stretch across the opening. You watch for the moment they go slack, just as they did on Ellis's sleeve.
? not ht_od_sleeve and ht_od_read: A strip of oak stretches across the sill. You've seen how far it can reach. You wait for it to draw back.
? not ht_od_sleeve and not ht_od_read: A wisp of straw clings to the last fold of hide at the edge of the crate. You watch for it to disappear.

? has_hemp_rope: You give your rope a sharp pull. The prop flies clear.
? not has_hemp_rope: You kick the prop away.
-> lid_shut

# sound_miss
? has_hemp_rope: You tie your rope to the bottom of the prop and take the loose end in hand.

You signal for the gate to rise. The men ease the trolley down the slope until the wheels meet the stops. You follow it into the aisle.
? has_hemp_rope: You move well to one side and take up the slack in your rope.
? not has_hemp_rope: You crouch beside the crate, one foot close to the prop.

You cast the sound of a spoon striking brass twice, deep inside the crate. The mimic rushes in so fast the wheels jump against their stops. A tongue searches the back wall for the bowl.
? ht_od_sleeve: Threads of slime stretch across the opening. You watch for the moment they go slack, just as they did on Ellis's sleeve.
? not ht_od_sleeve and ht_od_read: A strip of oak stretches across the sill. You've seen how far it can reach. You wait for it to draw back.
? not ht_od_sleeve and not ht_od_read: A wisp of straw clings to the last fold of hide at the edge of the crate. You watch for it to disappear.

? has_hemp_rope: You give your rope a sharp pull. The prop flies clear.
? not has_hemp_rope: You kick the prop away.
-> sound_out

# lid_shut
set ht_od_crated
The lid slams shut. You drive the bolt home. A blow from inside sends a shiver through the planks.
? has_hemp_rope: You untie your rope from the fallen prop and coil it up.

"If anybody hears a voice in there asking to be let out, come and fetch me first," you call.

The dwarf peers down from the steps. "It can do that?"

"I'd rather find out with the lid shut."
-> live

# bait_out
The lid stops a finger's width short. A strip of oak sticks to the floor beside you. The creature hauls itself out along it, mouth wide open.
? has_hemp_rope: You drop the rope clear of your feet.

[b][Ambush · Roll initiative. The mimic has opening advantage.][/b]
set opening = ambush
-> fight

# sound_out
A grey tongue catches the falling lid and flings it wide. As the mimic spills out you stumble backwards into a broken rack. A loose slat catches your heel.
? has_hemp_rope: You let the rope fall clear.

[b][Roll initiative · You start in difficult terrain.][/b]
set opening = blocked
-> fight

# screen
The empty storeroom opens straight onto the aisle. You can see the catch on the near post, a small pin joining it to the cord and a lever behind the jars. Two loose ends of rope hang behind the rack. One seems to run up to the lever.

"When the gate goes up, I'll throw the meat right to the back of that room," you tell Ellis. "I want the whole thing inside before the door comes down."

? ht_od_read: [b][Known reach · Advantage on the release check.][/b]
? has_iron_crowbar: [b][Iron Prybar · Advantage on Athletics.][/b]
? has_tool_kit: [b][Repair Kit · +1 to Sleight of Hand or Investigation.][/b]

- Slip behind the jars to reach the lever. [Stealth DC 13] -> pass: lever | fail: lever_miss
- Lift the door just enough to free the catch. [Athletics DC 13] -> pass: rail | fail: rail_miss
- Work the catch loose by hand. [Sleight of Hand DC 13] -> pass: tooth | fail: tooth_miss
- Trace the ropes to find another way to release the door. [Investigation DC 13] -> pass: weight | fail: weight_miss
- if known_mage_hand: [Mage Hand] Watch for the last fold of hide, then pull the catch. [Perception DC 12] -> pass: pin | fail: pin_miss
- if ht_od_cord: Pull the repaired cord from the steps as it clears the doorway. [DEX DC 12] -> pass: cord | fail: cord_miss
- Leave the gate shut and try another approach. -> plan

# lever
You signal for the gate and pitch the scraps into the storeroom. The mimic skims across the floor after them. You slip between the rack and the wall. The dwarf feeds you slack as you guide the line past the jar handles. You press the lever down with both hands.
-> drop

# lever_miss
As the gate rises you toss the scraps into the room and slip behind the jars. A loop of rope catches a wicker handle. You free it, but the jar knocks against its neighbour. The mimic leaves the meat and comes round the rack towards you.
-> spotted

# rail
You have the gate raised and throw the meat to the back of the storeroom. You follow the mimic as far as the doorway.
? has_iron_crowbar: You wedge your prybar beneath the raised door, brace it against the top of the post and lever the door up an inch. The catch swings clear. You whip the bar away.
? not has_iron_crowbar: You brace both hands under the edge of the raised door and straighten your legs. The catch swings free. You step clear and let go.
-> drop

# rail_miss
You throw the meat through the rising gate. As the mimic goes after it you hurry to the storeroom.
? has_iron_crowbar: The tip of your prybar slips off the edge of the door. You pull it free as the door settles back onto the catch.
? not has_iron_crowbar: You lift until the edge bites into your palms. The door settles back onto the catch.

The mimic is already at your feet.
-> engaged

# tooth
You signal for the gate, toss the scraps into the room and follow the mimic to the near post.
? has_tool_kit: A thin hook from your kit fits behind the catch. One turn of your wrist draws it clear.
? not has_tool_kit: You get your fingertips behind the catch and rock it back and forth until it slips free.
-> drop

# tooth_miss
The men raise the gate. You throw the meat into the room and follow the mimic to the near post.
? has_tool_kit: Your little hook slips off the catch. The iron snaps back against the post.
? not has_tool_kit: The catch slips off your fingertip and snaps against the post.

A strip of hide curls round the post beside your hand. You pull away as a mouth opens beside your elbow.
-> engaged

# weight
? has_tool_kit: You use a small mirror from the kit to look behind the rack.
? not has_tool_kit: You crouch until you can see beneath the rack.
One rope runs through a hole in the back of the lever. Its loose end hangs beside the first jar, well short of the doorway.

You call for the gate, throw the scraps into the room and go straight to the jar. When the last fold of oak slides inside you haul down on the rope.
-> drop

# weight_miss
? has_tool_kit: In the little mirror from your kit one rope seems to run round the back of the lever.
? not has_tool_kit: Between the jars you can see a loop of rope hanging below the lever.

You have the gate raised and toss the scraps into the room. You dash to the rack and pull the loop. You've caught the cord binding a bundle of empty sacks. They tumble at your feet as the mimic charges out.
-> engaged

# pin
You summon a pale hand beside the catch. The men raise the gate and you toss the meat into the room. A strip of oak lies across the threshold, thin as a shaving. As soon as it slips inside, you have the hand pull the catch free by its pin.
-> drop

# pin_miss
You send a pale hand to the catch and pitch the meat through the rising gate. What looks like the last fold of hide slips inside. As the hand pulls the catch, the mimic springs back into the aisle and the door slams shut behind it.
-> spotted

# cord
You hook two fingers through the loop, signal for the gate and throw the meat. As the mimic draws its last fold of hide into the room, you pull. The join holds. The catch swings clear.
-> drop

# cord_miss
You signal for the gate and throw the meat. The mimic darts inside and turns so fast it's coming out again when you pull the loop. The cord holds. The door crashes down behind the creature.
-> spotted

# spotted
set opening = initiative
[b][Roll initiative · The mimic sees you coming.][/b]
-> fight

# engaged
set opening = engaged
[b][Combat starts Engaged · You act first.][/b]
-> fight

# drop
set ht_od_bayed
The storeroom door drops into a groove in the stone floor. You go to the door, slide the iron bar across it and snap the open padlock shut. A heavy blow from the other side shakes dust out of the joints. The bar holds.

"Who has the key?" you call up the steps.

"Osbert," Ellis calls back. "He used to make me turn out my belt pouch every time a bottle went missing."
-> live

# live
set ht_od_fate = contained
=== Check the oil room and secure the cellar… [20 min]

You try the remaining latch. The oak swings inward on a room full of oil jars. You walk the aisles with the two men to make sure there's a clear route to the stairs.
? ht_od_crated: You slip out of the sling. The men hook the rope to the trolley, crank it up the slope and lock the crate in the loading room.
? not ht_od_crated: The dwarf tugs at the bar once more and heads up the steps with his mate.
You follow the men through the gate. They lower it behind you.
-> settle

# distance
set opening = distance
You signal for the gate. Once you're through, you throw the scraps well down the aisle. The mimic stretches for them, just as it did at the door. You stop a pace beyond its reach.

[b][You act first · Mid-Range.][/b]
-> fight

# aisle
set opening = direct
You signal for the gate and throw the scraps into the middle of the aisle. The mimic comes after them in a long, low rush. You step in while its mouth is still full.

[b][You act first · Close.][/b]
-> fight

# fight
The carved fish stretches across a broad patch of hide. At one end of it a pair of yellow eyes open, close together, just above the floor.

- Fight the mimic in the storage aisle. -> victory: dead | retreat: fled | defeated: rescued

# dead
set ht_od_fate = killed
The mimic sags to the floor. The ridges along its back soften and run together until the last trace of oak is gone. You watch the last ripple pass along the folds. The teeth settle against the stone.

"Can we come through?" Ellis calls from the stairs.

"Give me a moment. I still have a door to open."

=== Check the oil room and clear the aisle… [20 min]

You lift the remaining latch and push. The door opens onto rows of jars, each packed round with straw. The two men come down with a handcart to take the remains away. The dwarf scrapes the sticky threads off the stone where the second door stood.
You follow the cart up the slope. Once you're clear the men lower the gate.
-> settle

# fled
set retreat
You give the rope a sharp tug and back towards the steps.
The dwarf takes up the slack until you're close enough to duck through.

The men drop the gate. The latch slams into place just ahead of a long, searching tongue.
-> loss

# rescued
The canvas bites under your arms. You come round on your back, sliding over the last few feet of stone towards the gate.
The tall man reaches down and hauls you through by the shoulders.

"Down with it!" Ellis shouts. The bars strike the stone beside your feet.
-> loss

# loss
set ht_od_stage = failed
set ht_od_ending = hungry_cellar
Osbert comes halfway down the stairs. The thing behind the bars slowly flattens out. The grain of oak comes up through its skin again.

"Chain the loading doors," he says. "The last fellow I asked wanted twice the eight if it turned out to be a mimic. I'll have to sell what's upstairs for whatever I can get."

"What do I tell the lads about their shifts?" Ellis asks.

"Tell them to take what work they can get."

[b][Contract failed · No payment or completion credit][/b]

- [Preview] Pass the storehouse during the first week. -> after_hungry_cellar
- [Preview] Return seven or more days later. -> after_week

# settle
set ht_od_stage = terms
=== Settle up at Osbert's desk…

[b]◈ THE OIL STOREHOUSE[/b]

? ht_od_bayed: "Leave the storeroom locked until someone comes with a cage," you tell Osbert. "Your men can get at every jar without going near it."
? ht_od_fate = contained: You point to the hare on the bowl. "Can the man who sells these take a live mimic off your hands?"
? ht_od_fate = contained: "For a fee. He'll send his own men and a wagon." Osbert writes a request for collection and leaves it for the next delivery cart.

Osbert counts eight silver marks onto the desk and lifts the small brass chime-key issued by Hartwell Hall from his drawer.

? ht_od_fate = contained: "I'll see to the carriage." Osbert nudges the coins towards you. "There's your eight."
? ht_od_fate = killed: "That's a long way to go to open a door. I suppose you've earned the eight."

"Before you close it out," Ellis says, "can you put down what I'm owed for the days I'll miss?"

Osbert sets the chime-key down beside the silver. "You get paid for every jar you bring up, Ellis. You know how it works."

? not proof_held: The same hare appears on a bowl and a bill. You still have no proof that Osbert bought the creature.
? ht_od_proof = receipt: The copy of the purchase entry is still folded inside your directions.
? ht_od_proof = admission: The two men who heard Osbert admit what he'd done are standing by the cranks.
? ht_od_proof = witness: Wilf pulls up a stool beside Ellis and turns it so he can face Osbert.
-> settle_options

# settle_options
- once: "Ellis, how much work will you miss?" -> lost_wages
- Take the agreed eight marks and leave the men to settle their wages. -> ordinary
- if not proof_held: Ask Osbert to cover Ellis's wages on the strength of the injury alone. -> appeal
- if ht_od_proof = receipt: Put your copy of the purchase entry beside the coins. -> show_receipt
- if ht_od_proof = admission: Remind Osbert who heard him confess. -> cite_crew
- if ht_od_proof = witness: Ask Wilf to stand by his account of the sale. -> call_wilf

# lost_wages
"How long before you can put weight on that arm, Ellis?"

"A week, they reckon. Three silver marks, if the carts come in as usual." He tries to close his right hand. "I could sit here and count the jars. He'd have to trust me with a pen, though."

"I can count them myself," Osbert says.
-> settle_options

# appeal
"That bite's going to cost him his wages," you say. "He went down there on your orders. The least you can do is pay him while he heals."

"Show me I had anything to do with that beast getting in and I'll pay him. Otherwise I owe him for every jar he carried and you for one safe cellar."

You turn to Ellis. "Will you let me check what he's paying you for the last shift?"

"Six jars," Ellis says. "The big ones." You count five strokes on his slip. Osbert looks over your shoulder, takes the pen and adds the sixth.
-> ordinary

# show_receipt
You flatten the copy beside the eight marks. "Read that last line to Ellis. The one with your name on it."

"I know what it says." Osbert's hand stills over the coins. "How many copies did you make?"

"How many do you think I'll need?"
-> deal

# cite_crew
"Tell me again what you saved on feed," you say. "These two heard you the first time. They can tell the clerks at Hartwell Hall how it worked out for Ellis."

One of the men steps up beside the desk. "I'll go with you."
-> deal

# call_wilf
"Wilf, would you tell the clerks what you told me about that night?"

"Gladly. I can give them the date as well. I've still got the slip for my last week's wages."

Osbert closes his hand round the desk key on his belt.
-> deal

# deal
Osbert scoops up the silver and the chime-key. "Come into the office a moment, will you?"

He shuts the door behind you. He lays the eight marks on a narrow shelf, takes two more from his purse and sets them apart.

"Eight for the cellar," he says quietly. "Another two if all the clerks hear from you is that the work's done."

"I can speak for myself. What about the men outside?"

"You're the one who took the contract. It's your word I'm paying for."

- "Put those two away. Pay Ellis for the time he loses and offer Wilf his shift back." -> demand
- "I'd like to hear you explain this at Hartwell Hall." -> hall
- "Ten marks, and all they hear from me is that the cellar's clear." -> hush
- "I earned eight. Your business with the men is your own." -> neutral

# neutral
"I earned eight," you say, pushing the extra coins back. "Your business with the men is your own."

Osbert pockets the two and brings the chime-key and the rest of the silver back out to the desk.
-> ordinary

# ordinary
set ht_od_ending = ordinary
You take the eight marks from the desk. "The oil room's safe. That's my part done."

"All the jars come up while the shop's open from now on," Osbert tells the men. "We'll lock up as soon as the last cart goes. I can't afford a man here all night."

? not ht_od_wilf_left: Wilf reaches for his cap. "I'll try the press down the street, then. Come on, Ellis. I'll walk you home."
? ht_od_wilf_left: Ellis starts to roll up his torn sleeve with his good hand. The dwarf takes it from him and finishes the job.

"And when can I come back?" Ellis asks.

"When you can lift a full jar."
-> pay

# hush
set ht_od_ending = silence
"Ten marks," you say, "and all they hear from me is that the cellar's clear."

You pocket the silver. Osbert opens the office door and brings the chime-key back to his desk.

"Did you get him to pay me for the days I'll miss?" Ellis asks.

"I said I'd tell the clerks the cellar's safe. That's all."

? not ht_od_wilf_left: "You'll be wanting a night man," Wilf says. Osbert hands the keys to the tall man from the cranks. "I've got one."
? ht_od_wilf_left: Osbert hands the keys to the tall man from the cranks. "Take the night shift. If Wilf comes asking, the place is filled."

Ellis reaches for the slip with his jar count on it. "I carried six up before it got me. You've got five here."

Osbert adds the sixth stroke and hands the slip back.
-> pay

# demand
"Put those two away," you say. "Ellis went down there for your oil. Pay him while the arm heals. And offer Wilf his shift back."

"He'll want his old wage."

"You knew his wage down to the copper. Did you allow for paying me when you worked out what you'd save?"

Osbert puts the two marks back in his purse. "Fetch me a couple of clean slips off the desk."
-> cost

# hall
"I'd like to hear you explain this at Hartwell Hall," you say.
? ht_od_proof = receipt: "I've got the entry number. The clerk can ask you for the book."
? ht_od_proof = admission: "We can take both men from the cranks along. Let them give their accounts separately."
? ht_od_proof = witness: "Wilf can give them the date. You can bring the book and show them what you bought."

"Wait." Osbert pockets the extra two marks. "What would it take to settle this here?"

"Pay Ellis for the days he loses. Offer Wilf his old shift at the same wage."
-> cost

# cost
set ht_od_ending = restitution
set ht_od_compensated
You return to the desk with Osbert. He sets down the chime-key and your eight marks. You lay two clean slips in front of him.

"Three silver marks for the week, Ellis," Osbert says. "Come back when you can lift a jar. Your place is yours."

He counts three marks into Ellis's good hand. "Put that last bit on paper for me," Ellis says. "About coming back."

Osbert writes out the promise, signs it and hands it to Ellis. On the second slip he writes Wilf's old hours and wage. You wait until he signs that one too.

? not ht_od_wilf_left: "Next night we're open, Wilf. Will you take it?" Wilf reads the offer through twice. "I'll be here." He folds it into his cap.
? ht_od_wilf_left: "Wilf's gone," Osbert says. "Then send someone after him," you say. Osbert gives the signed offer to the boy. "Find Wilf and wait for his answer."

You pick up your eight marks.
-> pay

# pay
set ht_od_stage = settled
set ht_od_success
set ht_od_paid
Osbert holds out his hand for your Contractor's Insignia and lays the flat of the chime-key across the brass. The disc rings once, closing the posting. "There you are, ${name}. Paid in full."

? ht_od_ending = ordinary: [b][8 Silver Marks · House Gault +1 job · Level-up pool +1][/b]
? ht_od_ending = silence: [b][10 Silver Marks · House Gault +1 job · Level-up pool +1][/b]
? ht_od_ending = restitution: [b][8 Silver Marks · House Gault +1 job · Level-up pool +1 · Heroic Inspiration +1][/b]
? ht_od_ending = restitution: [b][Ellis received 3 Silver Marks from Osbert.][/b]

- if ht_od_ending = ordinary: [Preview] Pass the storehouse on a later working day. -> after_ordinary
- if ht_od_ending = silence: [Preview] Pass the storehouse on the next working night. -> after_silence
- if ht_od_ending = restitution: [Preview] See who takes the next night shift. -> after_restitution
- if ht_od_fate = contained: [Preview] Pass the loading bay when the dealer collects the mimic. -> crate_visit
- if ht_od_fate = killed: [Preview] Look in through the open loading doors. -> cleared_visit
- [Preview] Pass the shuttered storehouse on a quiet night. -> after_empty
- [Preview] Meet Ellis back at work after the first week. -> recovered

# after_ordinary
[b]◈ HARTWELL[/b]

Two carts stand nose to tail outside the blue doors. The men are calling for another pair of hands to get the last jars loaded before they shut up. The hook for the night lamp is bare.

Down by the press, Wilf is asking a carter whether he's heard of anybody hiring.

# after_silence
[b]◈ HARTWELL[/b]

The tall man from the cranks hangs a lamp over the blue doors. The storehouse keys swing from a cord round his neck. Across the lane Wilf stands beside a cart with a rolled blanket under his arm.

"Ellis says all you're telling the clerks is that the job's done," he calls over. "He's going to have to borrow for the week. I'll see what I can spare."

He climbs up beside the driver.

# after_restitution
[b]◈ HARTWELL[/b]

Wilf opens the small door beside the loading bay. Light from the lamp picks out the notch in his ear.

? ht_od_wilf_left: "Got the offer in writing. He even sent somebody round to wait for my answer."
? not ht_od_wilf_left: "He tried to have me in an hour early. I showed him the bit of paper he signed."

"How's Ellis getting on with that arm?" you ask.

"Ellis can hold a cup in that hand again. He sends his thanks. I'm to tell you the first one's his."

# after_empty
[b]◈ HARTWELL[/b]

? ht_od_ending = ordinary: The loading doors are bolted. A bare iron hook projects from the stone above them.
? ht_od_ending = silence: A narrow line of lamplight shows under the side door of the oil storehouse.
? ht_od_ending = restitution: Behind the shutters of the storehouse, the night lamp burns in its old place.

# crate_visit
[b]◈ HARTWELL[/b]

A wagon bearing a running hare stands outside the loading bay.
? ht_od_crated: The iron-bound crate sits on the wagon bed, the bolt still in place.
? not ht_od_crated: Two broad-shouldered dwarves have brought the mimic up from the storeroom in an iron cage. They fasten the cage to the wagon bed.

A wiry human woman with her hair in a long braid measures the load with a length of knotted cord. She draws the cord tight between her hands.

"Will it fit through your yard gate?" you ask.

"With an inch to spare." She winds the cord round her hand. "I hope it's finished growing."

# cleared_visit
[b]◈ HARTWELL[/b]

Through the open loading doors you can see straight down the slope. The gate is up. In the lamplight the pale scrape marks on the wall still trace the outline of the second door.

# recovered
[b]◈ HARTWELL[/b]

Ellis steps out of the loading bay with a full jar balanced against his shoulder. He sets it down on a cart and flexes his right hand.

"How's it holding up?" you ask.

? ht_od_ending = restitution: "Well enough. Those three marks got me through the week. I'd have been trying it days too soon otherwise."
? ht_od_ending != restitution: "Better than my purse. Took me a week before I could lift one again. Didn't earn a bit of copper in all that time."

# after_hungry_cellar
[b]◈ HARTWELL[/b]

A length of chain runs through the iron rings on the blue doors. Two men you recognise from the cellar cranks are waiting by the conduit. Each time an empty cart comes by, one of them asks the driver if he needs another man.

- [Preview] Return after the first week. -> after_week

# after_week
[b]◈ HARTWELL[/b]

The chain is gone from the blue doors. A carter is loading the last jars off the upper floor. Wilf comes up the lane with a sack of flour on his shoulder and sets it down to speak to you.

"Another man cleared the cellar. Charged sixteen marks. Osbert sold the oil upstairs at half price to pay him. Says he'll never hire you again."

"How did Ellis get on?"

"Back on the jars. Never got a copper for the days he missed." Wilf gives the sack a pat. "The baker downstairs took me on. They let me take a loaf home."
```

## Handoff to the game

The board remains the design record. This preview uses local flags. The draft controls, simulated clerks and future street visits stand in for existing hubs. The live entry is Hartwell Hall's Contract Board at level 3 or above. Use the posting's authority with `Insignia.canTake` and `needText`. Leave issue and registration to the clerks. Reading the seal or copying an address never starts the incident.

- **Availability.** Keep the lead and suppress duplicate notices until the contract closes. At the storehouse, use `ht_hours` and `ht_ok_market`, including the check after walking. Keep the reason visible on closure. A closed button costs nothing. Honour navigable weather on approach. Start the contained visit only on acceptance.
- **Time.** The local walk is 5 minutes. Charge 20 minutes for the survey, 15 for setup and 20 for successful clearance. Add 10 for the sleeve, 10 for lost sight, 15 for searching the book and 1 or 5 for a repair. Each can occur once at most. Ritual or combat time is separate. Roll before advancing time, one advance per page, with normal food, fatigue and neglect checks. No charge for dialogue, preview controls or a second walk on the same arrival.
- **Evidence.** Derive `proof_held` from `ht_od_proof` in the game. Receipt, admission and witness are alternatives. The fallback is Wilf after the desk closes, or the book after Wilf leaves. Record the first proof only. The Hall threat settles locally. It needs no open Hall or return trip.
- **Equipment and spells.** The equipped preset enables `has_hooded_lantern`, `has_hemp_rope`, `has_iron_crowbar`, `has_tool_kit`, `known_mage_hand`, `known_mending`, `known_detect_magic` and `known_minor_illusion`. In game, check reachable gear, use the shared spell source and casting routines and honour active Detect Magic. Only show available costs. Mage Hand must be cast anew for the pin. Handle cast-ahead boons normally. Advantages never stack. Osbert supplies the food, sling and crate.
- **Combat.** One Medium Young Mimic (monstrosity, feral, no morale retreat): 39 HP, AC 12, STR 15 / DEX 12 / CON 15 / INT 5 / WIS 13 / CHA 8, +4 to hit. One attack/turn: Pseudopod (1d8+2 bludgeoning + Grapple on hit, escape DC 12 Athletics/Acrobatics, no escape disadvantage) or Bite (1d8+2 piercing + 1d4 acid). Traits: Adhesive, Grappler (advantage against grappled targets), Acid Immunity, Prone Immunity. AI grapples first, then prioritises Bite while grappled. Build `Grappled` and the Young Mimic into the combat library and test solo level 3 builds in the dev hub before quest implementation. Use the indoor fixed lane, solo player only, no weather soak, no crew combatants. Player at 3, mimic at 4 unless Engaged. Chokepoint at 1, cover at 2, broken rack at 5. For `cover` move cover to 3. For `blocked` exchange cover and rack and roll initiative. Use rolled initiative for `initiative`, enemy advantage for `ambush`, range zero and `combat_opens_engaged` for `engaged`. Direct and cover give the player first action. Permit flight and nonfatal rescue.
- **Payment.** Resolve the ending before making a single guarded payout. Pass 80 Copper Bits for ordinary or restitution, 100 for silence, through the economy service. Call `Insignia.credit` once for Gault, count the permanent success once through `count_finished_ht_doors`, and refresh the hub condition if necessary. Restitution alone calls `heroic_award` with `ht_od_restitution`. Respect the cap. Ellis's 30 bits come directly from Osbert. Preview reward lines assume room for Inspiration. A failed contract grants nothing.
- **Street memory.** Stamp `ht_od_resolved_day` once on success or failure. Remove the notice and destination. Combine a staffing detail with the appropriate creature outcome only when eligible. Show the dealer collection once and the scraped stone only with a sightline through open doors. Gate workers by actual shifts, weather and recovery. The first night shift starts on the next working night. Use `campaign_day >= ht_od_resolved_day + 7` for the failure transition and later recovery. Keep the street empty when required. Preserve existing place, sky and street layers.
- **Scenery.** Use `langston_hall`, `hartwell`, `town_warehouse_loft`, the single lamp-lit backdrop `hartwell_mimic_cellar` while both doors are visible, then `generic_warehouse_undercroft` from the reveal through combat. The quest scene is planned as `hartwell/hartwell/one_door_too_many.txt`.

For a fast review, try the ledger miss followed by Wilf's success, then capture and demand compensation. On another run let Wilf leave, find the entry in the book and raise a complaint. That route should send him a written offer. Skip the investigation once to check the ordinary fee. A failed capture should offer the fight, with no second attempt.
