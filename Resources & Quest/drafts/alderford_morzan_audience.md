# Factor Morzan's Office · Alderford

Place this file in `Resources & Quest/drafts/` and open [the playable draft](http://localhost:8790/draft?file=drafts/alderford_morzan_audience.md) while the Story Boards server is running. The file also appears in the draft picker.

Choose a starting preset to test **ordinary wait vs. priority**, **first meeting vs. returning from the prologue**, and the **Gilded Scales: Sealed** endorsement. The side panel lets you toggle individual flags. The sample player is Rowan.

```play
let name = Rowan
let known_names = Orlov, Rennick, Ostrand, Halloran, Vantry, Gault, Stenmark
let ending_ignores = asked_morzan, asked_border, asked_contractors, seal_refused, met_morzan, af_mz_office_seen, priority, done

# start
[b]Factor Morzan's Office · Draft controls[/b]

Pick a starting state to preview Orlov's screening, the wait, the guard check, Morzan's three topics, and the promotion to Sealed.

- Stranger (ordinary 40-min wait, never met Morzan, Open rank). -> start_stranger
- Priority caller (15-min wait, met Morzan in prologue, reported Rennick, Letter of Credit). -> start_priority
- Bonded contractor, no district work yet (tests Sealed refusal). -> start_bonded_no_work
- Bonded contractor, Redvein and Whitefold settled (tests Sealed endorsement). -> start_bonded_ready
- Late afternoon caller (tests wait running into the closing bell). -> start_late

# start_stranger
-> hall_floor

# start_priority
set met_morzan
set rennick_reported
set has_letter_of_credit
set priority
-> hall_floor

# start_bonded_no_work
set met_morzan
set rank_bonded
set priority
-> hall_floor

# start_bonded_ready
set met_morzan
set rank_bonded
set redvein_done
set whitefold_done
set scales_50_jobs
set priority
-> hall_floor

# start_late
set late_day
-> hall_floor

# hall_floor
[b]◈ THE FACTOR'S HALL[/b]

The hall is cool and lamp-warm, smelling of cedar, warm wax, and drying ink. Beyond the counter, the rows of pigeonholes and locked drawers remain just out of reach, with the doorkeeper watching the public floor and his partner covering the records door.

? met_morzan: Orlov works through a column at the counter. The office door behind him is shut; the Factor's brass nameplate catches the lamplight beneath it.
? not met_morzan: Orlov works through a column at the counter, spectacles low on his nose. The office door behind him stays closed, with only the occasional scratch of a second quill from the room beyond.

- if priority and met_morzan and not done: Ask Orlov to see Factor Morzan. [~15 min] -> wait_priority
- if priority and not met_morzan and not done: Ask Orlov to see the Factor. [~15 min] -> wait_priority
- if not priority and not done: Ask Orlov to see the Factor. [~40 min] -> wait_ordinary
- Step back out into Alderford. -> hall_exit

# wait_priority
? late_day: You report at the rail and wait on the bench while a barge captain settles a freight dispute. Before the inner door opens, a hand bell rings on the front steps. Orlov slides the iron grille half shut and tells you the Factor's books close at the bell, motioning for you to return in the morning. -> hall_exit

? met_morzan: You step up to the rail and ask Orlov for a word with Factor Morzan.
? not met_morzan: You step up to the rail and ask Orlov for a word with the Factor.

? not af_mz_office_seen and rank_bonded: You set your Contractor's Insignia on the rail. Orlov reads the rank under the balance and taps his slate with the butt of his quill. "Bonded," he says. "That puts you ahead of the carters. Take the bench while he finishes with a timber buyer."
? not af_mz_office_seen and not rank_bonded and has_letter_of_credit: Orlov checks your account in the locked drawer beside his knee and gives a dry nod. "An account holder does not wait behind the toll line. Take the bench while he finishes with a timber buyer."
? not af_mz_office_seen and not rank_bonded and not has_letter_of_credit: Orlov pauses with his pen in the air, then jots you down near the top of his slate. "He'll see you next," he says. "Take the bench while he finishes with a timber buyer."
? af_mz_office_seen: Orlov recognizes you over his spectacles, jots a quick mark near the top of his slate, and nods you toward the bench while the caller inside finishes up.

You wait a quarter of an hour before a man in a plain wool coat comes out of the back room with a tied packet under his arm. Orlov taps the inner door once, announces "${name}" through the gap, and waves you past the counter.

The second Scales guard steps away from the records door as you cross the floor, his pewter-scale badge catching the lamp. He gives you a short, practiced look, then pulls the office door open and stands back by the jamb within earshot of the desk.

- Step into the Factor's office. -> office_enter

# wait_ordinary
? late_day: You report at the rail and take a seat on the bench. Barge captains, carters, and a miller's runner go in ahead of you one by one. Before your turn comes, a hand bell rings on the front steps. Orlov slides the iron grille across the counter and turns callers away until morning. -> hall_exit

You step up to the rail and ask Orlov to see the Factor.

? not af_mz_office_seen: Orlov writes your name at the bottom of his slate without looking up. "Two barge masters and a road carter ahead of you," he says. "Sit on the bench and keep your voice down."
? af_mz_office_seen: Orlov adds you to the foot of his slate without looking up and points toward the bench behind the carters.

The wait stretches past half an hour while callers come and go and a porter carries tied bundles in and out of the records room. At last Orlov raps once on the inner door, calls "${name}" over his shoulder, and lifts the hinged flap at the end of the counter.

The guard stationed by the records door steps forward to meet you, one hand resting near the baton at his belt. He looks you over from head to foot without hurry, then opens the office door and leaves it cracked a finger's width behind you as he takes his post outside.

- Step into the Factor's office. -> office_enter

# office_enter
[b]◈ THE FACTOR'S HALL: THE FACTOR'S OFFICE[/b]

The back office is narrow and warm, lined with shelved account books and rolled river charts. A heavy oak table fills half the room, with a brass call-bell beside the inkstand and an iron strongbox bolted to the floorboards under the window.

? not af_mz_office_seen and not met_morzan: Behind the table sits a broad-girthed man in his mid-fifties with oiled chestnut hair, hooded amber eyes, and a silver-threaded spade-beard over a plum doublet and beaver-fur mantle. A gold signet ring sits on his little finger, and the Scales' balance hangs at his chest. He sets his pen across an open sheet and looks you over as if judging the weight of a crate. "Factor Morzan," he says. "House Morzan of Alderford. Orlov says you asked for my time, ${name}. Spend it cleanly."
? not af_mz_office_seen and met_morzan and rennick_reported: Factor Morzan sits behind the wide table in his plum doublet and beaver-fur mantle, the Scales' balance resting over his chest. He sets his pen across his open sheet and nods once. "${name}," he says, hooded amber eyes steady. "The man who saved me an audit on Rennick's scales. Take the chair. What brings you behind the counter?"
? not af_mz_office_seen and met_morzan and not rennick_reported: Factor Morzan sits behind the wide table in his plum doublet and beaver-fur mantle, the Scales' balance resting over his chest. He sets his pen down and gestures to the plain wooden chair opposite. "${name}," he says. "Take a seat. What business brings you to my desk?"
? af_mz_office_seen: Factor Morzan sets his pen across his freight sheet, looks up from the column, and waves you toward the plain wooden chair opposite.

set met_morzan
set af_mz_office_seen
set priority
-> office_menu

# office_menu
- if not asked_morzan: "How did you end up in Alderford's chair?" -> ask_morzan
- if not asked_border: "You sit right between the Vale and Stenmark. Does that get uncomfortable?" -> ask_border
- if not asked_contractors: "Why does a Factor bother with outside contractors?" -> ask_contractors
- if rank_bonded and not hall_scales_sealed and not seal_refused and not redvein_done and not whitefold_done: "I'm Bonded with the Gilded Scales. Will you endorse me for Sealed?" -> ask_sealed_refused
- if rank_bonded and not hall_scales_sealed and (redvein_done or whitefold_done): "I'm Bonded with the Gilded Scales. Will you endorse me for Sealed?" -> ask_sealed_granted
- if asked_morzan and asked_border and asked_contractors and (not rank_bonded or hall_scales_sealed or (seal_refused and not redvein_done and not whitefold_done)): Leave Morzan to his freight sheets. -> office_done
- if not asked_morzan or not asked_border or not asked_contractors or (rank_bonded and not hall_scales_sealed and (not seal_refused or redvein_done or whitefold_done)): Thank him and step back out to the public floor. -> office_leave

# office_done
set done
Morzan draws his next freight sheet across the blotter and picks up his pen. You rise and step back out past the guard to the public floor.

-> hall_floor

# ask_morzan
set asked_morzan
"How did you end up in Alderford's chair?" you ask.

Morzan leans back a fraction, folding his hands over his doublet with a dry smile. "By being born a Morzan instead of an Ostrand, and knowing how to read a river bond before I could shave."

He taps the gold signet on his little finger against the wood. "My grandfather split off as a cadet branch of House Ostrand two generations back. They are one of the three Charter Houses, with Halloran and Vantry. The First Chair passes among those three each year. My house is one of the nine Lesser Council Houses that govern alongside them."

His hooded eyes stay steady on yours. "When my father passed and Alderford's seat fell open, the full Council appointed me because I'd already been shadowing my old man since I could walk and knew how things ran in Alderford. We typically frown upon passing offices from father to son, but competence and Ostrand's name opened the door, ${name}, nothing more. If my books turn sour, the Council can hand this desk to someone else under a vote of no confidence."

-> office_menu

# ask_border
set asked_border
"You sit right between the Vale and Stenmark," you say. "Does that ever get uncomfortable?"

A quiet, amused breath leaves Morzan's nose. "Uncomfortable is what pays for the fur on my shoulders. House Gault needs Stenmark iron, and Stenmark needs Western Vale grain. Thirty years of border pride keep either side from buying straight from the other, so both of them buy through the Gilded Scales instead."

He gestures toward the narrow window above the customs slip. "I have spent fifteen years at this desk watching lords sharpen swords while I weigh their freight. Let them glare across the Grey all they like. As long as the grain barges and iron wagons pass under my roof, everyone in this Hall eats well."

-> office_menu

# ask_contractors
set asked_contractors
"Why does a Factor bother with outside contractors?" you ask.

"Simple arithmetic," Morzan says, resting his elbows on the table. "I have seen customs districts bleed silver trying to keep private soldiers on payroll through quiet winters. Men with nothing to hit drink your wine and start fights in your own taverns."

He nods once toward the door behind you. "The Scales keep enough guards to watch the doors and the strongbox. Everything else goes to chartered companies or people carrying an Insignia. You price a job, you pay when it is finished, and nobody sits on my books through midwinter."

? rennick_reported: A dry crease shows beside his mouth. "Besides, an outsider with sharp eyes saved me an audit on Rennick's weights once. A house man would have looked the other way and billed me for his silence."

-> office_menu

# ask_sealed_refused
set seal_refused
"I'm Bonded with the Gilded Scales," you say, setting your Contractor's Insignia on the blotter. "Will you back me for Sealed?"

Morzan turns the Insignia over with one thick finger and slides it back across the wood. "Bonded means you finish postings, ${name}. Sealed means my signature sits on your Insignia, and I do not vouch for people I only know from a column of board jobs. My district runs through Redvein and Whitefold as well as this town. Do real work for me, or for one of Alderford's villages so their council sends word of you to my desk, and ask me again."

-> office_menu

# ask_sealed_granted
set hall_scales_sealed
"I'm Bonded with the Gilded Scales," you say, setting your Contractor's Insignia down. "Will you back me for Sealed?"

Morzan turns it over. "Bonded, and my district's books are cleaner for your work."

He presses a gold-and-black signet ring against your Contractor's Insignia, and a soft, reverberating chime rings off the brass.

? scales_50_jobs: A new word settles beneath the balance: Sealed. Morzan slides the Insignia back across the desk with a short nod. "You already have the work on the roll, so the rank stands today. Do not make me regret the mark." [b][🏷️ The Gilded Scales: Sealed][/b]
? not scales_50_jobs: "That puts my signature on your Insignia," Morzan says, sliding it back across the desk. "You still need the full run of Scales work to carry the rank. Finish your count, and Sealed is yours." [b][🏷️ The Gilded Scales: Factor Morzan has endorsed you for Sealed][/b]

-> office_menu

# office_leave
You thank the Factor and rise from the chair.

Morzan inclines his head once and reaches for his pen. You step back out past the guard at the jamb and return to the public floor.

-> hall_floor

# hall_exit
You step back out through the iron-bound doors into Alderford's customs yard.

? hall_scales_sealed and scales_50_jobs: [b][Outcome: Promoted to Gilded Scales: Sealed][/b]
? hall_scales_sealed and not scales_50_jobs: [b][Outcome: Endorsed by Factor Morzan for Sealed][/b]
? not hall_scales_sealed: [b][Outcome: Left the Factor's Hall][/b]
```
