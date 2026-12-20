# The Nobility of the Western Vale - Regional Feudal Structure Plan

## Status

Planning document only. Nothing below is implemented canon until it is approved and added to the game (lorebook-data.js, overworld-data.js, scene files). Do not take or implement any information from this file unless strictly permitted to do so. Anything here can change at will, including after implementation begins elsewhere.

This file is the structural companion to `WESTERN_VALE_VILLAGES_PLAN.md`. That file covers Langston and its three villages in detail; this file covers everything else in House Gault's holdings, and how all of it fits into one feudal ladder.

## The Political Triangle & The Broken Promise

Canonical in `web/mygame/lorebook-data.js` (`house_gault`, `iron_bailiffs`, `stenmark`, `gilded_scales`, `grey_rising`; layered in 2026-12-13). See those entries for the Gault-Karr-Scales trade triangle, the Iron Gap border dispute, and Count Renald Gault's unratified promise to House Karr.

- **Writer-side character note (not in the public Lorebook):** Gault's court quietly knows Renald's promise was shorted, and Countess Avelina privately carries some of her father's unrepaid word. That colors her preference for leverage over war: pressing Karr costs her nothing she admits to regretting, but she has never found the stomach to press it all the way.

### Noble Blood and Magic (decided 2026-12-03, written into `lorebook-data.js`)

- **Every noble house in Caldren carries magic in its blood.** The Meridian Empire lasted long enough for imperial blood to marry down into lesser lines, again and again. Those lines split off and founded the lords, houses and ruling families of every territory. Magic runs in noble households as a matter of course. It is part of what makes a house noble.
- **The Voice was something else.** The First Dynasty's Voice was not a stronger form of ordinary spellcasting. It drew on an entirely separate pool of power that no ordinary caster, noble or common, can reach. Noble magic is ordinary magic that runs in the blood; the Voice was never handed down that way, and it died with the First Dynasty.
- **Commoners can still learn magic.** The blood makes it a birthright for nobles, not a monopoly, so a common-born player wizard still fits.
- **Meridian's own nobility are the proudest about it.** They treat others as lesser because, to their minds, their blood literally sets them apart.
- **One Empire, many ages, now gone.** The Ancient Empire, the Old Empire and the final imperial age were all the same Empire in different phases, like a single church across centuries: doctrine changed with the times, some things never did. No empire exists today; it fell and dissolved in the Broken Crown War, thirty years ago.

## The Northwest Corner: Azure Lake and Its Forest (added 2026-11-13, overworld map changes)

The drawn map has grown since the last terrain pass: a lake and a forest now exist in Dunmow's own corner of the Vale, and a village and a road junction swapped places. Retconning the affected text here rather than letting it drift out of sync with `overworld-data.js`/`overworld-art.js`.

- **Dunmow is a lakeside city.** Azure Lake sits right against Dunmow's own position on the map, close enough that "walled city among open grassland" is no longer the whole picture. Still the grassland-grain-and-linen capital it already is — now with a lake at its gate too, and a minor fishing trade alongside the linen looms. Carried into `lorebook-data.js`'s `house_gault` entry and `overworld-data.js`'s `dm` prose.
- **The forest only actually touches two villages: Oatcroft and Caldby.** (Correction: a first pass read this off the drawn feature's bounding box, which overstates a forest's real footprint whenever it isn't a neat rectangle — Harwick, despite sitting near that box, isn't actually forest-adjacent.) Oatcroft and Caldby are now minor makers of timber, charcoal, raw hide and furs, the same ambient forest-edge bundle `overworld-data.js` already gives Langston — plus a minor animal-meat trade (boar meat), since a real forest edge means real game. Oatcroft, sitting closest to the lake as well as the wood, also picks up a minor fish trade. Implemented in `tools/gear_catalog.json` (`cb`/`oc` added as minor makers of `longshade_timber`, `charcoal`, `raw_hide`, `furs`, `boar_meat`; `oc` and `dm` added as minor makers of `fish`).
- **Reedmere's reeds are the lake's own shallows.** Reedmere's existing flavor text ("a damp meadow where reeds grow thick along slow water") already sits right at Azure Lake's edge on the map — read that "slow water" as the lake's own marshy northeast inlet, not a separate, unnamed body of water. A happy accident, not a contradiction, but worth saying so rather than leaving two disconnected "there's water here" facts side by side.
- **This doesn't touch the downs/frontier-castle corridor.** The "the Western Vale is level grassland" correction from 2026-11-12 (see Carrowmark/Dennholt below) was and remains specifically about the Carrowmark-Dennholt road east of this cluster — real mountain ground only starts right at those two castles. The lake and forest sit in a different corner of the same territory, around Dunmow, not along that road.

**Oxworth and Fold Crossing swapped tiles.** The droving village and the road junction that used to share this cluster traded places on the map: Oxworth now sits where Fold Crossing used to be, and vice versa.

- **Oxworth is no longer "on the road to Dunmow"** — it now sits directly beside Hartwell itself (a 6-mile road, the shortest either tile has) and the downs/Esthorpe corridor instead. Its peerage entry below is corrected to match.
- **Fold Crossing** now occupies Oxworth's old spot, between Dunmow, Millstow, Reedmere and Verdant Way — a crossing on open grassland, named for sheepfolds rather than anything to do with the downs.
- Oxworth's economic role (cattle/hide/fat byproducts, part of Hartwell's cluster) is unchanged; only its road neighbor is.

## Arms and garrison dress (settled 2026-12-19)

| House | Field | Charge |
| --- | --- | --- |
| Gault | Deep blue | Golden horse |
| Reyner | Crimson | Silver hawk |
| Falwick | Forest green | Gold stag |
| Ferrand | Ivory | Green olive tree with three branches beneath a green bar |
| Hollis | Ash-grey | Black heron |
| Thorne | Black | White thorn branch |
| Veyre | Purple | Gold cluster of grapes |
| Rourke | Ochre | Black boar |
| Ashdown | Rust red | White tower |
| Penn | Dark teal | Three silver keys |

The Countess holds Dennholt and Carrowmark directly. Both garrisons wear Gault blue and gold, including gate officers and escort riders. The castellan's arms appear on a personal pennant and on household retainers. Harwick Castle serves Reyner under Lord Penn. Hartwell Keep serves Falwick. Gault banners at civic Contract Boards mark the Countess's authority. A service clasp can carry the house emblem in plain brass.

Western Vale command runs from Countess to viscount or Crown castellan, then castellan or knight-captain, knight-sergeant or sergeant, and men-at-arms, escort riders, warders and guards. Reserve corporal in Vale scenes for the old Meridian legions.

## The Three-Tier Ladder

| Tier | Title | Holds | Answers to |
|---|---|---|---|
| 1 | **Countess** (apex) | The city of Dunmow directly; the Vale as a whole | Nobody in the Vale (an imperial patent nobody has renewed, same as Karr's) |
| 2 | **Viscount / Viscountess** (middle nobility) | One town and its surrounding villages | The Countess |
| 3 | **Lord / Lady** (minor nobility) | A single castle, or a landed estate inside someone else's jurisdiction | A Viscount, or directly the Countess (for marcher castellans — see below) |

**"Lord/Lady" is not a new coinage** — it's already in play. `WESTERN_VALE_VILLAGES_PLAN.md` has **Lady Maelin Veyre** of House Veyre holding a vineyard estate in Barolo: landed nobility with no public jurisdiction, sworn to Gault, living inside Langston's directly-administered demesne. That's the template for minor nobility done right, and it sets the precedent that a Lord/Lady can hold land without governing the settlement it sits in. The Durnells (merchant wealth) and Avenels (local gentry) are explicitly **not** nobility, and stay that way.

**Why not call tier 3 "Baron/Baroness":** Baron Aldous Karr already uses "Baron" as the *sovereign* title of an entire independent barony. Reusing it one tier down inside Gault's own hierarchy would read as though Gault's minor nobles were Karr's peers. "Lord/Lady" avoids the collision and costs nothing, since it's already established usage.

## Langston Stays Exactly As Planned

Langston is **not** enfeoffed to anyone. It's House Gault's **direct demesne**: an appointed Mayor (Anathram) answers straight to the Countess, same as `WESTERN_VALE_VILLAGES_PLAN.md` already has it (Countess at Dunmow -> Mayor of Langston -> village heads). Its three villages (Barolo, Broadmead, Fallowmere) don't change. This is the real-world "crown land vs. enfeoffed land" split: some of a sovereign's territory is administered directly, the rest is granted out to vassals. No retcon needed here at all.

## The Rest of the Vale: Two Viscounties

To reach "3 towns, 10-14 villages, 4 castles" without touching Langston, the remaining 2 towns become the seats of 2 new Viscount/Viscountess houses (middle nobility):

- **Viscounty A** — a new town (placeholder name TBD), holding 3 villages and 1 castle.
- **Viscounty B** — a new town (placeholder name TBD), holding 3 villages and 1 castle.

Dunmow itself also holds **2 villages directly** as the Countess's own demesne land around the city, the same direct-rule pattern Langston uses rather than enfeoffing every acre.

That's 3 (Langston) + 3 + 3 (the viscounties) + 2 (Dunmow's own) = 11 villages total, inside your 10-14 target with room to add a couple more later if the Vale feels sparse.

Each viscounty's castle is held by its own **Lord/Lady castellan**, sworn to that Viscount rather than straight to the Countess — the normal feudal chain (Countess -> Viscount -> Lord).

## The Frontier Castles: Carrowmark and Dennholt

These two are already on the map, north of Broadmead, guarding the downs road toward the mountains (terrain corrected 2026-11-12: the Western Vale is level grassland, so the road stays on open down and only turns to real mountain ground right at the two castles). Proposal: these two are **not** part of either viscounty. They're **marcher castles**, their Lords sworn **directly to the Countess**, because:

- They sit above Langston's demesne, which has no noble overlord (a mayor can't be a feudal suzerain to a landed Lord).
- Marcher wardens answering straight to the sovereign is the standard pattern for border fortresses in a feudal setup — it keeps frontier defense out of any single vassal's hands, which matters more given the live skirmish risk with Stenmark.

That gives 4 castles total: Carrowmark + Dennholt (Crown marcher wardens) + 1 each for Viscounty A and B.

### Geography Settles It: Carrowmark Is Iron Gap's Gault-Side Fortress (confirmed from the user's regional map, 2026-11-12)

The user's territory map shows Gault's land, Karr's land, the Valen Reach and the Great Sedge as four shaded regions, with a single narrow mountain valley between Gault and Karr — and Carrowmark sits squarely at its mouth. That valley is the Vale's own **Iron Gap**, already named in `lorebook-data.js` (`western_vale`: "Iron Gap climbs north into the Crags and [Karr]'s tolls"; `iron_bailiffs`: Karr's guards man "Iron Gap on the west"). Rather than invent a second, redundant pass, **Carrowmark is the Gault-side counterpart fortress to Karr's own toll-post deeper in Stenmark** — two rival watch-forts facing each other across the one crossing both economies actually depend on. This also slots neatly into the Coldspine's existing description ("in the west the range bends away to the north, past Langston, into country no road reaches") — our downs road is the first road to ever reach that stretch.

**This changes what Carrowmark's castellan actually is.** Lord Corin Ashdown doesn't just guard *a* border post — he sits on the single legal channel for the Gault-Karr iron/grain trade and the most likely flashpoint for any real escalation of the thirty-year frozen conflict. Dennholt, by contrast, faces a remote, lesser stretch of highland with no real route through it — rough ground a smuggler or a shepherd might use, not an army or a loaded wagon train. **The two castles are not peers in practice, even though both are "a Lord sworn to the Crown."**

That asymmetry is deliberately left as a rank mismatch rather than fixed by promoting Ashdown: Avelina keeps his title exactly as modest as Hollis's at Dennholt, on purpose. A Lord who commands the Vale's entire lever against Stenmark would be dangerous with a Viscount's formal independence — better that his outsized importance stays a fact everyone at court quietly knows rather than a rank anyone can point to. It also sharpens his hawkishness: letting a skirmish run long at Carrowmark isn't a border lord's temper, it's a man who controls the chokepoint making his own foreign policy, which is exactly the kind of thing a Countess thirty years into managing her father's broken promise has to watch most carefully.

## Settlement Count Check

| Type | Count | Who |
|---|---|---|
| City | 1 | Dunmow (Countess, direct) |
| Town | 3 | Langston (direct) + Viscounty A seat + Viscounty B seat |
| Village | 11 | 3 under Langston (existing) + 2 under Dunmow (direct) + 3 under Viscounty A + 3 under Viscounty B |
| Castle | 4 | Carrowmark + Dennholt (Crown marcher) + 1 per viscounty |

Matches your 1/3/10-14/4 target.

## The Peerage (draft, this session)

All placeholder, all open to change — the point of this pass is to get names and relationships on the page so the messiness has somewhere to live.

### The Countess's Own Demesne

**Countess Avelina Gault**, Dunmow (city). Her two direct villages: **Reedmere** and **Oatcroft**.

### Viscounty of Harwick — House Reyner (the martial, border-facing viscounty)

**Viscount Baldric Reyner**, hard and soldierly, proud of three generations of Reyner border service. His private grievance: Carrowmark and Dennholt sit on his doorstep, garrisoned largely by men his own levies raised, and yet answer straight to Dunmow over his head. He isn't disloyal, but he resents being treated as a recruiting ground rather than a commander.

**Viscountess Isabel Reyner**, born **Isabel Veyre** — Lady Maelin Veyre's daughter and Lucan Veyre's sister, out of `WESTERN_VALE_VILLAGES_PLAN.md`'s Barolo cast. This is exactly the "useful marriage" Lucan has been pushing his mother toward: it ties the old, coin-poor nobility of House Veyre to a real viscounty. Maelin is privately proud and privately uneasy — her daughter married well, but married north and hard, away from Barolo's vines.

Their heir, **Garreth Reyner**, is unmarried and a live piece on the board (see below).

Harwick's own castellan: **Lord Aldric Penn** of Harwick Castle, Baldric's cousin and most loyal bannerman — and the man who feels the levy-poaching problem worst of all, since it's literally his garrison the Crown castles draw from.

**Harwick's three villages:**

- **Caldby** — hill-farming and wool, feeds Harwick's garrisons with mutton and conscripts. Plain tenants, no resident nobility; the Broadmead model. Its friction is grazing rights on the high pasture versus the levy's demand for carts and mules every muster season.
- **Esthorpe** — a smaller hamlet on open grassland, Dennholt's rear village (one road, about 7 miles, behind the frontier castle rather than on the border itself), with a real tradition of supplying archers and scouts to House Reyner. A point of local pride rather than resentment; Esthorpe men have fought under the Reyner banner for generations and expect to be asked by name, not conscripted like strangers.
  - **The Oxworth road.** The three-mile stone beside the Old Shearing Barn stands halfway along the six-mile road east from Esthorpe to Oxworth. Reyner’s silver hawk faces Esthorpe and Falwick’s gold stag faces Oxworth. The stone marks the boundary between the viscounties. Dennholt and Hartwell Keep use the barn for prisoner handoffs. The ride from Dennholt through Esthorpe is ten miles, and the road from the Keep through Oxworth is nine.
- **Addercombe** — Addercombe sits in a narrow fold below Thorne Hall, where the lane bends around a walled muster yard. Cottages crowd the lower road, with apple trees and straw beehives on the slope behind them. Iron rings for the levy carts still line the yard wall, and the old storehouse opens straight onto the cobbles. When Reyner calls the muster, recruits come through to be counted and fitted out. Once they’ve marched, the yard goes back to drying apples and mending harness.

House Thorne still holds the village for House Reyner. Its knight sends a handful of household men-at-arms in place of coin, as his father did before him. An old suit of armour and a faded banner hang in the hall. Below it, a retired quartermaster buys back surplus kit, patches what can still be worn, and sells it from the old levy store.

#### Addercombe: House Thorne and the Reeve (settled 2026-12-03)

**How Thorne holds Addercombe.** Addercombe is a true manor: a fief House Thorne holds from House Reyner by knight-service. That is why the knight sends household men-at-arms rather than coin: personal service is the old form of the duty, and paying coin instead would admit the house can no longer field it. Holding the manor gives Thorne the manor court over Addercombe's tenants (rents, labour, field boundaries, petty disputes), held in Thorne Hall. Serious crime goes up to the Viscount's court at Harwick. The family lives at Thorne Hall, as a knight with a single manor would.

This is what sets Thorne apart from the other two minor houses. Veyre (Barolo) and Ferrand (Palmcote) own estates with no court, and each village is run by a village head who answers to the overlord. Thorne actually governs.

**Why Addercombe has a reeve.** Because Addercombe is a manor, its village head is the **reeve**: a tenant chosen by the village and confirmed by the knight, the link between the Hall and the cottages. Addercombe is the only village in the Vale that uses the word. Elsewhere it is "village head".

**The people:**

- **Sir Gervase Thorne**, the knight, in his fifties. Proud, formal and short of money. He keeps up the old service because it is all the house has left, and he probably could not pay the coin anyway.
- **Sir Roland Thorne** (dead), Gervase's father. He won the house's name in the Grey Rising thirty years ago. The armour and faded banner in the hall are his.
- **Marion Cole**, the reeve. From tenant stock, practical, chosen by the village and confirmed by Gervase.
- **Bennet Cole**, Marion's son, one of Thorne's household men-at-arms. A candidate for the "broad-shouldered bowman from Addercombe" who can be the rival in Esthorpe's archery tourney (`archery_lodge.txt`, `eth_tourney_rival_origin`), if that is ever tied to a named person.

**The relationship.** Gervase rules and Marion runs the village. They need each other and neither fully trusts the other. Every muster season, the service Thorne owes Reyner takes Addercombe's young men out of the harvest, and the village feeds and beds the recruits passing through the muster yard. Thorne pays its debt to Reyner, and Addercombe bears the cost. Marion keeps a quiet tally of what the levy takes. She raises it at the Hall's court rather than going over the knight's head to Harwick: she is loyal to the village first and the house second. There is no villain, only the cost of an old house's pride falling on its tenants. With her own son in Thorne's colours, the cost is personal for her.

It contrasts with Esthorpe next door. Esthorpe men serve Reyner by name and are proud of it. Addercombe men serve because Thorne owes it.

**The household (settled 2026-12-03):**

- **House Thorne is a line of spell-trained knights**, the Vale's equivalent of Eldritch Knights, with sword and spellwork taught together at Thorne Hall. Sir Roland's banner was won with both. (See Noble Blood and Magic, above.) Lore only for now: the combat engine has no Eldritch Knight subclass yet, so one must be built before any Thorne fights beside or against the player.
- **Elinor Thorne**, the heir, about twenty, a spellblade. Gervase's only surviving child; there are no sons, and not for lack of trying. She trains with the household men, and Bennet Cole is her usual sparring partner: she and the reeve's son grew up trading blows in the muster yard. Direct, and better with the household than her father is; the village respects her in a way it never quite respects him. A female heir is unremarkable in the Vale (Countess Avelina, Lady Hollis and Lady Maelin all hold in their own right). What she carries is being the last of the line.
- **Lady Cecily Thorne**, Gervase's wife. Children lost young, Elinor the only one who lived. A quiet grief, shown in small details, never played for drama.
- **Gervase dislikes merchants.** He will not sell or pledge Thorne land to merchant buyers, which is part of why the house stays poor: he would rather be short than owe a counting house. It fits Harwick's existing contempt for Hartwell's trade money; he would sneer at the Ferrands as a ledger with a coat of arms. The retired quartermaster at the levy store is the one man he lets handle the house's money, because he is an old soldier, not a merchant.
- **Gervase and Viscount Baldric Reyner are lifelong friends.** They squired together and fought in the Grey Rising under their fathers. Gervase shares Baldric's grievance that the Crown castles draw on Harwick's men over the Viscount's head, and says it more openly than Baldric can. Sending men rather than coin is partly duty and partly friendship: he will not send Baldric money when Baldric needs soldiers.

**The levy store, the books, and the pressure (settled 2026-12-03):**

- **Rafe Sutton, the retired quartermaster.** Late fifties, former baggage and kit master under Sir Roland in the Grey Rising, now running the old levy store off the muster yard (buying back surplus kit, patching leather and mail, selling usable gear). Because he is an old soldier rather than a merchant, he is the one man Gervase lets touch Thorne Hall's accounts and sell its surplus apples, honey, and old gear. Rafe quietly acts as go-between for Gervase and Marion Cole, offsetting what the Hall owes the village against tenant dues so neither side loses face in open court. He is the only person who sees both sides of the books—and knows how close Thorne Hall is to running dry before winter.
- **How the reeve is chosen in practice.** Once a year, at the autumn manor court after the apple harvest, the village householders gather in the muster yard and put forward a name by show of hands. The knight confirms the choice. By custom he does not refuse, though he holds the right to, and both sides know it. Marion Cole is in her sixth year: if she pushes Gervase too hard, he can decline to confirm her next autumn; if she bends too far to the Hall, the cottages will name someone else.
- **Whose banner hangs in Thorne Hall.** The faded banner beside Sir Roland's armour is a torn imperial cohort standard taken in the battle that broke Emperor Cassivar's field army (398 IR). Gervase treats it as the house's great trophy. Older villagers remember what the Hall leaves out: three Addercombe tenants died holding the wagon line so Roland could cut the standard-bearer down, and their names are nowhere on the wall.
- **The man who did not come back (Toby Barker).** One of Thorne's six household men-at-arms (alongside Bennet Cole and four others). Sent up on Harwick's last levy rotation, Toby was pulled into Lord Corin Ashdown's garrison at Carrowmark and killed in a border skirmish with Karr's men that ran longer than it should have. Ashdown sent back Toby's belt-knife and a three-line note—no body, and no silver for his widowed mother on the lower lane. It sharpens Gervase's anger at the Crown castles poaching Harwick men, sits at the top of Marion's muster-cost count, and hangs over Bennet Cole whenever the muster is called.
- **The money squeeze.** Thorne Hall lives on orchard rents, honey, and tenant dues while paying to arm, feed, and train six household men-at-arms (plus the ink and reagents for Thorne spellwork). Because Gervase will not borrow from Hartwell or Port Valen counting houses or sell orchard land to merchant buyers, the estate is wearing thin: patched slates, twice-mended tack, no remounts bought in four years. Baldric once offered a quiet loan and Gervase refused out of pride, unwilling to turn his oldest friend into a creditor. A polite letter from a Hartwell buyer offering to lease the upper orchard slope went straight into Gervase's hearth—leaving Rafe Sutton trying to cover winter grain and mail-rings before the Hall has to choose between merchant coin and cutting its household men.

### Viscounty of Hartwell — House Falwick (the mercantile, Dunmow-adjacent viscounty)

**Viscountess Odile Falwick**, shrewd and commercially minded, resents that Langston gets to be the Vale's one recognized market hub (full Contract Board, the regional trade panel) despite Hartwell producing comparable wealth. A legitimate grievance, not spite — her viscounty is doing the work and Langston gets the name for it.

Her consort, **Milo Falwick**, is a cousin of **Master Cellan Durnell** of Barolo. That's a real, standing tie between Hartwell and merchant money: it's part of why Falwick runs its viscounty like a counting house, and it's a quiet sore point with older nobility like the Veyres, who consider Falwick's wealth a little too recently laundered through trade to be entirely respectable. It's also Cellan Durnell's best current argument for his own house's recognition — "the Falwicks already married in; why not acknowledge what's already true."

Their heir, **Wren Falwick**, is as shrewd as her mother and the other live piece on the board.

**Walled castle town (retconned 2026-11-28):** Rather than maintaining a separate castle tile (*Rourkethwaite*), **Hartwell itself is a walled castle town**, with **Hartwell Keep** (a compact stone keep flying House Falwick's banner) rising inside the upper town wall above the market streets and olive press-houses. House Falwick governs the viscounty directly from Hartwell Keep.

**Hartwell's three villages:**

- **Millstow** — grain, wind-milling, and lakeside fishing on the southeastern shore of Azure Lake: plain tenants under Hartwell, cottages along the water beneath two wind-driven mills on the rise, no resident nobility.
- **Oxworth** — cattle and trade stock, a droving village hard against Hartwell's own gate and the downs road beyond it. Plain tenants; its friction is droving rights of way across other men's fields during the autumn drive.
- **Palmcote** — the estate of **House Ferrand**, a minor house sworn under the Viscountess's own House Falwick. The family lives in Hartwell, as noble families do, not in the village: an **estate steward** runs the Palmcote estate from the grey house at the crest, with a **bailiff** over the weighing yard and the pressing house (settled 2026-11-25, Short Weight). The Ferrands bought their way into minor nobility two generations ago on trade money, same as the Durnells are trying to do now. This is the direct answer to Cellan Durnell's argument in Barolo: "the Ferrands managed it, why not us." The Ferrands have no public jurisdiction over Palmcote (the Veyre model again; Thorne, by contrast, holds a true manor), and old blood like the Veyres privately still consider them jumped-up merchants with an estate, three generations in or not.

A deliberate pattern across all three clusters: Langston has House Veyre (old blood, no money), Harwick has House Thorne (old blood, faded martial glory), Hartwell has House Ferrand (new money, bought the title) — three different answers to "what is minor nobility," each a different flavor, none of them a repeat. Veyre and Ferrand own estates with no court over the village; Thorne alone holds a true manor and governs it (see Addercombe above).

#### Hartwell: House Rourke (rebuilt after the Rourkethwaite retcon)

Hartwell's second minor house sworn under House Falwick, seated at **Rourke House** on Stonehouse Lane (built of older, darker stone than Ferrand House across the cobbles, with bolted shutters, a wide iron-banded carriage arch, and housemen in plain dark wool). Where Veyre clings to old pride, Thorne clings to old martial duty, and Ferrand bought its way up from trade, **House Rourke is old minor blood that dropped the pride and turned its noble privilege into quiet business.**

- **Head of house:** **Lady Fenella Rourke**, sharp, unsentimental, and deliberately low-profile. She holds no village estate and wants no seat at polite dinners.
- **How they lost their tower and kept their leverage:** A generation ago, House Rourke held a minor road-fort (*Rourkethwaite*) outside Hartwell. When House Falwick walled the town and centralized defense at Hartwell Keep, Fenella let the obsolete tower go rather than bleed the family dry maintaining it. In return, she kept the title, a few roadside wagon yards, and an old **sealed-carriage charter** allowing Rourke household wagons to pass Hartwell's cart gate without town clerks breaking their seals.
- **Specialty and public purpose (Bonded Custody & Private Carriage):** Publicly, House Rourke provides heavy private haulage, bonded storage, and seized-collateral vaults behind Stonehouse Lane for merchants and lesser gentry who want valuable cargo, strongboxes, or disputed assets kept off Hartwell Hall's open weigh-rolls.
- **"A little extra on the side" (Quiet Fixers & Off-the-Books Freight):** Holding everyone's locked collateral and running sealed night wagons naturally made Rourke Hartwell's quiet problem-solvers. After dark, unlit sheeted wagons bring off-the-books goods through their carriage arch—such as untaxed Stenmark iron coming over back tracks past the Gilded Scales' double tax, or tax-sheltered merchant stock. When a bonded shipment vanishes, a debtor bolts, or an embarrassing dispute threatens to spill into Hartwell Hall or reach Langston's ears, wealthy households quietly pay Rourke to make it disappear.
- **Political standing:** Low social prestige among traditional nobles—who regard Fenella as little better than a noble fence—and quiet mutual disdain with new-money House Ferrand across the lane. With **Viscountess Odile Falwick**, the relationship is a tense, mutually useful truce: Odile suspects Rourke skims gate tariffs under its old charter, yet tolerates it because Rourke's wagons keep Hartwell's trade moving and handle discreet messes the Viscountess cannot sign her own name to while pressing Dunmow for a market charter.
- **Why Rourke may seeks out a competent and established mercenary:** Fenella's housemen are known faces on Stonehouse Lane; sending them into villages, town halls, or estates puts House Rourke's name straight on the trouble. For delicate off-the-books work Fenell is always looking for capable people and may send a courier with a request for a meeting to a **proven, capable outsider**: someone with clean standing to move openly through the Vale, reliable enough to survive a fight, and independent enough to give House Rourke plausible deniability.

### The Two Crown Marcher Castellans

Sworn straight to Avelina, not to either viscounty — and they don't agree with each other:

- **Lord Corin Ashdown**, castellan of **Carrowmark**. Old border-warden stock, and privately thinks Avelina's restraint toward Karr is closer to cowardice than wisdom. Not disloyal enough to be a traitor, but the kind of man who lets a skirmish run a little longer than Dunmow would like, and who the Countess has had to quietly rein in more than once. He's a believable, unforced *source* of the "regular skirmishes" rather than something she orders.
- **Lady Perrin Hollis**, castellan of **Dennholt**. The dove to Ashdown's hawk — she's seen the border up close long enough to actually want peace, not just avoid war, and is rumored (not yet canon) to keep an unofficial, deniable line of contact on the Karr side of the pass. A possible future hook rather than something to resolve now: fully inventing Karr's own nobility is its own project, out of scope here.

### How It's All Interconnected (the messiness)

- **Old nobility vs. new money:** Veyre (old, prestigious, coin-poor) marries into Reyner (martial, respected); Durnell (merchant, ambitious) already has a foothold in Falwick (mercantile, wealthy) through Milo. Neither viscounty is "the good one" — Harwick looks down on Hartwell's trade money, Hartwell looks down on Harwick's debt-ridden pride.
- **A dynastic match waiting to happen:** Garreth Reyner and Wren Falwick are both unmarried heirs of the right age. Uniting Harwick and Hartwell by marriage would be the obvious next move for either house's ambition — and exactly the kind of consolidation a Countess has to watch for, since two viscounties acting as one bloc would outweigh Dunmow's own direct demesne. Avelina doesn't need to forbid it outright; she just needs a reason to be quietly, plausibly slow about approving it.
- **A rival match nobody can say aloud (settled 2026-12-03):** Baldric Reyner would privately rather see Garreth marry **Elinor Thorne** (see Addercombe above), the daughter of his oldest friend, of old blood and a spellblade, than marry into Falwick's trade money. But a knight's daughter sits well below a viscount's heir, and the Falwick match is the one ambition and arithmetic both point to. It stays a private preference, not a public proposal: one more reason the Reyner/Falwick match is slow, and one Avelina may be glad of without ever having caused it.
- **Loyal doesn't mean agreeable:** the castellans, minor houses, and both viscounts are genuinely sworn to Avelina — none of this is a rebellion plot — but Ashdown wants more war than she'll allow, Reyner wants more command than she'll grant, Falwick wants more recognition than Langston's status leaves room for, and Rourke is skimming off its old carriage charter and running quiet fixes on the side. That's the texture asked for: regular friction, no clean villain.
- **The casus belli sits above all of it.** Every one of these houses has an opinion on whether Avelina should press her father's old claim on Karr's mineral ground, and none of them agree — which is exactly why she's been able to leave it unresolved for thirty years without any single vassal forcing her hand.

## Resources and the Trade Simulator (implemented this session, 2026-11-12)

Unlike everything above, this part is **live, not just planned** — the 11 new settlements, their populations, and their production are already written into `web/mygame/overworld-data.js` (map tiles + roads), `tools/market_defs.json` (settlements, demand, industry) and `tools/gear_catalog.json` (commodity makers), and the full generator chain (`gen_gear.js` → `gen_world.js` → `gen_markets.js` → `compile.js`) runs clean.

**Map positions, round two (2026-11-12).** The first layout was placed by extending coordinates without checking the drawn terrain, and it showed: two villages (Millstow, Oxworth) landed on the drawn shoreline, and the whole cluster read too far south on the rendered map. Corrected by checking candidate coordinates against the actual water/coast/mountain polygons in `overworld-art.js` (see [[feedback-verify-terrain-before-placing-nodes]]) and shifting the whole cluster north, clear of the coastline. Edge mileages were recomputed to match the ~6.5-mile-per-map-unit local scale the cluster borders (the nw/bm/fm edges), rather than carried over from the old, wrong positions. Still a first-guess layout in the sense that nobody sketched it — just one that's now at least geographically valid.

**Gault stays deliberately resource-incomplete, per the user's own call:** no iron anywhere in these villages (reinforces the whole Gault-Karr-Scales premise), and no dedicated timber industry (the user: forest-adjacent places get ambient minor timber/fur without a dedicated industry — Langston already has exactly this, as a minor maker of `longshade_timber`, `charcoal`, `raw_hide` and `furs`). Dennholt's limestone (added 2026-11-13, below) is the deliberate exception: ordinary building stone, not ore, so it doesn't touch the no-iron premise.

### Settlement Production

| Settlement | Pop | Tier | Produces |
|---|---|---|---|
| Dunmow (city) | 4500 | direct demesne | **Linen** (major, woven from Reedmere's flax), **Pottery** (major, fired from Reedmere's clay), fish (minor, Azure Lake) |
| Harwick (town) | 2000 | Viscounty seat | **Wool Cloth** (major, woven from Caldby's wool) + **Leather** (major, tanned from the Vale's raw hide) |
| Hartwell (town) | 2600 | Viscounty seat | **Oil** (major, pressed from Palmcote's olives) |
| Reedmere | 450 | Dunmow's own | **Flax** (major), **Clay** (major, dug from the lake shallows), fish (minor) |
| Oatcroft | 600 | Dunmow's own | Grain (major), timber/charcoal/raw hide/furs/boar meat (all minor, forest edge), fish (minor, Azure Lake) |
| Caldby | 500 | Harwick's | Wool (major), timber/charcoal/raw hide/furs/boar meat (all minor, forest edge) |
| Esthorpe | 300 | Harwick's | **Hemp** (major, bowstring fibre), farm eggs (minor), dressed chicken (minor) — a small hamlet behind Dennholt, kept thin but no longer eggs-with-no-chickens |
| Addercombe | 350 | Harwick's | **Hemp** (major, the manor fields), orchard apples (minor), honey (minor) — House Thorne's faded estate |
| Millstow | 650 | Hartwell's | Grain (major), barley loaf (major), **Ale** (major), fish/farm eggs/root veg/onions/cheese/butter (all minor) — a lakeside milling village on Azure Lake with a proper mixed-farm tail and small lake fishery |
| Oxworth | 550 | Hartwell's | Animal fat (minor), raw hide (minor), cheese/butter/farm eggs/dressed chicken (all minor) — cattle droving brings dairy and poultry with it; no dedicated beef commodity exists so byproducts still stand in for the meat |
| Palmcote | 500 | Hartwell's | **Olives** (major), honey (minor) — picked and carted off, not pressed on the spot (see below) |
| Dennholt (castle village) | 150 | Crown marcher, Lady Perrin Hollis | **Limestone** (minor) — a small penal quarry under the castle; Whitefold remains the Vale's main source |

### The Four New Commodities

Modeled directly on existing precedent rather than invented from scratch:

- **Olives** (consumable, local range) and **Oil** (ingredient, far range) — Palmcote grows the olives; **Hartwell presses them into oil** (`inputs: {"olives": 0.6}`). Originally self-contained at Palmcote alone (the Barolo grapes→wine pattern); moved to a cross-tile chain on 2026-11-14, below, to match the village-grows/town-refines rule.
- **Flax** (ingredient, regional range, raw_material) and **Linen** (ingredient, far range, worked_material, `inputs: {"flax": 0.6}`) — Reedmere grows the flax, **Dunmow weaves it into linen** (the wool→wool_cloth pattern: raw material from a village, weaving at a town/city). This keeps Linen inside the Countess's own demesne rather than creating a cross-viscounty dependency; that's a choice, not a constraint — it could instead go to Harwick or Hartwell if a forced economic tie between the two rival viscounties is wanted as another political lever.
- All four added to `market_defs.json`'s `demand` (units/1000 people/day: olives 12, oil 10, flax 3, linen 8) and `dseason` (olives/oil follow grapes/wine's autumn-harvest curve; flax/linen left flat, same as hemp/wool_cloth).

### Villages Produce, Towns Refine (added 2026-11-14, closes last session's genuine economic gap)

Dunmow's flax→linen chain was already this pattern; made it an explicit rule and applied it everywhere a town sits next to its own raw material, rather than letting a village do both ends:

- **Oil moved from Palmcote to Hartwell.** Palmcote still grows and picks the olives (its only commodity now); Hartwell presses them, same shape as Dunmow/Reedmere's flax→linen. `tools/gear_catalog.json`: `oil`'s maker changed from `pc` to `ht`, with `inputs: {"olives": 0.6}` added so its output actually depends on Palmcote's supply. `market_defs.json`'s `industry` gained `"ht": {"olives": 15}` (a first-guess number, scaled down from Dunmow's flax-25-for-pop-4500 ratio; open to retuning).
- **This also closes the one real gap flagged last session:** Caldby's wool and the Vale's scattered minor raw hide (Oxworth, Oatcroft, Caldby) had no weaver or tannery anywhere in Gault's own territory, so both left the realm to be finished elsewhere and came back bought. **Harwick is now a major maker of both Wool Cloth and Leather** (`tools/gear_catalog.json`: added `"hk": "major"` to each; both already had `inputs` on wool/raw_hide from the existing precedent). `market_defs.json`'s `industry` gained `"hk": {"wool": 10, "raw_hide": 10}` (also first-guess numbers). This doubles as a thematic fit: a border-garrison town finishing its own wool and hide into cloth and leather supplies its own levy's gear, which sits well with House Reyner's martial character.
- **Harwick and Hartwell stop being pure consumer towns** and get an actual trade identity each — Harwick textiles/leather, Hartwell oil pressing — rather than just drawing on their villages without giving anything back.

### Farmland Variety and Dennholt's Quarry (added 2026-11-13)

Two more genuine gaps, both closed the same way as the rest of this file — editing `tools/gear_catalog.json` makers and `tools/market_defs.json` settlements, then `gen_world.js` → `gen_markets.js` → `compile.js`:

- **Esthorpe/Addercombe/Millstow/Oxworth/Palmcote were thinner than every comparable village elsewhere in the project** (Barleycross: 18 goods, Marlcross: ~12, Fallowmere: 8, Broadmead: 7, vs. these five sitting at 1-2 each). The clearest symptom: Esthorpe made farm eggs but had no chicken. Fixed by adding obvious pairings as **minor** makers only, nothing moved to major: Esthorpe +dressed chicken; Addercombe +honey; Millstow +farm eggs/root veg/onions/cheese/butter (a milling village with a real mixed-farm tail, now on par with Broadmead); Oxworth +cheese/butter/farm eggs/dressed chicken (droving brings dairy and poultry along with the cattle); Palmcote +honey. Esthorpe and Reedmere were left thinner on purpose — a small archers' hamlet and a reed-marsh village respectively, where "thin" is the actual character, not an oversight.
- **Dennholt becomes a castle village**, resolving the standing problem that `fn`/`fw` (Carrowmark/Dennholt) were pure map forts with no economic participation at all. Mechanically it's nothing new — just an ordinary small `market_defs.json` settlement (`"fw": {"name": "Dennholt", "pop": 150, "anon": "a quarry fort"}`) layered onto the existing fort tile, the same way real castles historically had a garrison village at their foot. Dennholt is now a **minor** maker of `limestone` (Whitefold stays the Vale's major, established source — Dennholt is a newer, smaller supplement, not a replacement). The quarry is worked by prisoners from across the realm, overseen by whoever holds the castle — currently **Lady Perrin Hollis**, which is a nice bit of texture given her established "dove" characterization (The Peerage, above): someone who'd rather keep the peace than fight for it, personally responsible for a penal quarry, is a hook worth remembering for later, not something resolved here. `overworld-data.js`'s `fw` tile prose was extended with the quarry/cottages detail (environment only, no names, per the overworld-text rule).
- **This also forced narrowing Gault's established "poor in metal and minerals" line to "poor in ore and iron"** (`lorebook-data.js`'s `house_gault` entry, plus the established-lore summary at the top of this file) — Dennholt's limestone is ordinary building stone, not ore, so the old blanket wording would have directly contradicted the new quarry. Nothing else about the Gault/Karr/Scales iron-trade premise changes.
- **Prison food demand (added 2026-12-03):** added an `industry` entry for `"fw"` in `tools/market_defs.json` (`grain: 15, barley_loaf: 22, root_vegetable_bundle: 10, potatoes: 10, cabbage: 5, salt: 3`) to model coarse staple rations for the penal quarry's prisoners (~150 extra mouths) without inflating Dennholt's demand for wine, fine meat, or luxury goods.

### What Wasn't Deeply Verified

The generator chain runs clean with no errors, and the known self-sufficiency machinery (`world.margin`/`coverFloor`/`pullExp` in `market_defs.json`) applies automatically to everything added. But I did not hand-verify that, say, regional grain actually clears demand with Oatcroft and Millstow added, the way the project's own precedent did for fish ("Timbermouth is a minor maker eaten almost whole by its own townsfolk, leaving Barleycross starved on the global setting," caught and overridden after the fact). None of the 11 new settlements have a player-facing market scene yet (same "map connections only" status as Whitefold before its village scenes existed), so there's no in-game way to inspect actual resulting prices yet either. Worth a dedicated pass once there's a way to actually look at the numbers.

## Open Decisions Before Naming Anything

Flagging these rather than guessing past them, since they're creative calls:

1. ~~The Countess's name and disposition~~ — **settled:** Countess Avelina Gault, pragmatic over hawkish, the broken promise of her father's reign shaping her reluctance to press the claim all the way. See History above.
2. ~~Names for the two new towns and their houses~~ — **settled:** Viscounty of Harwick (House Reyner, martial) and Viscounty of Hartwell (House Falwick, mercantile). See The Peerage above.
3. ~~Whether the two viscounties should contrast~~ — **settled:** Harwick is border-facing and proud but cash-poor and under-commanded; Hartwell is wealthy and trade-connected but status-starved next to Langston.
4. ~~Names for the villages~~ — **settled:** Harwick holds Caldby, Esthorpe and Addercombe (House Thorne); Hartwell holds Millstow, Oxworth and Palmcote (House Ferrand); Dunmow holds Reedmere and Oatcroft. One minor-nobility village per cluster (Veyre/Thorne/Ferrand), the rest plain tenants. See The Peerage above. Full G.U.A.R.D.S.-depth writeups (places of interest, named NPCs beyond the noble family, trade identity) are a later pass, same as `WESTERN_VALE_VILLAGES_PLAN.md` did for Langston's three.
5. ~~Names and houses for the 4 castellan Lords/Ladies~~ — **settled:** Lord Aldric Penn (Harwick Castle, Harwick's own; Pennborough dropped 2026-12-18), Lady Fenella Rourke (originally Rourkethwaite; now seated at Rourke House in Hartwell after the 2026-11-28 Hartwell Keep retcon), Lord Corin Ashdown (Carrowmark, Crown, hawkish) and Lady Perrin Hollis (Dennholt, Crown, dovish). See The Peerage above.
6. **How the broken promise reads in play** — is it common knowledge, tavern rumor, something only nobility discuss openly while commoners get a simpler story, or a hook reserved for a later quest/codex unlock (following the existing `codex_house_gault`/`codex_baron_karr` flag pattern)?
7. **Whether the Garreth Reyner / Wren Falwick match actually happens eventually**, and if so, on what timescale relative to the player's own story — a slow-burn background thread, or something a quest can hang off of directly.

## Source Pointers

- `WESTERN_VALE_VILLAGES_PLAN.md` — Langston, its villages, House Veyre precedent, Mayor Anathram.
- `web/mygame/lorebook-data.js` — `house_gault`, `stenmark`, `baron_karr`, `iron_bailiffs`, `western_vale` entries (existing canon, to extend not contradict).
- `web/mygame/overworld-data.js` — map tiles for Langston, Barolo, Broadmead, Fallowmere, Carrowmark, Dennholt, and the downs road network (`rn1`/`rn2`/`rn3`/`fn`/`fw`).
