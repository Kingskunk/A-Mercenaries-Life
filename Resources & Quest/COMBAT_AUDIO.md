# Combat sound playtest

Open play_game.html with the ambience folder beside it. The existing S shortcut and Menu > Change settings control the whole mix. Read-aloud lowers combat and location sound together. No API key, network call or new choice is involved in playback.

## Checking weapon effects alongside sound

Menu > Change settings offers Full, Reduced and Off for combat effects. The preference is local to the browser. Reduced keeps a stationary attacker highlight and fading HP numbers. Off keeps the combat information and removes effects. The Classic list and short windows without a battlefield have no strike overlay.

Try Wolf Pair with sound muted, end the turn, then attack the second wolf. Check that the two wolves light separately and the return strike reaches the selected medal. Try an archer on either side of the player and a ranged opponent forced to draw a sidearm. Hover during the attack and refresh after it. Neither should repeat the strike.

The resolved weapon hook in `combat-audio.js` sends the attacker, target, launch delay and travel time to `combat-vfx.js` before sound volume and voice limits apply. Map new weapon or creature styles in `style()` there. Use the actor's existing species and the actual equipped or thrown weapon. Avoid triggering effects from prose or hover redraws. HP numbers still reflect the net change between battlefield renders, so multiple hits can share one number.

Spell and class-feature visuals are listed in `magic` in `combat-vfx.js`, by spell id: a shape and a colour. Heals, wards, Misty Step, Web, Grease, Rage, Action Surge, Bardic Inspiration, Hex and Hunter's Mark use shapes that settle on the recipient and linger (`lingering`). Scene hooks call `CombatVFX.spell(stats, id, caster, recipient)` right where the rules resolve, with slot keys or stat prefixes. A potion that is refused at full health shows nothing.

Lasting conditions and auras are drawn on the battle stage itself, not by `combat-vfx.js`. `stageAuras` in `index.html` reads the same statuses as the token icons, plus rage and the player's own slowed, frightened, restrained and paralyzed states, and an enemy's raised Shield. Each condition is a CSS layer in `battlestage.css` (`.a-burning`, `.a-hexed` and so on). A token shows up to three layers, and the field animates only the first ten; the rest stand still. Reduced keeps the still look and Off hides the layers. Because they follow state, a refresh shows what is still in effect and replays nothing.

Ground and weather are drawn the same way. `stageGroundHtml` in `index.html` gives each tile a lasting layer for its terrain (`.gr-fire`, `.gr-water`, `.gr-web`, `.gr-grease`, `.gr-ice`, `.gr-rough`, `.gr-choke`, plus the Stinking Cloud, Hunger of Hadar and Cloud of Daggers zones); a chokepoint with someone standing in it is marked `held`. `stageWeatherHtml` lays rain, storm, sleet, snow, blizzard or fog across the lane when `combat_open_sky` is set. `stageGroundPlay` compares each drawing with the last and plays one-off effects in `#stageFx`: a ripple on stepping into water, dust on rough ground or ice, flames when a tile catches fire (bigger over grease or web), steam when fire goes out, and torn strands when a web is gone. The first drawing after a load plays nothing. Reduced keeps the layers still and plays no one-off effects; Off hides them all.

Hovering an action in the battle HUD previews it on the stage (`stageAddTargets` in `index.html`, on top of the older reach tint). A reticle marks the one foe it goes to, with a dashed aim line when that foe is off your tile; an area marks every foe it catches and lights the tile it lands on; a heal marks the ally, a self spell you; a target out of reach is greyed with a note in the header. Who a spell lands on comes from `combat.target` in `spell_book.json`, written to `SPELL_TARGET` in `spell-reach.generated.js` by `tools/gen_spells.js`. The target follows the hub: the clicked foe, else `combat_active_target`, else the nearest foe in reach; Burning Hands and Thunderwave catch at most three on one side, as `cone_pick` does. It only previews; `combat.txt` still decides.

To see the effects by eye, run `node tools/combat_fx_bench.js` and open the `tools/combat-fx-bench.html` it prints: a silent practice board with a button for every spell, weapon, result, heal and ward, condition, ground, weather and ground change. It links the live `combat-vfx.js`, `combat-audio.js` and stylesheets, and copies the stage code out of `index.html` each run, so rerun it after editing that. `--check` clicks every button in headless Chrome and names any that drew nothing; `--shots=<folder>` also saves a picture of the stage for the newer rows. `--perf [--cpu=4]` plays the Stress row (every layer at once, a volley every 1.5 s) and reports frame rate and the browser's work per second from Chrome's trace, with each kind of layer switched off in turn. Keep moving layers to `transform` and `opacity`: animating a background, a box-shadow or a blur repaints every frame (rain alone once cost more than everything else together).

Run `node tools/test_combat_vfx.js` and `node tools/test_combat_audio.js` when changing the shared hook.

### Reading combat results

The pale trailing segment marks regular HP just lost. Blue marks temporary HP, including the blue part of a floating damage number. When several hits resolve between renders the bar shows their net change. A defense label names the damage type of its packet. A target immune to a necrotic rider may still take the weapon's physical damage.

`combat_dice.txt` reports defenses after modifiers, saves after rerolls and overrides, and concentration lost to damage. In `resolve_save`, a false `check_success` means the defender saved. `dice_engine.txt` reports missed player attack rolls. `combat-vfx.js` combines repeated labels on the same target and page. The crossed blades accompany the existing parry sound on a close miss. The rules still record a miss. Reduced mode keeps result labels and HP values. Off keeps the bars and values only.

## Listen for these first

- In Wolf Pair, wait at range, then let one wolf close. Nobody shuffles, steps or adjusts gear between actions. A swap has its own draw sound.
- The player does not breathe aloud between actions. The grunts in the background belong to the foe. Rage uses a single battle yell when activated, Second Wind a recovery breath, Action Surge a burst of effort and Steady Aim a slow breath. These player recordings are male. NPC voices are independent.

- Start a bow fight at a distance, then close. Check that the archery stops. Several archers can produce a volley. An unengaged melee duel has no clash loop until someone closes.
- Try Wolf Pair. With a melee weapon, expect low growls at range, then blows traded in the background once a wolf closes, louder than the growls, with no running or pawing. Wolves, dogs and hounds have a 1.2-second bite with contact at 0.55 seconds. Compare the warning growl and yelp with a boar snort and squeal. A giant spider taps its legs and a centipede ripples its feet only while they are out of reach. In reach, your weapon cracks on shell and fangs snap back.
- Try two armed bandits. Grunts or metal sounds play once engaged, then a Duel clash joins when only one bandit remains.
- Try Push Forward, Fall Back, taking an ally's place in a narrow opening and breaking off. Listen for one short pair of steps when the player changes position. An attempted move at the lane boundary, a shove and Misty Step should not play those steps.
- Compare three, four and five Magic Missile darts. Each cast starts once. Each assigned dart flies and strikes unless Shield deflects the volley. Scorching Ray and Eldritch Blast play one flight per attack roll, with an impact only on a hit. A target already down gets no further rolls. For an enemy casting across several pages, listen for the next ray as that page resolves. A player volley shares a single damage reaction per target.
- Try a protected enemy alongside lethal foes. A protected human gets a knockout and a fall. Surrender, flight and reserves stay silent. A skeleton has its own collapse. Allies who go down use the knockout rule.
- Open the dossier, return, refresh, mute, unmute and leave combat. Listen for repeated impacts or a battle loop continuing after the exit.

In a browser console, CombatAudio.debug() shows the current loops and last 30 effect families requested for playback. CombatAudio.targets(stats) previews the combat layers before siege suppression and volume controls.

## Editing

### Creature profiles

In web/mygame/combat-audio.js, profiles defines each creature's sounds independently of the combat rules. Add a library identity to byType, or add a word-bounded pattern to byName for a named variant of a generic template. Specific library types take priority, then names, then generic categories. Unknown beasts keep a general growl. The shared Creature Melee recordings are no longer selected. The player always uses the human profile.

- Presence plays quietly at range and louder in reach. No loop carries steps, scuffs or shifting gear in any fight, because the fighters are standing and trading blows. A creature whose presence is its legs or its digging (spider, centipede, burrower) is marked stalks and goes quiet once it is in reach. The one sound of walking is the short pair of steps when someone changes position. In a mixed pack, the selected creature in reach takes priority. If it leaves, another engaged creature takes over. Each attacker keeps its own strike and reactions.
- Body is what your weapon meets, and picks the loop of traded blows once a creature is in reach (`blows()`). Flesh is the default and plays Combat_Melee_Flesh, or Combat_Melee_Flesh_Blunt for a blunt weapon. Shell (spider, centipede, insect, burrower, Lake Jaw) plays Combat_Melee_Shell. A creature that carries a weapon names its weapon class instead (skeleton, draugr and wight blade, frost giant heavy) and uses the duel loops, and so does one made of wood (plant and mimic, haft). Bare hands keep the unarmed loop. With a bow in hand there is no loop unless a companion with a melee weapon is in reach. The creature's own presence plays quieter than the blows.
- The Combat_Melee_* loops are 30 seconds long and built from single hits, not recorded whole: a swing and a hit from you, then claws, teeth or fangs back, in uneven bursts with pauses. Tails wrap round, so the ends join. The raw takes are Blows_* in Combat Sounds/Originals.
- Combat_Duel and Combat_Melee_Flesh are built the same way from the sword swings, the parries and the Steel_* takes in Combat Sounds/Originals. Both are bright, so `bright` in combat-audio.js plays them at 70 percent.
- A hit on an unarmored target plays Impact_Blade when a sword, knife or axe lands it (`cuts()`), and Impact_Flesh for a spear, claws or teeth. A blunt weapon plays Impact_Blunt. A critical cut plays Impact_Heavy and Impact_Blade together.
- Attack names refer to Attack_* clips. Contact is a delay in milliseconds before impact. Ranged weapons, sidearms and spells are resolved separately. Skeleton archers still shoot bows.
- Voice selects both Pain_* and Death_*. Individual pain and death fields override it. Mark collapse when the recording already contains the fall. A nonlethal result suppresses the creature death. Light reduces the fall volume.
- Special names the sound of a creature's second move (`attack_variant`), such as the leucrotta's kick. Any second move uses its own damage type for the impact.
- Lines names a Voice_* call the creature makes in a quiet moment, about every 60 to 100 seconds while it lives. Only the leucrotta has one ("Is somebody there?"), because its stolen voice is its monster sound. Do not add speech to other fights.
- The scenery's own background keeps playing under every fight at 45 percent, so a fight adds no wind, fire, crowd or other sounds of the place. Nobody outside the fight is heard speaking or shouting.
- The CREATURE_AUDIO.txt file lists the source directions and retained takes for this expansion. The combat test checks that each family is exercised. In the browser console CombatAudio.debug().takes gives the last selected filename per family.

### Weapons

`arm()` in combat-audio.js gives every human fighter a weapon class: the player from the main hand, an archer in reach from the sidearm, and other people from the library type, then the name, then the damage type. A blunt weapon nobody has named may be bare hands, so it never rings. A new weapon needs a word in `armsByName`, and a library type whose id does not name its weapon needs a line in `armsByType`. The class picks the swing (blade, light, haft or heavy). Both classes together pick the duel loop and the parry in `clash()`: steel on steel, wood on steel, wood on wood, or heavy iron. A bow has no clash, and bare hands keep the unarmed loop. Blunt weapons have their own hit on metal armor. Fights with three or more people keep the shared skirmish loops, and creatures follow their own body (see Creature profiles).

Swings peak about 0.1 seconds in and hits start at once, because the hit follows the swing by 0.15 seconds. A new take with a slow start will trail its own blow, so trim it. The untrimmed recordings are in Combat Sounds/Originals.

### Human voices and other effects

The player uses gender. For human NPCs, use lower-case display names and m or f in web/mygame/combat-audio.js. Use voices for unique names and sceneVoices for local roles and aliases. If two fights in one scene use the same role for different people, check the caller label in humanVoice as well. Keep tags out of the displayed name. Check introductions, dialogue, alternate approaches, reinforcements and aftermath before assigning a voice. Never assign one from the weapon template alone.

During combat, run CombatAudio.humanVoices(window.stats) in the browser console to see each human slot, its display name, tag and resolved voice. NPC pain, knockout and death share that selection, and so do the grunts behind an unarmored fight: Combat_Humanoid is a man's effort and Combat_Humanoid_Female a woman's. With men and women both in reach the two play together, and the selected foe's voice, or the first one in reach, is a little louder. Unspecified humans get a stable fallback based on name and slot. Named bounty targets use the same seed as their notice. Their companions keep their own voices.

The player has separate male pain recordings. On a surviving hit, the chance of a reaction is 50 percent below 10 percent of maximum HP lost, 75 percent from 10 percent, 90 percent from 25 percent and certain from 50 percent. A critical hit always qualifies. Critical hits and losses of at least a quarter of maximum HP use the heavy take. Other hits use the light take.

Try Bardic Inspiration, Intimidate, Steady Aim, Hide and Reckless Attack. Hellish Rebuke and Absorb Elements sound when triggered. A consumed scroll rustles before its spell, and cancelled targeting stays quiet. Compare Toll the Dead, Dissonant Whispers, Misty Step, Shatter and Cloud of Daggers. Check a spider launching silk separately from tearing free.

The story audit covered 82 combat calls in 47 scene files, including creature encounters and alternate routes. These are useful checks when adding a fight.

- Lyra in Nine Court and Three Crowns, Ilyra in Old Debt, Alyndra in Valen Reach and Sabine Kess in Tar and Teeth use female voices. Check the Crossbow Woman and Axe Woman in Ashstone as well.
- In Ashstone, Gang Leader and Sefton Rook share a male voice family. The Factor and Man from the Web do too. In The Third Vote, check the returning crew after the surviving allies change slots.
- The two Stolen Shroud thieves use male voices. The random Dredge-End ambush leaves both unspecified. The lead Canal Skimmer is identified in the second enforcer job. The third job reuses the label for a different ambusher.
- The road robber in front uses the gender the trip rolled. Leave the second road robber, road-cutters, Sneak Thief, Second Friend, Wagon Hand, Debtor Dice-Sharp, Skiff Slinger and anonymous bounty companions on fallback unless the writing establishes more. `tools/lint_fighter_voices.js` warns about anyone else left untagged. Its UNSPECIFIED list holds these exceptions.

Creature families use the name, type and creature category. Solaine and Malkin retain their werewolf and wight sounds. Plant and skeleton deaths include their own collapse. Flying creatures have a short death cry and a softer fall. Quiet animals use a fall alone.

Check a successful drink against a refused potion. A thrown flask should shatter, while the water jug stays intact. Compare physical shield blocks with magical barriers and unarmed hits with club blows. A web snaps when someone tears free. Acid Splash sizzles on damage. Listen for grinding soil around a distant burrower and water displacement around Lake Jaw.

The mixer samples up to three ordinary attackers per page, with exceptions for counters and finishing blows. Seven effects can play at once. When full, the mixer makes room for downed voices, finishing attacks and falls by stopping lower-priority effects. Damage reactions use the change in settled HP and can combine several hits on one victim. An opening hit may be silent before the browser unlocks sound. Battle loops fade between layers. The Black Sinks siege keeps its original bed.

Effects vary by up to 10 percent in volume and skip the previous take when alternatives exist. In mixed melee, listen for one creature family and a human or armor layer together. At a distance, only one creature family plays quietly. Dodges use air movement, physical shield blocks use the margin against AC, and close misses between armed humans can sound like parries. Shoves use a rush of air and a blunt impact on success. Thrown flasks reuse the throwing sound with fire or magic where appropriate.

Leave Wolf Pair in melee for 45 seconds. Growls should change takes each time one runs out, blending over its last two seconds, so no loop ever restarts with a hole in it. A family with one take blends into its own beginning. A slow replacement should leave the original audible. A new background recording needs no silent dip in the middle of a steady sound such as a hiss. Listen for the battle background to dip by 34 percent under an attack and 54 percent under a death or knockout voice, then recover smoothly. Overlapping cues prolong the dip. The location ambience stays independent.

Compare the same wolf in reach before and after its partner flees. The background should settle a little quieter even when the sound families stay the same. Both sides count toward intensity. Downed fighters, reserves and anyone who has fled or surrendered drop out of the count. Reinforcements raise it again.

Git ignores Combat Sounds, Sounds and Wallpaper. Preserve a local backup of the original recordings. In a workspace with the full Combat Sounds source collection, after adding or replacing clips, run python tools/make_combat_audio.py with numpy and soundfile installed. This writes level-matched Ogg files under ambience/combat and the combat-audio-data.js manifest. Keep those outputs with the game. Run node tools/test_combat_audio.js and node compile.js. The normal compiler packages the prepared clips without requiring Python.
