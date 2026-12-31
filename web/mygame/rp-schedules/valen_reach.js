/*
 * RP WEEKLY SCHEDULES: VALEN REACH (Port Valen / Dredge-End).
 * Format: rp-schedules/registry.js.
 */
(function () {
  "use strict";

  RPSchedules.add("sable", {
    Ironday: "Sleeps late after the Hallowday lull, presses her silk wrap dresses, and takes quiet tea in Widow Corve's parlor before the red lanterns go up.",
    Tideday: "Walks Lamp Stair in the late morning for scent oils and ribbon, sometimes glancing through Angel's window at The Open Hand, then works the evening parlor.",
    Marketday: "Avoids the Duckboard Market crush by staying indoors mending hems and sorting small accounts until dusk, when well-pursed merchants slip down Lamp Stair.",
    Hearthday: "Quiet midweek afternoon in the upper chambers: trims her hair cleanly, oils her boots, and shares spiced wine by the applewood hearth before night callers arrive.",
    Forgeday: "Busy harbor-pay evening at Widow Corve's; keeps her cool poise through a full parlor of captains and factors until the seawall bells strike late.",
    Greyday: "Heavy night on Lamp Stair with the dice cellar next door loud; rests her feet through the afternoon and saves her patience for steady, easygoing guests.",
    Hallowday: "Slow rest day; watches the canal mist from the upper window, listens to the quiet bells above the seawall, and takes only a rare evening caller."
  });

  RPSchedules.add("brinna", {
    Ironday: "Stretches out after the weekend rush, helps haul fresh applewood logs up to Widow Corve's hearth, and weaves bone beads back into her braids.",
    Tideday: "Strolls down to Duckboard Market at midday for hot fried eel and crusty bread, trading jokes with the stall-keepers before evening hours on Lamp Stair.",
    Marketday: "Lively day in Dredge-End; bargains for saffron dye and sturdy linen thread along the canal, then works a warm, laughing evening shift in the parlor.",
    Hearthday: "Favorite quiet night of the week: lingers by the applewood hearth listening to the lute music and trading easy stories with regulars over spiced wine.",
    Forgeday: "Busy pay-night shift at Widow Corve's; eats a heavy stew beforehand and welcomes sailors and dock foremen looking to unwind after a hard week.",
    Greyday: "Full house on Lamp Stair with music and laughter running late; naps in the afternoon and keeps the coal brazier stoked in her chamber.",
    Hallowday: "Rest day; sleeps in, drops a few coppers near Brother Anselm's Alley Shrine on her morning walk, and spends the afternoon lounging by the fire."
  });

  // Lyra's week at home. Up in the loft (rp_escalated, or lyra_loft straight from the menu) only her work is sent: her family never comes up there.
  function lyraDay(work, home) {
    return function (s) { return String(s.rp_escalated) === "true" || s.rp_active_scene === "lyra_loft" ? work : work + " " + home; };
  }
  RPSchedules.add("lyra", {
    Ironday: lyraDay("Opens up the Open Hand with Angel in the morning and sorts what came in.", "Home by afternoon to hear Pip read his letters and cook something."),
    Tideday: lyraDay("The shop until midday, and then the evening is her own.", "Nell and Pip sleep at Ede's across the landing."),
    Marketday: lyraDay("The busiest morning at the Open Hand, with everybody selling something before they go to market.", "Home with the children by afternoon, tired and full of stories."),
    Hearthday: lyraDay("The shop until midday, and a drink with Angel at dusk to complain about customers.", "Ede minds the children while she's out."),
    Forgeday: lyraDay("Harbor payday, so people come to the Open Hand to buy their things back.", "Home with the children by afternoon, and a bath for Pip whether he likes it or not."),
    Greyday: lyraDay("The shop until midday, and then the evening is her own.", "Nell and Pip sleep at Ede's across the landing."),
    Hallowday: lyraDay("Her day off. Angel minds the shop by herself, and she's home all day.", "Washing, mending, and Nell at the loom.")
  });

  RPSchedules.add("hanna_croft", {
    Ironday: "Scrubs down the weekend stew pots at The Wayfarer's Rest, airs out the upstairs straw mattresses for Tamsin, and walks south with fresh soup for Old Bess.",
    Tideday: "Trades empty flour sacks at the Grain Green in the morning, works the midday counter rush for northbound carters, and slips up to the still windmill after dusk.",
    Marketday: "Busiest floor day of the week as rye wagons queue at the beam scale; carries bowls and rye ale nonstop until sundown.",
    Hearthday: "Helps Old Bess weed the cottage garden before noon, bakes dark rye loaves in the Rest's kitchen, and watches the road lamps from the mill loft at dusk.",
    Forgeday: "Clears plates for Gilded Scales clerks and drovers coming up the High Grey Road, keeping one ear on road rumors from Port Valen.",
    Greyday: "Late supper crowd around the inn's dice table; stacks clean wooden bowls by the hearth before walking the southern track or climbing the ridge.",
    Hallowday: "Quieter rest day at the crossing; mends aprons by the cottage peat fire with Old Bess in the morning and takes the evening air up by the tied mill sails."
  });

  RPSchedules.add("clara_marlow", {
    Ironday: "Helps Marlow unpack incoming Port Valen freight crates in the morning, re-chalks shelf weights, and sorts waxed parcels along the back shelves until dusk.",
    Tideday: "Minds the back shelves and measures lamp oil, rope, and salt while Marlow weighs nails at the counter; bars the store shutters at dusk.",
    Marketday: "Busiest counter day as farm carts from Barleycross pack Timbermouth's square; keeps the scales honest all day.",
    Hearthday: "Checks off tallow candles, soap twists, and twine rolls in the storeroom, then settles into her loft above the store once the front shutters close.",
    Forgeday: "Sorts ironware and repair kits off the forge wagons, sweeps shavings from the plank floor, and balances the week's weights beside Marlow.",
    Greyday: "Packs trail rations and oilcloth rolls for outgoing caravans, keeping one ear on road talk by the Market gate until closing.",
    Hallowday: "Store is shut for the rest day; helps Marlow tally freight rolls downstairs in the morning, then has the loft to herself from dusk onward."
  });

  RPSchedules.add("talia", {
    Ironday: "Opens the brine vats at first bell with Maren, checks the salt loads coming off the High Grey Road carts, and inspects the smokehouse grates before dusk.",
    Tideday: "Renders mutton tallow and beeswax over the slow kettles for waterproofing tins, tests every lid at the counter, and tallies the shed crew's weights.",
    Marketday: "Busiest morning on the Lower Wharf as flatboats and carters pack the beam scale; minds the curing counter herself and watches every cask rolled to the crane.",
    Hearthday: "Walks the upper drying racks with Maren, trims bad staves out of the cooper's barrel lot, and patches damp oilcloth covers before the evening rain.",
    Forgeday: "Settles wages with her cutters and wax-hands before noon, checks the downriver Port Valen barge bills, and scrubs the brine off her arms once the wharf quiets.",
    Greyday: "Packs smoked river-trout and salted firkins for the morning transport hulls, sweeps down the counter boards, and banks the alder vents low for the weekend.",
    Hallowday: "Curing vats stay covered and the shed crew takes the day off; she checks the river gauge at the piling, mends cord or gear by her loft stove, and keeps the afternoon quiet."
  });

  RPSchedules.add("fluralainn", {
    Ironday: "Tends the tender new shoots along the oak's lower trunk in the morning and listens to the Briarvine sprites report on the northern creek.",
    Tideday: "Wades knee-deep in the clear stream clearing fallen twigs from the gravel bed, then dries her hair in the dappled light against the roots.",
    Marketday: "Gathers wild blackberries and tart blackthorn plums from the ring's edge while two Thornbranch scouts bicker over a shiny beetle nearby.",
    Hearthday: "Rests with her spine pressed to the oak's bark through the slow afternoon, feeling the deep sap rise through the wood while the grove lies hushed.",
    Forgeday: "Checks the limestone overhang and freshens the moss and soft pelts inside the sheltered bower beneath the roots.",
    Greyday: "Walks the rim of her clearing where the stream bends away toward the wider Longshade, watching deer cross the water without stepping past her bounds.",
    Hallowday: "Spends the quietest day of the week trailing her feet in the stream, weaving small white blossoms into the oak's mossy roots and waiting for the evening breeze."
  });
})();
