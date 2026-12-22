# Sample: the Webbed Hall draft as a playable block

A sample for the draft preview (`/draft`, served by `run-planning-tools.bat`). It replays part of `ashstone_webbed_hall_severin_draft.md` (sections 2, 4 and 5) in the ```play format; the format itself is described at the top of `tools/draft_preview.html`. This file is a test piece, not a design record: the scene is already built.

```play
let weapon_prose = longsword

# after_fight
The bundle in the doorway jerks. "Is it dead?" The voice is hoarse, cracked dry. "Tell me it's dead."

Up close he is a heavy man past fifty, grey beard cropped short, his face blotched red where the silk has rubbed it raw. He hangs a foot off the floor, wrapped to the chin, with one hand worked free at his chest. A gold ring sits on that hand, too tight to slide off the swollen finger.

"It's dead," you say, still catching your breath. "Which is more than it had planned for you, by the look of it."

"Then cut me down." He twists in the silk, and the bundle sways. "Quickly. I can't feel my legs."
-> menu

# menu
- once: "Who are you, and what are you doing in a spider's larder?" -> who
- once if knows_factor: "You're the Factor, aren't you? The man who hired Rook's crew." -> factor
- once: "You keep saying I'll be paid. Paid with what?" -> offer
- Cut him down. -> cut
- Kill him where he hangs. -> kill

# who
"A man of business who took a wrong turn." He licks cracked lips. "My name's worth nothing to you down here. My purse is. Cut me loose and you'll see what I mean."

"That's a lot of trust to ask from inside a cocoon."

"It's a lot of gold to walk away from."
-> menu

# factor
His eyes narrow. "Some call me that." The ring hand flexes against the silk. "Then you know I can pay. Better than any of them."
set ab_sev_factor
-> menu

# offer
"Gold, for a start. A purse in Port Valen that would keep you a year." He wets his lips again. "And after that, friends. I know men who sit on councils, men who own the barges on the river."

"And all that from a man hanging in a doorway."

"From a man who'll remember who cut him down."
-> menu

# cut
You find the edge of the silk and start working it apart, tearing where you can and cutting where you must. When the last loop at his ankles gives, he drops to the floor on his hands and knees and stays there, gasping.

"Thank you," he says, and stands, wincing. Then he shoves past you into the dark of the east passage. "You should've asked for the gold first!" he shouts back.
- Go after him. [Athletics vs. his Acrobatics] -> caught: caught | lost: gets_away
- Let him go. -> gets_away

# caught
You catch him a dozen strides into the passage and drag him round by the collar. He tears free, backs off a pace, and lifts his ringed hand. Sparks crawl over his fingers.

"You should have taken the money."
=== Fight him.
- (The fight) -> won: defeated | he fled: gets_away | you fled: gets_away

# gets_away
His footsteps slap away down the passage, then fade.
set ab_sev = fled

# defeated
He folds against the wall and slides down it, and his hand falls open. The sparks go out.
set ab_sev = dead_caught

# kill
He sees it in your face before you move. "Wait. Wait! Name a price, any price, I'll..."

You draw your ${weapon_prose} across his throat, through silk and all. He makes a wet, choking sound, and the bundle shudders in the doorway, then hangs still.
set ab_sev = dead_here
```
