# Simeon Goes Home · Playable Draft (2026-12-14, replaced the same day by `simeon_and_the_amulet.md`)

**No longer in the game.** The storage ticket and the walk home were taken out. The cobbler and the repairs are now the first visit to Simeon's shop (`port_valen/simeon_penn.txt`).

Play this from the Story Boards server (`/draft#file=drafts/simeon_goes_home.md`). It covers the evidence Simeon needs next and his move out of Angel's cellar. It stops before anyone looks in the Weigh House book.

## What changed from the idea in chat

The first idea was a storage ticket found on Grell. Reading the scenes turned up a simpler version, so the ticket is now **Anneth's own**:

- The Weigh House already rents storage to anybody, in numbered bins (`port_valen.txt`, `pv_wh_door`).
- Grell took everything in Anneth's workbox. The Watch finds that bundle in his room and gives it back to Nell in every ending (`three_crowns.txt`, `tc_home`). The ticket was in with the needles, and Grell never noticed it.
- So Grell's own lines stay as they are, and the player gets the ticket in every ending, even if he ran from the fight or never searched Grell.
- It also shows how the Court used her: she left the thread in a bin and found her pay and the next lot of flax there. She never met anybody.

## Notes for the build

- **The ticket** is handed over in an existing scene: `st_window` goes into `tc_home_window`, between Lyra's "I only ever wanted the man who did it" and "What are you going to do now?". It is a flag, with no pack item and no icon.
- **The cellar talk** takes the place of `tc_others_simeon`. The button shows from Morning to Afternoon only, so the walk happens by day.
- **The walk** takes 25 minutes and the help at the shop 45. No checks, no coin, no fight.
- **If the player says wait,** the button stays, and the next visit needs a short opening that goes straight to walking him home.
- **After it,** Simeon is gone from the cellar for good, and `st_lane` adds one line to Lantern Lane. His shop gets no button until his next step is written, so there is no page that leads nowhere.
- **Other text to update:** his lorebook entry, the quest log, and two lines in Lyra's roleplay knowledge that say he works in the cellar.
- **Safe to say in every ending:** Severin sent the men to the shop, and Severin is dead. One of those men can get away in the fight, and the game doesn't remember it, so nobody claims they are all dead.

## Open, for the designer

- **Who rents bin 31.** The name in the book, who brought the money, and what is in the bin now.
- **How Simeon sends word** when he's ready for the Weigh House. The draft has the player drop in at the shop.

```play
let name = Rowan

# start
[b]SIMEON GOES HOME · PLAY DRAFT[/b]

Pick where to start. The three endings are how Three Crowns finished.

- Lyra's window, where you get the ticket -> st_window
- The cellar, after Grell was killed -> start_killed
- The cellar, after Grell was sentenced for both -> start_court
- The cellar, after Grell was sentenced for Ede only -> start_weak
- Lantern Lane, afterwards -> st_lane

# start_killed
unset tc_court
unset tc_weak
-> st_cellar

# start_court
set tc_court
unset tc_weak
-> st_cellar

# start_weak
set tc_weak
unset tc_court
-> st_cellar

# st_window
// The first paragraph is already in the game. The new part starts with the card.
"I told Simeon I'm done," she says. "Anneth was making thread for some cult, and she never even knew it. He can go looking for them if he likes. I only ever wanted the man who did it."

She takes a small card out of her pocket. "Nell found this, though. It was in with the needles."

It's stiff and brown, with a hole punched in one end. [i]The Weigh House. Storage. Bin 31.[/i]

"A storage ticket?" you say. "What did she have that needed storing?"

"Nothing. She had a loom and two children." Lyra holds it out to you. "I think it's where she left the thread for them. Will you take it to Simeon? If I do it, he'll start explaining things, and then I'll start asking."

"I'll give it to him," you tell her. "You've earned a rest from it. What are you going to do now?"

// The scene carries on as it is now: "I'm leaving the company. I've already told Vane."
- Go and see Simeon. -> start

# st_cellar
Simeon has the cellar to himself now. He's bent over the table with the lamp pulled close and a sheet of paper under his loupe, and he puts a hand over it until he sees that it's you.

? tc_court: "The Watch has the accounts now," says Simeon. "I gave them up and I swore to them. I thought I was going to be sick on the magistrate." He moves his hand. "I didn't mention this letter. I've read it forty times, and it still won't tell me who wrote it."

? tc_court: "Lyra told me you were shaking," you say. "You still got up there and did it."

? not tc_court: "I've read this letter forty times," says Simeon, "and it still won't tell me who wrote it."

? not tc_court: "Then give your eyes a rest," you say. "I've brought you something else."

You put the ticket down next to the lamp. "This is from Lyra. It was in Anneth's workbox. She thinks it's where Anneth left the thread."

Simeon picks it up by the edges and turns it over. There's a date on the back. "Paid up for a whole year," he says. "Do you know what a bin costs down there?"

"More than she had, I'd guess."

"A good deal more. So somebody else rented it, and gave her the ticket." He lays it down on top of the letter. "She'd put her thread in, and her money would be waiting for her, with the next lot of flax. She never had to meet any of them."

"And they had her killed," you say. "She didn't even know who to be afraid of."

=== Pull up the other stool…
-> st_cellar_2

# st_cellar_2
"They'll be in a book, though," says Simeon. "The Weigh House writes everything down. Whoever rented that bin had to stand at the counter and give a name."

"They won't have given their real one."

"I don't suppose they did. But somebody handed over the money, and somebody took it, and people remember faces." He looks wide awake now. "It's a place to start. That's more than I had this morning."

Then he looks round at the stone walls, and the cot in the corner, and Angel's crates stacked up to the ceiling.

"I'm going home," he says. "I'd made up my mind before you came down. I'd like to do this from my own bench."
-> st_cellar_menu

# st_cellar_menu
- once: "Are you sure you'll be safe up there?" -> st_safe
- once: "Have you told Angel?" -> st_angel
- "Good. I'll walk you up there." -> st_leave
- "Give it another day or two. I'll come back for you." -> st_wait

# st_safe
"Someone sent a mage to burn you alive in that shop," you say. "What happens if they send another one?"

"Morvath sent him, and Morvath's dead." Simeon rubs his arm where they cut him.

? tc_court: "And I've given my name to a magistrate, with half the Watch listening. It's a bit late to hide in a cellar."

? not tc_court: "Angel's people have been watching the street. Nobody's come looking for me."

"Whoever wrote that letter isn't dead," you remind him.

"No. So the letter's staying here with Angel. If anybody breaks in, they can have the spoons."
-> st_cellar_menu

# st_angel
"Have you told Angel?" you ask. "She's got used to having you down here."

"I told her last night. She said it was about time, because I snore." He lowers his voice. "Then she sent somebody to mend my window, and she won't tell me what it cost."

"I'd leave that alone, if I were you."

"I'm going to," says Simeon.
-> st_cellar_menu

# st_wait
"Give it another day or two," you tell him. "I'll come back, and we'll go up there together. I don't want you walking in on your own."

"I wasn't going to," Simeon admits. He pulls the lamp closer again. "I'll be here."

// He stays in the cellar, and the button stays on the Open Hand's menu.
- Go back up to the shop. -> start

# st_leave
"Good," you say. "You can't live in a cellar forever. I'll walk you up there."

"I was hoping you would." He reaches under the table and brings out his satchel, already buckled. "I've been packed since breakfast."

Upstairs, he hands Angel the letter. She drops it into a drawer full of bills and shuts it with her hip.

"Nobody ever opens that one," she says. "I certainly don't." Then she comes round the counter and does up the top button of his coat. "If it's cold up there, you come back."

"It's my own shop, Angel."

"I know whose shop it is." She gives him a loaf wrapped in a cloth, and turns to you. "Make him eat that. He forgets."

=== Walk Simeon up to the Middle Ward…
-> st_shop

# st_shop
[b]◈ SIMEON PENN'S SHOP[/b]

Simeon talks all the way up the stairs from Dredge-End. He stops talking when you turn off Lantern Lane.

? weather_wet: He stands at the corner in the rain, looking at his own front door.

? not weather_wet: He stands at the corner, looking at his own front door.

There's clean new glass in the window, and a heavy new lock under the old one. The sign with the magnifying glass still hangs crooked.

"Would you go first?" he says.

"Of course I will." He gives you the keys, and you go in ahead of him and look behind the counter, and then in the back. "There's nobody here. Come on in."

Somebody has stood the cabinets up again and swept the glass into a bucket. One edge of the table is burnt black, and there's a dark patch on the floorboards that hasn't scrubbed out.

Simeon steps round it. "It's smaller than I remember," he says.

"It's bigger than the cellar."

"That's true." He puts his satchel down on the bench. "And it's got a window."

=== Open the shutters for him…
-> st_cobbler

# st_cobbler
A bald man with a boot in one hand puts his head round the door. "Penn!" he says. "I thought you were dead!"

"I've been staying with a friend."

"You could have said! I've had my boots on your step for weeks." He looks from Simeon to you, and then down at the dark patch on the floor. "I never told the Watch anything," he adds. "I said I was asleep."

"With all that noise?" you ask him.

"I'm a heavy sleeper," says the cobbler, and he goes to fetch his boots.

Simeon is smiling for the first time since you turned the corner. He takes off his coat and looks at the mess. "I don't know where to begin," he says.

- Push the heaviest cabinet across the back window. -> st_help_window
- Make up the cot in the back room. -> st_help_bed
- Light the stove and cut up Angel's loaf. -> st_help_stove

# st_help_window
"That back window's low enough to climb in by," you say. "Let's put something in front of it."

You lean on the biggest cabinet until it starts to move. Simeon walks backwards in front of you, pulling out drawers and telling you to be careful of the silver. It hits the wall under the window with a thump, and something falls over inside.

"That was a soup dish," he says.

"Was it worth anything?"

"Not any more." But he tries the cabinet with his shoulder, and it doesn't move at all, and he looks pleased.
-> st_tea

# st_help_bed
The back room has a cot, a washstand, and eleven boxes of other people's papers. You carry the boxes out two at a time, and Simeon finds a reason why each one can't go where you've put it.

"You were sleeping in here with all this?" you ask him.

"I was sleeping on that one." He points at the box in your arms. "The cot's got a bad leg."

You fold up some paper and wedge it under the leg, and then you sit down hard to test it. It holds. Simeon shakes out a blanket and sneezes four times.
-> st_tea

# st_help_stove
"Sit down," you tell him. "Angel said I had to make you eat."

The stove is full of old ash. You clear it out, find some dry kindling behind the door, and get it going on the second try. Simeon unwraps the loaf, and a small pot rolls out of the cloth.

"She's put butter in here," he says. "She told me we were out of butter."

"Don't tell her I let you see that."

He laughs, tears the loaf in two, and passes you the bigger half.
-> st_tea

# st_tea
After that you clear the bench together, until there's room on it to work. The clock on the wall has stopped. Simeon opens the glass, winds it up, and looks at you.

"What time do you think it is?"

"I've no idea. Guess."

He guesses. Then he takes the ticket out of his waistcoat pocket and leans it against the lamp.

"I used to know Odo Farrow," he says. "He's the Weighmaster. I argued with him about a load of salt for a whole summer, when I was at the customs tower. He never liked me, but he's honest."

"Will he let you see his book?"

"If I've got a good enough reason. I haven't thought of one yet." He pushes his spectacles up his nose. "Last time I asked somebody a question down there, they sent a mage. I'd like to be cleverer about it."

- "Don't go down there without me." -> st_end_with
- "Ask him about the salt. He'll let you in just to win." -> st_end_salt
- "Take your time. That bin isn't going anywhere." -> st_end_slow

# st_end_with
"Don't go down there without me," you say. "I mean it, Simeon."

"I wasn't planning to. I've seen you go through a room." He thinks about it. "It was my room. But I was very glad of it."
-> st_end

# st_end_salt
"Ask him about the salt," you suggest. "Tell him you've been thinking it over, and you were right all along. He'll let you in just to prove you wrong."

Simeon stares at you. "I was right," he says slowly. "He'd have to get the old books out to show me." He reaches for a pen. "That's very good. I'm going to use that."
-> st_end

# st_end_slow
"Take your time," you tell him. "It's paid up for a year. That bin isn't going anywhere."

"You're right. I've waited twenty years to catch one of them cheating. I can wait until I've slept in a bed."
-> st_end

# st_end
"Come by in a few days," says Simeon. "I'll have thought of something. And if I haven't, there'll be tea."

He's already pulled the loupe down over the ticket when you leave. On your way out, you stop and set the sign straight.

// Sets: Simeon is home. He leaves the cellar for good.
- Walk back down to Lantern Lane. -> st_lane

# st_lane
[b]◈ LANTERN LANE[/b]

// One line added to the lane's description. It has to be true at any hour and in any weather.
Down the alley past the cobbler's, the sign with the magnifying glass hangs straight over Simeon's door.

- Play it again. -> start
```
