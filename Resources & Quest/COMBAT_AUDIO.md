# Combat sound playtest

Open play_game.html with the ambience folder beside it. The existing S shortcut and Menu > Change settings control the whole mix. Read-aloud lowers combat and location sound together. No API key, network call or new choice is involved in playback.

## Listen for these first

- Start a bow fight at a distance, then close. Check the transition from archery to movement and armor. Several archers can produce a volley. An unengaged melee duel has no clash loop until someone closes.
- Try Wolf Pair. With a melee weapon, expect low growls at a distance and canine movement when a wolf closes. Wolves, dogs and hounds have a 1.2-second bite with contact at 0.55 seconds. The giant spider keeps the short bite and insect movement.
- Try two armed bandits. Skirmish should enter quietly under humanoid or metal sounds once engaged, then give way to Duel when only one bandit remains.
- Cast Fire Bolt and Magic Missile. An entire cast shares one cue, even if several darts hit. Try a large fight with allies and check whether the printed action and the most prominent sound agree.
- Try a protected enemy alongside lethal foes. A protected human gets a knockout and a fall. Surrender, flight and reserves stay silent. A skeleton has its own collapse. Allies who go down use the knockout rule.
- Open the dossier, return, refresh, mute, unmute and leave combat. Listen for repeated impacts or a battle loop continuing after the exit.

In a browser console, CombatAudio.debug() shows the current loops and last 30 effect families requested for playback. CombatAudio.targets(stats) previews the combat layers before siege suppression and volume controls.

## Editing

The voices table at the top of web/mygame/combat-audio.js uses lower-case display names and m or f. The player uses gender. Anonymous humans get a stable voice based on name and slot. Creature families use the name, type and creature category. Plant and skeleton deaths include their own collapse. Flying creatures have a short death cry and a softer fall. Quiet animals use a fall alone.

Check a successful drink against a refused potion. A thrown flask should shatter, while the water jug stays intact. Compare physical shield blocks with magical barriers and unarmed hits with club blows. A web snaps when someone tears free. Acid Splash sizzles on damage. Heavy movement replaces generic close movement for burrowers, frost giants, colossi and Lake Jaw.

The mixer samples up to three ordinary attackers per page, with exceptions for counters and finishing blows. Seven effects can play at once. When full, the mixer makes room for downed voices, finishing attacks and falls by stopping lower-priority effects. Damage reactions use the change in settled HP and can combine several hits on one victim. An opening hit may be silent before the browser unlocks sound. Battle loops fade between layers. The Black Sinks siege keeps its original bed.

Effects vary by up to 10 percent in volume and skip the previous take when alternatives exist. Loops stay at steady levels. In mixed melee, listen for one creature family, movement and a human or armor layer together. At a distance, only one creature family plays quietly. Dodges use air movement, physical shield blocks use the margin against AC, and close misses between armed humans can sound like parries. Shoves use a rush of air and a blunt impact on success. Thrown flasks reuse the throwing sound with fire or magic where appropriate.

After adding or replacing clips in Combat Sounds, run python tools/make_combat_audio.py with numpy and soundfile installed. This writes level-matched Ogg files under ambience/combat and the combat-audio-data.js manifest. Keep those outputs with the game. Run node tools/test_combat_audio.js and node compile.js. The normal compiler packages the prepared clips without requiring Python.
