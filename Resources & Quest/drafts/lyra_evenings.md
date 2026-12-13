# Lyra's Evenings · Playable Draft (first evening, built 2026-12-13)

Play this from the Story Boards server (`/draft#file=drafts/lyra_evenings.md`). It covers the invitation, the first supper, the talk, the night and the morning after. The weekly schedule and the repeat evenings come later.

Side panel flags worth trying: `tc_fled` (you ran from Grell), `tc_ede_hurt` (Grell broke Ede's arm), `weather_wet`.

Notes for the build:

- **Gate.** All nine repairs done (`tc_fix_next = 10`) and two more days gone (`campaign_day >= tc_fix_day + 2`). No bond check.
- **When.** The first Dusk visit on one of her free evenings, Tideday or Greyday. It takes the place of the ordinary visit that once.
- **The children** are across the landing at Ede's for the whole night, and out of the rooms before she asks. They come back after the player has gone.
- **Answers.** Yes, not tonight (she's asked; the supper is there on the next free evening), or friends (closed until the player raises it himself on a later visit). None of them costs bond.
- **He can stop at any point.** Supper and the talk stand on their own, and there's a way home before the ladder.
- **Time.** Supper 1 hour, the talk 1 hour, the loft 1 hour, sleep 8 hours.
- **Reward.** +1 DEX for 24 hours, the same size as Lina's +1 CON. The supper counts as the day's meal. Built as `lyra_evenings.txt`, which also has a short page for later free evenings (eat, talk, a bath). The repeat nights are roleplay, still to build.
- **No romance flag and no exclusivity.** She says so herself on the settle, if he asks.
- Lines starting with `//` inside the draft are notes and never print.

```play
let name = Rowan

# start
[b]LYRA'S EVENINGS · PLAY DRAFT[/b]

Pick where to start.

- The invitation -> ly_invite
- The invitation, after you ran from Grell -> start_fled
- The invitation, when Grell broke Ede's arm -> start_ede_hurt
- The next free evening, after "not tonight" -> ly_second_ask
- A later visit, after "friends" -> ly_reopen

# start_fled
set tc_fled
-> ly_invite

# start_ede_hurt
set tc_ede_hurt
-> ly_invite

# ly_invite
[b]◈ ANNETH'S ROOMS[/b]

You have to stand aside to let the children out. Nell has two blankets over her arm, and Pip is dragging a pillow along the landing behind him.

? not tc_ede_hurt: "We're sleeping at Ede's," Pip tells you. "She's got a story with a drowned man in it."

? tc_ede_hurt: "We're sleeping at Ede's," Pip tells you. "Her arm gets sore at night, so I'm helping."

"You're not helping," says Nell. "You're going to sleep in the middle and kick everybody." She knocks on Ede's door and steers him in by the shoulders.

Lyra waits until it shuts behind them. Then she pulls you inside and closes her own.

=== Listen with her for a moment…
-> ly_ask

# ly_ask
There's one lamp lit, and the fire is low. She's washed her hair, and it's hanging loose and damp down the back of a clean shirt.

? weather_wet: Rain runs down the outside of the shutter. The new one doesn't let in a drop.

"Can you hear that?" she says.

"I can't hear anything."

"I know! Ede's having them two nights a week now, so I can have some peace. It was her idea. Last time I was so bored I scrubbed the stairs." She picks a cup up off the table, looks into it, and puts it down again in the same place. "So I thought I'd ask you to supper. Just us, I mean. With plates."

"You've fed me plenty of times."

"With Pip standing on my foot." She pushes her hair behind her ears. "I'm asking you properly. Stay and eat with me. And then, if you like, you don't have to go home after."

She has gone red right down to the collar, and she's still looking you in the eye.

"You helped me put a bolt on that hatch," says Lyra. "I'd like to use it for something."

- "I'd like that. All of it." -> ly_yes
- "So that's what the plates are for." -> ly_tease
- "Not tonight, Lyra. Ask me again?" -> ly_not_tonight
- "I'd rather we stayed friends." -> ly_friends

# ly_yes
"I'd like that," you tell her. "All of it."

"Good." She lets out a breath. "I've been practising that since this morning. I said it to a candlestick. Angel walked in."

"What did Angel say?"

"She said the candlestick could do better."
-> ly_yes_terms

# ly_tease
"You're trying to seduce me with crockery," you say.

"I borrowed those plates!" Lyra throws the dishcloth at you, and you catch it. "I've been practising that since this morning, you know. I said it to a candlestick. Angel walked in."

"And did the candlestick say yes?"

"It was thinking about it." She's trying hard to keep a straight face. "Are you staying or not?"

"I'm staying," you tell her.
-> ly_yes_terms

# ly_yes_terms
? tc_fled: She holds up one finger. "If you run off on me halfway through this one, though, I'm getting my bow."

? tc_fled: "I'll stay where I'm put," you promise.

"Right, then. Sit down." She rolls up her sleeves and looks at the hearth as if it might fight back. "I can make three things. What do you want?"
-> ly_supper

# ly_not_tonight
"Not tonight," you tell her. "I'm not saying no. Ask me again?"

"I might." Lyra thinks about it, and then she shrugs, and it looks like a real one. "It took me all day to ask you once. Next time you can just turn up and say you're hungry."

"I can manage that."

"Go on, then. I've got a whole pot of stew and nobody to stop me." She opens the door for you, and bumps you with her shoulder on your way past. "I'm glad I said it, anyway."

// Sets: asked. The supper is on the menu on the next free evening.
- Say goodnight and head down the gangways. -> start

# ly_friends
"I'd rather we stayed friends," you tell her. "I like what we've got. I don't want to mess it up."

Lyra nods slowly. She looks down at the two plates, and then she starts to laugh, and covers her face with both hands.

"I washed my hair," she says through her fingers.

"It looks very nice."

"Shut up." She comes out from behind her hands, still red, and gives you a shove. "That's all right. I'd sooner you told me. You're still eating, though. I'm not wasting the fish."

You eat the fish. By the time the bowls are empty she's telling you about a man who tried to pawn his own front door, and she's stopped blushing.

// Closed. A later visit has a button for the player to raise it himself.
- Say goodnight and head down the gangways. -> start

# ly_second_ask
[b]◈ ANNETH'S ROOMS[/b]

The children are across the landing for the night. Lyra opens the door with a spoon in her hand.

"I'm hungry," you tell her.

It takes her a moment. Then she grins, and gets hold of your sleeve, and pulls you in. "And after supper?"

"I was hoping you'd still want to use that bolt."

"I oiled it," says Lyra. She rolls up her sleeves and turns to the hearth. "Right. I can make three things. What do you want?"
-> ly_supper

# ly_reopen
// On the visit menu, on a free evening: Tell Lyra you've changed your mind.
"You asked me to supper once," you tell her. "Just the two of us, with plates. I turned you down, and I've been thinking about it since."

Lyra stops what she's doing. "Have you?"

"I think I got it wrong."

"I could have told you that." She's trying to look stern about it, and she can't quite manage it. "Ede's got the kids till morning. I haven't washed my hair, so you'll just have to put up with me."

"I'll manage."

"Then sit down." She rolls up her sleeves. "I can make three things. What do you want?"
-> ly_supper

# ly_supper
- "Fish stew. You said you'd been working on it." -> ly_supper_stew
- "Eggs and fried bread. Nobody can burn eggs." -> ly_supper_eggs
- "What's the third one?" -> ly_supper_pie

# ly_supper_stew
"I have been working on it," says Lyra. "I know what kind of fish it is now."

She swings the pot off the flames on its iron arm every time it starts to spit, and then she swings it back. She does it more often than she needs to. You cut the bread. She tastes the stew, frowns, puts in a pinch of something, tastes it again, and looks round at you in amazement.

"It's nice," she says.

It is. It's hot and peppery, and there isn't a burnt bit in it. Lyra watches your first three mouthfuls before she'll touch her own.

"You don't have to finish it," she tells you.

"I'm having seconds."

She has to look down at her bowl for a bit after that.
-> ly_supper_end

# ly_supper_eggs
"You'd think so, wouldn't you?" says Lyra.

She fries the bread in dripping, and cracks the eggs in next to it with one hand, very fast. That part she's good at. Then she turns round to tell you about Pip and the fishmonger's cat, and you both smell it at the same time.

"No, no, no," she tells the pan.

You get the arm and swing it clear. The eggs are black at the edges and perfect in the middle. Lyra scrapes them onto the plates and holds out the one that looks better.

"You distracted me," she says.

"I was sitting down."

"You were sitting there looking at me. It's the same thing." She bites into her bread with a loud crunch. "It's good if you think of it as toast."
-> ly_supper_end

# ly_supper_pie
"The third one is a pie," says Lyra. "It's pork and onion. It's got leaves on the top, made out of pastry."

"You made a pie with leaves on it?"

"I said I could make three things." She gets it down off the shelf and puts it in front of you. The leaves are beautiful. She lasts about as long as it takes you to pick up a knife. "Angel sent it. She said I'd be nervous, and she wasn't having you poisoned."

"Are you nervous?"

"I was," she says. "You've already said yes, though, so now I'm just hungry. Cut it in half. I mean a proper half."
-> ly_supper_end

# ly_supper_end
=== Help her clear the plates…
-> ly_settle

# ly_settle
You wash, and she dries. Then Lyra reaches up behind the flour jar and brings down a small brown bottle.

"That's from Angel too," she says. "She told me it was for emergencies."

"Is this an emergency?"

"I can't find any cups that match." She drops onto the settle with the bottle and two cups that don't, and puts her heels up on the hearthstone. You sit down next to her. It's plum brandy, and it's strong enough to make your eyes water. She settles back until her shoulder is resting against yours, and leaves it there.
-> ly_talk

# ly_talk
- once: "Do you ever miss the company?" -> ly_talk_company
- once: "How long have you been planning this?" -> ly_talk_planning
- once: "What do you want this to be, you and me?" -> ly_talk_terms
- Finish your brandy and lean back. -> ly_move

# ly_talk_company
"Do you ever miss it?" you ask her. "The marching, and the mud, and being shouted at?"

"I get shouted at here. Nell's louder than any sergeant." She turns the cup round in her fingers. "I miss my bow. I still take it out along the seawall some mornings, before the shop opens. I shoot at an old cork float."

"Do you hit it?"

"Every time," says Lyra, and she isn't boasting. "I was good at that. Now I'm learning to do all these things I'm bad at, all day long. I burned porridge on Nell's birthday."

"You caught the man who killed your aunt," you remind her. "You got those two their home back. I wouldn't call that being bad at things."

She's quiet for a moment. Then she knocks her cup against yours. "It was really bad porridge, though," she says.
-> ly_talk

# ly_talk_planning
"How long have you been planning this?" you ask her.

"I haven't been planning anything."

"There's brandy hidden behind the flour."

"That was Angel!" Lyra groans and slides down the settle a little. "It was when we carried this thing up the stairs," she admits. "You had the heavy end, and you were swearing at it the whole way up. And then we all squashed on, and you were right there, and I thought, oh no."

"Oh no?"

"You were my friend! I've got about four of those. I didn't want to lose one because I'd gone stupid over your arms." She drinks, and coughs. "Then Angel said if I sighed at the spoons one more time she'd dock my pay."
-> ly_talk

# ly_talk_terms
"What do you want this to be?" you ask. "You and me. I'd sooner know than guess."

"I'd sooner say." She thinks about how to put it. "I've got those two to bring up, and I'm home for good. You go off down holes and come back with bits missing. I'm not asking you to stop. I don't want a husband, ${name}, I haven't got anywhere to put one."

"So what do you want?"

"I want you up here some evenings," says Lyra. "I like you. I trust you, and that's not a long list. When you're in the city, come and see me. When you're not, I won't sit at the window."

"And if I'm seeing somebody else?"

"Then that's your business, as long as you don't lie to me about it. I'll tell you if I am." She looks at you sideways. "And some nights I'll be tired and I'll just want to eat and fall asleep on you. Is that all right?"

"That sounds good to me," you tell her. "All of it."

"Well, then." She sounds pleased, and a bit surprised. "That was easy. I thought there'd be more to it."
-> ly_talk

# ly_move
You lean back and watch the fire. After a while you notice that Lyra isn't watching it. She's watching you.

"I had something clever to say here," she says. "I worked it out this morning, and it's gone."

"Was it any good?"

"It was brilliant." She takes the cup out of your fingers and puts it down on the hearthstone next to hers. Then she gets hold of the front of your clothes with both hands and kisses you.

She's careful about it for a second or two. Then you kiss her back, and she stops being careful. She tastes of plums. When she pulls away she's out of breath, and her forehead is resting against yours.

"I've wanted to do that for weeks," says Lyra. She stands up, picks up the lamp, and holds out her free hand. "Are you coming up?"

- Take her hand and follow her up the ladder. [~1 hour] -> ly_up
- "Can we leave it there for tonight?" -> ly_slow

# ly_slow
"Can we leave it there for tonight?" you ask her. "I liked that. I'd like to take my time."

Lyra looks at you, and puts the lamp back down. "We can," she says, and she means it. She drops onto the settle again and pulls your arm around her shoulders. "You're not getting out of sitting here, though. I nearly broke my back getting this thing up the stairs."

You stay until the bottle is a good bit lighter and the fire is nearly out. At the door she kisses you again, quickly, and then not quickly at all.

"Two nights a week," she reminds you. "Tideday and Greyday."

// No buff. The next free evening works like any other.
- Head down the gangways. -> start

# ly_up
[b]◈ LYRA'S LOFT[/b]

The hatch drops shut and the bolt slides across. It's warm up here. The chimney comes up through the floor beside the bed, and the walls are so thick with fleece that the whole building has gone silent. Lyra hangs the lamp on a nail and turns round.

"You're the only one I've had up here," she says. "Just so you know."

She pulls her shirt off over her head and drops it on the boards, and stands there and lets you look. She's lean, with an archer's shoulders, and the pale scars run all the way up both her arms. You take one of her wrists and kiss the place where they start. She goes very still. Then she says your name, and starts on your clothes.

-> ly_night

# ly_night
She's quick with her hands, and she gets the giggles halfway through, when your sleeve gets stuck on your elbow and the two of you go over sideways onto the bed. It creaks. You both freeze and listen.

"Fleece," Lyra whispers.

"Fleece," you agree.

She pulls you down on top of her, and for a while there isn't any more talking. She's warm all over, and she holds on hard. She tells you what she likes, a bit shyly at first and then not shyly, and when you find it she bites her lip out of habit, from all those years of thin walls.

"You don't have to be quiet," you remind her.

Her eyes go wide. Then she laughs out loud, and rolls you over, and stops being quiet at all.

=== Lie back and get your breath…
-> ly_after

# ly_after
The lamp has burned down to a small blue flame. Lyra is lying half across your chest, with her hair stuck to her cheek, grinning up at the rafters.

"Do you think Ede heard that?" she asks.

"I think the ships heard that."

"They did not. We tested it." She pokes you in the ribs, and then leaves her hand there. "That was really nice," she says, more quietly. "I thought I'd be nervous the whole way through. I forgot to be."

[b][❤️ A Night with Lyra: +1 DEX for 24 hours][/b]

She gets one arm out of the blanket, pulls the rest of it up over you both, and yawns so widely that her jaw clicks. "Stay," she says. "The bed's warm, and it's miles to anywhere."

- Stay the night with her. [~8 hours] -> ly_sleep
- Kiss her goodnight and find your clothes. -> ly_go

# ly_go
"I should get going," you tell her.

"You're going out there? On purpose?" Lyra watches you hunt for the last of your clothes, and points at the rafter they're hanging from. She wraps the blanket round herself and comes down the ladder after you, barefoot, to let you out.

"They're at Ede's on Tideday and Greyday," she says, with her chin on the edge of the door. "If you're about."

// The buff stands. No sleep.
- Head down the gangways. -> start

# ly_sleep
Lyra falls asleep in the middle of telling you something about spoons. She sleeps with one arm flung over you and her cold feet pushed under your legs, and the bricks of the chimney tick as they cool.

=== Wake to the smell of something burning…
[b]◈ ANNETH'S ROOMS[/b]

The other half of the bed is empty and the hatch is open. You climb down. Lyra is at the hearth in yesterday's shirt, with her hair tied back, scraping the bottom of a pan.

"It was going to be breakfast," she says. "There's bread."

She hands you the heel of the loaf with a lump of cheese on it, and leans on the table next to you to eat her own. Outside, somebody is rolling a barrel along the planks.

"I've got to go and get those two in a minute," says Lyra. "So I'm throwing you out."

"After everything we've been through."

"I know. I'm horrible." She brushes crumbs off your chin with her thumb. "Ede has them on Tideday and Greyday. You've got a key. You can just come up, and I'll try not to burn anything."

"And if I want the burnt bits?"

Lyra laughs, and kisses you, and turns you round by the shoulders to face the door. "Go and find some trouble," she says. "Then come back and tell me about it."

- Go out onto the landing and down the gangways. -> start
```
