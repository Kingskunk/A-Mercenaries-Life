# Contractor's Insignia

Open Pack → Documents → Contractor's Insignia → View service record. The directory lists registered authorities. Search by authority, rank or region. Each entry separates job board work, bounty board hand-ins, and named commissions. The list sorts recent work by campaign day, breaking ties by name.

## Using service in a scene

For *Six Miles East*, test the following before the Esthorpe arrival roll or any hint. Write the result into a declared scene variable. Keep earlier visits out of the roll counter.

    *script stats.eth_sme_qualified = window.Insignia.serviceCount(stats, "gault", "bounties") >= 3;

A missing disc or registration returns zero. The check counts paid hand-ins anywhere for House Gault. Ask for "live" if a future assignment specifically requires experience bringing prisoners back alive. Have the character examine the disc or establish another source before referring to the record.

- Group queries use jobs, bounties or commissions. Each delivery counts once in jobs. The rank ladder uses hall_jobs_* and awards one credit per five deliveries. Existing promotion requirements and quest progression apply.
- Job keys are courier, escort, haul, perform, pests, survey, cart, hazard, stray, supply, watch and writ. A road hazard belongs to jobs.
- Bounty keys are live, dead and beast. A capture or kill alone earns nothing until the authority pays. Boards and jails share bb_hand_do.
- Named commission keys and titles live in SERVICE in web/mygame/inventory-data.js. Only credited work appears. Earlier credits remain unclassified when a save lacks a breakdown. Never infer a live capture from rank.
- Private events use Insignia.incidentCount(stats, id, event). Current events are job_expired, bounty_expired, missed_departure, escaped, released, bounty_bribe and writ_bribe. These count individual incidents, including escapes followed by recapture. They do not change rank or appear on the brass disc. An NPC needs independent evidence to know about one.

## Completion audit

The authority comes from the contract at signing. Each row lists the scene or label that owns the final state change. Settlement menus, the journal, map shortcuts and the posting hub lead to these handlers. A board notice advertising a sale, fair or event carries no service credit.

| Work | Completion | Counting rule |
| --- | --- | --- |
| Courier | hall_courier / cr_deliver | Three parcel slots carry separate issuers. Record each delivery and register a Scales bearer on the first delivery. Five deliveries to the same authority earn one rank credit. |
| Caravan | hall_escort / es_pay | Use the departure authority, including journeys across a border. Reaching the destination closes the signed job even when losses reduce pay to zero. A traveller hired without credentials can present the record only after registration. |
| Pests and performances | hall_pests / rj_pest_pay and hall_perform / rj_perf_pay | Port Valen uses Scales. Other hosts use the authority saved at signing. The active stage closes once. |
| Hauling and night watch | hall_haul / rj_haul_pay and hall_watch / rj_watch_pay | Port Valen only. A completed shift counts once even if the bonus is zero. |
| Roadside assistance | hall_road / rd_cart_pay | The driver pays at the cart. A failed roll can still lead to a completed repair. |
| Surveys and road hazards | hall_road / rd_turnin | The origin pays for the report or proof. Neither counts as a fort bounty. |
| Supply, writ and stray | su_deliver, wr_turnin and st_turnin | Count at payment. Recovering an animal or serving papers alone earns no credit. |
| Regional bounties | forts/bounty_board / bb_hand_do | All three hunt slots, board paymasters and jail desks share one payout. Classify beasts before live or dead outlaws. Paid notices and notices surrendered for a bribe stay closed for their entire posting. A prisoner escaping can be recaptured. |

Port Valen’s posting frames, the settlement boards and the wagon yards can each be visited without going through the posting hub first. Resolve expired work before overwriting a slot. The term includes its final day. Walking away from a job that stays active is a retry, with no credit or permanent failure. A missed departure clears the contract once. An escort already on the road can continue past the muster date.

### Named commissions

- The Scales credit Word of Aldis Pellam, Sparks in the Holt, The Singing Tunnel and The Weight of the Road. Follow their existing report and payment guards. The later report to Mara can credit an outstanding job once.
- House Gault credits The Wolves of Langston, One Door Too Many, The Sour Casks, The Mare on the Down and The Bell in the Beans. Preserve each scene’s registration and reward checks. For example, a false report accepted by Margot closes her commission. A rejected account earns nothing. Named quest flags own the truth of these endings.
- The public display lists completed titles only. A commission’s existence, culprit, outcome or reward must never be revealed through an empty entry.

### Regression checks

Run from the project root.

- `node tools/check_insignia.js` checks ladder and sponsor rules, privacy, faction isolation and scene credit calls.
- `node tools/test_contractor_service.js` runs payout and refusal cases through the game engine, checks refresh replays, and exercises the current game’s cookie serialization and restoreGame path. This suite includes direct starts at payout labels as well as routes through village, town and fort menus.
- `node tools/check_escort_lines.js` compares caravan routes with reviewed text and state snapshots.
- `node tools/test_contractor_ui.js` opens the inventory in an isolated Chrome profile with 60 additional test registrations. Set CHROME_PATH if needed. Test data never enters game saves.

## Adding work

1. Add a new authority to REGISTRATIONS with its region, ladder, registration rules and promotion requirement text. Declare its counters and flags in startup_parts/23. The directory reads the registry.
2. Add each new job key and display name to one SERVICE group. Keep keys stable and unique. Use the authority stored at signing, even when another town pays.
3. Call window.Insignia.credit(stats, stats.contract_gov, "kind") once inside the existing completion guard. Replace the example arguments with real values. For couriers call courierDelivered alone. For bounties use bountyPaid before the slot's beast and alive flags are discarded. Never count a sign-up, a journal update or a repeated page view.
4. Run node tools/build_startup.js after editing startup parts, then node tools/check_insignia.js. Exercise the actual turn-in using node tools/scripted_play.js with a fixture, --json, refresh enabled and hall_service and hall_incidents watched. Verify the issuing authority, category and rank credit delta.
