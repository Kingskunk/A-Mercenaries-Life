# Simeon, When the Barrow Came First · Playable Draft (2026-12-14, built the same day in `port_valen/lyra_quests/lyra_nine_court.txt` and `alderford/rennick.txt`)

Play this from the Story Boards server (`/draft#file=drafts/simeon_barrow_came_first.md`). It is for a player who cleared the Ashstone Barrow before Lyra ever asked for help. Everything goes into part 1 of The Silvered Thread (`port_valen/lyra_quests/lyra_nine_court.txt`), and it leads into `simeon_and_the_carved_walls.md`.

## The two additions

- **The thread** (`th_open`): a new choice on Simeon's bench menu (`nine_court_appraiser_visit_choice`). It needs the skeletons fought and the mushroom cave seen.
- **The ring** (`rg_open`): a new choice in Angel's cellar after the rescue (`nine_court_cellar_choice`). It needs Severin's ring in the pack.

No check, no coin, no fight.

## Choices made here, for the designer to change

- **The full report waits until the next day.** The amulet scene has Simeon settled in: Angel complains that he snores, she has had his window mended, and he is ready to go home. None of that works an hour after he was attacked. So Angel names the ring that night, and then she sends everybody to bed.
- **The same wait covers the shop counter.** At the moment a player can go back upstairs straight after the rescue, show Angel the ring there, and get the amulet scene the same night. The report button should wait for the next day there as well.
- **Rennick and Corisande stay open.** The player can still go to Alderford with the ring before he reports, and Angel reminds him that the family might pay more than she does.
- **Severin's papers and the amulet stay in the pack that night.** The player only says he has papers. Grell's name comes out the next day, in the scene that is already built.

## Small line changes that come with it

- The next day's report (`rn_lyra`) opens with a different line, because they already know whose ring it was (`rp_open`).
- Looking in on Simeon and Lyra that same evening (`nine_court_open_hand_check`) needs its own lines, since the built ones send the player to Alderford for answers he already has (`ev_open`).

```play
let name = Rowan

# start
[b]WHEN THE BARROW CAME FIRST · PLAY DRAFT[/b]

Pick where to start. The side panel switches each thing on its own.

- Simeon's bench, the first time he looks at the thread -> st_thread
- Angel's cellar after the rescue, with everything from the barrow -> st_ring_full
- Angel's cellar after the rescue, with the ring and nothing else -> st_ring_plain

# st_thread
set shard
set papers
-> th_open

# st_ring_full
set told
set papers
-> rg_open

# st_ring_plain
unset told
unset papers
-> rg_open

# th_open
// Already built. Simeon has just said the thread is made with ground bone and black gum, and somebody is paying to have it made.
"If anyone is importing something like this, it'll leave a paper trail," says Simeon.

- "I know where you could get both of those." -> th_both
- "Tell us when you have a name." -> th_out

# th_both
"I know where you could get both of those," you tell him. "The bone and the gum. There's a place called the Ashstone Barrow, out in the forest."

Simeon puts his tweezers down. "Both of them? In one place?"

"The dead get up and walk around in there. When you break one, there's a bit of bone in the heap with violet running through it. And further down there's a cave full of mushrooms that weep black gum."

? shard: You find one of the shards in your pack and put it on the bench. He slides it under the glass, next to the clipped end of the thread, and looks from one to the other for a long time.

? shard: "That's the same," he says.

Lyra is staring at you. "What were you doing in there?"

"Having a worse week than I'd planned."

"Was there anybody else?" asks Simeon. "Anybody digging?"

"There was a whole crew. Somebody called the Factor was paying them. He's dead now, and I never got his real name."

? papers: "He left some papers, though," you add. "They're at the bottom of my pack somewhere. I'll dig them out for you."

? papers: "Do. When I've heard from the tower, we'll sit down and go through them together."

"There are dozens of factors," says Simeon. "But somebody has to bring it into the city, and they'd have to sign for it. If I can find out who signed, I'll have a name for your dead man."

// Sets: Simeon has been told about the barrow. Back to the bench menu.
- "Tell us when you have a name." -> th_out

# th_out
// Already built: he locks the sample away and says he'll send word to Angel's. The attack on the shop comes next.
He locks the clipped end of the thread in his desk drawer, and he sees you both to the door.

- Skip to Angel's cellar, after the rescue. -> th_skip

# th_skip
set told
-> rg_open

# rg_open
// Already built. Simeon has just put the manifest on the table, and Lyra has asked the player to go up to Alderford and look into Rennick.
"That leaves you to head upriver and see what Rennick is actually clearing onto those boats," says Lyra.

- "Before I go anywhere, have a look at this." -> rg_ring
- "Simeon, stay under Angel's roof. I'll head upriver to Alderford and pull Rennick's thread." -> rg_built

# rg_built
// Already built, and it still works for a player who wants to say nothing about the ring yet.
The scene ends as it does now.

- Play it again. -> start

# rg_ring
"Before I go anywhere, have a look at this," you say. You put the gold ring down on top of the manifest, next to the name Morvath.

Angel picks it up and holds it close to the lamp. A fish is cut into the black stone. She looks at it, and then she looks at you.

"This is Severin Morvath's," she says. "He runs that house. Nobody else wears this crest."

"He doesn't run it any more. I took that off his body."

? told: "Your dead man in the barrow," says Simeon slowly. "The one who was paying for the digging."

? told: "That's him. He never told me his name."

? not told: "Where?" says Lyra.

? not told: "In the Ashstone Barrow, out in the forest. He'd hired a crew to dig the place up. He never told me his name."

Simeon starts to laugh, and then he holds his arm and stops. "I nearly burnt to death getting you that name," he says. "And you've been carrying it around with you."

"I'm sorry, Simeon. I thought it was just a ring."

"I'm an appraiser," he says. "You could have asked me."

=== Let Lyra have her turn…
-> rg_lyra

# rg_lyra
Lyra hasn't taken her eyes off the ring. "Did he have my aunt killed?"

? not papers: "I don't know. He didn't say anything about her."

? papers: "I don't know. There might be something in his papers. I want to read them again, now that I know whose they are."

"Then sit down and tell us," she says. "All of it, from the start."

"Not tonight." Angel has her hand on Simeon's shoulder. There's fresh blood coming through his sleeve. "He needs that arm sewn up, and then he needs to sleep. Severin will still be dead in the morning."

Lyra looks at Simeon's arm. Some of the fight goes out of her. "Tomorrow, then," she tells you. "Don't make me come looking for you."

"You won't have to," you promise her.

? told: "It had the bone and the gum, both in the same place," Simeon tells Angel, as she helps him up. "I'd like to see this barrow."

? told: "You'd hate it," you tell him. "The stairs are terrible."

Angel gives you the ring back on your way out. "I'll give you six crowns for that, when you've told her," she says quietly. "His family might pay you more, if you can stand them. That Rennick up in Alderford is clearing their cargo, so he'd know who to ask."

// Sets: the ring has been named. Alderford opens as it does now. The report opens the next day.
- Back upstairs to The Open Hand. -> rg_after

# rg_after
// Not part of the scene. What opens from here:
The shop counter, the same evening. The report, from the next day. Or Alderford first, with the ring still in your pack.

- Look in on them again the same evening -> ev_open
- Come back the next day -> rp_open
- Play it again. -> start

# ev_open
// In place of the built check-in, until the next day.
The lamp is turned down low in the cellar. Simeon is asleep on a straw mattress with his arm in a clean sling, and he's snoring. Lyra is sitting on the bottom step with her chin on her hands.

"Tomorrow," she whispers. "Angel will skin us both if we wake him."

=== Leave them to it.
-> rg_after

# rp_open
// The button: "Go down to the cellar and tell them how it went at the barrow." The first lines change, and the rest is built.
Down in Angel's cellar, Simeon has a chair at the table, and Lyra sits on its edge. Angel comes down behind you and leans in the doorway.

// This is the change.
"Well?" says Lyra. "Nobody's bleeding today. Talk."

"All right," you say. "From the start, then."

// Built from here.
Then you tell them the rest: the Ashstone Barrow, the crew on the stair, and how Severin died.

Simeon lets out a breath and leans back in his chair. "I'm not sorry," he says. "His men were going to burn my shop down with me in it."

// Then the ring, Lyra's question about her aunt, the papers and Grell, and the amulet.
- On to Severin's papers and the amulet, as built. -> rp_done

# rp_done
// With the walls already read or seen, simeon_and_the_carved_walls.md takes over at the amulet.
From here it's the built scene, or the new one if you've been in the Carved Hall.

- Play it again. -> start
```
