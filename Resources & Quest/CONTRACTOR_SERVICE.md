# Contractor's Insignia

Open Pack → Documents → Contractor's Insignia → View service record. The directory lists registered authorities. Search by authority, rank or region. Each entry separates job board work, bounty board hand-ins, and named commissions. The list sorts recent work by campaign day, breaking ties by name.

## Using service in a scene

For *Six Miles East*, test the following before the Esthorpe arrival roll or any hint. Write the result into a declared scene variable. Keep earlier visits out of the roll counter.

    *script stats.eth_sme_qualified = window.Insignia.serviceCount(stats, "gault", "bounties") >= 3;

This is a planned example. Declare eth_sme_qualified when implementing the quest. A missing disc or registration returns zero. The check counts paid hand-ins anywhere for House Gault. Ask for "live" if a future assignment specifically requires experience bringing prisoners back alive. Have the character examine the disc or establish another source before referring to the record.

- Group queries use jobs, bounties or commissions. Each delivery counts once in jobs. The rank ladder uses hall_jobs_* and awards one credit per five deliveries. Existing promotion requirements and quest progression apply.
- Job keys are courier, escort, haul, perform, pests, survey, cart, hazard, stray, supply, watch and writ. A road hazard belongs to jobs.
- Bounty keys are live, dead and beast. A capture or kill alone earns nothing until the authority pays. Boards and jails share bb_hand_do.
- Named commission keys and titles live in SERVICE in web/mygame/inventory-data.js. Only credited work appears. Earlier credits remain unclassified when a save lacks a breakdown. Never infer a live capture from rank.
- Private events use Insignia.incidentCount(stats, id, event). Current events are job_expired, bounty_expired, missed_departure, escaped, released, bounty_bribe and writ_bribe. These count individual incidents, including escapes followed by recapture. They do not change rank or appear on the brass disc. An NPC needs independent evidence to know about one.

## Adding work

1. Add a new authority to REGISTRATIONS with its region, ladder, registration rules and promotion requirement text. Declare its counters and flags in startup_parts/23. The directory reads the registry.
2. Add each new job key and display name to one SERVICE group. Keep keys stable and unique. Use the authority stored at signing, even when another town pays.
3. Call window.Insignia.credit(stats, stats.contract_gov, "kind") once inside the existing completion guard. Replace the example arguments with real values. For couriers call courierDelivered alone. For bounties use bountyPaid before the slot's beast and alive flags are discarded. Never count a sign-up, a journal update or a repeated page view.
4. Run node tools/build_startup.js after editing startup parts, then node tools/check_insignia.js. Exercise the actual turn-in using node tools/scripted_play.js with a fixture, --json, refresh enabled and hall_service and hall_incidents watched. Verify the issuing authority, category and rank credit delta.
