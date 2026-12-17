# Combat sound playtest

Open play_game.html with the ambience folder beside it. The existing S shortcut and Menu > Change settings control the whole mix. Read-aloud lowers combat and location sound together. No API key, network call or new choice is involved in playback.

## Listen for these first

- Start a bow fight at a distance, then close. Check the transition from archery to movement and armor. Several archers can produce a volley. An unengaged melee duel has no clash loop until someone closes.
- Try Wolf Pair. With a melee weapon, expect low growls at a distance and canine movement when a wolf closes. Wolves, dogs and hounds have a 1.2-second bite with contact at 0.55 seconds. Compare the warning growl and yelp with a boar snort and squeal. A giant spider has slower leg taps and a paired fang strike. A centipede has rippling feet and pincers.
- Try two armed bandits. Skirmish should enter quietly under humanoid or metal sounds once engaged, then give way to Duel when only one bandit remains.
- Cast Fire Bolt and Magic Missile. An entire cast shares one cue, even if several darts hit. Try a large fight with allies and check whether the printed action and the most prominent sound agree.
- Try a protected enemy alongside lethal foes. A protected human gets a knockout and a fall. Surrender, flight and reserves stay silent. A skeleton has its own collapse. Allies who go down use the knockout rule.
- Open the dossier, return, refresh, mute, unmute and leave combat. Listen for repeated impacts or a battle loop continuing after the exit.

In a browser console, CombatAudio.debug() shows the current loops and last 30 effect families requested for playback. CombatAudio.targets(stats) previews the combat layers before siege suppression and volume controls.

## Editing

### Creature profiles

In web/mygame/combat-audio.js, profiles defines each creature's sounds independently of the combat rules. Add a library identity to byType, or add a word-bounded pattern to byName for a named variant of a generic template. Specific library types take priority, then names, then generic categories. Unknown beasts keep a general growl. The shared Creature Melee recordings are no longer selected. The player always uses the human profile.

- Presence plays quietly at range. Movement, if defined, joins at engagement. In a mixed pack, the selected creature in reach takes priority. If it leaves, another engaged creature takes over. Each attacker keeps its own strike and reactions.
- Attack names refer to Attack_* clips. Contact is a delay in milliseconds before impact. Ranged weapons, sidearms and spells are resolved separately. Skeleton archers still shoot bows.
- Voice selects both Pain_* and Death_*. Individual pain and death fields override it. Mark collapse when the recording already contains the fall. A nonlethal result suppresses the creature death. Light reduces movement and fall volume.
- The CREATURE_AUDIO.txt file lists the source directions and retained takes for this expansion. The combat test checks that each family is exercised. In the browser console CombatAudio.debug().takes gives the last selected filename per family.

### Human voices and other effects

The voices table at the top of web/mygame/combat-audio.js uses lower-case display names and m or f. The player uses gender. Anonymous humans get a stable voice based on name and slot. Creature families use the name, type and creature category. Plant and skeleton deaths include their own collapse. Flying creatures have a short death cry and a softer fall. Quiet animals use a fall alone.

Check a successful drink against a refused potion. A thrown flask should shatter, while the water jug stays intact. Compare physical shield blocks with magical barriers and unarmed hits with club blows. A web snaps when someone tears free. Acid Splash sizzles on damage. Listen for grinding soil around a burrower, heavy steps around a frost giant and water displacement around Lake Jaw.

The mixer samples up to three ordinary attackers per page, with exceptions for counters and finishing blows. Seven effects can play at once. When full, the mixer makes room for downed voices, finishing attacks and falls by stopping lower-priority effects. Damage reactions use the change in settled HP and can combine several hits on one victim. An opening hit may be silent before the browser unlocks sound. Battle loops fade between layers. The Black Sinks siege keeps its original bed.

Effects vary by up to 10 percent in volume and skip the previous take when alternatives exist. In mixed melee, listen for one creature family, movement and a human or armor layer together. At a distance, only one creature family plays quietly. Dodges use air movement, physical shield blocks use the margin against AC, and close misses between armed humans can sound like parries. Shoves use a rush of air and a blunt impact on success. Thrown flasks reuse the throwing sound with fire or magic where appropriate.

Leave Wolf Pair in melee for 45 seconds. Growls and movement should change takes separately, each blending over two seconds after a randomized 24–40 second wait. A slow replacement should leave the original audible. Listen for the battle background to dip by 34 percent under an attack and 54 percent under a death or knockout voice, then recover smoothly. Overlapping cues prolong the dip. The location ambience stays independent.

Compare the same wolf in reach before and after its partner flees. The background should settle a little quieter even when the sound families stay the same. Both sides count toward intensity. Downed fighters, reserves and anyone who has fled or surrendered drop out of the count. Reinforcements raise it again.

Git ignores Combat Sounds, Sounds and Wallpaper. Preserve a local backup of the original recordings. In a workspace with the full Combat Sounds source collection, after adding or replacing clips, run python tools/make_combat_audio.py with numpy and soundfile installed. This writes level-matched Ogg files under ambience/combat and the combat-audio-data.js manifest. Keep those outputs with the game. Run node tools/test_combat_audio.js and node compile.js. The normal compiler packages the prepared clips without requiring Python.
