# One Door Too Many · Hartwell

Place this file in `Resources & Quest/drafts/` and open [the playable draft](http://localhost:8790/draft?file=drafts/one_door_too_many.md) while the Story Boards server is running. The file also appears in the draft picker. The first page and the later visit controls are for review.

Choose **Standard** for the ordinary contract or **Equipped** for every tool and spell. The side panel lets you change individual flags. The sample player is Rowan. Restart the preview for a new run. Choose the result when a roll or fight comes up. The draft shows the intended consequences. It does not call the game clock, inventory, combat engine or Insignia service.

```play
let name = Rowan

# start
[b]One Door Too Many · Draft controls[/b]

All three starts use a level 3 character. For the shortest route, take the standard start, follow the notice and go straight to the cellar after meeting the former porter.

- Standard. Gault registration, no special equipment or spells. -> standard
- Equipped. Gault registration, all five tools and all four spells. -> equipped
- Test the Hall counter, closed hours and returning to an offer. -> access

# standard
set has_hall_insignia
set hall_gault_registered
-> notice

# equipped
set has_hooded_lantern
set has_chalk_sticks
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
"There's a job here that seems to have cost one man a day's work already," you say. "What do you need from me?"

A clerk with close cropped grey hair turns the bottom corner of the sheet up so you can see the horse stamped in the wax.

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

The smell of crushed olives gives way to old straw as you step inside. Two men, a tall human and a dwarf with a forked beard, are testing the wheels of an empty crate on a pair of iron rails. It's big enough to take a row of oil jars standing upright. The rails run down a shallow slope beside a flight of stairs to a barred gate.

At a desk above the stairs, a stout human man of about fifty is working a splinter out of his thumb. He has a narrow fringe of sandy hair and a deep cleft in his chin.

"Osbert Waddon. I own the place. Have you come about the door?"

"${name}," you say. "I saw the notice. What did the carpenter have to say for himself?"

"That he fitted one oak door, just as I paid him to. Then he asked which of the two I'd like him to take off its hinges."

"And which did you pick?"

"I told him to look for his mark. He cut a little fish above the latch when he hung the door." Osbert works the splinter free. "He found his fish on both of them."

=== Look down the cellar steps…

The gate below is shut. A thick chain runs up from its top bar to a winch bolted to the floor. Above it, a second drum carries a coil of rope and a wide canvas sling.

"We can still sell what's up here," Osbert says. "Down there I've got most of a season's oil and something that's been helping itself to the food in the men's baskets."

"You think one of the doors is alive."

"I'd be delighted to hear a better explanation. Catch it or kill it, so long as my men can go down there again. Eight silver marks when that door opens safely."
-> terms

# return_offer
[b]◈ THE OIL STOREHOUSE[/b]

Osbert remembers you. He has the same terms for the work. Eight silver marks for a safe passage to the oil room, and he'll supply the men to work the gate.
-> terms

# terms
Once you start, the men will have to stay at the winch until you're clear.

- "I'll take the job. Tell me what's happened down there." [~55–95 min, plus combat or rituals] -> commit
- "I'll leave you to it for now." -> later

# later
You leave the men to their work. The address stays in your journal.

- [Preview] Come back to Hartwell later. -> town

# commit
set ht_od_stage = active
"I'll take the job," you say. "Before anybody raises that gate, I want to know what happened to the last man who went through it."

"I'd sooner he told you himself." Osbert turns towards the little room behind his desk. "Will you come out here a moment?"

A young human man ducks beneath the door frame. He's long in the arms, with a nose broken well over to one side. A thick dressing runs from his right wrist nearly to his elbow.

"Ellis Thacker. I carry the jars up here. Usually get a bit of help with the big ones." He looks down at his arm. "Took four of them to get me up."

=== Give him a seat by the stairs…

"I'm ${name}." You pull a stool over with your foot. "How far did you get?"

"Put my hand on the latch. Next thing I knew my arm was in its mouth up to here." He touches the inside of his elbow. "The lads got a sling round me and wound me back up the slope. We dropped the gate as soon as I was through."

"That was on his last shift," Osbert says. "Nobody's been below since."

Ellis calls over a freckled human boy stacking empty baskets. "Go down to the bakehouse and ask for the man who used to work nights here. Tell him what's happened to me. He'll come." He pulls a wad of cloth out of his pocket. It's what's left of his sleeve.

- "May I see what's left of that sleeve?" [10 min] -> ellis
- "Stay this side of the bars and show me where it happened." -> gate

# ellis
set ht_od_heard_taps
"May I see what's left of that sleeve?" you ask. "I want to know how it held on to you."

Ellis spreads the cloth over his knee. A clear strip of slime runs across the wool. When you lift a fold with a sliver of wood, the whole sleeve comes up with it. After a few breaths the wood comes loose all at once.

"That happened to me," he says. "Slack for a moment, then it had me again. I can tell you what I heard just before it caught me, too. The spoon in my dinner pail hit the rim twice. Ting, ting."

You try the wood in two more places. Each time you feel the grip ease just before the slime draws tight again.

=== Go down to the gate…
-> gate

# gate
set ht_od_stage = doors
[b]◈ THE CELLAR STEPS[/b]

Ellis follows you down to the last broad step. Light from a lamp on the wall falls through the bars onto two oak doors a few paces away. Both have a dark thumbprint above the latch. Both bear a little carved fish.

"That's his mark," Ellis says. "Fish for luck. He reckons his father could carve one in a single cut."

The doors stand close enough together for you to compare the hinges. A flat wooden tally lies at your feet. It would fit through the bars easily.
-> doors

# doors
- if known_detect_magic and not ht_od_aura_checked: [Detect Magic] Look for a spell on the oak. -> detect_source
- if not has_hooded_lantern: Compare the hinges in the lamplight. [Investigation DC 12] -> pass: hinges | fail: hinges_miss
- if has_hooded_lantern: [Hooded Lantern] Shine light along the hinges. [Investigation DC 12, advantage] -> pass: hinges | fail: hinges_miss
- if has_chalk_sticks: [Chalk Sticks] Dust the tally and bounce it at the doors. [Sleight of Hand DC 11, advantage] -> pass: tally | fail: tally_miss
- if not has_chalk_sticks and ht_od_heard_taps: Throw the tally just under the latch. [Sleight of Hand DC 11, advantage] -> pass: tally | fail: tally_miss
- if not has_chalk_sticks and not ht_od_heard_taps: Bounce the tally at the latches. [Sleight of Hand DC 11] -> pass: tally | fail: tally_miss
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
You speak the words under your breath. The edges of the bars grow sharp enough for you to make out every nick the chain has cut in them.
-> magic

# detect_ritual
You sit on the last step and work through the slow form of the spell. Ellis cups a hand about the lamp to spare your eyes the glare.
-> magic

# magic
set ht_od_aura_checked
You search the grain of the oak, the carved fish and the iron fittings. Neither door carries a trace of enchantment.

"Then we can go in?" Ellis asks.

"I'd like to see what happens when something touches one of those handles first."
-> doors

# hinges
? has_hooded_lantern: You draw the shutter of your lantern down to a slit and turn the beam across the door frames.
? not has_hooded_lantern: You move down a step until the wall lamp shines across the hinges.

Grit lies in the joint between the left frame and the wall. On the right, a screw slowly sinks into the iron. The whole hinge bends towards a beetle crawling over the stone.
-> read

# hinges_miss
? has_hooded_lantern: The narrow beam slips across the polished iron and flashes back in your eyes.
? not has_hooded_lantern: You lean past the wall lamp for a closer look. Your shadow spreads across the right door.

By the time you catch sight of the lower hinge again it's halfway up the wall.
-> lost

# tally
? has_chalk_sticks: You rub chalk over the tally and send it skimming through the bars. It grazes the wood beneath the right latch, leaving a white streak.
? not has_chalk_sticks: You flick the tally through the bars. It strikes the left door edge on and spins towards the other latch.

The handle on the right curls down over the wood. For a moment it holds the tally flat against the oak. Then the tip lifts to get a better grip.
-> read

# tally_miss
? has_chalk_sticks: You chalk the tally and send it through the bars. It catches an edge and skips sideways, leaving a white dash on a jar.
? not has_chalk_sticks: You send the tally spinning through the gap. It clips a bar and strikes a jar with a hollow knock.

At the sound the right door jerks clean out of its frame.
-> lost

# account
"Forget the doors for a moment," you say. "You'd have had a hand free for the latch. What were you carrying in the other one?"

"My dinner pail." Ellis lifts his good arm. "I had it up here, out of the way. I'd had a bit of the bacon on the way down. Got grease all over my fingers."

He turns sideways on the step. "The one on the right. I was still wiping my hand when the latch turned."

You watch the latch. The end of it has stretched a hand's breadth beyond the edge of the door.
-> read

# account_miss
"Take it as far as you can, Ellis. Which way did you turn when you reached the bottom?"

He takes one step down and stops. "I can tell you which hand I used. I know that much." His good hand is shaking against the bars. You help him sit down.

Behind you something heavy drags across the floor.
-> lost

# hand
A pale hand takes shape inside the gate. You curl a finger and it lifts the left latch. Iron clicks against iron. The door stays shut.

You move the hand across to the other latch. Two rows of small teeth close through its fingers. The pale hand comes away whole, trailing a long clear thread that snaps above the flags.
-> read

# read
set ht_od_read
The right door bows out in the middle. A strip of oak shoots across the floor to the first rack of jars, sticks there and hauls the rest of the door after it. You see exactly how far it can reach before it has to let go.

Behind it is a blank stretch of wall.
-> track

# lost
unset ht_od_read
You catch a glimpse of oak folding over itself and a wet, pink underside. Then there's bare wall where the right door stood.

You spend the next ten minutes watching the gaps between the jars. A patch of wood grain shifts at the foot of the first rack. You know where it is now. How far it can reach is anybody's guess.
-> track

# track
"That's a mimic," you say. "Ever see anything down here that looked different from one day to the next?"

Ellis starts to laugh and catches himself. "You'd best ask him upstairs about his bloody money box."

=== Look over the cellar from behind the gate… [20 min]

From the landing you trace the rails past the first rack to an empty stone bay. A heavy wooden partition hangs above its mouth. A smaller hatch in the side faces the rails.

"We roll a crate up to that hatch for the big jars," Ellis explains. "See the plank wall at the back? Wind it forward and it'll push a whole row into the crate."

A dented brass bowl hangs on a hook on your side of the gate. A spoon on a string knocks against its rim as Ellis takes it down. Tucked behind it is a slip of stiff paper stamped with a running hare.

[i]Two taps for feeding. For collection, secure in a closed crate. Send this slip to the dealer. Carriage at the buyer's expense.[/i]

=== Take the bowl and the slip upstairs…
-> landing

# landing
set ht_od_stage = proof
set ht_od_proof = none
set ht_od_attempts = 0
[b]◈ THE OIL STOREHOUSE[/b]

A thickset human man with grey curls and a deep notch in one ear is waiting at the head of the steps. At the sight of the dressing he takes Ellis by the wrist.

"Show me you can move those fingers."

Ellis wiggles them. "Wilf Henshaw, meet ${name}. He's taken the job." Ellis turns to you. "Wilf used to work nights here."

"That's a nasty bite," Wilf says. "Let me have a look at that bowl, ${name}." He turns it over. There's a running hare on the bottom too. "I saw the fellow who brought this. That was months ago, on my last shift."

=== Set the bowl on Osbert's desk…

"Your man tells me you lost a money box," you say. "I've just watched a door crawl away on its belly. How long between the box going missing and that door turning up?"

"Two days, perhaps three." Osbert moves the bowl off a pile of bills. "It was a little thing. I could carry it under one arm. You're talking about a door."

"Did you ever have to feed a money box?" Wilf asks.

Osbert turns to you. "I hired you to clear my cellar. I'll thank you to get on with it."

A bill beneath his hand bears the same hare as the bowl. His purchase book lies open beside it. The two men at the winch are close enough to hear every word.
-> choose

# choose
- Match the dealer's bill to the purchase book. [Investigation DC 12, 15 min] -> pass: first_paper | fail: papers_miss
- Make Osbert explain the mark in front of his men. [Intimidation DC 13] -> pass: admission | fail: admission_miss
- Ask Wilf to tell you privately what he saw. [Persuasion DC 11] -> pass: first_wilf | fail: witness_miss
- "What you bought is your business. I want the men at the winch." -> skip

# first_paper
set ht_od_attempts = 1
-> papers

# papers
set ht_od_proof = receipt
set proof_held
? not ht_od_wilf_left: "Here, let me see that bill. If the fellow takes returns I want to know what he'll take back." Osbert slides it across.
? ht_od_wilf_left: With Osbert's back to you, you work the bill out from under the bowl and turn the book round.

The bill lists a bowl, a spoon and a charge for carriage. You work back through the book until you find a second entry against the same number, tucked in with the cost of locks.

[i]One young guard mimic, delivered in the form of an oak strongbox. Received in good order, Osbert Waddon.[/i]

You copy the entry and its number onto the back of the directions from the Hall. Osbert reaches across to close the book just as you finish the last figure.

=== Fold the copy away…

"I saw it do three boxes," he says. "Oak, pine, even the little tin one I carried my change in. I thought that was all it did."

"You might have mentioned the teeth to Ellis."

"I thought somebody had stolen it." He looks down the stairs. "Then the carpenter came up asking about the second door."
-> proof_done

# papers_miss
set ht_od_attempts = 1
"Let me see what else came with that bowl," you say, turning the book round.

You spend a quarter of an hour matching the little numbers in the margin to the bills on the desk. Two pages have come loose. By the time you put them in order, Osbert has his hand out for the book.

"That's enough of my accounts." He sweeps the lot into a drawer and turns the key.
-> try_wilf

# admission
set ht_od_attempts = 1
set ht_od_proof = admission
set proof_held
You lay the bill beside the bowl and call the men over from the winch. "Take a look at these two little hares. If either of you is going down there after me, you deserve to hear what he paid for."

"Send them back to work," Osbert says.

"They're waiting for you to tell them it's safe. Go on. Tell them what was in the box."

"The box [i]was[/i] the damn thing!" His fist comes down on the desk. "I bought a mimic to guard the oil. The man showed me how it could change from one box to another. I thought all it could do was boxes."

=== Let the men hear the rest…

"Was it cheaper than paying Wilf?" you ask.

"For a while. Then it ate more in a week than I'd counted on for a month. I cut the feed. It went missing."

"And when the second door turned up?"

Osbert looks from you to the two men beside him. "I hoped the carpenter had made a mistake."

One of the men pushes the bill back across the desk to him. "I heard that, Osbert. So did he."
-> proof_done

# admission_miss
set ht_od_attempts = 1
You set the bowl over the hare on the bill. "Shall we call the men over and let them guess what you bought? I'll give them a start. It's got teeth."

"By all means. Then you can explain to them how you expect to get paid after you've accused me of feeding a man to a beast."

Osbert locks the book and the bills in his desk. "Ask me again when you've got something better than a picture of a rabbit."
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
set proof_held
You step behind the baskets with Wilf. "He'll have an answer for everything if we ask him out there. What did you see the night he sent you home?"

"Dealer put a box on that desk. Osbert laid out the money. Then the fellow took the bowl, tapped it twice and dropped in a bit of liver. I watched the box grow a tongue long enough to lick the bottom clean."

He picks a loose strip of willow off a basket. "Osbert asked me what it'd cost to feed the thing instead of paying me to watch the stock. I told him. Then he asked how much he owed me for the week."

"You saw him pay for it. Ellis might get something for that arm if you'll say so in front of the others."

=== Bring Wilf over to the desk…

"All right. But I'll do the talking."

Wilf puts both hands on the desk. "I was standing where you are now when you bought that mimic. You sent me home the same night. I'll tell that to whoever wants to hear it."

Osbert starts to speak. Wilf raises one finger. "And if you fed it on what you told me you were going to, I'm surprised it took this long."
-> proof_done

# witness_miss
set ht_od_attempts = 1
set ht_od_wilf_left
You draw Wilf aside. "You saw the fellow who brought the bowl. If you tell the others what he sold Osbert, it might help Ellis get paid while his arm heals."

"I came to see if he still had a hand. I've got to go tell his wife he has. You can do your own arguing."

Wilf leaves by the loading doors. Osbert has heard enough to turn his back on you. His book still lies open, and the bill with the hare on it is sticking out from under the bowl.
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
You fold the slip and put it beside the bowl. "I can get it out of your cellar, Osbert. You'll have to see to the carriage yourself."
-> proof_done

# skip
"What you bought is your business," you say. "I want the men at the winch. And whatever you'd be willing to spare from your dinner."
-> proof_done

# proof_done
Osbert sends for a pan of meat scraps. Ellis points out the two separate handles on the winch. "Big one for the gate. Little one for hauling up the jars. That's the one that got me out."

"Show your lads how you want it done," you say. "If you see me go down, I want them just as quick about it."

=== Set up the landing… [15 min]
-> setup

# setup
set ht_od_stage = clear
[b]◈ THE CELLAR STEPS[/b]

The men fit the broad sling under your arms. One of them shows you the peg that holds the gate up. "If we have to haul you out, I'll drop the gate behind you." His mate winds in the slack. You lean back to test the rope. In half a turn of the handle your heels lift off the step.

"Easy!" you call. "I'd like to have a look round before you pull me out again."

The men ease you down. They roll the empty crate up to the gate. Its lid is propped open, with a sliding bolt ready to fasten it. Beyond the bars the patch of wood grain still lies against the bottom row of jars.

=== Check the partition above the stone bay…

A cord runs from the partition along the wall to a little ring on your side of the gate. It has snapped a hand's breadth short of the ring. Both ends hang within reach.

"If that were whole you could drop the partition from here," Ellis says. "There's a lever by the bay too. You'll have to get close to use it."

Through the bars you can see the lever, a light pin above it and a stone weight hanging from a wheel.

Beyond the gate, a pink tongue slips out from under the bottom jar.

The crate can go straight down the rails. There's room to lay a trail of scraps up to it or to drive the creature into the bay. A stack of smaller crates offers cover on the near side of the aisle.

-> plan

# repair
set ht_od_cord
You open the tool roll, work the two frayed ends apart and weave the strands back through one another. The join holds when you put a little tension on the cord. You put the tools away and slip the ring over a peg within reach.
-> plan

# mend
set ht_od_cord
You press the broken ends together between your palms. As you finish the spell the loose fibres wind back into the cord. You run a thumb over the spot where it parted and feel the same rough twist all the way along.
-> plan

# catch_info
"Suppose that lever sticks," you say. "Where can I get at the catch?"

"Under the rail. Lift the little tooth out of the notch, or shove the rail itself if you've got the back for it. Mind the weight. Once it starts down, everything moves at once."
-> plan

# plan
? ht_od_read: [b][You know its reach. Advantage on a capture check or a choice of cover in a direct fight.][/b]
? ht_od_heard_taps and known_minor_illusion: [b][Ellis's sleeve · Advantage on the sound lure.][/b]
? has_hemp_rope: [b][Hemp Rope · Advantage on either crate check.][/b]
? ht_od_cord: [b][Partition cord restored · Remote release available][/b]

- once: "What if that lever sticks?" -> catch_info
- if has_tool_kit and not ht_od_cord: [Repair Kit] Splice the ends of the pull cord. [5 min] -> repair
- if known_mending and not ht_od_cord: [Mending] Join the broken cord. [1 min] -> mend
- Lay a trail of scraps into the crate. [Survival DC 14] -> pass: bait | fail: bait_miss
- if known_minor_illusion: [Minor Illusion] Sound two taps inside the crate. [DEX DC 12] -> pass: sound | fail: sound_miss
- Draw it into the stone bay and use the partition. -> screen
- if ht_od_read: Take it head on in the aisle. -> direct
- if not ht_od_read: Draw it into the open with the scraps. -> direct_open

# bait
You signal for the gate. The men roll the crate through as the bars rise. You follow, laying scraps all the way to the far end of the crate.
? has_hemp_rope: You take your rope round the ring on the lid and move off to the side.
? not has_hemp_rope: You crouch beside the crate with your fingers on the prop.

The first scraps vanish under a flat slab of oak. A brass keyhole slides up the side of the crate and over the edge. The last bit of wood lies still across the lip.
? ht_od_read: You've seen it stretch farther than that. You wait for the piece on the lip to let go.
? not ht_od_read: You watch the straw below it. One long strand is still drawing tight. You wait until it drops.

? has_hemp_rope: The instant the lip is clear you pull the rope. The lid slams down. You drive the bolt home and gather up your rope.
? not has_hemp_rope: The instant the lip is clear you knock the prop away. The lid slams down. You drive the bolt home.
-> live

# bait_miss
You have the gate raised and follow the rolling crate into the aisle. You drop scraps in a line from the first jar up over the rim.
? has_hemp_rope: You loop your rope through the ring. The last scrap disappears. You pull hard, but the lid bucks and you snatch your line back.
? not has_hemp_rope: As the last scrap disappears you knock the prop away. The lid stops a finger's width short of closing.

A strip of oak springs out beneath the lid and sticks to the floor beside you. The whole creature comes hurtling out along it.

[b][Ambush · Roll initiative. The mimic has opening advantage.][/b]
set opening = ambush
-> fight

# sound
You signal for the gate to rise and move up alongside the crate.
? has_hemp_rope: You thread your rope through the ring in the lid before the men let the crate roll.
You shape the sound of a spoon striking brass twice, low down inside the crate.

You follow close behind. The mimic hits the open box so hard the wheels squeal against their stops. A tongue goes searching round the bottom for the bowl.
? ht_od_heard_taps: The clear threads on the rim go slack, just as they did on the cloth.
? not ht_od_heard_taps: The last strip of oak curls into the box after the tongue.

? has_hemp_rope: You jerk the lid down with your rope and slide the bolt across. The crate rocks as you ease the line out of the ring.
? not has_hemp_rope: You sweep the prop out and throw the bolt before the lid can bounce back.
-> live

# sound_miss
You call for the gate and take your place beside the crate.
? has_hemp_rope: You pass your rope through the ring on the lid and step to the side.
You walk the crate into the aisle and send two bright taps ringing from inside it. A long grey tongue darts over the lip.
? has_hemp_rope: You pull your rope. The tongue braces against the lid and flips it wide. You snatch the rope back as the creature spills over the rim.
? not has_hemp_rope: You drop the lid a moment too soon. The tongue jerks back, flinging the lid wide.

The mimic lands between you and the stack of crates. A broken rack catches the back of your leg as you step away.

[b][Roll initiative · The mimic blocks the way to cover.][/b]
set opening = blocked
-> fight

# screen
You point to the empty bay. "As soon as the gate's up, send the crate past me. Stop it by the little hatch."

The gate rattles up. You pitch a handful of scraps against the back wall of the bay. Something broad and flat skims past the turning wheels and folds itself around the meat.

From the gate you can just see the tip of the lever behind the jars. Under the rail a little iron tooth sits in a notch. Above it, a light pin holds the wheel still. If you can judge which way the weight will swing, you can let it do the work.

? ht_od_read: [b][Known reach · Advantage on the release check.][/b]
? has_iron_crowbar: [b][Iron Prybar · Advantage on Athletics.][/b]
? has_tool_kit: [b][Repair Kit · +1 to Sleight of Hand or Investigation.][/b]

- Slip behind the jars to the lever. [Stealth DC 13] -> pass: lever | fail: lever_miss
- Force the rail up out of its catch. [Athletics DC 13] -> pass: rail | fail: rail_miss
- Ease the iron tooth out of its notch. [Sleight of Hand DC 13] -> pass: tooth | fail: tooth_miss
- Time the release to the swing of the weight. [Investigation DC 13] -> pass: weight | fail: weight_miss
- if known_mage_hand: [Mage Hand] Pull the light pin from above. [Arcana DC 12] -> pass: pin | fail: pin_miss
- if ht_od_cord: Drop the partition from the gate. [DEX DC 12] -> pass: cord | fail: cord_miss

# lever
You slip through the gate and turn sideways between two jars. The sling brushes the straw packed round their necks. You catch the loose strands before they fall and reach the lever just as the mimic lifts itself over the last scrap. You press down with both hands.
-> drop

# lever_miss
A loop of the sling catches a wicker handle. The empty jar tips against its neighbour with a sharp clack. By the time you get a hand to the lever, the mimic has already come round the end of the rack.
-> spotted

# rail
? has_iron_crowbar: You slip the flat end of your prybar under the rail and lean on it until the iron tooth comes clear. You pull the bar free.
? not has_iron_crowbar: You squat beneath the end of the rail and lift with both legs. The iron tooth grinds against the lip of the notch and slips free.
-> drop

# rail_miss
? has_iron_crowbar: The wood gives under the tip of your prybar. You wrench it free as the rail drops back against the catch.
? not has_iron_crowbar: You lift the rail a fraction. The full weight of the partition settles into your hands and forces it back down.

The mimic slides under the rail and rises against you.
-> engaged

# tooth
? has_tool_kit: A thin hook from the kit fits behind the little tooth. You turn your wrist and draw the tooth out without touching the rail.
? not has_tool_kit: You press the rail inward with your shoulder to take the weight off the tooth. A quick flick of a finger lifts it clear.
-> drop

# tooth_miss
? has_tool_kit: The hook from your kit slides past the tooth. When you draw it back the point catches the wheel and sets it rattling.
? not has_tool_kit: The tooth slips off your fingertip and snaps back into the notch.

A strip of wood slides up the post beside your hand. You tear yourself away as a mouth opens beside your elbow.
-> engaged

# weight
? has_tool_kit: You hold the straight edge from your kit against the frame. The weight hangs a little to the left of the wheel.
? not has_tool_kit: You sight along the edge of the frame. The weight hangs a little to the left of the wheel.

A nudge to the right brings the weight swinging back across the gap. You let the chain tug the catch out for you.
-> drop

# weight_miss
? has_tool_kit: You use the straight edge from your kit to line up the weight with the wheel. A twist in the chain throws the weight off as it swings back.
? not has_tool_kit: You set the weight swinging towards the catch. A twist in the chain turns it just short of the mark.

The stone strikes the post with a thud. The mimic flattens itself against the floor and shoots out between your feet.
-> engaged

# pin
You send a hand of pale light up to the wheel. Its fingers close round the head of the pin. You turn it once to free it and draw it straight out as the last scrap of meat disappears. The wheel spins.
-> drop

# pin_miss
The fingers of your spell close over the pin and pull it crooked. It sticks halfway out. The wheel squeaks and the creature swings round towards the sound, already halfway out of the bay.
-> spotted

# cord
You hook two fingers through the ring. As the creature draws its hindmost fold over the threshold, you pull. The join holds. The pin jumps out of the wheel.
-> drop

# cord_miss
You pull the ring. The repaired cord holds, but the mimic turns at the scrape of the pin. The partition crashes down behind it as it slides into the aisle.
-> spotted

# spotted
set opening = initiative
[b][Roll initiative · The mimic sees you coming.][/b]
-> fight

# engaged
set opening = engaged
[b][Combat starts Engaged.][/b]
-> fight

# drop
The partition falls into its iron sockets. A heavy blow from inside shakes dust out of the joints. You wait for the next one with your hand on the frame. The posts hold.

=== Bring the crate up against the hatch…

You raise the lid, lock the wheels and open the hatch directly over the mouth of the crate. At your signal the men wind the back wall forward. Something scrapes along the planks, first slowly, then all at once.

The sides of the crate bulge. You slide the hatch shut and bolt the lid before you free the wheels.
-> live

# live
set ht_od_fate = contained
The crate heaves once. The bolt holds. You wave the men back to the winch.

"Easy going up," you call. "If anybody hears a voice in there asking to be let out, come and fetch me first."

One of the men laughs. "It can do that?"

"I'd rather find out with the lid shut."

=== Check the oil room and secure the crate… [20 min]

You try the remaining latch. The oak swings inward on a room full of oil jars. You walk the floor with the two men, then help them roll the crate into the loading room. Osbert locks it and sends the dealer's slip out with a request for collection at his own expense.
-> settle

# direct_open
You signal for the gate. The men roll the crate forward and you step past it into the open aisle.
-> aisle

# direct
You tell the men to raise the gate and send the crate down. You follow it into the aisle. A stack of empty crates stands off to one side. Close by, the side of an oil jar begins to wrinkle.

- if ht_od_read: Use what you saw of its reach to get behind the stack. -> cover
- Draw it into the open with a handful of scraps. -> aisle

# cover
set opening = cover
You skirt the edge of its reach and slap the side of the nearest crate. The mimic lunges round the corner straight into the gap you left for it.

[b][You act first · Close · Cover.][/b]
-> fight

# aisle
set opening = direct
You throw the scraps into the middle of the aisle. The mimic comes after them in a long, low rush. You step in while its mouth is still full.

[b][You act first · Close.][/b]
-> fight

# fight
=== Face the mimic…

The carved fish stretches across a broad patch of hide. At one end of it a pair of yellow eyes open, close together, just above the floor.

- Fight the mimic in the storage aisle. -> victory: dead | retreat: fled | defeated: rescued

# dead
set ht_od_fate = killed
The mimic sags against the rack. The ridges along its back soften and run together until the last trace of oak is gone. You watch the last ripple pass along the folds. The teeth settle against the stone.

"Can we come through?" Ellis calls from the stairs.

"Give me a moment. I still have a door to open."

=== Check the oil room and clear the aisle… [20 min]

You lift the remaining latch and push. The door opens onto rows of jars, each packed round with straw. Two men come down with a handcart to take the remains away. One of them scrapes the last of the sticky threads off the stone where the second door stood.
-> settle

# fled
set retreat
You give the rope a sharp tug and back towards the steps. As soon as you're through the opening, the men drop the gate. The latch slams into place just ahead of a long, searching tongue.
-> loss

# rescued
The canvas bites under your arms. You come round on your back, sliding over the last few feet of stone towards the gate. The man at the gate leans down, takes you by the shoulders and hauls you through.

"Down with it!" Ellis shouts. The bars strike the stone beside your feet.
-> loss

# loss
set ht_od_stage = failed
set ht_od_ending = hungry_cellar
Osbert comes halfway down the stairs. The thing behind the bars slowly flattens out. The grain of oak comes up through its skin again.

"Get everybody out," he says. "Chain the loading doors. I'll have to sell what's upstairs to pay another man to go in there."

"What do I tell the lads about their shifts?" Ellis asks.

"Tell them to take what work they can get."

[b][Contract failed · No payment or completion credit][/b]

- [Preview] Pass the storehouse during the first week. -> after_hungry_cellar
- [Preview] Return seven or more days later. -> after_week

# settle
set ht_od_stage = terms
=== Return to Osbert's desk…

[b]◈ THE OIL STOREHOUSE[/b]

Osbert counts eight silver marks onto the desk. He puts his copy of the contract beside them and dips his pen.

? ht_od_fate = contained: "I'll have to pay carriage on that thing twice now. Still, you did what I asked."
? ht_od_fate = killed: "That's a long way to go to open a door. I suppose you've earned the eight."

"Before you sign," Ellis says, "can you put down what I'm owed for the days I'll miss?"

Osbert blots the end of the pen on his cuff. "You get paid for every jar you bring up, Ellis. You know how it works."

? not proof_held: You have the dealer's mark on a bowl and Osbert's word that a strongbox went missing. Neither tells you who bought the creature.
? ht_od_proof = receipt: The copy of the purchase entry is still folded inside your directions.
? ht_od_proof = admission: The two men who heard Osbert admit what he'd done are standing by the winch.
? ht_od_proof = witness: Wilf pulls up a stool beside Ellis and turns it so he can face Osbert.

- if not proof_held: Take the agreed eight marks and leave Osbert to argue wages with his men. -> ordinary
- if ht_od_proof = receipt: Put your copy of the purchase entry beside the coins. -> show_receipt
- if ht_od_proof = admission: Remind Osbert who heard him confess. -> cite_crew
- if ht_od_proof = witness: Ask Wilf to stand by his account of the sale. -> call_wilf

# show_receipt
You flatten the copy beside the eight marks. "Read that last line to Ellis. The one with your name on it."

"I know what it says." Osbert lays the pen down. "How many copies did you make?"

"How many do you think I'll need?"
-> deal

# cite_crew
"Tell me again what you saved on feed," you say. "These two heard you the first time. They can tell the clerks at Hartwell Hall how it worked out for Ellis."

One of the men steps up beside the desk. "I'll go with you."
-> deal

# call_wilf
"Wilf, would you tell the clerks what you told me about that night?"

"Love to. I can give them the date as well. My last week's wages are in that book. Same page as the box."

Osbert pulls the book against his chest.
-> deal

# deal
Osbert tips two more marks out of his purse, shields them with his hand and pushes them over to your side of the desk.

"Eight for the cellar," he says quietly. "Another two if all the clerks hear from you is that the work's done."

He glances past you. One of the men at the winch has a clear view of the money.

"I can speak for myself," you say. "What about them?"

"You're the man who took the contract. It's your word I'm paying for."

- "Put those two away. Pay Ellis for the time he loses and offer Wilf his shift back." -> demand
- "I'd like to hear you explain this at Hartwell Hall." -> hall
- "Ten marks, and all they hear from me is that the cellar's clear." -> hush
- "I earned eight. Your business with the men is your own." -> neutral

# neutral
"I earned eight," you say, pushing the extra coins back. "Your business with the men is your own."

Osbert drops the two marks into his purse.
-> ordinary

# ordinary
set ht_od_ending = ordinary
? not proof_held: You pull the eight marks towards you. "The oil room's safe. I'll leave the two of you to settle the matter of wages."
? proof_held: You take the eight marks from the desk.

"All the jars come up while the shop's open from now on," Osbert tells the men. "We'll lock up as soon as the last cart goes. I can't afford a man here all night."

? not ht_od_wilf_left: Wilf reaches for his cap. "I'll try the press down the street, then. Come on, Ellis. I'll walk you home."
? ht_od_wilf_left: Ellis starts to roll up his torn sleeve with his good hand. One of the men takes it from him and finishes the job.

"And when can I come back?" Ellis asks.

"When you can lift a full jar."
-> pay

# hush
set ht_od_ending = silence
"Ten marks," you say, "and all they hear from me is that the cellar's clear."

You draw the extra two out from under his hand and pocket the lot. The man beside the winch turns to his mate. "Ten," you hear him say.

? not ht_od_wilf_left: "You'll be wanting a night man," Wilf says. Osbert hands the keys to one of the younger men. "I've got one."
? ht_od_wilf_left: Osbert hands the keys to one of the younger men. "Take the night shift. If Wilf comes asking, the place is filled."

Ellis reaches across the desk for the slip with his jar count on it. "I carried six up before it got me. You've got five here."

Osbert scratches out the five. He draws a line under the six and closes the book.
-> pay

# demand
"Put those two away," you say. "Ellis went down there for your oil. Pay him while the arm heals. And offer Wilf his shift back."

"He'll want his old wage."

"You knew his wage down to the copper. Did you allow for paying me when you worked out what you'd save?"

Osbert shuts his purse, opens the wages book and reaches for a clean slip.
-> cost

# hall
"I'd like to hear you explain this at Hartwell Hall," you say.
? ht_od_proof = receipt: "I've got the entry number. The clerk can ask you for the book."
? ht_od_proof = admission: "We can take both men from the winch along. Let them give their accounts separately."
? ht_od_proof = witness: "Wilf can give them the date. You can bring the book and show them what you bought."

"Wait." Osbert catches the edge of the sheet before you can pick it up. "What would it take to settle this here?"

"Pay Ellis for the days he loses. Offer Wilf his old shift at the same wage."
-> cost

# cost
set ht_od_ending = restitution
set ht_od_compensated
Osbert opens his purse again. "Three silver marks ought to see you through the week, Ellis. Come and see me then, even if you're still on the mend."

He counts the money into Ellis's good hand. Ellis closes his fingers over it. "Put that down on paper for me, will you? The bit about coming back."

? not ht_od_wilf_left: "And you, Wilf. Same money. Next night we're open. Will you take it?"
? not ht_od_wilf_left: "I'll take it. Write mine down too." Wilf moves the ink within reach of Osbert's hand.
? ht_od_wilf_left: "Wilf's gone," Osbert says. You slide a second slip across the desk. "You know where to send it." Osbert writes out the hours and the old wage and sends the boy to find him.

Osbert writes out the promise and hands it to Ellis. You pick up your eight marks.
-> pay

# pay
set ht_od_stage = settled
set ht_od_success
set ht_od_paid
Osbert signs the contract and presses his seal into the wax. "There you are, ${name}. Paid in full."

? ht_od_ending = ordinary: [b][8 Silver Marks · House Gault +1 job · Level-up pool +1][/b]
? ht_od_ending = silence: [b][10 Silver Marks · House Gault +1 job · Level-up pool +1][/b]
? ht_od_ending = restitution: [b][8 Silver Marks · House Gault +1 job · Level-up pool +1 · Heroic Inspiration +1][/b]
? ht_od_ending = restitution: [b][Ellis received 3 Silver Marks from Osbert.][/b]

- if ht_od_ending = ordinary: [Preview] Pass the storehouse on a later working day. -> after_ordinary
- if ht_od_ending = silence: [Preview] Pass the storehouse on the next working night. -> after_silence
- if ht_od_ending = restitution: [Preview] See who takes the next night shift. -> after_restitution
- if ht_od_fate = contained: [Preview] Pass the loading bay when the dealer collects the crate. -> crate_visit
- if ht_od_fate = killed: [Preview] Look in through the open loading doors. -> cleared_visit
- [Preview] Pass the shuttered storehouse on a quiet night. -> after_empty
- [Preview] Meet Ellis back at work after the first week. -> recovered

# after_ordinary
[b]◈ HARTWELL[/b]

Two carts stand nose to tail outside the blue doors. The men are calling for another pair of hands to get the last jars loaded before they shut up. The hook for the night lamp is bare.

Down by the press, Wilf is asking a carter whether he's heard of anybody hiring.

# after_silence
[b]◈ HARTWELL[/b]

A young human man with a shaved head and the storehouse keys on a cord is hanging a lamp over the blue doors. Across the lane Wilf stands beside a cart with a rolled blanket under his arm.

"One of the lads told me how much the job paid," he calls over. "You did better out of him than I ever did."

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

A wagon bearing a running hare stands outside the loading bay. Two drivers have the crate roped down tight. One hands Osbert a receipt. The other taps the projecting end of the bolt with a long stick.

"Will it travel all right?" you ask.

"Better than last time." The driver moves his hand a little farther up the stick. "Last time they let it ride on the seat."

# cleared_visit
[b]◈ HARTWELL[/b]

Through the open loading doors you can see straight down the slope. The gate is up. In the lamplight the pale scrape marks on the wall still trace the outline of the second door.

# recovered
[b]◈ HARTWELL[/b]

A familiar tall figure steps out of the loading bay with a full jar balanced against his shoulder. Ellis sets it down on a cart and flexes his right hand.

"How's it holding up?" you ask.

? ht_od_ending = restitution: "Well enough. He paid me right through till I could lift one of these. I'd have been trying it days too soon otherwise."
? ht_od_ending != restitution: "Better than my purse. Took me a week before I could lift one again. Didn't earn a bit of copper in all that time."

# after_hungry_cellar
[b]◈ HARTWELL[/b]

A length of chain runs through the iron rings on the blue doors. Two men you recognise from the winch are waiting by the conduit. Each time an empty cart comes by, one of them asks the driver if he needs another man.

- [Preview] Return after the first week. -> after_week

# after_week
[b]◈ HARTWELL[/b]

A new price has been painted over the old one on the board outside the oil storehouse. Wilf comes up the lane with a sack of flour on his shoulder and sets it down to speak to you.

"Somebody else took the job in the end. Osbert had to sell half his stock cheap to pay for it. He says he'll never hire you again."

"And Ellis?"

"Back on the jars. Never got a copper for the days he missed." Wilf gives the sack a pat. "I've got work at the bakehouse now. They let me take a loaf home."
```

## Handoff to the game

The board remains the design record. This preview uses local flags. The draft controls, simulated clerks and future street visits stand in for existing hubs. The live entry is Hartwell Hall's Contract Board at level 3 or above. Use the posting's authority with `Insignia.canTake` and `needText`. Leave issue and registration to the clerks. Reading the seal or copying an address never starts the incident.

- **Availability.** Keep the lead and suppress duplicate notices until the contract closes. At the storehouse, use `ht_hours` and `ht_ok_market`, including the check after walking. Keep the reason visible on closure. A closed button costs nothing. Honour navigable weather on approach. Start the contained visit only on acceptance.
- **Time.** The local walk is 5 minutes. Charge 20 minutes for the survey, 15 for setup and 20 for successful clearance. Add 10 for the sleeve, 10 for lost sight, 15 for searching the book and 1 or 5 for a repair. Each can occur once at most. Ritual or combat time is separate. Roll before advancing time, one advance per page, with normal food, fatigue and neglect checks. No charge for dialogue, preview controls or a second walk on the same arrival.
- **Evidence.** Derive `proof_held` from `ht_od_proof` in the game. Receipt, admission and witness are alternatives. The fallback is Wilf after the desk closes, or the book after Wilf leaves. Record the first proof only. The Hall threat settles locally. It needs no open Hall or return trip.
- **Equipment and spells.** The equipped preset enables `has_hooded_lantern`, `has_chalk_sticks`, `has_hemp_rope`, `has_iron_crowbar`, `has_tool_kit`, `known_mage_hand`, `known_mending`, `known_detect_magic` and `known_minor_illusion`. In game, check reachable gear, use the shared spell source and casting routines and honour active Detect Magic. Only show available costs. Mage Hand must be cast anew for the pin. Handle cast-ahead boons normally. Advantages never stack. Osbert supplies the food, sling and crate.
- **Combat.** Provisional single level 3 encounter. One Medium mimic, monstrosity, feral, 24 HP, AC 12, +4 to hit, one 1d8 bite. No morale retreat. Use the indoor fixed lane, existing eligible allies only, no weather soak, no crew combatants. Player at 3, mimic at 4 unless Engaged. Chokepoint at 1, cover at 2, broken rack at 5. For `cover` move cover to 3. For `blocked` exchange cover and rack and roll initiative. Use rolled initiative for `initiative`, enemy advantage for `ambush`, range zero and `combat_opens_engaged` for `engaged`. Direct and cover give the player first action. Permit flight and nonfatal rescue. Clear the crew's gate only after allies are through.
- **Payment.** Resolve the ending before making a single guarded payout. Pass 80 Copper Bits for ordinary or restitution, 100 for silence, through the economy service. Call `Insignia.credit` once for Gault, count the permanent success once through `count_finished_ht_doors`, and refresh the hub condition if necessary. Restitution alone calls `heroic_award` with `ht_od_restitution`. Respect the cap. Ellis's 30 bits come directly from Osbert. Preview reward lines assume room for Inspiration. A failed contract grants nothing.
- **Street memory.** Stamp `ht_od_resolved_day` once on success or failure. Remove the notice and destination. Combine a staffing detail with the appropriate creature outcome only when eligible. Show the dealer collection once and the scraped stone only with a sightline through open doors. Gate workers by actual shifts, weather and recovery. The first night shift starts on the next working night. Use `campaign_day >= ht_od_resolved_day + 7` for the failure transition and later recovery. Keep the street empty when required. Preserve existing place, sky and street layers.
- **Scenery.** Use `langston_hall`, `hartwell`, `town_warehouse_loft`, the proposed Day/Night pair `hartwell_mimic_cellar` while both doors are visible, then `generic_warehouse_undercroft` from the reveal through combat. The quest scene is planned as `hartwell/hartwell/one_door_too_many.txt`.

For a fast review, try the ledger miss followed by Wilf's success, then capture and demand compensation. On another run let Wilf leave, find the entry in the book and raise a complaint. That route should send him a written offer. Skip the investigation once to check the ordinary fee. A failed capture should offer the fight, with no second attempt.
