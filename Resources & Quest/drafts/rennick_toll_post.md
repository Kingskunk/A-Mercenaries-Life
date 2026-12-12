# The Morvath Seal · Playable Draft

Nine Court Part 2, from Lyra's lead to the ring. Board: `boards/rennick_toll_post.json`. Play it from the Story Boards server (`/draft?file=drafts/rennick_toll_post.md`).

Where Corisande triggers: on the wharf when the player leaves the Drowned Oar by any of its exits after leaning on Osric there (Dusk or Night, `nine_court_stage = "rennick_house"`, not yet met her), before the Alderford menu; otherwise on the lane the first time the player picks Rennick's House from the Alderford menu. The two buttons after the lean stand for those.

Draft-only stand-ins (the scene reads the real flags):
* `rn_mood` stands for the prologue state: `reported` is `rennick_reported`; the rest are `rennick_disposition` (`paid_off`, `intimidated`, `humiliated`, `hostile`, `unmet`).
* `oar_time` (`dusk`, `night`) stands for the Oar's `time_period`.
* `sev_here`, `sev_caught`, `sev_fled` stand for `ab_sev` = `"dead_here"`, `"dead_caught"`, `"fled"`.
* The draft lets the player pick pass or fail; the scene rolls. Advantage notes are in brackets.

Names invented here: **Brannock** (the bigger of Rennick's two guards), the green door, bay eleven, Corisande's clerk (unnamed). Sums: the Oar's spiced cider 1 copper bit; Osric promises 5 gold crowns and puts down 3 (7 if the player holds him to Corisande's price); Corisande pays 7; Angel pays 6 and sells it on to Corisande (the draft marks that `nc_morvath_head = sold`). Rook's crew cost 2 crowns a week between them.

Not drafted: the paper-trail way in (Orlov's toll books). It needs its own Corisande opening, since "I watched" only fits a player who leaned on him.

```play
let name = Rowan

# start
[b]◈ THE MORVATH SEAL · PLAY DRAFT[/b]

How did the player leave Rennick at the curing sheds?

- Reported him to Morzan. -> start_reported
- Paid the cutters' debt. -> start_paid
- Faced him down. -> start_intimidated
- Beat his guards. -> start_humiliated
- Walked away, or lost to his guards. -> start_hostile
- Never met him. -> start_unmet
- Barrow cleared first: the ring is already in hand (never met him). -> start_ring

# start_reported
set rn_mood = reported
set met_rennick
-> start_where

# start_paid
set rn_mood = paid_off
set met_rennick
-> start_where

# start_intimidated
set rn_mood = intimidated
set met_rennick
-> start_where

# start_humiliated
set rn_mood = humiliated
set met_rennick
-> start_where

# start_hostile
set rn_mood = hostile
set met_rennick
-> start_where

# start_unmet
set rn_mood = unmet
-> start_where

# start_ring
set rn_mood = unmet
set has_morvath_signet
set ab_office_papers
set sev_here
-> start_where

# start_where
Where does the player look for him?

- His booth at the barge berths, by day. -> rn_post
- The booth after dark. -> rn_post_shut
- The Drowned Oar at Dusk. -> rn_oar_dusk
- The Drowned Oar at Night. -> rn_oar_night

# rn_oar_dusk
set oar_time = dusk
-> rn_oar

# rn_oar_night
set oar_time = night
-> rn_oar

# rn_post_shut
[b]◈ THE BARGE BERTHS[/b]

The barges lie tied up along the wharf for the night with their covers lashed down. At the head of the berths, the toll booth is shuttered and dark, and the bench by its door is empty. A little way along the wharf, the windows of the Drowned Oar are lit.

- Walk along to the Drowned Oar. -> rn_oar_night
- Back to the start. -> start

# rn_post
[b]◈ THE BARGE BERTHS[/b]

The berths run along the lower basin below the weir, where the river slows down after its fall. Four flat barges lie tied up at the timber wharf, and the cargo meant for them waits on the planks: sacks, barrels, bound timber. None of it is going aboard yet.
? weather_wet: Rain drums on the barge covers and runs off the stacked sacks in dark streaks.

The bargemen have given up waiting quietly. One sits on a pile of them with his arms folded. Another is telling the man beside him, loud enough to carry, what he thinks of anyone who'd hold a barge half the day for a scrap of paper.

At the head of the wharf stands a squat stone hut with the Gilded Scales' placard over the door and a weighing beam hung from a post beside it. Its window shutter is propped open on a shelf of account books, and behind it a man sits writing, pressing a brass seal onto each slip as he finishes it. Two men in padded jackets sit on a bench by a smoking brazier, their maces leaning on the wall beside them.

? rn_mood != unmet: It's Rennick, with the same fur collar and the same cane with the brass tip propped at his elbow.
? rn_mood = unmet: He's in his late thirties, with greasy hair combed flat and a fur collar on his coat. A cane with a brass tip leans on the shelf by his elbow. When a bargeman shouts at the window, one of the men on the bench shouts back for him: "Master Rennick will get to you when he gets to you!"

- once: Watch the booth from across the wharf for a while. [Perception DC 12, ~20 min] -> pass: rn_watch_pass | fail: rn_watch_fail
- Walk up to the window. -> rn_post_window
- Leave the berths. -> start

# rn_watch_pass
set nc_rn_edge
set nc_rn_watched
You lean on a stack of barrels across the wharf, where you can see both the window and the barges, and you watch him work.

Most cargo gets the same treatment. One of the guards heaves each sack or barrel onto the weighing beam and calls the weight up to the window. Rennick writes it down, the owner pays, the seal goes on the slip, and the porters start carrying it aboard.

One load is different. A man in a good coat walks up to the window himself and stands there a moment with his hands in his pockets. Nobody weighs anything. Rennick writes the slip without looking at the cargo, presses his seal on it, and waves, and the porters carry the sacks straight onto the nearest barge.

They pass close enough for you to see them clearly. Someone has cut away half the merchant's mark on every one with a knife, leaving a broken shape in black paint.

The last porter has the slip tucked under the cord of his sack, and as he passes you can read it. Above a blot of red wax: [i]Cleared. O. Rennick.[/i]

- Walk up to the window. -> rn_post_window
- Leave the berths. -> start

# rn_watch_fail
set nc_rn_forewarned
You lean on a stack of barrels across the wharf and settle in to watch.

You've seen two loads weighed when one of the men on the bench stands, stretches, and strolls up to the window. He says something without turning his head your way. Rennick's pen stops. He looks straight across at you, holds your eye long enough to make sure you've seen him do it, and goes back to his writing.

- Walk up to the window. -> rn_post_window
- Leave the berths. -> start

# rn_post_window
unset nc_rn_at_oar
You walk up past the bench to the window.
-> rn_greet

# rn_oar
[b]◈ THE DROWNED OAR[/b]

The Drowned Oar is warm behind its leather curtain, with the river working under the floorboards.
? oar_time = dusk: The benches are filling as crews come up from the last barges.
? oar_time = night: Only a few late cups are left on the tables, and the hearth is banked low.

At the table nearest the fire, two men in padded jackets are playing dice, their maces hung on the back of a chair.

? rn_mood != unmet: Rennick is at the corner table nearest the fire, with his back to the wall and a cup of wine in front of him. He's out of his coat, but the fur collar is folded over the chair beside him where nobody else can sit.
? rn_mood = unmet: At the corner table nearest the fire, a man in his late thirties sits with his back to the wall, a coat with a fur collar over the chair beside him and a pewter badge shaped like a pair of scales on its collar. One of the dice players calls over, "Your throw, Master Rennick?" and he waves the man off without looking.

His cane leans against the wall at his elbow.

- once if met_rennick: Buy a cider and ask Maura about Rennick's habits. [~5 min, 1 copper] -> rn_maura
- once if not met_rennick: Buy a cider and ask Maura about the man in the corner. [~5 min, 1 copper] -> rn_maura
- Sit down at his table. -> rn_oar_table
- Leave him to his wine. -> start

# rn_maura
set nc_rn_edge
set nc_rn_maura
You lean on the counter and put a copper bit down for a mug of cider.
? met_rennick: "Rennick," you say quietly, with a nod toward the fire. "Is he in here every night, or did I just get lucky?"
? not met_rennick: "The man at the corner table," you say quietly. "Looks like he's settled in for the night."

Maura ladles out the cider without looking where you're looking. "Most nights, since they put him on the berths. Sits in that corner so nobody can come at his back." She sets the mug down in front of you. "Runs a slate and pays it late. Except some days a well-dressed fellow comes up from downriver and clears the whole thing in coin, and then Rennick buys the room a round so we all know he can."

"Generous friend."

"That's one word for it." She wipes a ring of cider off the counter. "If you're going to start something with him, keep it quiet. I just had that table mended."

- Sit down at his table. -> rn_oar_table
- Leave him to his wine. -> start

# rn_oar_table
set nc_rn_at_oar
You cross to his table. At the next table the dice stop rattling.
-> rn_greet

# rn_greet
? rn_mood = reported: Rennick looks up, and his whole face sours. "Well. Come to see where I ended up?" He folds his arms. "Your little talk with Factor Morzan cost me the curing sheds and four crowns in fines. Four crowns, out of my own purse. So whatever you want, it's going to cost you."
? rn_mood = paid_off: Rennick looks up, and his face goes pleasant straight away. "The one who pays other people's debts." He smiles, and his eyes stay cold. "I remember you. What can I do for you?"
? rn_mood = intimidated: Rennick sees you and his hand goes to his cane. He glances at his guards, and both of them get up. "You," he says. "Whatever you've got to say, say it from where you are."
? rn_mood = humiliated: Both guards are on their feet before you reach him. The bigger one has a crooked bump on his nose that wasn't there before the curing sheds. Rennick laughs, a little too high. "Easy, Brannock. He's not going to try that again." He looks at you. "Are you?"
? rn_mood = hostile: Rennick looks you up and down and his mouth curls. "Iron Carrion. I remember you. Last time we met, you left the sheds to me." He turns to his guards. "Didn't he, boys?" Then back to you. "What do you want?"
? rn_mood = unmet: Rennick looks you over without much interest. "Do I know you?" He waits, then waves a hand for you to get on with it. "Well, go on. I'm busy."

"I've seen a manifest out of Port Valen," you tell him. "House Morvath cargo, cleared through Alderford and sent down on the barges. Your seal's on it."
? nc_rn_watched: "And those sacks with the cut marks that went aboard without touching the beam," you add. "I'd like to know what's in them."
? nc_rn_maura: "And whoever keeps settling your debts in this town," you add. "What's he buying?"

The word manifest gets nothing from him, but at Morvath his eyes flick away from you for a moment and come back. "A lot of cargo goes through under my seal," he says. "That's what a seal is for."

-> rn_lean

# rn_lean
? nc_rn_edge: [What you learned gives you Advantage on the roll.]
? nc_rn_forewarned: [He knows you were watching him: Disadvantage on the bluff.]

- Threaten him. [Intimidation DC 13] -> pass: rn_threaten_pass | fail: rn_threaten_fail
- Tell him the customs tower in Port Valen is asking questions. [Deception DC 13] -> pass: rn_bluff_pass | fail: rn_bluff_fail
- Lay it out plainly and watch his face. [Insight DC 12] -> pass: rn_read_pass | fail: rn_read_fail
- if has_morvath_signet: Turn the gold signet ring over in front of him. -> rn_ring
- Leave it there for now. -> start

# rn_threaten_pass
You lean in and drop your voice, so only he hears it. "Here's how this goes. You tell me what you're clearing for Morvath, or I ask about it loud enough for everyone in earshot."
? rn_mood = reported: "After that I go back to Factor Morzan, and we'll see what a second fine looks like."
? rn_mood != reported: "After that I take it to whoever you answer to at the Factor's Hall."

His face goes from red to grey. He looks past you at the people nearby, then at his own guards, who are watching him, not you. "Not here," he says. "Not here." He wets his lips. "You want to talk about Morvath, come to my house. The mill bank, above the sawyards. Green door. After dark." He swallows. "And come alone."

-> rn_won

# rn_threaten_fail
"Talk to me about Morvath," you tell him, "or I start asking about it out loud, right here. Then I take it up to the Factor's Hall."

Rennick hears you out. Then he laughs, loud enough for everyone nearby. "The Factor's Hall! Go on, then. Morzan will love that." His guards grin.

Still smiling, he leans in close enough that only you can hear. "Not here, you fool," he says. "My house, on the mill bank above the sawyards. Green door. After dark."

He sits back and raises his voice again.
? not nc_rn_at_oar: "Next!"
? nc_rn_at_oar: "Another jug over here!"

-> rn_lost

# rn_bluff_pass
"Port Valen's customs tower has been going back over Morvath's clearances," you say easily, as if it's gossip you picked up on the road. "Someone down there noticed they all came through under the same seal. They wanted to know whose."

"Who wants to know?" Rennick's fingers drum once on the wood and go still. "Which clerk?"

"Bramwell," you say, without a pause. "New on the river desk. He wants every Morvath slip pulled for the year." His fingers start drumming again.

"Not here," he says at last, low. "Come to my house. The mill bank, above the sawyards. Green door. After dark." He looks at you properly for the first time. "We'll talk about what the customs tower ought to be told."

-> rn_won

# rn_bluff_fail
"Port Valen's customs tower has been going back over Morvath's clearances," you tell him. "Someone down there noticed they all came through under the same seal."

"Who wants to know?" he asks. "Which clerk?"

You take a breath too long to find a name, and Rennick smiles.

"There's no clerk," he says. "You'd have had his name ready." He sits back, pleased with himself, and then the smile thins. "Still. You came all this way with Morvath's name in your mouth. Not here. My house, on the mill bank above the sawyards. Green door. After dark."

-> rn_lost

# rn_read_pass
"The manifest names you," you say. "Morvath cargo, your seal, sent downriver." Then you stop talking and watch him.

Rennick has been lied to across a toll window for years, and his face stays bored. But his eyes flicked away again when you said Morvath, and the hand on his cane has gone white across the knuckles.

"It's not the Scales you're worried about," you say. "It's Morvath."

He flinches like you've poked him. "Keep your voice down." He glances at his guards and drops his own voice. "Not here. My house, on the mill bank above the sawyards. Green door. After dark."

-> rn_won

# rn_read_fail
"The manifest names you," you say. "Morvath cargo, your seal, sent downriver." Then you stop talking and watch him.

Rennick looks straight back at you and yawns. Whatever's going on behind his face, you can't find it.

"Manifests get my seal," he says. "That's the job." Then, quieter: "But you've come a long way to tell me so. Not here. My house, on the mill bank above the sawyards. Green door. After dark."

-> rn_lost

# rn_ring
set nc_osric_saw_ring
You take out the gold signet and turn it over between your fingers so the crest faces him.

Rennick goes white. He reaches for it and stops his hand halfway. "Where did you get that?" he whispers. "Put it away. Put it away, now." He looks round at his guards and at everyone nearby. "Not here. My house, on the mill bank above the sawyards. Green door. After dark." His voice cracks on the last word. "Tonight. Please."

-> rn_won

# rn_won
set nc_rn_lean = won
set nine_court_stage = rennick_house
? not nc_rn_at_oar: He bends back over his slips. When the next bargeman steps up, Rennick's hand shakes badly enough that he has to press the seal twice.
? nc_rn_at_oar: He drinks off his wine in one go, calls for another, and keeps his eyes on the jug.

- if nc_rn_at_oar: Return up the slope to Alderford. -> rn_cori_wharf
- if not nc_rn_at_oar: (Alderford menu, Dusk or Night) [b]Rennick's House[/b]: the mill bank. -> rn_cori_lane

# rn_lost
set nc_rn_lean = lost
set nc_tailed
set nine_court_stage = rennick_house
? not nc_rn_at_oar: When you walk away from the berths, one of the guards gets up a little after you. At the top of the street you look back. He's still there, in no hurry, looking at nothing.
? nc_rn_at_oar: When you get up, one of the dice players finishes his drink and follows you to the door, in no hurry.

- if nc_rn_at_oar: Return up the slope to Alderford. -> rn_cori_wharf
- if not nc_rn_at_oar: (Alderford menu, Dusk or Night) [b]Rennick's House[/b]: the mill bank. -> rn_cori_lane

# rn_cori_wharf
[b]◈ THE LOWER WHARVES[/b]

The air outside is fresh after the warmth of the taproom. Light from the Oar's windows lies in yellow squares across the planks, and past them the barges ride at their ropes.
? weather_wet: Rain blows in off the basin and beads on your sleeves.

You've gone a few steps toward the street when a woman pushes off the wall beside the door, where she's been standing out of the light, and falls into step beside you.

She's about thirty, with a long face, a thin, straight mouth and black hair pinned up tight, in a dark wool coat cut better than anything in this town.

"You've been talking to my cousin," she says. "If he's asked you up to his house, hear what I'm offering before you knock."
-> rn_cori

# rn_cori_lane
[b]◈ THE MILL BANK[/b]

The lane up the mill bank climbs between the sawyards, steep, and smells of sawdust. Above you, a row of tall houses looks down over the river. One of them has a green door and a light in its upper window.
? weather_wet: Rain runs down the middle of the lane in a thin stream.

A woman is standing under the eaves of the last sawyard shed, out of the lamplight, as if she's been there some time. She steps out when she sees you.

She's about thirty, with a long face, a thin, straight mouth and black hair pinned up tight, in a dark wool coat cut better than anything in this town.

"You're going to my cousin's," she says. "Before you knock on that door, hear what I'm offering."
-> rn_cori

# rn_cori
set nc_cori_met
"You went to see Rennick," she says.
? nc_tailed: She tips her head a fraction to one side. "One of his men has been watching you since you spoke to him, by the way. He's back there now, pretending to be interested in something else."

"You know plenty about me for a stranger," you say. "Who am I speaking to?"

"Corisande Morvath." She watches to see if the name lands. "Severin Morvath is my father. Osric's uncle. You may not have heard his name."

She folds her arms. "He took a hired crew into the Ashstone Barrow. It's an old tomb in a rocky hill, up a track off the forest road toward the salt marsh. Black stones. He hasn't come back since. Last I heard, his crew were camped outside it."

? not has_morvath_signet: "You don't sound very worried about him."
? has_morvath_signet: "You don't sound like a daughter waiting for news."

"I'm not. I've done his accounts since I was fifteen. All the merchant houses in Valen go in for some skullduggery, but we Morvaths do more than most, and my father more than any of us. There's nobody he wouldn't cheat, steal from or get rid of." She says it flatly. "If Osric's asked you up to see him, it's to make sure Severin stays down there. He's wanted him dead for years, and now Severin's gone somewhere Osric's too scared to follow. He needs someone who isn't. You look like you might be it."

? not has_morvath_signet: "And you're here to talk me out of it."
? has_morvath_signet: "And what is it you want from me?"

? not has_morvath_signet: "No. I want him dead as much as Osric does."
? has_morvath_signet: "I want him dead as much as Osric does."

She steps closer and drops her voice. "But what I'm here for is the ring. He wears a gold signet with the house crest on it, and whoever holds it decides who comes next. Osric's next in line by blood, and I'm not in line at all." Something hard flickers at the corner of her mouth. "He never married my mother. But the brokers and the warehousemen don't care about the law. They know the wax."

"Bring me the ring," she says. "Whatever Osric promises you, he'll try to pay less. He does it to everyone. I'll pay seven, counted out, at my warehouse bay on the customs quay in Port Valen. I don't carry that kind of money up the road."

-> rn_cori_menu

# rn_cori_menu
- once: Watch her while she talks. [Insight DC 12] -> pass: rn_cori_read_pass | fail: rn_cori_read_fail
- once if not has_morvath_signet: Ask what her father was after down there. -> rn_cori_ask
- once if has_morvath_signet: Tell her you already have the ring. -> rn_cori_ring
- if not nc_cori_knows_dead: Hear her out and promise her nothing. -> rn_cori_part
- if nc_cori_knows_dead: Put the ring away and say you'll think on it. -> rn_cori_part

# rn_cori_read_pass
set nc_cori_read
You watch her as she talks. She speaks plainly and keeps her eyes on yours. Every time Osric's name comes up, her mouth goes tight. When she talks about her father, her face stays flat and still.

"You gave up on him a long time ago," you say.

She studies you, then lets out a short, surprised laugh.
? not nc_cori_knows_dead: "Years ago. He just hasn't noticed."
? nc_cori_knows_dead: "Years ago. He never noticed."

Her shoulders loosen a little. "You're sharper than Osric's guards. That isn't saying much, but it's something."

[You'll have Advantage if you bring her offer up with Osric.]

-> rn_cori_menu

# rn_cori_read_fail
You watch her as she talks, looking for whatever she isn't saying. She meets your eyes the whole time, steady and polite, and gives you nothing.

"You're trying to read me," she says after a while, not unkindly. "Go on, then. I've sat across from bargemen and customs men all my life. You'll get further asking."

-> rn_cori_menu

# rn_cori_ask
"A crew, a tomb, and no word since," you say. "What's down there that's worth all that to him?"

"I couldn't tell you." She counts it off on her fingers. "Picks, rope, lamp oil, food for eight men. Wages for a hired sword called Rook and his crew, two crowns a week between them. I paid every one of those bills, and not one of them says what it was for."

"That's a lot of money to spend digging up a grave."

"That's what I told him. He told me to do my job."

? not nc_cori_knows_dead: "Still," you say. "He's your father."
? nc_cori_knows_dead: "Still," you say. "He was your father."

"He paid for my schooling, ensured I didn't starve, and in all the years since he's called me by my name maybe a dozen times. 'Daughter,' in front of people. 'Girl,' the rest of the time." She looks away. "I'm not going to cry over him for you, if that's what you're waiting for."

-> rn_cori_menu

# rn_cori_ring
set nc_cori_knows_dead
"I've already been down there," you tell her. "I have the ring."

She goes still. "Show me."

You let her see it, cupped in your palm. She looks at it a long time without touching it.

"Then he's dead." It isn't a question. Her voice stays level, but she takes a long breath and lets it go, and for a while she looks past you at nothing.

"Does Osric know?" she asks.
? not nc_osric_saw_ring: "Not yet," you tell her.

? not nc_osric_saw_ring: "Keep it that way. He'd do something stupid, and his men would do it for him."

? nc_osric_saw_ring: "He's seen it," you tell her.

? nc_osric_saw_ring: She closes her eyes. "Then he'll be waiting for you tonight. Watch his men."

"Bring it to the quay," she says. "I don't carry that much on the road, and I won't count crowns in the street."

-> rn_cori_menu

# rn_cori_part
set has_morvath_token
? not has_morvath_signet: "I'll hear what he has to say," you tell her. "I'm not promising either of you anything tonight."
? has_morvath_signet: "I haven't decided where it goes yet," you tell her. "I'm not promising either of you anything tonight."

"Good. Men who say yes to me in the street say yes to Osric too."

She takes a small brass disc out of her coat and presses it into your hand: a warehouse token, a number cut into one side. "Bay eleven, under the customs tower. Show that to my clerk and he'll fetch me."
? not has_morvath_signet: "Go to Osric. Listen to him. Then think about which of us will still be paying you next year."
? has_morvath_signet: "Think about which of us will still be paying you next year."

She pulls her hood up and walks away.

- if not nc_osric_saw_ring: Go up to Rennick's house. -> rn_house
- if nc_osric_saw_ring: Go up to Rennick's house. -> rn_house_seen
- if has_morvath_signet: Leave Osric be, and take the ring to Port Valen. -> rn_ring_where

# rn_house
set nc_osric_offered_five
[b]◈ RENNICK'S HOUSE[/b]

Rennick's house is the narrowest on the row, squeezed between two bigger ones as if it had to push its way in. The door opens before you can knock, and the bigger of Rennick's two guards looks you over. From inside, Rennick calls, "Let him in, Brannock."

The front room has too much in it. A carved dresser takes up one wall, its shelves crowded with silver cups. There are two good chairs, a thick rug and a painted chest with nothing on it, and the grate is cold. A single lamp burns on the table. No servant comes. A strongbox is pushed under the table, where Rennick can rest his feet on it.
? not nc_tailed: The other guard is on the stairs at the back of the room.
? nc_tailed: Behind you, the guard who followed you comes in, says something in Rennick's ear, and goes to lean on the stairs.

Out of his fur coat, in his shirtsleeves, he looks smaller.
? nc_rn_lean = won: A half-empty jug stands by his elbow. He gets up when you come in, then sits down again.
? nc_rn_lean = lost: He has a cup in his hand and his feet up on the strongbox, and he stays where he is.

He pours two cups of wine and pushes one at you. "Sit. That's good wine, don't waste it."
? nc_tailed: "You've met my cousin," he says, before you've sat down. "Don't look like that. My man saw you with her."

"You told me to come alone," you say, looking at the guard by the door, and at the one on the stairs. "And then you've got two men in the room."

"I said for you to come alone. I didn't say anything about me."

He drinks. "The cargo. Yes, my seal's on it. It's my uncle's cargo, and my uncle tells me to clear it, so I clear it. What's in the sacks, I don't ask, and I couldn't tell you if you hung me over the weir."

? nc_tailed: "Severin Morvath," you say. "Your cousin told me that much."
? not nc_tailed: "And does your uncle have a name," you say, "or do I keep calling him your uncle?"

? nc_tailed: "She would." He says it like it tastes bad.
? not nc_tailed: "Severin Morvath." He says it like it tastes bad.

"My mother's brother. Head of the house. Every job that matters goes to that hired sword of his, Rook, and his own nephew gets a toll window and a clerk's wage."
? rn_mood = reported: His mouth twists. "When Morzan put me on the berths, my uncle could have had the fines lifted with one letter. He sent me a note telling me to be more careful."

"He went into the Ashstone Barrow with some amulet he had stolen and Rook's crew, and he hasn't come out."

"And here I sit, waiting to find out if I'm the head of House Morvath or still his clerk." He leans across the table. "So go and find out for me. If he's still breathing down there, make sure he stops. Bring me his ring. Five gold crowns. That's two months' wages for a man on the docks."
-> rn_house_menu

# rn_house_seen
[b]◈ RENNICK'S HOUSE[/b]

Rennick's house is the narrowest on the row, squeezed between two bigger ones as if it had to push its way in. The door opens before you can knock. Rennick is right behind the bigger of his two guards. "Let him in, Brannock. Shut it."

The front room has too much in it: a carved dresser crowded with silver cups, two good chairs, a painted chest, a cold grate. A single lamp burns on the table beside a jug that's nearly empty. The other guard is on the stairs.
? nc_tailed: "My man saw you with my cousin on the way up," Rennick says. "Whatever she offered, I'll hear it after."

He leaves his wine where it is. His eyes go to your hand. "You've still got it. Show me."

-> rn_house_menu

# rn_house_menu
- if not has_morvath_signet: Take the job. -> rn_house_take
- once if nc_cori_met: Tell him his cousin made you a better offer. -> rn_house_cori
- if not has_morvath_signet: Turn him down. -> rn_house_no
- if not nc_osric_saw_ring: Keep the ring to yourself and leave. -> rn_house_leave_ring
- if nc_osric_saw_ring: Get up and leave with the ring. -> rn_house_walk
- if has_morvath_signet: Put the ring on the table. -> rn_house_ring

# rn_house_take
set nine_court_stage = barrow
"I'll go and look," you tell him. "What I find down there is what I find."

"That's all I'm asking." He sags back in his chair.

=== Leave his house...
-> rn_barrow

# rn_house_cori
set nc_osric_knows_cori
? nc_tailed: "Since your man saw us, you may as well hear her price," you say. "Seven for the ring. And all she wants is the ring."
? not nc_tailed: "Your cousin Corisande found me before I got here," you say. "She's offering seven for the ring. And all she wants is the ring."

Rennick's face goes blotchy, red over white. "Corisande." He laughs, too loud for the small room. "Of course she did. Severin's bastard. She's not even family, not properly. The house follows the ring, not her." He drinks. Then he sets the cup down and looks at you again, more slowly. "Seven, is it."

"Seven, counted out at her bay on the customs quay."

"Bring it here first," he says. "We'll talk about seven."
? nc_cori_read: [You know her offer is real: Advantage when you hold him to it.]

-> rn_house_menu

# rn_house_no
set nine_court_stage = barrow
"No," you tell him. "Find someone else."

"There isn't anyone else. That's the trouble." He stares into his cup. "The offer stands. If you change your mind, I'm here every night." He waves a hand at the dresser and the chairs. "Where else would I be?"

=== Leave his house...
-> rn_barrow

# rn_house_leave_ring
"I'll think about it," you tell him, and get up.

"The offer stands," Rennick says. "I'm here every night."

=== Leave his house...
-> rn_ring_where

# rn_house_walk
You close your hand on the ring and get to your feet.

Rennick half rises out of his chair. "You can't just walk out of here with that." The guard on the stairs looks at him, waiting to be told, and Rennick sits down again.
? nc_tailed: "Whatever she's paying you, I'll find more," he says to your back.
? not nc_tailed: "Name your price, then," he says to your back.

=== Leave his house...
-> rn_ring_where

# rn_house_ring
set nc_osric_saw_ring
You take the ring out and set it on the table between the cups.

Rennick stares at it. He reaches out, and you put one finger on it before he can pick it up. He leaves his hand where it is.

"He's dead," he says. Then he laughs, and stops, and scrubs his face with both hands, and laughs again. "Dead. All that, all those years, and he's dead in a hole in the ground." When he looks up his eyes are wet and shining, and he's grinning. "Right. Right. Brannock! The box."

-> rn_osric_pay

# rn_barrow
[b]THE ASHSTONE BARROW (built: ruins/ashstone_barrow.txt)[/b]

Draft stand-in. Rook's crew on the stair, the Webbed Hall, and the man in the web. Pick how Severin died, and whether the player read the office papers.

- Killed him where he hung, and read the papers. -> rn_barrow_here
- Caught him in the passage and fought him, papers unread. -> rn_barrow_caught
- He ran and the skeletons killed him, papers read. -> rn_barrow_fled

# rn_barrow_here
set sev_here
set has_morvath_signet
set ab_office_papers
-> rn_ring_where

# rn_barrow_caught
set sev_caught
set has_morvath_signet
-> rn_ring_where

# rn_barrow_fled
set sev_fled
set has_morvath_signet
set ab_office_papers
-> rn_ring_where

# rn_ring_where
Where does the player take the ring?

- if not nc_osric_saw_ring: To Rennick's house, any night. -> rn_ring_osric
- if nc_osric_saw_ring: Back to Rennick's house, any night. -> rn_ring_osric_again
- if has_morvath_token: To bay eleven on the Port Valen customs quay, by day. -> rn_ring_cori
- To Angel at the Open Hand. -> rn_ring_angel
- Keep it for now. -> rn_ring_keep

# rn_ring_osric
set nc_osric_saw_ring
[b]◈ RENNICK'S HOUSE[/b]

The bigger guard opens the door before you knock, takes one look at you, and shouts up the stairs. Rennick comes down them two at a time in his stockings.

"Is it done?"

"It's done."

"Show me."

You put the ring on the table and keep your hand over it. He bends down to the lamp to look at the crest. "That's his. That's his." He barks a laugh. "Dead in a hole in the ground." When he looks up his eyes are wet and shining. "Brannock! The box."

-> rn_osric_pay

# rn_ring_osric_again
[b]◈ RENNICK'S HOUSE[/b]

Rennick opens the door himself this time. "Changed your mind." He's already turning for the strongbox. "Brannock! The box."

-> rn_osric_pay

# rn_osric_pay
Brannock drags the strongbox out. Rennick unlocks it with a key from round his neck, counts gold onto the table, and pushes three crowns across to you.

? nc_osric_offered_five: "Three now," he says, with his eyes on the ring. "The other two once the house accounts are in my hands. Give it a month."
? not nc_osric_offered_five: "Three," he says, with his eyes on the ring. "That's fair for a ring. More when the house accounts are in my hands."

? nc_rn_lean = won: [He's still rattled from your last talk: Advantage on talking him up to five.]
? nc_rn_lean = lost: [He has his nerve back: Disadvantage on talking him up to five.]

- if nc_osric_offered_five: Remind him he promised five. [Persuasion DC 13] -> pass: rn_osric_five | fail: rn_osric_five_fail
- if not nc_osric_offered_five: Tell him a house seal is worth five. [Persuasion DC 13] -> pass: rn_osric_five_ask | fail: rn_osric_ask_fail
- Make him pay five. [Intimidation DC 13] -> pass: rn_osric_five_hard | fail: rn_osric_hard_fail
- if nc_osric_knows_cori: Hold him to his cousin's seven. [Persuasion DC 13] -> pass: rn_osric_seven | fail: rn_osric_seven_fail
- Take the three crowns. -> rn_osric_three
- Pick the ring back up and leave. -> rn_house_walk

# rn_osric_five
"Five, you said," you tell him. "Two months' wages, you said. Your first day as head of the house, and you want people saying you can't pay a debt?"
-> rn_osric_five_pay

# rn_osric_five_ask
"Three, for the ring that makes you head of the house?" you say. "It's worth five, and you know it. Your first day in charge, and you want people saying you haggle like a market trader?"
-> rn_osric_five_pay

# rn_osric_five_pay
He winces. "Nobody would say..." He glances at Brannock, who studies the ceiling. Rennick sighs and counts two more crowns onto the pile.

-> rn_osric_done

# rn_osric_five_hard
You stay where you are, with the three crowns untouched between you, and hold his eye until the room goes quiet.

Rennick's eyes go to Brannock, and Brannock's go to the floor. "Fine," Rennick says, too fast. "Fine. Five." His hand shakes as he counts out the last two.

-> rn_osric_done

# rn_osric_seven
"You said we'd talk about seven," you remind him. "She'll count it out on the quay without haggling."

Rennick's jaw works. He looks at the ring for a long moment. Then he counts out four more crowns, slapping each one down.

-> rn_osric_done

# rn_osric_seven_fail
"You said we'd talk about seven," you remind him. "She'll count it out on the quay without haggling."

He laughs. "Seven! Then you should have gone to her." He shuts the strongbox lid. "Three. The rest when I have it."

-> rn_osric_done

# rn_osric_five_fail
"Five, you said," you tell him. "Two months' wages, you said."

Rennick spreads his hands. "And you'll have it. Just not tonight."
-> rn_osric_three_rest

# rn_osric_ask_fail
"Three, for the ring that makes you head of the house?" you say. "It's worth five."

"Then sell it to someone else," Rennick says, and leaves the coins where they are.
-> rn_osric_three_rest

# rn_osric_hard_fail
You stay where you are, with the three crowns untouched between you, and hold his eye.

Rennick holds it back. Then he looks at Brannock, and Brannock looks at you and cracks his knuckles, one hand and then the other.
-> rn_osric_three_rest

# rn_osric_three
You pick up the three crowns.
-> rn_osric_three_rest

# rn_osric_three_rest
Rennick shuts the strongbox lid. "Three now. The rest when I have it. You have my word as head of House Morvath." He says the last part twice, quieter the second time.

-> rn_osric_done

# rn_osric_done
set nine_court_stage = ring_done
set nc_morvath_head = osric
unset has_morvath_signet
Rennick slides the ring onto his finger. It's too big for him and turns loose round the knuckle, so he closes his fist on it and holds the fist up to the lamp.

"There'll be more work," he says. "House work. Come and see me." He's already looking past you, at the dresser and the silver cups.

=== Travel back to Port Valen and the Open Hand...
-> rn_lyra

# rn_ring_cori
[b]◈ THE CUSTOMS QUAY[/b]

Under the customs tower, a row of warehouse bays opens onto the quay, each with a number painted over its doors. Bay eleven smells of tar and dry sacking. Just inside, a young man sits at a high desk, adding up a column of figures.

He looks at the brass token, then at you, and goes up a ladder into the loft without a word. A minute later Corisande comes down it with a pen behind her ear.

She takes you through to a small room at the back with a table, a set of scales and a heavy account book. You put the ring on the table. She sets it on the scale first, then opens the book to a page with a blot of old wax pressed into it, and holds the ring's face beside it for a long time.

"It's his." She closes it. "How did he die?"

- if sev_here: "I killed him where he hung, in a spider's web." -> rn_cori_how_here
- if sev_caught: "He ran when I cut him free. I caught him." -> rn_cori_how_caught
- if sev_fled: "He got away from me. I found him dead further in." -> rn_cori_how_fled
- "Does it matter?" -> rn_cori_how_none

# rn_cori_how_here
"He was caught in a web, begging," you tell her. "I ended it." She listens without interrupting while you tell her the rest.

"Hanging there in front of a stranger," she says when you've finished. "He'd have hated that." She lines her pen up with the edge of the table.
-> rn_cori_pay

# rn_cori_how_caught
"He ran the moment I cut him loose," you tell her. "I caught him in the passage."

"He ran." She laughs once, with nothing in it. "Of course he did. He'd have promised you the earth first, and then run."
-> rn_cori_pay

# rn_cori_how_fled
"He ran from me," you tell her. "Whatever was waiting further in got to him first."

"So it wasn't even you. He got himself killed. That sounds right."
-> rn_cori_pay

# rn_cori_how_none
You shrug. "He's dead. Does it matter how?"

She looks at you. "No," she says at last. "I suppose it doesn't."
-> rn_cori_pay

# rn_cori_pay
set nine_court_stage = ring_done
set nc_morvath_head = corisande
unset has_morvath_signet
She counts seven gold crowns onto the table, one at a time, and pushes them across. Then she slips the ring onto her own thumb, the only finger it fits.

"Osric will know by tomorrow night," she says. "He'll blame you, not me. He's never been brave enough to blame me." She picks up her pen. "If you want work from this house, you come here. Not to him."

=== Walk to the Open Hand...
-> rn_lyra

# rn_ring_angel
[b]◈ THE OPEN HAND[/b]

Angel turns the ring over under her lamp and her eyebrows go up. "Morvath's crest." She weighs it in her palm. "You know this is worth more to the right relative than to me?"

? not nc_cori_met: "I know. I'd rather not go and find the right relative."
? nc_cori_met: "I've met them both. I'd rather take your coin and let you deal with them."

"Then I'll do it for you." She smiles, dimples and all. "Six crowns. I'll get more for it, and you'll never have to look either of them in the eye." She counts them out.

set nine_court_stage = ring_done
set nc_morvath_head = sold
unset has_morvath_signet

=== Go down to the cellar...
-> rn_lyra_body

# rn_ring_keep
set nc_ring_held
The player keeps the ring. Nobody is paid. Osric's offer stands every night at his house, and Corisande's token still works at bay eleven. Bringing it to either of them later pays more than the first offer (not drafted).

-> rn_lyra

# rn_lyra
[b]◈ THE OPEN HAND[/b]
-> rn_lyra_body

# rn_lyra_body
Down in Angel's cellar, Simeon has a chair at the table, and Lyra sits on its edge, waiting. Angel comes down behind you and leans in the doorway.

"Rennick clears cargo for his uncle," you tell them. "Severin Morvath, head of House Morvath. Rennick's seal, Severin's orders." Then you tell them the rest: the Ashstone Barrow, the crew on the stair, and how it ended for Severin.

Simeon lets out a breath and leans back in his chair. "Dead," he says. "Good."
? nc_morvath_head = osric: "And Osric Rennick has his uncle's ring now," you finish. Angel grimaces. "Him. Well, his money spends the same as anyone's."
? nc_morvath_head = sold: "And the ring's in Angel's pocket," you finish. Angel pats it. "Corisande will have it by the end of the week, at a price she'll grumble about."
? nc_morvath_head = corisande: "And his cousin Corisande has the ring now," you finish. Angel looks thoughtful. "Corisande. Her I can do business with."
? nc_ring_held: "And the ring that makes someone head of the house," you finish, "is right here with me." Angel laughs out loud.

Lyra waits until you've finished. "And the man who killed my aunt?"

- if ab_office_papers: Tell her what Severin's accounts say. -> rn_lyra_grell
- if not ab_office_papers: Tell her you didn't find a name. -> rn_lyra_nopapers

# rn_lyra_grell
"Severin had a letter case in the barrow," you tell her. "His accounts were in it. There's no name for your aunt in there. There's a line that says 'the spinner matter, settled.' Three crowns, paid to someone called Grell."

Lyra stares down at her hands, her knuckles white.

"Three crowns," she says. "Five months of a soldier's pay. That's what she cost him." Her voice is steady. "Grell."

"I know of a Grell," Angel says quietly from the doorway. "Not well. I can find out more."

"There was a letter in the case too," you add. "No name on it. Black wax with a knot pressed into it, twisted the wrong way round, like the thread on your aunt's spool. It said the old source is spent, and it wanted the new supply."

Simeon's head comes up. "Then Severin wasn't the buyer," he says slowly. "He was the carrier. And whoever wrote that is running short."

"Where's the letter now?" Angel asks.

"Still in the case. I put it back."

Angel's mouth thins. "Then someone had better fetch it before whoever clears his desk does."

Lyra stands up. "Then find out." She looks at you. "Thank you. I mean that. But this part's mine."

- End of the draft. -> start

# rn_lyra_nopapers
You tell her the truth: you didn't find his name.

Lyra breathes out through her nose. "A man like that writes everything down. Who he paid, and for what. If he had somewhere to work in that tomb, it's there." She looks up at you, and her eyes are hard and very tired. "Go back for it. Please."

- End of the draft. -> start
```
