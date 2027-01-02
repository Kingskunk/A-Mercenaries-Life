/*
 * overworld-data.js: the overworld map's tiles and roads, and the one function that turns a journey into miles and minutes.
 *
 * The map panel (overworldmap.js) draws from this file, and the scene scenes/overworld/overworld.txt reads it through *script (the same way names.txt reads the name
 * generator), so the map and the trip can never disagree about a distance. Nothing here is random.
 *
 *   Overworld.route("tm", "pv")   ->  { ok: true, path: ["tm","r3","r2","r1","pv"], legs: [{ from:"tm", to:"r3", miles:8, minutes:192 }, ...], miles: 32, minutes: 768 }
 *   Overworld.label("pv", "tm")   ->  "32 miles, about 13 hours of walking"
 *   Overworld.duration(768)       ->  "about 13 hours"
 *   Overworld.span(768)           ->  "about 13 hours of walking"   (only the hours the clock will actually run: a "days of travel" figure was tried and removed 2026-10-07 because it was false, since nothing forces a camp)
 *
 * TERRAIN (2026-10-11, the user's call): a way between two tiles has a terrain, the optional fourth value of its EDGES entry ("road" if left out). A road costs a mile at the usual pace; "overland" (pathless forest
 * and other difficult ground, no road or track) takes TWICE as long a mile, the tabletop rule for difficult terrain; "blocked" cannot be crossed at all, and the route finder never uses it. The route finder picks the
 * way that takes the LEAST TIME, not the fewest miles, so a long road beats a short slog through the trees. A leg carries its terrain and its pace (percent of a road mile), and the clock charges that pace mile by mile.
 *
 * Adding a tile: one entry in NODES and one or more in EDGES here, and nothing else. The scene does not list tiles (the map panel owns picking and writes the tile the player
 * picked into ow_dest), so the world can grow to hundreds of tiles without touching a scene. tools/check_overworld_map.js checks this file is well formed.
 *
 * climate (optional, default 0) is how many steps colder (negative) or hotter (positive) the tile runs than Port Valen. The scene feeds it to climate_shift before it charges the exposure of a leg
 * and before the temperature is read, so a cold night in the uplands costs more than the same night on the coast. It moves temperature only: rain, storms, fog and snow are still one weather for
 * every tile. water (optional) is a short phrase ("the river") for a tile with fresh water at hand; the scene's ow_water flag turns the lye soap on there (equipment.txt water_at_hand).
 * fish (optional, 2026-12-23) marks a tile whose water is worth a line: "river", "lake" or "stream" (a spring or a ditch has water but no fish). overworld.txt ow_here copies it into
 * ow_fish, and the inventory's fishing rod works only there (equipment.txt fish_cast, inventory.js fishWhy). A town's own fishing spot is marked on its page instead (fish_ok_page).
 * here is the line shown when the player stands on the tile. A tile may also carry hereNight (shown at Night and Pre-Dawn) and hereStorm (shown in dangerous weather, which wins over the
 * night line), so the approach to a town looks different by lamplight or in a gale; overworld.txt ow_here picks one. Each is a plain sentence or two, no people to be named.
 * also (optional) is a second terrain for a tile that is two things at once (a road through hills, wooded hills): one of the same kinds, drawn as a ring of its colour round the tile's own colour, and named
 * on the card ("Forest and hills"). It changes nothing else. kind picks the tile's colour in the panel: "city", "town", "village", "fort", "road", "woodroad", "hills", "forest", "marsh", "plains", "ruin", "cave" (add a kind here and a colour in overworldmap.css). "woodroad" is a made road with the trees close on both sides (the Longshade Edge): for road events and forest events it counts as BOTH a road and a forest (kindIn below), so it meets the stranger, the lamp, the cart and the beasts, and has its own colour so it reads apart from the deep forest.
 * territory (required) is the jurisdiction that holds the tile: an id in TERRITORIES below. Every tile so far belongs to the Valen Reach under the Gilded Scales (the user's call, 2026-10-08). The map card shows its name after the tile's kind ("Road · The Valen Reach"; 2026-10-30, replacing a hand-written region line per tile). It is otherwise data only for now: nothing in the panel or the
 * scenes reads it yet, so it is the place to hang tolls, patrols, escort pay and danger by owner later. A new territory is one entry in TERRITORIES.
 * weather (optional) names a WEATHER_ZONES zone for a tile whose weather is not its territory's (a high pass, a haunted hollow); the territory's own weather: is the normal way.
 * requires (optional) is the name of a saved flag (stats.<name>): until it is true the tile is HIDDEN, not just locked. The map does not draw it or its roads, and route() will neither start, end nor pass through it, so the travel button,
 * the forecast and the scene's own trip check all refuse it (Overworld.isOpen(id) says which). Used for the Deep Longshade, which stays off the map until Bark's quest is done.
 * hiddenUntil (optional, 2026-12-26) is the name of a saved flag, on a tile or on a whole territory in TERRITORIES: until it is true the map draws neither the tile nor its roads, and nothing can be routed to it or through it.
 * A tile's own hiddenUntil wins over its territory's, so hiddenUntil: false shows one tile of a hidden territory (Black Pike and its three villages, 2026-12-27; Keldrow, Ashbrook and the ground round them, 2026-12-30; Stainbeck, and the forts at Drossgate, Wolfscar, Harrock and Fenward with the Muster Road, and the three Vermilion Weald tiles, 2027-01-01).
 * A requires tile is drawn dim with its way shut; a hiddenUntil tile is not there at all. Used for Stenmark while it is being plotted, so a tile added to it is hidden from the start. Overworld.isShown(id) says which.
 * empty (optional, true): a village or town where nobody lives any more. It keeps its kind, but no job is sent there: no letter or parcel, no writ, and no bounty sighting (contracts-data.js, bounty-data.js). It has no stable and no gate either, and the player can make camp there. Used for Ashbrook.
 * wild (optional, true): ground where nobody goes, so no event with a stranger in it happens there, on the way or at camp (travel-events-data.js, people). Used for the Vermilion Weald.
 * ford (optional, true): a crossing of running water the road makes here, where a road event (the ford) can happen; the event reads how high the water is from the weather's memory.
 * danger (optional, 0 to 3, default 0) is how rough the LAND is for a caravan before anyone patrols it: 0 safe, 1 uneasy, 2 rough, 3 dangerous. The EFFECTIVE danger is that number plus the patrol of the territory that holds the tile
 * (TERRITORIES below; the Scales' patrol is -1), kept between 0 and 3, and Overworld.dangerOf(id) gives it. The escort (radiant/hall_escort.txt) reads the effective danger for how likely a halt on the tile is to meet an event, which
 * events it can draw (HALT_EVENTS below) and how likely a night in camp there is to be disturbed. patrol (optional) overrides the territory value for a remote pocket that is claimed but not actually patrolled.
 * walk, camp, depart and arrive (optional) are plain text for the caravan escort (radiant/hall_escort.txt), written to read the same in either direction: walk describes the road as the line comes in to
 * this tile, camp is the ground when the line makes camp here, depart is how the line pulls out from here, and arrive is how it comes in when this tile is the end of the road. A road, forest or hills tile needs a walk.
 * walkVia (optional, 2026-10-11) is the same idea for the road as the line comes IN to a tile: an object keyed by the tile the line came from, used instead of walk (Timbermouth and Alderford have two ways in).
 * departVia and arriveVia (optional) are for an end of the road with more than one road out of it (Port Valen, Timbermouth and Alderford have two): an object keyed by the neighbouring tile's id, and it wins over depart/arrive when the line
 * leaves toward, or comes in from, that tile. Port Valen's plain depart/arrive are the River Road ones.
 * x and y are the tile's place on the map in grid units (east and south positive); the panel scales them. They establish the map's geography and readability, not a ruler: an edge's miles are the actual travel distance and can be longer or shorter than its visual span when terrain, detours or route conditions demand it.
 * image (optional) is a picture drawn inside the tile's circle in place of the plain colour, for when the tiles get art: a URL or data: URI, circular crop. None have one yet.
 */
(function (root) {
  "use strict";

  // 24 minutes a mile (2.5 mph, short breaks included): a day's march is 20 miles in 8 hours of walking, the 8-hour travel day of the tabletop rules and about what a loaded walker manages on a
  // road. Set at the user's call (2026-10-07), who preferred the realistic pace to a padded one. A camp on the road (overworld.txt ow_camp) is where the rest of the day goes; walking the whole
  // 32 miles to Timbermouth without a camp is about 13 hours on your feet. DISTANCES (2026-12-05, the user's call, balancing realism and play): village to village or to its town 5-8 miles,
  // town to town 12-25, a city to its nearest towns 20-25 (a day's walk), road tiles every 6-8 miles, forts and wild areas up to 10-15 out. The Valen Reach's 10-mile road legs
  // were cut to 8 that day to match the Western Vale, which already ran at about 6 miles to a map unit.
  var MINUTES_PER_MILE = 24;
  var DUSK_MINUTES_PER_MILE = 30;
  var DARK_MINUTES_PER_MILE = 48;
  // Mounted (stats.has_horse): a mile takes the mount's pace, a percent of the walking minutes above, rounded; a trusted mount (horse_bond >= 6 and no loose shoe) its
  // trustedPace. Both are in the mount's row in mount-data.js (the horse: 50 and 42, so 12 / 15 / 24 and 10 / 13 / 20). calendar.txt travel_step reads the same row
  // through the stats horse_pace and horse_pace_trusted. mountKind: the row travelPlan uses: the one passed in, else the ridden mount's (window.stats), else the horse's.
  function mountKind(mounted) {
    if (mounted && typeof mounted === "object") return mounted;
    var MK = root.MountKinds;
    return MK ? MK.of(root.stats) : { pace: 50, trustedPace: 42, rough: 200, board: { village: 1, town: 2 }, alone: 1, whistleReach: 0.8 };
  }
  var DAYLIGHT_START = 420; // 07:00, when calendar.txt changes Pre-Dawn to Morning
  var DUSK_START = 1080;    // 18:00
  var NIGHT_START = 1260;   // 21:00

  // Which way north lies on the map as it is drawn, in degrees clockwise from straight up the screen (0 = north is up). The map panel draws a compass from this and lets the player turn the map
  // in quarter turns, the compass turning with it. It changes nothing about the tiles or distances. The map is laid out with north up (geography settled 2026-10-08, the user's call: the Grey
  // River comes down to the city from a fork in the north, shaped like a Y: Alderford lies up the east arm (the Grey proper) and Timbermouth up the west arm (the Ashrun). The River Road leaves Port Valen by the River Gate, follows the river north to the fork, and runs
  // north-north-west toward Timbermouth. The High Grey Road is a separate north-east branch from the Charter Gate, climbing the high ground on the Grey's eastern side. The Crossfield Road runs north-west from Alderford through Barleycross to Timbermouth, carrying forest goods, grain and finished wares without sending every load down to Port Valen first. The Longshade node is dense interior forest between Timbermouth, Ashrun Holt and Longshade Edge: its map links are player travel connections, not roads or regularly used trails. North of Alderford, the Coldspine runs east and west across the whole of the north, with few passes fit for wagons or an army and a fort in each. Its southern foothills hold Redvein and Whitefold; the Splitjaw Ravines are a dead-end approach into its lower face. Its last low spur comes down toward the Black Sinks, and the narrow ground between that spur and the marsh is the only practical freight way east.
  var NORTH = 0;

  // Who holds the land. Add a territory here and give its tiles its id.
  // patrol shifts the danger of every tile the territory holds (see danger above): a negative number is a patrolled road, a positive one a lawless one. The Scales keep the river road patrolled.
  var TERRITORIES = {
    scales: { name: "The Valen Reach", ruler: "The Gilded Scales", patrol: -1, weather: "reach", government: "scales" },
    // The Western Vale (2026-10-29): House Gault's country, west of Fellgate. Unpatrolled by the Scales, so no shift either way for now.
    gault: { name: "The Western Vale", ruler: "House Gault", patrol: 0, weather: "vale", government: "gault" },
    // Stenmark (2026-12-26, the user's request: a territory to plot in with the Overworld tool): Baron Karr's country, north of Stonewatch and east of Carrowmark (Resources & Quest/STENMARK_PLAN.md). Its
    // jobs count toward House Karr's own Insignia ranks (inventory-data.js Insignia, 2026-12-27).
    karr: { name: "Stenmark", ruler: "Baron Karr", patrol: 0, weather: "stenmark", government: "karr", hiddenUntil: "stenmark_open" },
    // Land that nobody holds (2027-01-01, the designer): the three Vermilion Weald tiles. The name is what the map card prints. Every territory has to name a government, but no job is taken on a wilds tile, so it is never read.
    wilds: { name: "Ruled by nobody", ruler: "Nobody", patrol: 0, weather: "stenmark", government: "karr" }
  };

  // WEATHER ZONES (2026-10-30, the user's call: separate weather for the Western Vale, built to take more regions and other planes later). A zone is a place that has its own weather: today's, tomorrow's
  // forecast and the rain and dry streaks (the globals weather, weather_day, weather_tomorrow, forecast_missed, rain_streak, dry_streak, plus the live window in wx_window_start/wx_window_len/wx_window_filler --
  // see calendar.txt weather_now). The zone the player is in lives in those globals, which is why the 78 scenes that read
  // the weather never change; every other zone the player has been to is parked in stats.wx_slots (JSON) and swapped in by weatherSync. A territory names its zone (weather:), a tile may override it (weather:
  // on the tile, for a high pass or a haunted hollow), and a place that is not a tile (a town the player is walking about in) gets one from DISTRICT_ZONE below. profile names the rules that roll the zone's
  // days: "temperate" is the season tables in calendar.txt roll_weather. A new profile (a wetter Vale, a plane that never rolls, a plane with weather names of its own) needs a branch there, an entry in
  // WEATHER_PROFILES and, for a new weather name, a line in calendar.txt update_weather_flags (the wet, cold and severity it means); the checker fails a zone that names a profile not listed.
  // To add a region: one entry here, and point its territory's weather at it. To put the player in a zone by hand (a portal, a plane): set stats.wx_force_zone to its id ("" to stop).
  // temperate: the season tables as they are. open_country (2026-10-30, the Western Vale: level grassland, chalk rises, vineyards and horse pastures, no coast, marsh or river fog): the same tables, then about a
  // third of the rain days turn overcast and most of the fog turns clear (calendar.txt roll_weather); storms and snow are left as they are.
  // highland (2026-12-27, Stenmark): the same tables with a longer snow season. In the last month of autumn and the first of spring most rain falls as snow or sleet and half the storms are blizzards.
  var WEATHER_PROFILES = ["temperate", "open_country", "highland"];
  var WEATHER_ZONES = {
    reach: { name: "The Valen Reach", profile: "temperate" },
    vale: { name: "The Western Vale", profile: "open_country" },
    stenmark: { name: "Stenmark", profile: "highland" }
  };
  var DEFAULT_WEATHER_ZONE = "reach";
  // A district (stats.current_district) the player is in while NOT on the overworld, where it is not the default zone. Langston is a town, not a tile; a Vale dungeon or farm would be listed here too.
  var DISTRICT_ZONE = { langston: "vale", barolo: "vale", broadmead: "vale", fallowmere: "vale", oxworth: "vale", palmcote: "vale", millstow: "vale", hartwell: "vale", harwick: "vale", esthorpe: "vale", addercombe: "vale", caldby: "vale", barleycross: "vale", loomgate: "vale", castle_hill: "vale", larkridge: "vale", kilnshore: "vale", oatcroft: "vale", reedmere: "vale", dennholt: "vale", carrowmark: "vale", black_pike: "stenmark", wetherfell: "stenmark", hawkrigg: "stenmark", thursby: "stenmark", keldrow: "stenmark", stainbeck: "stenmark", drossgate: "stenmark", wolfscar: "stenmark", harrock: "stenmark", fenward: "stenmark" };
  // The fields a zone owns: its key in a parked slot -> the stat it is swapped with. day/dayWet is the zone's actual rolled condition for today (calendar.txt weather_day/weather_day_wet); weather itself
  // is the live value calendar.txt's weather_now derives from day/winStart/winLen/winFiller and the clock, re-derived right after a swap, so parking it here is only a belt-and-braces copy.
  var WEATHER_FIELDS = { weather: "weather", day: "weather_day", dayWet: "weather_day_wet", tomorrow: "weather_tomorrow", missed: "forecast_missed", rain: "rain_streak", dry: "dry_streak", winStart: "wx_window_start", winLen: "wx_window_len", winFiller: "wx_window_filler" };

  // "track" (2026-10-30, the user's sketch of Roi's Grove): a seldom-used dirt road, walked at road pace but drawn dotted on the map, so it reads as a lesser way than the wagon road.
  // How each terrain walks, as a percent of a road mile's time. "blocked" has no pace: it is never walked. name is what the map card calls the ground.
  var TERRAIN = {
    road: { name: "road", pace: 100 },
    overland: { name: "pathless forest", pace: 200 },
    track: { name: "dirt track", pace: 100 },
    rough: { name: "rough ground", pace: 200 },   // marsh, scree or a gorge floor: as slow as pathless forest, named for what it is (2026-12-03)
    blocked: { name: "impassable ground", pace: 0 }
  };

  // FEATURES are things drawn on the map under the tiles that are not tiles and are not walked: a mountain range today. A feature has a name, a colour class (kind, styled as .ow-f-<kind> in
  // overworldmap.css), a label position (map units, the name is drawn upright whatever way the map is turned), the text of its card and `art`: the name of a hand-drawn SVG in
  // web/mygame/overworld-art/<art>.svg, which tools/gen_overworld_art.js turns into overworld-art.js (read it for how to draw). Clicking a feature in the panel shows its card; nothing routes through one.
  // Added 2026-10-11 from the user's drawing: the Coldspine runs east and west across the north with a gap, where Stonewatch stands, due north of the Crossfield Road, and its last low spur turns south at the
  // east end toward the Black Sinks.
  var FEATURES = [];
  var FEATURES_UNUSED = [
    {
      id: "coldspine", name: "The Coldspine", kind: "range", art: "coldspine-mountain", label: [-1.5, -5.18],
      info: "A broken mountain barrier that runs east and west across the whole north, between the Highlands and the lowlands the Gilded Scales hold. Its southern foothills hold the mines and quarries of Redvein and Whitefold, and its last low spur turns south to the Black Sinks. In the west the range bends away to the north, past Langston, into country no road reaches.",
      line: "Closed to travel on foot. The one way over it is the pass at Stonewatch."
    },
    {
      id: "longshade", name: "The Longshade", kind: "forest", art: "longshade-forest", label: [-2.91, -1.93],
      info: "The old forest that fills the ground between Timbermouth, Ashrun Holt and Longshade Edge. Its edges are worked for timber, charcoal and hides, and the Crossfield Road carries what comes out of it north-east without troubling Port Valen. Its interior is another matter: thick, pathless, and entered by few people who have no business there.",
      line: "No road crosses it. Going in means overland, at half the pace of a made road."
    }
  ];

  var NODES = {
    pv: {
      name: "Port Valen", kind: "city", x: 0.0, y: 0.0,
      territory: "scales",
      danger: 1,
      depart: "The head of the column lurches forward, ox by ox, and the wagons take up the weight of their loads with a groan of axles. The yard's gate swings shut behind the tail wagon, and the River Road bends away north along the cuttings above the Grey, paved and rutted and wide enough for two wagons to pass.",
      walk: "The paving runs smooth and well kept, rutted by wagon wheels, with the grey city wall growing ahead.",
      arrive: "The caravan comes down the last of the cuttings to the carters' yards outside the River Gate, where the grey wall rises above the fences and the gate stands open on the city.",
      departVia: { ar1: "The head of the column lurches forward, ox by ox, and the wagons take up the weight of their loads with a groan of axles. The yard's gate swings shut behind the tail wagon, and the line turns east along the carters' track under the grey outer face of the wall, past the salt merchants' yards and the pilgrim hospices outside the Charter Gate, to where the old paving of the High Grey Road climbs away to the north-east." },
      arriveVia: { ar1: "The caravan comes down off the high ground by the old paving, past the hospices and the salt merchants' yards outside the Charter Gate, and along the carters' track under the grey wall to the yards outside the River Gate, where the fences close in and the gate stands open on the city." },
      info: "The free port and the Gilded Scales' seat. The Greybridge crosses the river above the tidal reach, linking the city to the west-bank River Road.",
      here: "The city's wall stands behind you, and the river road runs north from the River Gate along the cuttings of the Grey."
    },
    r1: {
      name: "The River Road", kind: "road", x: -0.72, y: -0.74,
      territory: "scales",
      danger: 1,
      walk: "The paved road runs along the cuttings above the Grey, wide enough for two wagons to pass, with the river sliding by below it.",
      info: "The Grey River road, paved and well kept this close to the city, with salt and wine wagons on it, running along the cuttings above the river.",
      here: "The road runs straight and paved along the cuttings, rutted by wagon wheels, with the Grey River below it."
    },
    r2: {
      name: "Ashrun Mouth", kind: "road", x: -0.83, y: -1.83,
      territory: "scales",
      danger: 2,
      walk: "The cuttings climb and fall, the river shows between the trees and goes again, and the road comes down to a place where two rivers meet.",
      camp: "The Ashrun comes down from the west over a bar of grey stones and winds its brown water into the green of the Grey for a stretch before the two run as one. The road keeps to the bank, with flat ground beside it and the shingle running down to the water.",
      water: "the river",
      fish: "river",
      ford: true,
      info: "The road runs along the bank here, where the Ashrun comes down from the west and meets the Grey River. The two make one river, and the road runs alongside",
      here: "The river runs broad and slow beside the road, and the Ashrun comes in from the west over a bar of grey stones, its brown water running beside the clearer water of the Grey for a stretch before the two run as one. A track branches off up the Ashrun's bank into the trees, and a rougher road climbs away north-east across the middle country toward the Crossfield Road."
    },
    // The Ashrun Cutoff (the user, 2026-11-01): the middle of the road from Ashrun Mouth to the Crossfield Road, a tile of its own so the long road is not one straight line. Position read off the user's drawing; the prose is mine.
    ac: {
      name: "The Ashrun Cutoff", kind: "road", also: "hills", x: -0.61, y: -2.72,
      territory: "scales",
      danger: 2,
      climate: -1,
      walk: "The cutoff is a narrow carters' road over rough pasture and low, stony rises, its ruts half grown over where only a few wagons pass in a week.",
      camp: "A hollow behind a ragged hawthorn hedge keeps the wind off a small camp. There is a spring a short way down the slope, and the road is empty in both directions.",
      water: "a spring",
      info: "The middle of the cutoff, where the road from Ashrun Mouth crosses open country with no village for miles. Carters use it to save the long way round by the river or through Timbermouth.",
      here: "The road runs over open upland of rough grass and scattered thorn, with a stone marker leaning at a bend and no roof in sight. Ashrun Mouth lies a long walk south-west, and the Crossfield Road a long walk to the north-east.",
      hereNight: "The cutoff is a pale scar of road in the dark, with the thorn hedges standing black on either side and not a light anywhere.",
      hereStorm: "Rain drives across the open upland and runs down the ruts in brown streams. The hawthorn hedges give a little shelter, and the road ahead is a darker line in the weather."
    },
    ar1: {
      name: "The High Grey Road", kind: "road", x: 0.82, y: -0.66,
      territory: "scales",
      danger: 1,
      walk: "The old imperial paving runs across open cuttings between the eastern gate and the high ground, patched where the grain wagons have worn it down, with the Grey a distant grey line below the slope.",
      camp: "The wagons pull off the old paving onto a trampled verge where other lines have camped before, with a stone trough at its edge and the cuttings falling away toward the grey line of the Grey. The wind comes across open ground, and the lights of the city show faintly behind.",
      info: "The first stretch of the High Grey Road: old paving, repaired where the Scales' grain wagons have worn it down, leading north-east from the Charter Gate.",
      here: "The road runs north-east through open cuttings, its old paving patched with newer stone. The Grey shows far below between the folds of the land."
    },
    ar2: {
      name: "Greybank Rise", kind: "road", also: "hills", x: 0.32, y: -1.68,
      territory: "scales",
      danger: 2,
      climate: -1,
      walk: "The road runs along the long shoulder above the Grey. Low stone markers keep the wagons to the firm ground where the old paving has broken into packed gravel.",
      camp: "A low shelf above the river gives enough level ground for a small camp. The road lies open to the wind, but the Grey can be heard below and the stone markers keep the track clear by daylight.",
      water: "the Grey River",
      fish: "river",
      info: "A high stretch of the High Grey Road, where the old paving climbs above the Grey and the colder upland air begins.",
      here: "The road climbs above the Grey on a broad, stony shoulder. A worn track drops to a shingle inlet below, where the river is a dark line under the bank, and the wind has a colder edge than it did near Port Valen."
    },
    // Map connection only for now. Alderford's prologue scene is not a returnable town scene,
    // so overworld.txt deliberately has no "Go into Alderford" branch until its own town scene exists.
    af: {
      name: "Alderford", kind: "town", x: 0.88, y: -2.72,
      territory: "scales",
      danger: 1,
      climate: -1,
      walk: "The road tops the last of the high ground and runs on along the shoulder to a timber palisade, with the roar of the weir rising ahead.",
      depart: "The line pulls out from the carters' lot by the lower wharf lane, the oxen leaning into their yokes and the wagons groaning behind them, and climbs the steep street past the Factor's Hall to the palisade gate. The High Grey Road drops away south over the high ground, and the roar of the weir falls behind the tail wagon.",
      arrive: "The caravan labours up the last of the grade to the palisade gate and rolls down the steep street into Alderford, with the weir loud below and the mill smoke drifting across the road, and the wagons turn in at the carters' lot beside the Lower Wharf Market.",
      departVia: { cf: "The line pulls out from the carters' lot by the lower wharf lane, the oxen leaning into their yokes and the wagons groaning behind them, and climbs the steep street past the Factor's Hall to the palisade gate. The Crossfield Road runs away west over the open upland, and the roar of the weir falls behind the tail wagon." },
      arriveVia: { cf: "The caravan comes in off the upland road to the palisade gate and rolls down the steep street into Alderford, with the weir loud below and the mill smoke drifting across the road, and the wagons turn in at the carters' lot beside the Lower Wharf Market." },
      walkVia: { cf: "The upland road dips toward the Grey, and the sound of the weir comes up to meet it. The palisade of Alderford shows ahead above the slope, with the mill smoke leaning over it." },
      info: "A river town at the old imperial limestone weir, twenty-four miles from Port Valen by road and farther by the winding Grey. The High Grey Road reaches it from the south over the high ground.",
      here: "Alderford rises up the eastern bank of the Grey. Timber wharves line the lower basin below the old limestone weir, and mill roofs stand above the rush of water.",
      hereNight: "Alderford's wharf lamps shine below the dark line of the weir, while the town's smoke and rooflines fade into the cold above the river.",
      hereStorm: "Spray rises from the weir and the road has turned slick with rain. Alderford's wharves and mill roofs show only in brief, pale intervals through the weather."
    },
    cf: {
      name: "The Crossfield Road", kind: "road", also: "hills", x: -0.25, y: -3.72,
      territory: "scales",
      danger: 2,
      climate: -1,
      walk: "The Crossfield Road runs over open upland between hedged fields and low stony rises. Its packed surface is deeply rutted by timber wagons going east and grain carts going west, with no settlement close enough to shelter either line.",
      camp: "A broad verge beside an old stone field wall gives a wagon line room to pull off the road. There is no wood nearby, but a shallow ditch holds enough rainwater for animals after wet weather.",
      info: "The cross-country road between Alderford and Timbermouth. It runs eight miles east to the weir town and eight miles north-west to Barleycross, carrying seasoned ash, charcoal and wagon parts toward Alderford, and salt, ironwork, cured fish and cloth back toward the forest country. A rougher road runs seven miles south-west to the Ashrun Cutoff and on to Ashrun Mouth.",
      here: "The road crosses open upland between low field walls and patches of rough pasture. Wheel ruts run hard and deep through the pale soil, with Alderford's hills behind one way and the farm country rising toward the other.",
      hereNight: "The Crossfield Road is a pair of dark ruts between low walls and empty fields. Far off, a window or a cart lantern shows briefly and is gone behind a fold of ground.",
      hereStorm: "Rain sweeps unchecked across the upland and fills the road ruts to their rims. The field walls offer little shelter, and the track is only a darker line through the weather."
    },
    rv: {
      name: "Redvein", kind: "village", also: "hills", x: 1.1, y: -3.62,
      territory: "scales",
      danger: 2,
      climate: -1,
      walk: "The Eastcut Road threads between ridges of red spoil, with low stone cottages tucked into the fold below the mine sheds.",
      camp: "A shelf below an old spoil heap gives enough level ground for a small camp. The hills are open to the wind, but a low wall of waste stone breaks it on the road side.",
      depart: "The wagons pull out from Redvein's scale yard, turn onto the Eastcut Road and begin the long descent toward Alderford, their empty beds rattling over the stone.",
      arrive: "The road climbs through the last red cut in the foothills before Redvein's cottages and pit sheds come into view above the wagons.",
      info: "A mining village on the cold southern foot of the Coldspine, eight miles from Alderford. Red iron ore and lead-bearing stone go south by wagon to the town's iron yard; food, tools and timber props come back up the Eastcut Road.",
      here: "Red spoil heaps rise above the low stone cottages on the southern foot of the Coldspine. The Eastcut's mine mouths lie under timber shelters higher up the slope, and the wagon road drops south toward the Grey.",
      hereNight: "A few lamps burn in Redvein's low windows. One steady light marks the pit yard, while the red spoil heaps are only darker shapes against the hillside.",
      hereStorm: "Rain or snow sweeps across the exposed hillside. Redvein's cottages huddle below the pit sheds, and the road has become a dark, slick cut between the heaps."
    },
    // Map connection only for now. Whitefold's village scenes will be built in a later pass.
    wf: {
      name: "Whitefold", kind: "village", also: "hills", x: 2.54, y: -3.56,
      territory: "scales",
      danger: 1,
      climate: -2,
      walk: "Dry-stone walls divide the rough pasture along the road, and the quarry's stepped white face shows above the first slate roofs.",
      info: "A limestone and sheep village on the southern foot of the Coldspine. Quarry stone, lime and upland wool travel south by cart through Limestone Cut; grain, salt and finished goods come back from Alderford.",
      here: "Low stone steadings and sheepfolds spread around a pale common at the foot of the Coldspine. Stepped quarry faces rise behind the western end, above the stone yard and its white-stained lime kilns.",
      hereNight: "A few lamps burn among Whitefold's stone roofs, and the lime kilns show as dull red points beneath the black mass of the Coldspine.",
      hereStorm: "Rain or snow has washed the quarry faces pale and turned the yards to slurry. Whitefold's roofs and sheep folds huddle at the foot of the dark range."
    },
    // Map-only wilderness node. The ravines run into the southern face of the Coldspine and end there; they are not a route through the range.
    sj: {
      name: "The Splitjaw Ravines", kind: "hills", x: 2.68, y: -2.85,
      territory: "scales",
      danger: 3,
      patrol: 0,
      climate: -2,
      walk: "A goat path leaves Whitefold's outer pasture and climbs between split limestone walls. It soon breaks into loose shale, thorn and narrow gullies where a cart could never pass and a person must pick each foothold.",
      camp: "A shallow shelf below an overhang gives a little cover from the wind. Loose shale lies thick beneath it, and the gullies leave no clear view beyond the nearest bend.",
      info: "A dead-end maze of limestone gullies, loose shale and old prospect cuts in the lower southern face of the Coldspine, four difficult miles from Whitefold. The ravines narrow into scree and broken stone beneath the range; they do not cross it.",
      here: "Broken limestone walls rise close around a floor of shale and thorn. Old prospect cuts disappear into the gullies, and the path from Whitefold is already hard to pick out behind you.",
      hereNight: "The ravines hold the darkness long before the open ground does. Water ticks from the stone, and loose shale shifts somewhere beyond the nearest bend.",
      hereStorm: "Rain runs white over the limestone and gathers beneath the shale. The gullies are slick, loud with water and almost impossible to read."
    },
    lc: {
      name: "Limestone Cut", kind: "road", also: "hills", x: 1.73, y: -2.50,
      territory: "scales",
      danger: 1,
      climate: -1,
      walk: "The road crosses a narrow cut through pale limestone under the foot of the Coldspine's eastern spur, where an old cart track from the grain country joins the toll road between Alderford and the Black Sinks.",
      camp: "A level patch of rough grass lies behind a low limestone bank beside the junction. A stone trough holds rainwater, and the cut gives a little shelter from the open hills.",
      info: "A road junction on the last dry high ground before the Black Sinks. The toll road runs seven miles west to Alderford and seven miles east to the gatehouse; cart roads go south to Marlcross and north into the Coldspine foothills. The narrow gap between the spur and the marsh is the only practical wagon route east.",
      here: "Pale walls of cut limestone rise on either side of the road junction. A weathered marker points west toward Alderford, east toward the Black Sinks, north toward the grain country and north-east toward the foothills. The ground falls away into wetter, reed-filled country beyond the eastern road.",
      hereNight: "The cut is dark between its pale stone walls. A single road marker catches the starlight, while the three tracks disappear into the hills and low ground beyond.",
      hereStorm: "Rain runs down the limestone walls and gathers in the wheel ruts at the junction. The road marker is blurred by the weather, and the eastern track vanishes into driven mist."
    },
    bs: {
      name: "Black Sinks Gatehouse", kind: "fort", x: 2.58, y: -2.28,
      territory: "scales",
      danger: 0,
      climate: -1,
      walk: "The toll road leaves the last low spur of the Coldspine for a raised strip of old stone, with black water and dead reeds spreading away on both sides toward the gatehouse.",
      depart: "The gate opens after the last wagon has been checked, and the road rises away from the marsh toward Alderford between the drainage ditches.",
      arrive: "The old stone gatehouse stands ahead behind a new timber palisade, its open gate facing the narrow causeway and the road from Alderford.",
      info: "A Gilded Scales border fort at the eastern end of the Black Sinks Causeway, fourteen miles east-southeast of Alderford. Here the last low spur of the Coldspine meets the marsh, pinching all wagon traffic into one raised road. Scales militia check cargo, toll papers and wagons before they pass to the eastern border tracks.",
      here: "The old stone gatehouse stands inside a new timber palisade where the last low spur of the Coldspine ends above the black water and dead reeds. A pair of raised barriers divide the road into narrow wagon lanes, and the Scales' black-and-gold banner hangs above the open gate.",
      hereNight: "Lanterns burn over the gatehouse lanes and along the palisade. Beyond them, the Black Sinks are a flat darkness broken only by the pale line of the causeway.",
      hereStorm: "Rain drives across the raised stone and the marsh beyond it. The gatehouse barriers are down, and the lamps over the wagon lanes show only as blurred yellow patches."
    },
    // Road-connected village tiles only. Their future place scenes are deliberately not built yet.
    bw: {
      name: "Brinewick", kind: "village", x: -1.58, y: -0.42,
      territory: "scales",
      danger: 1,
      walk: "The road drops from the raised fields onto an earthen bank, with reed ditches below it and a tide gate ahead.",
      info: "A low salt-working village on the western tidal flats. Peat-fired brine sheds and drying racks supply Valen's curing trade; grain comes from the raised fields inland.",
      here: "Low cottages hug the earthen bank, with the saltworks out on the tidal flats. Lines of shallow brine beds and straight channels run between the reed ditches and the squat chimneys of the pan sheds.",
      hereNight: "Brinewick's furnace windows burn low beyond the reed beds, with salt smoke and the tide's slow wash carrying through the dark.",
      hereStorm: "The flats have disappeared under driven rain and tidewater. Brinewick's sheds stand dark and low behind their earthen banks."
    },
    mc: {
      name: "Marlcross", kind: "village", wealthy: true, x: 1.72, y: -1.18,
      territory: "scales",
      danger: 1,
      walk: "Pale marl shows in the ruts between the high fields, and the windmill's sails rise above the grain barns ahead.",
      info: "A rye-and-milling village on the eastern high ground: the surrounding high fields feed its Grain Green, windmill, drying floors, and raised stores before the harvest goes on toward Port Valen.",
      here: "A worn stone cross stands where the farm tracks meet the High Grey Road. Raised grain stores sit below the windmill, and rye fields stripe the gentler slopes beyond.",
      hereNight: "Marlcross is a few square windows beyond the dark rye fields, with the mill's sails still against the stars and a dog barking from the grain sheds.",
      hereStorm: "Rain flattens the rye and turns the farm tracks through Marlcross to pale, clinging mud. The mill has its sails furled and every storehouse door shut."
    },
    r3: {
      name: "Longshade Edge", kind: "woodroad", also: "hills", x: -1.67, y: -2.5,
      territory: "scales",
      danger: 2,
      walk: "The road runs through wooded hills, climbing or falling in long slow steps. The paving is broken stone, and the stone gives way to packed earth with a rut down either side, with the forest close on the far side, dark and near.",
      climate: -1,
      info: "The road climbs through wooded hills along the edge of the Longshade, with wagon tracks turning off into the trees.",
      here: "The road climbs between wooded slopes, its paving broken and patched, with the forest standing close on its far side, dark under its trees, and wagon tracks turning off into it."
    },
    // Map connection only for now. This is dense interior forest, not a settlement or a road junction.
    lf: {
      name: "The Longshade", kind: "forest", x: -2.86, y: -2.76,
      territory: "scales",
      danger: 3,
      climate: -1,
      water: "a forest spring",
      walk: "The forest closes around you in ash, pine and thorn. There is no maintained way through it: only animal runs, old cuts in the undergrowth and brief stretches of firmer ground before the trees swallow them again.",
      camp: "A dry hollow beside a cold spring gives enough room for a small camp, though the trees crowd close beyond it. Wet deadfall is plentiful; sound does not carry far here.",
      info: "The thick interior of the Longshade, six miles from Timbermouth, Ashrun Holt and Longshade Edge by difficult overland travel. No road crosses this ground, and most people have no reason to enter it beyond the nearest trees.",
      here: "Tall ash and pine stand close enough to make a dim roof overhead, with thorn and fallen limbs thick between their trunks. A cold spring runs through a moss-lined hollow before disappearing under the roots.",
      hereNight: "The Longshade is black beneath its canopy. Branches close over the little starlight above, and the spring is heard before it is seen among the trees.",
      hereStorm: "Rain rattles through the high branches and turns the leaf mould black with water. The trees fade into the moving grey, and the spring has spilled across the hollow."
    },
    tm: {
      name: "Timbermouth", kind: "town", x: -2.0, y: -3.46,
      territory: "scales",
      danger: 1,
      depart: "The line pulls out from the road end past the squat stone watch post, the oxen leaning into their yokes and the wagons groaning behind them, and the clearing falls away behind the tail wagon as the road enters the trees.",
      departVia: { le: "The line pulls out from the wagon lot beside the Market, the oxen leaning into their yokes and the wagons groaning behind them, and takes the narrow northern road out of the clearing between the last stacked ranks of ash and the first thorn. The sawmill's whine falls away behind the tail wagon, and the trees close in on both sides.", fv: "The line pulls out from the wagon lot beside the Market, the oxen leaning into their yokes and the wagons groaning behind them, and turns off the main street onto the farm road, past the last stacked ranks of ash. The sawmill's whine falls away behind the tail wagon, and the hedged fields of the farm country open ahead." },
      walkVia: { le: "The narrow road runs down between close ash and thorn, and then the trees thin and the long clearing opens ahead, with smoke over it and the whine of the saw frame carrying up the road.", fv: "The farm road runs down between hedges and ditches, and then the fields give way to stacked ash and the long clearing opens ahead, with smoke over it and the whine of the saw frame carrying up the road." },
      walk: "The road comes out of the trees into a long clearing, with shingled roofs ahead and stacks of ash under open sheds at the forest edge.",
      arrive: "The caravan comes down off the last of the hill into the clearing at the road's end, where a squat stone watch post stands beside the road and the roofs of Timbermouth rise beyond it.",
      arriveVia: { le: "The caravan comes down the narrow northern road through ash and thorn into the clearing, with the sawmill's whine rising ahead, and the wagons turn in at the wagon lot beside the Market.", fv: "The caravan comes in along the farm road from Barleycross, between the stacked ranks of ash and the first shingled roofs, with the saw frame's thin whine rising ahead, and the wagons turn in at the wagon lot beside the Market." },
      info: "A road town at the mouth of the Longshade, up from the Grey River, where three smaller roads meet the road from the river.",
      here: "Ash gateposts mark the roads into Timbermouth's clearing. Grey shingled roofs crowd the paved square, and the smell of cut pine drifts from the open timber sheds beside the Ashrun.",
      hereNight: "Timbermouth is a low scatter of lamplight at the mouth of the forest. A single lantern burns at the road end, and the stacked ash behind it is only a darker dark. The saw frame is silent, and the smell of cut pine hangs in the cold air.",
      hereStorm: "Timbermouth stands ahead with its shutters closed and its shed roofs streaming, and the saw frame is still. A lantern swings at the road end, throwing a little yellow light across the wet paving."
    },
    // The two satellite villages (quest/TIMBERMOUTH_PLAN.md section 4), added 2026-10-07 as map tiles only: no place scenes yet, so there is no way into either from the road until they are built.
    // Names are provisional and invented. A village is smaller than a town: no camping on it (it has its own barns and roofs), and its own entry option comes with its scene.
    fv: {
      name: "Barleycross", kind: "village", x: -1.36, y: -4.06,
      territory: "scales",
      danger: 1,
      walk: "The road runs between hedges and drainage ditches, past farmsteads set back behind their gates. The hedges open onto a broad grassy common where the lanes meet.",
      camp: "A farmer's headland beside the road, trampled by earlier lines and ringed by hedge, with a stone trough at the gate. The mill stands dark against the sky, and the village keeps its dogs close and its gates shut.",
      info: "A farming village at a crossing of farm roads, six miles from Timbermouth. It feeds the town: barley, oats, root vegetables, hay, milk, eggs, pigs and poultry, and it raises mules and working horses.",
      here: "Farmsteads spread along the lanes around a broad grassy common, with low fields of barley and oats beyond the hedges. At the southern edge, the brook runs past the low millhouse and its waterwheel.",
      hereNight: "Barleycross is a few lit windows in the dark of the fields, with a dog barking somewhere among the farms and the smell of hay on the cold air.",
      hereStorm: "Barleycross lies low under the rain, the fields flat and sodden on either side of the road and every shutter closed against the wind."
    },
    fo: {
      name: "Ashrun Holt", kind: "village", x: -2.94, y: -3.9,
      territory: "scales",
      danger: 2,
      water: "the Ashrun",
      fish: "river",
      walk: "The track winds between close trunks until the ground opens around a great ash and the stream can be heard over the stones.",
      info: "A forest village in a clearing where the Ashrun runs out from under the trees, nine miles from Timbermouth. It lives by the Longshade: cutters, sawyers and charcoal burners.",
      here: "Bark-roofed log houses stand apart around a great old ash, with strips of cloth and knotted cords hanging from its lower boughs. Hard paths run between the houses and the stream, and the air smells of wet bark and charcoal.",
      hereNight: "Ashrun Holt is a handful of red windows in the dark under the trees, with a charcoal burner's fire glowing low beyond the last house and the Ashrun loud in the silence.",
      hereStorm: "The forest roars over the village, and the Ashrun is brown and loud in its bed. Every house is shut, and the bark roofs steam under the rain."
    },
    // Stonewatch (2026-10-11, the user picked the name): the fort in the gap of the Coldspine, due north of the Crossfield Road, where the one wagon road to the Highlands passes under its walls. Map tile only for now.
    // Everything in its text is invented to fit the Black Sinks gatehouse beside it in kind (a Scales border fort, militia, a toll check); the Highlands beyond are not on the map yet.
    sw: {
      name: "Stonewatch", kind: "fort", x: 0.21, y: -4.66,
      territory: "scales",
      danger: 1,
      climate: -1,
      walk: "The road leaves the farm country and climbs between stony slopes, where the trees give way to scree and the wind has an edge, toward a dark wall of stone across the way.",
      depart: "The gate opens once the last wagon has been counted, and the road drops from the pass between the scree slopes toward the farm country and the Crossfield Road.",
      arrive: "The road climbs the last switchbacks to the gap, and Stonewatch stands across it: a grey stone fort built across the width of the road, its gate open and its walls running up the slopes on either side.",
      info: "A Gilded Scales fort built across the one gap in the Coldspine that wagons can use, eight miles north of the Crossfield Road. Everything that travels between the Highlands and the lowlands passes under its walls, and Scales militia check cargo, toll papers and travellers before they let it through.",
      here: "A grey stone fort stands across the gap, its walls running up the scree slopes on either side until the mountain itself closes them in. The road passes through a single gate with a barrier across it, and the Scales' black-and-gold banner hangs over the wall above.",
      hereNight: "Torches burn along the wall walks and over the gate, and the pass beyond is a black wedge between the slopes. The wind comes down off the high ground with the cold of snow in it.",
      hereStorm: "Rain or sleet drives down the pass and rattles on the fort's walls. The gate is shut, the barrier is down, and the torches over it gutter in the wind."
    },
    // The forest round Ashrun Holt (2026-10-11, the user's sketch), renamed 2026-10-14: West Longshade is plain pathless forest west of the village (a stony feeder brook runs through it); Upper Longshade, to the north under the first slopes of the Coldspine, is where
    // the Ashrun rises; and Northeast Longshade is where the timber road from Timbermouth enters the trees. The last two are "woodroad" tiles (a rutted road with the trees close on both sides), joined to each other and to Timbermouth by road; everything else
    // here is joined by pathless ways. The ids (ua, ln, le) are saved in the player's state and kept from the earlier names. The Old Ash and the Charcoal Camp are inside the village's own clearing, so they are not here.
    ua: {
      name: "West Longshade", kind: "forest", x: -3.81, y: -3.9,
      territory: "scales",
      danger: 3,
      climate: -1,
      water: "a feeder brook",
      fish: "stream",
      walk: "The ground lifts and the trees close in, and there is no path: the way keeps to a stony brook, picking a line over wet roots and along its gravel bars.",
      camp: "A gravel bar under an overhang of ash roots gives flat, dry ground a few steps from the water. The brook is loud enough to cover any sound, including your own.",
      info: "Thick forest west of Ashrun Holt, cut by a stony feeder brook of the Ashrun. There is no road, only the gravel bars and the hunters' blazes cut into the bark.",
      here: "A brook runs shallow and loud over grey stones between banks of moss and root, with the forest crowding close on both sides. A few trunks carry old blazes cut at the height of a man's shoulder, nearly healed over.",
      hereNight: "The brook is the only sound under the trees, and the dark between the trunks is complete. The pale gravel bars show faintly where the water has worn them.",
      hereStorm: "Rain drives down through the branches and the brook runs brown and fast over its stones, loud enough to drown the wind. Every bar of gravel is under water."
    },
    ln: {
      name: "Upper Longshade", kind: "woodroad", x: -3.0, y: -4.66,
      territory: "scales",
      danger: 2,
      climate: -1,
      water: "the Ashrun",
      fish: "river",
      walk: "The road climbs out of the lower forest on packed earth and root, rutted by timber sledges, with the Ashrun heard before it is seen: a cold, fast stream coming down from the foothills beside the way.",
      camp: "A flat shelf above the road where a timber sledge has turned, with dry ground under an ash and the young Ashrun running cold a few steps below.",
      info: "The upper end of the Longshade, where the Ashrun rises in springs under the first slopes of the Coldspine. A rutted timber road runs through it, with the trees close on both sides.",
      here: "A rutted timber road runs through tall ash and pine, the trees close on both sides and the young Ashrun showing in the gaps, small and fast and cold from its springs. Above the crowns the first grey slope of the Coldspine shows.",
      hereNight: "The road is a pale rut between black trunks, and the stream beside it is the only sound. Cold air comes down off the slopes.",
      hereStorm: "Rain drums down through the branches and the road is a trough of brown water. The young Ashrun runs loud and swollen beside it."
    },
    le: {
      name: "Northeast Longshade", kind: "woodroad", x: -2.2, y: -4.25,
      territory: "scales",
      danger: 2,
      climate: -1,
      walk: "A narrow road leaves the Timbermouth clearing and runs north between close ash and thorn, packed earth underfoot and old corduroy of split logs where the ground is wet.",
      camp: "A level patch among the roots of a fallen pine, screened by thorn on every side. Sound does not carry far here.",
      info: "A forest road north of Timbermouth, past the Barleycross fields where the farmland gives out. It runs on through close trees toward the upper end of the Longshade.",
      here: "A narrow road of packed earth runs through ash and thorn, the trees close on both sides and the light coming down green and dim. Old ruts hold standing water, and fallen limbs lie at the verges, furred with moss.",
      hereNight: "The trees close out the stars, and the road is a faint pale line between black walls. The forest is a dark held in by sound: the creak of limbs, the drip of water, the slow rustle of leaves.",
      hereStorm: "Wind drives through the crowns and rain follows it, drumming down through the branches. The ruts fill and run, and the road is a shallow stream between the trees."
    },
    // Fellgate (2026-10-29, the user's sketch and name): the Scales' border fort at the western end of the Longshade, where the forest runs up against the foot of the Coldspine. Map tile only for now (the user will make its picture; no scene).
    // It is the frontier post against the lowland lordship to the west; the user's call is that the place and its siting say why it is there, so no text names that neighbour. The text is invented to match Stonewatch and the Black Sinks gatehouse in kind.
    fg: {
      name: "Fellgate", kind: "fort", x: -4.0, y: -4.7,
      territory: "scales",
      danger: 1,
      climate: -1,
      walk: "The timber road leaves the upper forest and climbs west along the foot of the mountain, with the ash and pine thinning on the left hand and bare grey slope rising on the right, toward a dark wall of stone across the way.",
      depart: "The gate opens once the last wagon has been counted, and the timber road runs back east between the mountain's foot and the trees toward Upper Longshade.",
      arrive: "The road comes out of the last of the trees, and Fellgate stands ahead where forest and mountain meet: a grey stone fort across the way, its gate open, its walls running down into the trees on one side and up the scree on the other.",
      info: "A Gilded Scales fort at the western end of the Longshade, where the forest runs up against the foot of the Coldspine and the only ground a wagon can use is a narrow strip between trees and stone. The timber road ends under its walls, and Scales militia hold the gate and check travellers before they go on west.",
      here: "A grey stone fort stands across the narrow strip between the forest and the mountain, its walls running down into the trees on one side and up the scree on the other. The gate faces west, a barrier lies across the road beneath it, and the Scales' black-and-gold banner hangs above the wall.",
      hereNight: "Torches burn along the wall walks and over the gate. The forest behind the fort is a black mass, and the mountain above it is a darker dark against the stars.",
      hereStorm: "Rain drives in under the trees and sheets down the scree. The gate is shut, the barrier is down, and the torches over it gutter in the wind."
    },
    // The Deep Longshade (2026-10-29, the user's sketch): the way to Flùràlainn's Grove (dungeon room lsf_r15). It is HIDDEN, not just locked, until Bark's quest is done (lsf_dubhar_dead), so nothing on the map hints at the
    // grove before then: see requires above. Its ways are timed from the dungeon, ten minutes a step: nine steps from the south mouth (The Longshade) and sixteen from the east mouth (West Longshade), so 2 and 3 miles of pathless forest.
    dl: {
      name: "Deep Longshade", kind: "forest", x: -3.9, y: -2.6,
      requires: "lsf_dubhar_dead",
      lockedInfo: "The deepest heart of the Longshade forest, where the oldest trees close overhead in an unbroken canopy.",
      lockedText: "The deeper Longshade tracks are impassable until you know the way past the forest's inner reach.",
      territory: "scales",
      danger: 2,
      climate: -1,
      water: "a clear stream",
      fish: "stream",
      walk: "The way follows deer runs and the low places between great roots, over moss and leaf mould, under trunks that two people together could not reach round.",
      camp: "A hollow among the roots of an old ash, floored with dry leaf mould and screened by ferns, with a clear stream running a few steps away.",
      info: "The oldest part of the Longshade, where the trees stand wide apart and the canopy closes high overhead. A clear stream runs through it to Flùràlainn's Grove.",
      here: "The oldest trees stand wide apart here, their trunks broad as cottage walls and their crowns closed overhead into one green roof. Moss and leaf mould cover the ground, and a clear stream runs between the roots.",
      hereNight: "The deep wood is black and still beneath the old crowns. The stream is heard running over its stones, and now and then a pale light drifts between the trunks and goes out.",
      hereStorm: "Rain runs down the great trunks in sheets and drips through the high crowns. The stream has risen and talks loudly among the roots."
    },
    // Roi's Grove (2026-10-30, the user's sketch): a forest tile south-west of Langston, joined to the town and to Western Vale Road by seldom-used dirt tracks. It is HIDDEN until the visit to Tomlin is done
    // (wol_chapter_2_complete), the same way the Deep Longshade is hidden: see requires above. Map tile and tracks only; no scene yet. Position and lengths are read off the sketch at about six miles to a grid unit. The
    // prose is invented to that sketch and says nothing about what stands in the grove.
    rg: {
      name: "South Westwood", kind: "forest", x: -6.43, y: -5.57,
      territory: "gault",
      danger: 1,
      climate: -1,
      water: "a stream",
      fish: "stream",
      walk: "The track is two ruts and a strip of grass, hardly more than a farm lane, and it narrows to a footpath where the trees close in.",
      camp: "A patch of level ground beside the track under old trees, with leaf litter underfoot and a stream within earshot.",
      info: "The southern reach of Westwood, south-west of Langston off the Western Vale's wagon road. Seldom-used dirt tracks wind through old timber from the town and from Western Vale Road.",
      here: "Old trees stand close around a patch of open ground, and the seldom-used track runs out between them. The air smells of leaf litter and wet bark, and the vale's fields lie out of sight behind the trunks.",
      hereNight: "The grove is dark under its trees. Leaves move overhead, a stream runs somewhere nearby, and the track is only a paler strip between the trunks.",
      hereStorm: "Rain hammers the canopy and drips through in heavy drops. The ruts of the track have filled with water, and the trunks creak in the wind."
    },
    // Westwood (2026-10-31, the user's call: west of Langston, because they want the north kept free for later plans): the woodland the mayor circles on her map in Chapter 4, with the nymph's clearing and the bandit camp inside it. HIDDEN until the
    // mayor hands over the map (wol_ch4_map_given), like Roi's Grove. The name is a plain working title (the nymph is only a passing meeting, so nothing on the tile names her). The position (about six miles from the town) and the prose are invented.
    ww: {
      name: "Westwood", kind: "forest", x: -6.95, y: -6.45,
      territory: "gault",
      danger: 0,
      climate: -1,
      water: "a stream",
      fish: "stream",
      walk: "The forest paths leave the farm fields as a footpath between hedgerow oaks, then wind among old trunks where the last of the farm tracks give out.",
      camp: "A level spot between two broad roots, with dry leaf litter underfoot and a stream within earshot.",
      info: "A stretch of woodland west of Langston, past the last farm fields. Footpaths run in from the town and wind among old oaks and ash.",
      here: "Old oaks and ash stand around a footpath that runs west from the fields. Leaves move overhead, and a stream runs somewhere off through the trunks.",
      hereNight: "The wood is dark under its crowns. Water runs somewhere nearby, small things move in the leaf litter, and the footpath is a paler line between the trunks.",
      hereStorm: "Rain hammers through the leaves and drips off every branch. The footpath has turned to mud, and the trunks creak in the wind."
    },
    // The Western Vale (2026-10-29, the user's sketch): the road west out of Fellgate leaves the Valen Reach and crosses into House Gault's country, a level land of grass and tilled fields. Western Vale Road is the one road tile between the
    // fort and Langston, and Langston is a walled market town. Both are invented here to the sketch (the 8-mile lengths are the user's sketch at about six miles to a grid unit, the text matches the plan's Chapter 1 road and town). Map tiles only: the
    // town's entry button is not wired yet (Langston/langston.txt lg_arrive is the label it will enter at).
    wv: {
      name: "Western Vale Road", kind: "road", x: -5.26, y: -5.4,
      territory: "gault",
      danger: 1,
      climate: -1,
      walk: "West of the fort the way drops out of the foothills onto a maintained wagon road of chalk and packed earth, running straight across open grassland between hedgerows and the margins of tilled fields.",
      camp: "A wide verge where wagons pull off beside a field gate, with a hedgerow on the windward side and a ditch of clear water along the road.",
      water: "a roadside ditch",
      info: "The wagon road across the Western Vale, kept up by House Gault: chalk and earth, hedged on both sides, with grassland and fields to the horizon. It runs from the foot of the Coldspine, past Fellgate's western gate, to Langston.",
      here: "A chalk-and-earth wagon road runs west across level grassland, hedged on both sides, with tilled fields beyond the hedges and the old forest a dark line far to the south. The Coldspine stands behind you.",
      hereNight: "The pale road runs on between black hedgerows under a wide sky. The fields are quiet, and far ahead a few lights mark a town.",
      hereStorm: "Rain sweeps across the open grass and the chalk road turns to slick white mud. The hedgerows toss, and the level ground lies open to the wind."
    },
    lg: {
      name: "Langston", kind: "town", x: -6.0, y: -6.47,
      territory: "gault",
      walk: "The wagon road meets a broad arch in the low stone wall. Cobbles climb beyond it between close-set timber houses.",
      danger: 0,
      climate: -1,
      depart: "The militia wave the line through the gate, and the wagons rattle out over the cobbles onto the chalk road, turning east toward the foot of the mountains.",
      // The lines to Hartwell and Harwick leave by the Northwest Road, not east (2026-12-20).
      departVia: { nw: "The militia wave the line through the gate, and the wagons rattle out over the cobbles onto the chalk road and swing north-west, away from the mountains, across the open grass." },
      arrive: "The road runs on across the fields to a low stone wall, where the gate stands open and town militia keep the arch. Behind the wall, close-set timber houses climb toward a chapel tower.",
      info: "A prosperous walled market town in House Gault's Western Vale, among open grassland and fertile fields, with the old forest along the southern horizon. Hemp, wool, wine and horses come in on its wagon road.",
      here: "Langston's low stone wall stands across the fields, its gate open to the wagon road. Timber houses crowd behind it, and a stone chapel tower rises above their steep roofs.",
      hereNight: "Lamps burn at the gate and along the cobbled street behind it, and the town's walls are a dark line against the stars. Two militia keep the arch.",
      hereStorm: "Rain streams off the steep roofs and the gate is crowded with wagons waiting under the arch. The chapel tower is a grey shape in the squall."
    },
    // PLACEHOLDERS north and north-west of Langston (the user, 2026-11-01): a road tile and a village tile, positions read off the user's drawing (grey circle = the road, olive circle = the village). The names and the prose are mine and
    // are stand-ins, to be renamed and written when these places are built; nothing is built there yet, so each is a map connection only (no "Go into" branch in overworld.txt).
    nw: {
      name: "The Northwest Road", kind: "road", x: -7.08, y: -7.2,
      territory: "gault",
      danger: 1,
      climate: -1,
      walk: "The road leaves Langston's fields and runs north-west over rough grassland, a narrow carters' way kept up by House Gault's levy.",
      walkVia: { bm: "The road climbs out of the meadow and runs south-east over rough grassland, a narrow carters' way kept up by House Gault's levy, toward the first of Langston's fields." },
      camp: "A flat shoulder of grass beside a field wall gives room for a small camp, with the road empty in both directions.",
      info: "A road junction north-west of Langston, over open grassland.",
      here: "The road runs over open grassland between low stone walls, with Langston behind and the land opening into pasture ahead.",
      hereNight: "The road is a pale line between dark walls, and Langston's lamps have sunk out of sight behind the rise.",
      hereStorm: "Rain sweeps over the open grassland and the road runs with water between its walls. There is no shelter in sight."
    },
    nv: {
      name: "Barolo", kind: "village", wealthy: true, x: -6.29, y: -7.55,
      territory: "gault",
      danger: 1,
      climate: -1,
      walk: "The lane climbs between low stone walls and vine rows, with the first red-tiled roofs showing farther up the pale hillside.",
      info: "A vineyard village north of Langston, on one of the Vale's few real slopes.",
      here: "Rows of vines run down a sunny pale hillside around the village roofs, with orchards, hedges and beehives between them. The open Vale spreads away below, dotted with the roofs of country manors.",
      hereNight: "A few window lamps show among the dark rows of vines, and the air smells of crushed grapes and cool earth.",
      hereStorm: "Rain drives across the slope and runs off the village roofs. The vine rows stream with water, the lanes between the hedges are small brooks, and every door is shut."
    },
    // Two more villages north-west of the road tile (the user, 2026-11-01, two gold circles), joined to it and to each other as drawn. The first is Broadmead (2026-11-02, the former placeholder Thornby; the user's pick, the village is in Langston/broadmead/broadmead.txt); the second is Fallowmere, which the user turned into a generic farming village (2026-11-02, the Barleycross and Marlcross model: mixed arable that feeds Langston) and which has no places or board yet.
    bm: {
      name: "Broadmead", kind: "village", wealthy: true, x: -7.79, y: -8.56,
      territory: "gault",
      danger: 1,
      climate: -1,
      walk: "A walled pasture lane runs down onto the broad meadow, where a low stone bridge arches over the stream beside the village.",
      info: "A village of shepherds and horse-keepers on a broad river meadow, far out on Langston's north-western road. Its wool and cheese reach Langston's market.",
      here: "A stream winds through a broad damp meadow below a long bare down. Thatched and slate roofs line a rutted street beside the water, and fences of every age divide the grass.",
      hereNight: "A few window lamps show along the street, and the long down is a black line against the stars. Somewhere in the dark the stream murmurs over stones.",
      hereStorm: "Rain sweeps off the down and the street runs brown with water. The sheep have crowded against the lee of the walls, and every door is shut."
    },
    fm: {
      name: "Fallowmere", kind: "village", x: -8.4, y: -7.27,
      territory: "gault",
      danger: 1,
      climate: -1,
      walk: "The road crosses level farmland between hedged field strips, then opens onto a wide green with a shallow pond at its centre.",
      info: "A farming village on the western edge of Langston's farmland. Its wheat, barley, beans and vegetables.",
      here: "Hedged strips of wheat, barley and beans run out from a cluster of thatched roofs round a village pond, where geese pick along the bank. Haystacks and kitchen gardens stand among the houses, and a cart or two waits in the lane.",
      hereNight: "A few lit windows show round the dark pond, and a dog barks from a farmyard. The fields lie quiet, and the air smells of hay and cold water.",
      hereStorm: "Rain beats on the strips and fills the ruts in the street. The pond is dimpled and brown, the geese have gone, and every shutter is closed."
    },
    // Two castles and the road web between them, drawn north of Broadmead onto the downs and the Ironcrags beyond (the user's sketch, 2026-11-12: two red squares for the holds, three red circles
    // for the road junctions). Named per WESTERN_VALE_NOBILITY_PLAN.md: both are Crown marcher castles, their castellans sworn straight to Countess Avelina rather than to either viscounty.
    // Terrain corrected 2026-11-12 (the user): the Western Vale is established as mostly level grassland, and Broadmead's own entry already calls its neighboring high ground "a long bare
    // down" (gentle, sheep-cropped downland, not a scarp or crag) — so the road network stays on open down the whole way, and real mountain terrain (scree, bare rock) only begins right at
    // the two castles, where the downs finally give out to the Ironcrags proper. Map connections only, no scenes built.
    rn1: {
      name: "The Downs Road", kind: "road", x: -8.3, y: -9.4,
      territory: "gault",
      danger: 1,
      climate: -1,
      walk: "The road climbs out of Broadmead's meadow onto the long bare down behind it, a rough carters' way worn into the turf.",
      walkVia: { rn2: "The road runs on east from Oxworth over the long bare down, a rough carters' way worn into the turf, until it starts to fall toward Broadmead's meadow." },
      info: "A road junction on the open down above Broadmead, where the way forks toward Carrowmark and the western crossing.",
      here: "The road runs along the open down, with Broadmead's meadow below and more grass rolling away on every other side."
    },
    rn2: {
      name: "Oxworth", kind: "village", x: -9.6, y: -9.5,
      territory: "gault",
      danger: 1,
      climate: -1,
      walk: "The road widens onto the open down toward a droving village, cattle pens and worn ground on every side of the drove road.",
      info: "A small droving village on the open down, cattle pens worn into the turf along its approach.",
      here: "Cattle pens and worn, trampled turf surround a cluster of low roofs on the open down."
    },
    rn3: {
      name: "The West Downs Road", kind: "road", x: -9.3, y: -7.9,
      territory: "gault",
      danger: 1,
      climate: -1,
      walk: "The road drops off the down here, with a rougher branch climbing away west toward Dennholt and a third way running south toward Fallowmere's fields.",
      walkVia: { fm: "The road climbs out of Fallowmere's fields onto the down, where a rougher branch climbs away west toward Dennholt and another way runs north-east to Broadmead." },
      info: "A three-way junction on the western down, where the road to Dennholt meets the ways down to Broadmead and Fallowmere.",
      here: "The road forks here, one way dropping toward Broadmead's meadow, another south toward Fallowmere's fields, and the third climbing west toward the castle."
    },
    fn: {
      name: "Carrowmark", kind: "fort", x: -7.6, y: -10.5,
      territory: "gault",
      danger: 0,
      climate: -1,
      walk: "The road leaves the open down here and climbs in earnest, grass giving way to scree and bare rock on the final approach to a grey castle built across the way.",
      info: "A grey stone castle where the downs give out to the Ironcrags, its walls built squarely across the one way through the mountains here.",
      here: "The castle's walls stand where the last of the downs' grass gives out to bare stone, with the real mountains climbing away behind it.",
      hereNight: "A light or two shows at the gate, and the walls are a darker shape against the black of the high country.",
      hereStorm: "Rain or sleet drives across the bare rock below the walls, blurred in the weather, the gate shut against it."
    },
    fw: {
      name: "Dennholt", kind: "fort", x: -10.6, y: -8,
      territory: "gault",
      danger: 0,
      climate: -1,
      walk: "The branch road climbs west off the down to a smaller castle set where the grass thins into bare hillside, a scatter of low cottages below its walls and a pale scar of cut stone further up the slope.",
      info: "A grey stone castle at the down's western edge, with a quarry cut into the hillside above it and a small village of quarrymen and guards below the walls.",
      here: "The castle sits where the down gives out to bare hillside, walls of grey stone over the western road, a huddle of quarrymen's cottages at its foot and the ring of picks on stone carrying down from the cut above.",
      hereNight: "A single light burns at the gate, the cottages below it dark, and the quarry above lies silent and pale in the moonlight.",
      hereStorm: "Rain sweeps the bare hillside below the walls and they run wet, the gate shut against the weather, the quarry cut running with grey water."
    },
    // House Gault's wider peerage (WESTERN_VALE_NOBILITY_PLAN.md, 2026-11-12): Dunmow (the city), the two viscounty towns Harwick and Hartwell, and their eight villages. Positions are a
    // first-guess layout, not sketched by the user yet -- open to adjustment once seen on the rendered map, same as the scarp network was. Map connections only, no scenes built. Text stays
    // environment-only per the user's rule; the peerage/politics content lives in the plan file (and later the lorebook), not here.
    dm: {
      name: "Dunmow", kind: "city", x: -11.324597407608389, y: -12.215591528494812,
      territory: "gault",
      danger: 0,
      climate: -1,
      walk: "The road comes down between hedged fields to a high stone wall, a grey lake glinting beyond the rooftops crowded behind it.",
      depart: "The watchmen at the Vale Gate wave the column past the barrier, and the freight wagons creak out onto the Vale road with their tarped linen bolts and straw-packed pottery crates swaying behind the oxen.",
      arrive: "The road comes down between hedged fields to Dunmow's high pale stone wall, Azure Lake glinting beyond the steep roofs. The gate guards wave the teams aside, and the wagons turn into the fenced lot outside the Vale Gate.",
      info: "House Gault's walled seat on the eastern shore of Azure Lake. The road through the Vale Gate leads into Loomgate.",
      here: "The city's wall stands across the fields, pale stone under a crowd of steep roofs, the lake's grey water catching the light beyond them.",
      hereNight: "Lamps burn along the wall and its gate, and the roofs behind it are a dark mass against the stars.",
      hereStorm: "Rain streams off the steep roofs, and the wall is a dark, wet line against the grey sky."
    },
    hk: {
      name: "Harwick", kind: "town", x: -11.781383076923078, y: -9.222617692307692,
      territory: "gault",
      danger: 1,
      climate: -1,
      walk: "The road rises across open ground toward Harwick's plain wall and gate, with the high ground lifting behind the roofs.",
      depart: "The guards at the gatehouse wave the column out, and the wool wagons creak down off the rising ground onto the open grass, their bales swaying under the ropes.",
      arrive: "The road rises across the last of the open ground to Harwick's plain grey wall. The guards at the gatehouse step aside, and the wagons turn in at the fenced lot beside the road, where the smell of the tan pits comes over the wall to meet them.",
      info: "A plain, solidly walled market town on rising ground, its yards busy with weavers and tanners working the wool and hides driven in from the hills.",
      here: "The town's walls stand plain and solid against the rising ground behind them, timber and grey stone with little ornament, the smell of a tannery on the wind.",
      hereNight: "Torches burn along the wall-walk, and the roofs behind it are a dark huddle.",
      hereStorm: "Rain drives across the open ground and the walls run dark and wet under the weather."
    },
    ht: {
      name: "Hartwell", kind: "town", x: -9.225703076923077, y: -10.32871076923077,
      territory: "gault",
      danger: 0,
      climate: -1,
      walk: "The road climbs gently between fields toward a broad cart gate in a limestone wall, with the earthy smell of crushed olives coming from the arches just inside.",
      depart: "The gate hands swing the bar clear, and the oil-and-hide wagons roll out of Hartwell's fenced lot onto the Vale road, casks creaking tight under oiled canvas.",
      arrive: "The road climbs gently between fields to Hartwell's limestone curtain wall and broad cart gate. The wagons pull off into the trodden grit of the fenced lot outside the arch, where the earthy smell of crushed olives drifts out from the press-houses.",
      info: "A busy market town among well-kept fields, its approach thick with carts and wagons, with an olive press running near the gate.",
      here: "Tiled roofs and storehouse gables climb the gentle rise behind Hartwell's limestone wall. The square tower of Hartwell Keep stands above them, with low arched press-houses by the cart gate below.",
      hereNight: "Lamps burn thick along the streets, busier at this hour than a town its size might suggest.",
      hereStorm: "Rain slicks the cobbles, and carts stand crowded under what shelter the eaves allow."
    },
    rm: {
      name: "Reedmere", kind: "village", x: -10.376302739793006, y: -13.00149436598995,
      territory: "gault",
      danger: 1,
      climate: -1,
      walk: "The road runs between flax fields toward a long, straight street of brick houses, with the reeds of Azure Lake at the bottom of it.",
      info: "A large village of matching brick houses, on one straight street between its flax fields and Azure Lake.",
      here: "Two straight rows of brick houses run down from the flax fields to the lake, where the reeds grow thick in the shallows."
    },
    oc: {
      name: "Oatcroft", kind: "village", x: -12.49005460927957, y: -10.848000929323415,
      territory: "gault",
      danger: 1,
      climate: -1,
      walk: "The road runs between broad fields of grain, a dark line of woods close along the west, toward thatched roofs with the lake behind them and a row of tall, pale villas along its shore.",
      info: "A farming and fishing village among broad grain fields, with a row of grand stone villas along its lakeshore.",
      here: "Thatched roofs stand among broad fields of grain, with the wood's dark eaves close along the west. Behind them a row of pale villas looks out over the lake."
    },
    cb: {
      name: "Caldby", kind: "village", x: -12.75153, y: -9.616526153846154,
      territory: "gault",
      danger: 2,
      climate: -1,
      walk: "The road climbs toward a huddle of low stone cottages set among bare, sheep-cropped hill pasture, old woods crowding the slope just beyond.",
      info: "A small hill-farming village among bare, sheep-cropped pasture, at the edge of the old woods to the west.",
      here: "Low stone cottages stand among bare, windswept pasture, sheep scattered across the open hillside and the wood's dark line close along one edge."
    },
    es: {
      name: "Esthorpe", kind: "village", x: -10.732386923076923, y: -9.224527692307692,
      territory: "gault",
      danger: 1,
      climate: -1,
      walk: "The road crosses open grassland between hedged paddocks and fenced hen-runs, with low roofs ahead and the southern hills a grey line in the distance.",
      info: "A small farming hamlet on open grassland, the hills rising a few miles to the south.",
      here: "Fieldstone and timber cottages ring an open green with a roofed well at its centre. Round straw targets stand against grassed banks along the northern edge."
    },
    ad: {
      name: "Addercombe", kind: "village", x: -11.476709999999999, y: -8.48879076923077,
      territory: "gault",
      danger: 1,
      climate: -1,
      walk: "The lane drops between split-rail orchard fences into a sheltered fold, where stone roofs sit low against the ridge.",
      info: "A small village beside an old, weathered manor house.",
      here: "Cottages crowd the lower lane beside a walled muster yard. Terraced apple trees climb the slope toward the old stone manor on a rocky shoulder above."
    },
    ml: {
      name: "Millstow", kind: "village", wealthy: true, x: -9.832870000000002, y: -11.214888461538463,
      territory: "gault",
      danger: 1,
      climate: -1,
      water: "the lake",
      fish: "lake",
      walk: "The road turns to gravel and earth between leaning fence posts and the reedy shallows of Azure Lake, with two windmills on the knoll ahead.",
      camp: "The column pulls onto the firm grass below Millstow's two windmills, within easy bucket-carry of Azure Lake's reedy shallows, and forms its half ring with the wind off the water.",
      info: "A lakeside milling village on the southeastern shore of Azure Lake, its cottages strung along the water beneath two wind-driven grain mills on the rise.",
      here: "Low cottages line the southeastern shore of Azure Lake, their thatch and shingles below two stone-and-timber windmills on a grassy knoll.",
      hereNight: "Warm lamps glow in Millstow's lakeside cottages beneath the dark silhouettes of the two windmills, while moonlight lies pale across Azure Lake.",
      hereStorm: "Whitecaps chop across Azure Lake and rain sweeps off the water across Millstow's lake road, the windmill sails reefed bare against the gale."
    },
    ox: {
      name: "Fold Crossing", kind: "road", x: -10.40457923076923, y: -11.912846153846154,
      territory: "gault",
      danger: 1,
      climate: -1,
      walk: "The road crosses open grassland here, cut by a scatter of sheepfolds, with ways splitting toward Millstow, Reedmere, Dunmow's walls and on along Verdant Way.",
      camp: "The column pulls off the gravel beside a stone sheepfold at Fold Crossing, forming its half ring on open turf with the wind sweeping across the junctions.",
      water: "the lake", // close enough to Dunmow's shore to reach it (the user's geography, 2026-11-14)
      fish: "lake",
      info: "A crossing on open grassland, named for the sheepfolds scattered along it, where the road splits toward Millstow, Reedmere, Dunmow and Verdant Way.",
      here: "The road crosses open grassland dotted with sheepfolds, with no roof close by but tracks running off toward the mill, the reeds, the city wall and the green way beyond."
    },
    pc: {
      name: "Palmcote", kind: "village", x: -8.540325384615384, y: -11.212503076923076,
      territory: "gault",
      danger: 1,
      climate: -1,
      walk: "The lane climbs between low terrace walls and rows of twisted olive trees, toward pale stone houses roofed in red tile.",
      info: "A small village on a sheltered, sun-facing slope planted with rows of silver-leaved trees, its olives picked and carted off rather than pressed on the spot.",
      here: "Palmcote's red roofs step up a south-facing slope between terraces of silver-leaved olives. A grey stone house stands behind a high wall at the crest."
    },
  rn5: {
    name: "Verdant Way", kind: "road", x: -9.476923076923077, y: -12.176923076923076,
    territory: "gault",
    danger: 1,
    climate: -1,
    walk: "The track runs on across open grass grown thick and green along its verges, with ways peeling off toward Reedmere, Fold Crossing, Millstow and Palmcote.",
    info: "A crossroads on open grassland, named for its green, overgrown verges, where paths split toward Reedmere, Fold Crossing, Millstow and Palmcote.",
    here: "The road forks here on open grassland, green verges thick on every side and no roof in sight."
  },
  rn7: {
    name: "Mossy Road", kind: "road", x: -11.284615384615385, y: -9.946153846153846,
    territory: "gault",
    danger: 1,
    climate: -1,
    walk: "The track runs damp and shaded here, moss thickening the stones along its edge, forking toward Harwick, Oatcroft, and the road east to Maple Turn.",
    water: "the lake", // close enough to Dunmow's shore to reach it (the user's geography, 2026-11-14)
    fish: "lake",
    info: "A junction on open ground, named for the moss greening the stones along it, where the way splits toward Harwick, Oatcroft and Maple Turn.",
    here: "The road forks here, moss greening the stones at its edge, with open ground stretching away on every side."
  },
  rn8: {
    name: "Maple Turn", kind: "road", x: -10.23442076923077, y: -10.001266153846155,
    territory: "gault",
    danger: 1,
    climate: -1,
    walk: "The road bends here beneath a stand of maples, with ways running on toward Oxworth, Esthorpe, Millstow, and west along Mossy Road.",
    water: "the lake", // close enough to Dunmow's shore to reach it (the user's geography, 2026-11-14)
    fish: "lake",
    info: "A bend in the road beneath a stand of maples, where the way splits toward Oxworth, Esthorpe, Millstow and Mossy Road to the west.",
    here: "The road bends here under a stand of maples, open grass rolling away on every side."
  },
    // Wild areas (2026-12-03, the user's list; plan in Resources & Quest/WILD_AREAS_PLAN.md). Broad wild ground like the Splitjaw Ravines, each a dead end with one spur, to hold
    // any number of Known Places later. Environment only: no fixed occupants, so the bounty engine can fill them any way it likes. patrol 0: claimed but not patrolled.
    bx: {
      name: "The Brackwater Marshes", kind: "marsh", x: -2.15, y: -1.2,
      territory: "scales",
      danger: 3,
      patrol: 0,
      walk: "The track from the brine sheds gives out at the last drying pans, and the way goes on over tussock and mud between creeks of brown water. Reeds close in higher than a rider, and every step has to be tested.",
      camp: "A low island of firm ground rises among the reeds, with a few stunted alders on it. It is dry enough to sleep on, though the marsh smell hangs over it and the midges never let up.",
      info: "A wide salt marsh where the Longshade gives out to the sea, cut by tidal creeks and reed beds taller than a rider. Firm ground lies in scattered islands of alder and old stone, and the ways between them shift with every high tide.",
      here: "Reeds stand head high on every side, broken by creeks of slow brown water and pools of still grey water. The ground quakes underfoot, and the air smells of salt, mud and rotting weed.",
      hereNight: "The marsh is black and loud with frogs. Water chuckles in the creeks, and pale mist lies on the pools between the reeds.",
      hereStorm: "Wind flattens the reeds in long grey waves, and rain hisses on the open water. The creeks are rising, and the firm ground is shrinking to islands."
    },
    ab: {
      name: "Ashstone Barrow", kind: "ruin", x: -1.95, y: -1.79,
      territory: "scales",
      danger: 2,
      patrol: 0,
      walk: "A faint track leaves the forest road and climbs through bracken toward a rocky hill. Near the top it meets the foot of a long stone stair, cracked and tilted, with fallen blocks of grey stone lying in the grass on either side.",
      camp: "The fallen half of a stone arch lies in the bracken at the foot of the stair, and its curve breaks the wind. The ground beside it is dry and level, though the black stones above make the place feel watched.",
      info: "An old tomb built into a rocky hill between the forest and the salt marsh. A broad stair climbs between ruined stone arches to a great wall and a dark doorway. Every stone is scorched black, as if by a fire long ago.",
      here: "A broad stair of cracked stone climbs between rows of ruined arches, some whole and some broken off, their fallen blocks lying in the bracken. At the top, a great wall of fitted stone is built into the rock of the hill. In its centre, two square pillars hold up a heavy lintel over a dark doorway, and roots hang down over it from the hilltop. Black scorch marks streak the wall, the pillars and every arch.",
      hereNight: "Under the moon the arches stand out pale against the dark, and the stair climbs toward a doorway blacker than the night. Wind moans through the broken stones, and the scorch marks look like old shadows on the walls.",
      hereStorm: "Rain streams down the great wall and spills over the steps of the stair. The black stones shine wet, and the wind howls through the arches and tears at the bracken."
    },
    hm: {
      name: "Heather Moors", kind: "hills", x: 1.4, y: -1.9,
      territory: "scales",
      danger: 2,
      patrol: 0,
      climate: -1,
      water: "a moorland stream",
      fish: "stream",
      walk: "A sheep track climbs out of the rye fields onto open moor. The field walls fall behind, and the track thins to a line through heather and grey stone before it fades out altogether.",
      camp: "A hollow among the heather, behind a tumble of grey rocks, breaks the worst of the wind. A small stream runs peat brown close by.",
      info: "Bare upland moor on the high ground of the Valen Hills, all heather, wind and grey outcrops. The limestone underneath is riddled with sinkholes and hollows, and the sheep tracks across it fade out after a mile or two.",
      here: "Heather and coarse grass roll away in every direction, broken by grey outcrops and the dark mouths of sinkholes. The wind never drops, and the only sounds are sheep and the hiss of grass.",
      hereNight: "The moor is a dark, rolling sea under the stars. Wind runs through the heather, and the outcrops stand up from it like black islands.",
      hereStorm: "Rain drives sideways across the open moor with nothing to stop it. Streams spill out of the peat, and the sinkholes roar with water."
    },
    rf: {
      name: "The Rattlestone Foothills", kind: "hills", x: 1.23, y: -5.02,
      territory: "scales",
      danger: 3,
      patrol: 0,
      climate: -2,
      walk: "A stony path leaves the pass road and climbs along the foot of the mountains. It crosses slope after slope of loose scree that clatters away underfoot, between gullies that cut up into the range.",
      camp: "An overhang at the foot of a gully gives a dry floor of grit and rock at your back. Now and then loose stones trickle down the scree with a dry rattle.",
      info: "Broken foothills under the Coldspine, along the mountains from the pass, where gullies run up into the range and scree shifts underfoot. Old diggings and rock shelters pock the slopes, and every gully ends against the mountain wall.",
      here: "Long slopes of grey scree run down from the mountain wall, cut by steep gullies full of boulders. Stones shift and rattle as you move, and the sound carries a long way.",
      hereNight: "The mountain wall is a black mass against the stars. Somewhere above, loose stone slides and rattles, then stops.",
      hereStorm: "Rain sheets down the mountainside, and the gullies run with grey water and rolling stones. The scree is on the move, and every foothold is uncertain."
    },
    cp: {
      name: "The Chalk Plains", kind: "plains", x: -9.85, y: -8.6,
      territory: "gault",
      danger: 2,
      patrol: 0,
      climate: -1,
      walk: "A track leaves the downs road and runs out across open grass. The hedges end, the turf grows short and pale over white chalk, and the land rolls on ahead with nothing to break it.",
      camp: "A dip in the turf beside an old earth bank gives a little shelter. There is no firewood to speak of, only dry grass and a few thorn trees, and the wind finds its way in from every side.",
      info: "Open wild grassland on the downs, short turf over white chalk, rolling for miles with no hedge or field wall. Old earthworks, pits and a few lone thorn trees break the skyline.",
      here: "Short turf rolls away in every direction, white chalk showing where the grass is thin. A lone thorn tree leans with the wind, and old banks of earth run across the land in long straight lines.",
      hereNight: "The plains lie pale and open under the stars. Wind moves through the grass, and the old earth banks are long dark lines across the ground.",
      hereStorm: "Rain sweeps across the open grass in grey curtains, with nowhere to shelter. The chalk turns to white slurry underfoot, and water stands in every hollow."
    },
    sh: {
      name: "The Scar Hills", kind: "hills", x: -12.45, y: -8.85,
      territory: "gault",
      danger: 3,
      patrol: 0,
      climate: -1,
      walk: "A path climbs from the town's pastures into rough hills, through gorse and bracken and around grey boulders. Ahead, bare cliffs show along the hillsides like old scars.",
      camp: "A cave mouth at the foot of a cliff gives a dry floor and a roof overhead. Gorse grows thick around the entrance and breaks the wind.",
      info: "Rough fell country at the foot of the hills south of Harwick: gorse, bracken and grey cliffs, with caves opening in the rock faces. Sheep paths wander up from the town's pastures and lose themselves among the stones.",
      here: "Gorse and bracken cover the slopes between broken grey cliffs. Dark cave mouths open in the rock faces, and ravens wheel and call above the crags.",
      hereNight: "The cliffs are pale shapes in the dark, and the cave mouths are black holes in them. Wind rattles through the gorse.",
      hereStorm: "Rain lashes the hillsides, and water pours off the cliff tops in white streams. The paths turn to mud, and the gorse bends flat in the wind."
    },
    tf: {
      name: "The Tangled Forest", kind: "forest", x: -11.5, y: -13.6,
      territory: "gault",
      danger: 3,
      patrol: 0,
      climate: -1,
      water: "the lake",
      fish: "lake",
      walk: "There is no path, only the lakeshore meadows giving way to trees. Within a few hundred paces the forest closes in, and the way goes on between thick trunks, fallen timber and moss.",
      camp: "A clearing beside a fallen giant gives room to sleep, roofed by the branches above. The ground is soft with moss and old leaves, and the lake laps somewhere beyond the trees.",
      info: "Old, close forest along the north shore of Azure Lake, where the trees grow so thick the light turns green. Its lakeward edge is drowned and boggy, and inland the ground rises into mossy stone and fallen timber.",
      here: "Old trees crowd close on every side, their branches knotted together overhead. Moss covers the stones and fallen trunks, and the air is still, damp and green.",
      hereNight: "The forest is pitch dark beneath the branches. Water drips, wood creaks, and small things stir in the undergrowth.",
      hereStorm: "Wind roars through the canopy, and branches crack and fall. Rain drips through in heavy streams, and the ground by the lake turns to standing water."
    },
    gg: {
      name: "The Gullet Gorge", kind: "hills", x: -6.75, y: -8.5,
      territory: "gault",
      danger: 3,
      patrol: 0,
      climate: -2,
      water: "the stream",
      fish: "stream",
      walk: "A path leaves the grazing land and follows a stream into the mountains. The valley narrows step by step until rock walls close in on either side, and the stream runs loud beside the way.",
      camp: "A gravel bar beside the stream, under a bend in the gorge wall, gives a level place to sleep. The rock breaks the wind, and the stream runs clean and cold.",
      info: "A deep cleft in the range east of Broadmead, its walls narrowing as it climbs, with side ravines branching off into the mountain. A stream runs loud along the bottom between walls of bare rock.",
      here: "Walls of bare rock rise steeply on either side, so close that the sky is a thin strip overhead. The stream roars along the bottom, and side ravines open off into the mountain.",
      hereNight: "The gorge is black, the sky a narrow band of stars far above. The stream fills the darkness with noise.",
      hereStorm: "The stream has risen into a brown torrent that fills the floor of the gorge. Water pours down the rock walls, and stones crash down the side ravines."
    },
    bp: {
      name: "Black Pike", kind: "town", x: 0.2, y: -5.78,
      territory: "karr",
      hiddenUntil: false,   // open from the start, unlike the rest of Stenmark (2026-12-27)
      climate: -2,
      danger: 1,
      walk: "The road runs toward a peak of black rock. Tall stone houses come into view, packed together at the foot of it.",
      info: "A town squeezed in between a black peak and a ravine. The only way past is through its gate, and most of the food brought up from the south comes in that way. The town also tans hides and makes a little ironware.",
      here: "Tall, narrow houses of dark stone are crammed between a black peak and the edge of a ravine, with flights of steps where you'd expect side streets. A wall closes off the south end. It has one gate, and the biggest building in town, a plain stone storehouse, stands right beside it. The stink of the tanneries carries this far.",
      hereNight: "Lamps burn over the gate and in the narrow windows of the town. Behind the roofs, the peak is a huge black shape that blocks out half the sky.",
      hereStorm: "The wind howls up out of the ravine and through the streets. Every shutter in town is closed, and you can't see the top of the peak."
    },
    wt: {
      name: "Wetherfell", kind: "village", x: -0.7, y: -5.64,
      territory: "karr",
      hiddenUntil: false,   // open from the start, unlike the rest of Stenmark (2026-12-27)
      climate: -2,
      danger: 1,
      walk: "The ground rises toward the mountains. Low stone walls start to cross the hillside, with a hut here and there between them.",
      info: "A sheep village scattered over a mile of hillside, right under the Coldspine. It sells wool, and a little cheese and butter.",
      here: "Wetherfell has no street. Its small stone houses are spread over a mile of hillside with low walls between them, and many are old huts with a room or two added on. Ropes run from house to house, for finding your way in heavy snow. The Coldspine rises straight up behind.",
      hereNight: "A few lit windows are scattered across the dark hillside, a long way apart. A sheep coughs somewhere behind a wall.",
      hereStorm: "You can only make out the two nearest houses through the weather. The ropes between them jerk and hum in the wind."
    },
    hg: {
      name: "Hawkrigg", kind: "village", x: 0.03, y: -6.73,
      territory: "karr",
      hiddenUntil: false,   // open from the start, unlike the rest of Stenmark (2026-12-27)
      climate: -2,
      danger: 1,
      walk: "The road climbs onto a long, bare ridge. A broken tower stands at the top of it.",
      info: "A quarry village on a high, windy ridge, below an old beacon tower. Its stone is used for buildings and furnaces all over Stenmark.",
      here: "Low stone houses stand in a line along the ridge, with their backs to the wind and hardly a window on that side. The old beacon tower above them has lost its top. Below the houses, on the sheltered side, the hill has been cut away into a deep quarry.",
      hereNight: "The backs of the houses are blank and dark, with a little lamplight showing around the corners. The broken tower stands at the top of the ridge, and the quarry below is too dark to see into.",
      hereStorm: "The wind hits the ridge so hard that you have to lean into it. The houses along the top are shut up tight, and the broken tower comes and goes in the weather."
    },
    ts: {
      name: "Thursby", kind: "village", x: 1.03, y: -5.58,
      territory: "karr",
      hiddenUntil: false,   // open from the start, unlike the rest of Stenmark (2026-12-27)
      climate: -2,
      danger: 3,
      walk: "A timber wall comes into view ahead, with the roofs of log houses showing over the top.",
      info: "A timber village behind a log wall, close to the Vermilion Weald. It sells wood, and a few hides and furs.",
      here: "Log houses are packed tight inside a timber wall, and the wall stands on blocks of old carved stone. Outside it, on the east side, are the empty plots of about twenty more houses. Nobody has built on them again.",
      hereNight: "The gate is shut, and torches burn along the top of the wall. Their light reaches as far as the empty plots on the east side. Past those, you can't see anything.",
      hereStorm: "The gate is shut against the weather, and the timber wall creaks in the wind. The log houses behind it are only dark shapes."
    },
    dr: {
      name: "Drovers' Way", kind: "road", x: -1.65, y: -6.26,
      territory: "karr",
      hiddenUntil: false,   // open from the start, unlike the rest of Stenmark (2026-12-27)
      climate: -2,
      danger: 1,
      walk: "The road crosses open moor, with tall poles set along one side of it.",
      camp: "A slab of rock leans out over a patch of dry ground, a short way off the road. Somebody has left a ring of blackened stones there.",
      info: "A road over the open moor, used for driving sheep and cattle to market.",
      here: "The road is laid with crushed black slag from the furnaces, and it crunches underfoot. Brown grass and heather stretch away on both sides. A low wall along one edge stops the animals from straying, and tall poles mark the way for when the snow is deep.",
      hereNight: "You find your way from one pole to the next. The wind hisses in the grass, and there isn't a light anywhere.",
      hereStorm: "There's nothing out here to stop the wind. You can see the next pole along the road, but not the one after it."
    },
    pr: {
      name: "The Pike Road", kind: "road", x: -0.93, y: -6.96,
      territory: "karr",
      hiddenUntil: false,   // open from the start, unlike the rest of Stenmark (2026-12-27)
      climate: -2,
      danger: 1,
      walk: "The black road goes on between poles and low walls, up one long rise and down the next.",
      camp: "There's a hollow in the rocks above the road, deep enough to keep the wind off you and a fire. The heather in front of it has been trodden flat.",
      info: "A road over the high moor. On a clear day you can see the black peak above the town of Black Pike, away to the southeast.",
      here: "Wagons have ground the black slag on the road nearly to gravel. Moorland rolls away on every side, broken up by grey rocks, and a line of jagged mountains stands along the north.",
      hereNight: "The moor is dark in every direction. The poles beside the road show as thin black lines against the sky.",
      hereStorm: "The wind drives straight across the road. The mountains have disappeared, and so has most of the moor."
    },
    se: {
      name: "The Spear Road", kind: "woodroad", x: 1.07, y: -6.67,
      territory: "karr",
      hiddenUntil: false,   // open from the start, unlike the rest of Stenmark (2026-12-27)
      climate: -2,
      danger: 3,
      walk: "The trees close in on both sides, until the road is only as wide as one cart.",
      camp: "There's a gap between the trees wide enough for a bedroll and a fire. You can't see the road from here, or much of anything else.",
      info: "A narrow road through thick woods, near the eastern edge of Stenmark.",
      here: "Big old trees crowd the road, and their roots push out through the banks on either side. The road itself is packed earth and flat stones, and it bends so often that you can never see far ahead.",
      hereNight: "It's so dark under the trees that you can't see more than a few steps into them. Something small moves through the brush, stops, and moves again.",
      hereStorm: "The trees groan and knock together overhead. Broken branches have come down across the road."
    },
    kd: {
      name: "Keldrow", kind: "village", x: -2.55, y: -6.8,
      territory: "karr",
      hiddenUntil: false,   // open from the start, unlike the rest of Stenmark (2026-12-30)
      climate: -2,
      danger: 2,
      walk: "A cluster of stone houses comes into view below the mountains, with steam drifting up from the middle of them.",
      info: "A village under the Coldspine that boils salt from a warm spring for the Baron. Half of its houses stand empty. Its market sells salt and a little honey.",
      here: "Half of the stone houses in Keldrow are empty. Their doors and shutters are gone, and through some of them you can see the moor on the other side. Smoke is pouring out of one long building in the middle of the village, and steam drifts up from the spring beside it. There's a row of beehives along the top of a high wall.",
      hereNight: "About half of the houses have a light in them, and the rest are dark, with black gaps where the doors used to be. One long building beside the spring is still smoking.",
      hereStorm: "The wind blows straight through the empty houses and out the other side. Every house that still has shutters has closed them, and the steam is torn off the spring as fast as it rises."
    },
    as: {
      name: "Ashbrook", kind: "village", x: -3.99, y: -8.12,
      territory: "karr",
      hiddenUntil: false,   // open from the start, unlike the rest of Stenmark (2026-12-30)
      climate: -2,
      danger: 2,
      empty: true,   // burned in the summer of 428 and left in ruins (STENMARK_PLAN.md)
      walk: "Rows of chimneys come into view ahead. Most of the houses that went with them are gone.",
      info: "A farming village that burned to the ground. Nobody lives there, and nobody has rebuilt it.",
      here: "Ashbrook has burned down. Rows of stone chimneys stand over what's left of about eighty houses, and the walls that haven't fallen are black with soot. A big manor house has lost its roof. Only one building wasn't touched, a plain stone hall right in the middle of it all, and its door is locked.",
      hereNight: "The chimneys stand in rows against the sky. There isn't a light or a sound anywhere in the village.",
      hereStorm: "The wind moans in the chimneys, and now and then a loose stone falls out of a wall. The only whole roof left is on the hall, and the hall is locked."
    },
    un: {
      name: "The Underspine", kind: "road", x: -3.4, y: -7.36,
      territory: "karr",
      hiddenUntil: false,   // open from the start, unlike the rest of Stenmark (2026-12-30)
      climate: -2,
      danger: 2,
      walk: "The mountains come right down to one side of the road. On the other side, the ground drops away to open moor.",
      camp: "A boulder as big as a house has come to rest beside the road, with a dry hollow under one side of it. It looks as if it has been there for a very long time.",
      info: "A lonely road along the foot of the Coldspine, with the mountains on one side and open moor on the other.",
      here: "The road runs so close to the foot of the Coldspine that the mountains block out half the sky. Slabs of rock have come down the slopes over the years, and they lie in the grass on both sides. A few of the tall poles that mark the road have been knocked flat.",
      hereNight: "The mountains are a solid black wall along one side of the road. Now and then, loose stones rattle down somewhere above you.",
      hereStorm: "You can't see the mountains, even though they're right beside you. Whenever the wind drops, you can hear rocks sliding somewhere above the road."
    },
    hv: {
      name: "Old Harvest Road", kind: "road", x: -2.58, y: -7.82,
      territory: "karr",
      hiddenUntil: false,   // open from the start, unlike the rest of Stenmark (2026-12-30)
      climate: -2,
      danger: 1,
      walk: "The road runs between low field walls. Nobody has planted anything behind them for a long time.",
      camp: "There's a barn without a roof a short way off the road. Two of its walls still meet in a corner, and the ground there is dry.",
      info: "An old road through fields that nobody farms any more. It was built for grain wagons.",
      here: "The road is wide enough for two wagons to pass, but the grass has grown in over one side of it. Low walls mark out small fields, and most of them have gone back to heather and moor grass. Grey mountains stand along the skyline.",
      hereNight: "The old field walls are thin dark lines, running off on both sides until you lose sight of them. An owl calls now and then, somewhere out in the grass.",
      hereStorm: "The wind comes over the low walls and presses the grass flat. You can see the nearest field on each side of the road, and nothing past it."
    },
    hr: {
      name: "Harrock", kind: "fort", x: 0.59, y: -7.59,
      territory: "karr",
      hiddenUntil: false,   // open from the start, unlike the rest of Stenmark (2027-01-01)
      climate: -2,
      danger: 3,
      walk: "A huge rock stands alone on the moor ahead, with a square fort on top of it.",
      info: "The middle one of the three forts that guard Stenmark's eastern border. It's farther back from the Vermilion Weald than the other two, so that it can send help to either of them. The Red Wardens hold it.",
      here: "A square stone fort sits on top of a huge rock, high enough to see for miles in every direction. At the bottom there's a wide walled yard with a long row of stables. Off to the east, the edge of the Vermilion Weald is a dark red line.",
      hereNight: "The fort is a square black shape up on its rock, with a fire burning at each corner. There are lights down in the yard as well, and you can hear horses in the stables.",
      hereStorm: "The wind batters the rock, and the fort on top of it keeps disappearing in the weather. The gate to the yard is shut."
    },
    fe: {
      name: "Fenward", kind: "fort", x: 2, y: -5.92,
      territory: "karr",
      hiddenUntil: false,   // open from the start, unlike the rest of Stenmark (2027-01-01)
      climate: -2,
      danger: 3,
      walk: "The ground turns soft on both sides of the road, and a low fort comes into view ahead, with dark woods behind it.",
      info: "The southern of the three forts that face the Vermilion Weald, on low, wet ground. The Red Wardens hold it.",
      here: "A low stone fort stands in the middle of wet ground, with a wide ditch of brown water all the way around it. A plank bridge crosses the ditch to the gate. The reddish-brown trees of the Vermilion Weald start close behind the fort, and everything nearer than that has been cut down to stumps.",
      hereNight: "Lanterns hang along the wall and over the bridge, and their light shivers on the water in the ditch. The woods behind the fort are completely black.",
      hereStorm: "The gate is shut, and the planks of the bridge are slick. Behind the fort, the whole forest is roaring in the wind."
    },
    cc: {
      name: "The Charcoal Road", kind: "road", x: -3.11, y: -8.67,
      territory: "karr",
      hiddenUntil: false,   // open from the start, unlike the rest of Stenmark (2026-12-30)
      climate: -2,
      danger: 1,
      walk: "The road crosses open moor. Bits of charcoal have been ground in between its stones by passing wagons.",
      camp: "A round patch of bare black ground lies just below the road, with a bank of earth around it to keep the wind off. Somebody used to burn charcoal here.",
      info: "A wagon road over the open moor, used for carrying charcoal to the furnaces.",
      here: "The road is black slag, with bits of charcoal ground in between the stones where they fell off the wagons. Brown moor slopes away on both sides. Here and there you can see a round black patch where somebody once burned charcoal, and hardly anything has grown back.",
      hereNight: "It's hard to tell the black road from the dark moor. You keep the tall poles on one side of you and go slowly.",
      hereStorm: "There's no shelter anywhere along this stretch. The wind shoves at you from the side, and you can barely make out the edges of the road."
    },
    or: {
      name: "Orecart Cross", kind: "road", x: -3.96, y: -9.13,
      territory: "karr",
      hiddenUntil: false,   // open from the start, unlike the rest of Stenmark (2026-12-30)
      climate: -2,
      danger: 1,
      walk: "The road comes to a wide crossroads on the open moor, cut into deep ruts by heavy wagons.",
      camp: "There's a square of flat ground behind the marker stone, with a low wall on three sides. It looks like a place for resting horses.",
      info: "A crossroads on the open moor, used by wagons carrying iron ore.",
      here: "Several roads meet here, at a tall stone with arrows cut into it. The names beside the arrows have worn away. The ground all around is red from the ore that has spilled out of wagons, and the ruts are deep enough to trip over.",
      hereNight: "The marker stone stands up black in the middle of the crossroads. In the dark, every road away from it looks the same.",
      hereStorm: "You stand behind the marker stone to get your breath back. From here you can't see more than a few yards down any of the roads."
    },
    dt: {
      name: "Drossgate", kind: "fort", x: -4.33, y: -10.14,
      territory: "karr",
      hiddenUntil: false,   // open from the start, unlike the rest of Stenmark (2027-01-01)
      climate: -2,
      danger: 2,
      walk: "The road follows the bottom of a narrow valley, toward a high black bank with a wall along the top.",
      info: "The Baron's western fort, on a high bank of black furnace waste. It guards Stenmark against House Gault.",
      here: "A stone wall and three towers stand on top of a high black bank that fills the valley from one side to the other. The bank is made of furnace waste, and nothing grows on it. One long stretch of the wall is a lighter color than the rest, where it's been rebuilt. The wind comes over the top and never really stops.",
      hereNight: "Three towers show black against the sky, with a light at the top of each one. The bank below them is so dark that you can't see where the road starts to climb.",
      hereStorm: "The wind pours down the valley and whistles around the three towers. Black grit blows off the bank and stings your face."
    },
    sb: {
      name: "Stainbeck", kind: "village", x: -3.27, y: -9.85,
      territory: "karr",
      hiddenUntil: false,   // open from the start, unlike the rest of Stenmark (2027-01-01)
      climate: -2,
      danger: 1,
      walk: "The road turns red underfoot, and then it drops down toward a village on both sides of a rust-brown stream.",
      info: "An iron-mining village near the border with House Gault. The mine is the Baron's, and there's a barracks beside it. Its market sells iron ore.",
      here: "More than a hundred houses are squeezed together along a rust-brown stream, and the mud has stained all of them red up to about the height of your knee. On the far side of the bridge there's a yard full of ore wagons, and a road climbs from there to the mine. A low wall goes around the mine and the yard, and then it stops. The last row of houses is on the other side of it.",
      hereNight: "There are lights in the windows all along the stream, and two more up the hill, one at the mine and one on a wooden platform above the wall. The water looks black from here.",
      hereStorm: "The stream is roaring, and red water is pouring down the road from the mine. Every shutter in the village is closed."
    },
    ig: {
      // Added in the Overworld tab: walk, info and here are placeholders. Rewrite them (land and buildings only).
      name: "Iron Gap", kind: "road", x: -5.35, y: -10.46,
      territory: "karr",
      climate: -2,
      danger: 2,
      walk: "The way runs on over open ground.",
      info: "A stretch of open road.",
      here: "A stretch of open road lies here."
    },
    br: {
      // Added in the Overworld tab: walk, info and here are placeholders. Rewrite them (land and buildings only).
      name: "The Barred Road", kind: "road", x: -6.53, y: -10.53,
      territory: "gault",
      hiddenUntil: "stenmark_open",   // the Vale's side of the road to Iron Gap: it opens with Stenmark
      climate: -1,
      danger: 0,
      walk: "The way runs on over open ground.",
      info: "A stretch of open road.",
      here: "A stretch of open road lies here."
    },
    sf: {
      // Added in the Overworld tab: walk, info and here are placeholders. Rewrite them (land and buildings only).
      name: "Silver Fork", kind: "road", x: -2.23, y: -9.33,
      territory: "karr",
      climate: -2,
      danger: 1,
      walk: "The way runs on over open ground.",
      info: "A stretch of open road.",
      here: "A stretch of open road lies here."
    },
    cd: {
      name: "Coldhearth", kind: "ruin", x: -4.88, y: -8.97,
      territory: "karr",
      hiddenUntil: false,   // open from the start, unlike the rest of Stenmark (2026-12-30)
      climate: -2,
      danger: 2,
      walk: "A rough track leads to a group of stone houses, most of them without roofs. Nothing moves between them.",
      camp: "One of the houses still has half its roof. The fireplace is bare and swept clean, and there's enough dry floor beside it to sleep on.",
      info: "An old mining village at the end of a rough track. The ore ran out, and everyone left a long time ago.",
      here: "Forty or so stone houses stand around the mouth of a flooded mine. Most of the roofs have fallen in, and grass is growing in the doorways. You look into a few of the houses, and every fireplace has been swept clean. There isn't a trace of ash in any of them.",
      hereNight: "The empty houses stand dark around the mine. Water drips somewhere inside it, and it's so quiet that you can hear every drop.",
      hereStorm: "The wind howls in the old chimneys, and loose slates slide off what's left of the roofs. Even with walls all around you, there isn't much shelter."
    },
    bd: {
      // Added in the Overworld tab: walk, info and here are placeholders. Rewrite them (land and buildings only).
      name: "Brandreth", kind: "town", x: -0.93, y: -8.01,
      territory: "karr",
      climate: -2,
      danger: 1,
      info: "A town.",
      here: "A town lies here."
    },
    hl: {
      // Added in the Overworld tab: walk, info and here are placeholders. Rewrite them (land and buildings only).
      name: "Haverdale", kind: "village", x: -1.79, y: -8.4,
      territory: "karr",
      climate: -2,
      danger: 1,
      info: "A village.",
      here: "A village lies here."
    },
    kb: {
      // Added in the Overworld tab: walk, info and here are placeholders. Rewrite them (land and buildings only).
      name: "Kettleby", kind: "village", x: -0.08, y: -8.35,
      territory: "karr",
      climate: -2,
      danger: 1,
      info: "A village.",
      here: "A village lies here."
    },
    wn: {
      name: "The Whin Hills", kind: "hills", x: -1.82, y: -7.37,
      territory: "karr",
      hiddenUntil: false,   // open from the start, unlike the rest of Stenmark (2026-12-30)
      climate: -2,
      danger: 2,
      walk: "The track climbs into low, rough hills covered in heather and gorse. The thorns grow so close that they catch at your clothes.",
      camp: "There's a hollow in the rocks with thick gorse on three sides. Nothing could get to you through that without making a lot of noise.",
      info: "Rough, empty hills covered in heather and thorny gorse. A track runs through them, but it isn't used much.",
      here: "Heather and thorny gorse cover the hills, with grey rock showing through in between. Narrow animal paths wind off into it and stop at nothing. There are holes in the ground, some of them as wide as a cart, so you watch where you're going.",
      hereNight: "You can't tell the heather from the holes in the ground, so you stay on the track. Small animals rustle in the gorse on both sides.",
      hereStorm: "The wind roars over the tops of the hills and shakes the gorse. It's hard to follow the track, and even harder to see the holes beside it."
    },
    fr: {
      // Added in the Overworld tab: walk, info and here are placeholders. Rewrite them (land and buildings only).
      name: "Furnace Road", kind: "road", x: 0.55, y: -8.85,
      territory: "karr",
      climate: -2,
      danger: 2,
      walk: "The way runs on over open ground.",
      info: "A stretch of open road.",
      here: "A stretch of open road lies here."
    },
    ws: {
      name: "Wolfscar", kind: "fort", x: 1.65, y: -8.85,
      territory: "karr",
      hiddenUntil: false,   // open from the start, unlike the rest of Stenmark (2027-01-01)
      climate: -2,
      danger: 3,
      walk: "The road climbs toward a long cliff of bare grey rock, with a fort built along the top of it.",
      info: "The northern of the three forts that face the Vermilion Weald. The Red Wardens hold it.",
      here: "A stone fort runs along the top of a grey cliff, and a steep road cut into the rock is the only way up. Below the cliff, the ground has been cleared for a few hundred yards. After that the Vermilion Weald begins, in one long line of trees with reddish-brown bark.",
      hereNight: "Fires burn in iron baskets along the top of the wall. They light up the cleared ground below the cliff, but not the trees on the far side of it.",
      hereStorm: "The wind howls along the cliff, and the steep road up it is slick. You can only just make out the wall at the top."
    },
    kg: {
      // Added in the Overworld tab: walk, info and here are placeholders. Rewrite them (land and buildings only).
      name: "Kolgarth", kind: "village", x: 0.13, y: -9.52,
      territory: "karr",
      climate: -2,
      danger: 1,
      info: "A village.",
      here: "A village lies here."
    },
    ag: {
      // Added in the Overworld tab: walk, info and here are placeholders. Rewrite them (land and buildings only).
      name: "Argill", kind: "village", x: -1.72, y: -9.81,
      territory: "karr",
      climate: -2,
      danger: 1,
      info: "A village.",
      here: "A village lies here."
    },
    kr: {
      // Added in the Overworld tab: walk, info and here are placeholders. Rewrite them (land and buildings only).
      name: "Keep Road", kind: "road", x: -0.9, y: -9.04,
      territory: "karr",
      climate: -2,
      danger: 0,
      walk: "The way runs on over open ground.",
      info: "A stretch of open road.",
      here: "A stretch of open road lies here."
    },
    kk: {
      // Added in the Overworld tab: walk, info and here are placeholders. Rewrite them (land and buildings only).
      name: "Karr's Keep", kind: "fort", x: -0.77, y: -9.84,
      territory: "karr",
      climate: -2,
      danger: 0,
      info: "A fort.",
      here: "A fort lies here."
    },
    mr: {
      name: "The Muster Road", kind: "road", x: 1.11, y: -8.18,
      territory: "karr",
      hiddenUntil: false,   // open from the start, unlike the rest of Stenmark (2027-01-01)
      climate: -2,
      danger: 3,
      walk: "The road runs over open moor, worn wide and smooth by marching feet. The edge of a forest follows it, about a mile to the east.",
      camp: "There's a dip in the ground on the side of the road away from the trees, with a ring of blackened stones at the bottom. Nobody in the forest could see a fire down there.",
      info: "The road between the forts of Harrock and Wolfscar. It crosses open moor, with the Vermilion Weald never far away.",
      here: "The road is wide enough for ten people to march side by side, and the black slag has been worn smooth. Empty moor lies to the west. About a mile to the east is the edge of the Vermilion Weald, and there's nothing at all between you and the trees.",
      hereNight: "The forest is a black strip along the east. Something cries out over there, and then something else answers it.",
      hereStorm: "The wind crosses the moor with nothing to slow it down. You can't see the forest anymore, and you'd feel better if you could."
    },
    vwn: {
      name: "Vermilion Weald North", kind: "forest", x: 2.74, y: -8,
      territory: "wilds",
      wild: true,
      hiddenUntil: false,   // open from the start, unlike the rest of Stenmark (2027-01-01)
      climate: -2,
      danger: 3,
      walk: "There's no road here, only the gaps between the trees. Every trunk is wider than a wagon, and the bark is the color of rust.",
      camp: "Two big roots make a dry corner against the side of a trunk. It's a good place to sleep, as long as you don't wonder what else has used it.",
      info: "The northern end of the Vermilion Weald, past Wolfscar. There's no road through it, and the Red Wardens do what they can to stop whatever comes out.",
      here: "The ground is rough and full of grey boulders, and some of the trees have grown right over them, with their roots wrapped around the stone. The bark is a deep red-brown. Fallen needles cover everything, so you hardly make a sound when you walk.",
      hereNight: "It's so dark under the trees that you walk with one hand out in front of you. Something heavy is moving around not far away, and it stops whenever you do.",
      hereStorm: "The storm is up in the treetops, far above you, and only a little of it gets down here. Now and then it brings a branch as thick as you are down with it."
    },
    vw: {
      name: "Vermilion Weald", kind: "forest", x: 1.92, y: -7.32,
      territory: "wilds",
      wild: true,
      hiddenUntil: false,   // open from the start, unlike the rest of Stenmark (2027-01-01)
      climate: -2,
      danger: 3,
      walk: "An animal trail winds in between the trees. You haven't seen a stump for miles. Nobody cuts wood in here.",
      camp: "A giant tree has fallen, and there's a dry gap underneath it, big enough to lie down in. You check it twice before you do.",
      info: "The great forest on Stenmark's eastern border, named for its red-brown bark. There's no road through it, and people don't go in unless they have to.",
      here: "The trees are enormous, with red-brown bark as thick as your hand, and their branches don't start until far above your head. A narrow trail goes off between them. One of the trunks has claw marks in it, higher than you can reach. Off to the east the ground drops away into a bog, where dead trees stand in black water.",
      hereNight: "You can see the nearest trunks and nothing behind them. The only pale thing in here is the water, a long way off between the trees. You'd rather not know what lives in it.",
      hereStorm: "The treetops are thrashing around far above you, and the whole forest creaks. Needles come down in handfuls. You stay well away from the dead trees."
    },
    vws: {
      name: "Vermilion Weald South", kind: "forest", x: 2.75, y: -6.53,
      territory: "wilds",
      wild: true,
      hiddenUntil: false,   // open from the start, unlike the rest of Stenmark (2027-01-01)
      climate: -2,
      danger: 3,
      walk: "The ground gets softer the farther in you go. You step from root to root, because the roots are the only part you can trust.",
      camp: "There's one dry hump of ground, with a tree on top of it. You'll have to share it with the roots.",
      info: "The southern end of the Vermilion Weald, behind Fenward. The ground is boggy, and there's no road through it.",
      here: "Black pools lie between the red trunks. Some of the trees have drowned, and they're still standing there, bare and grey. The only way through is an animal trail along the higher ground, and in places it's barely as wide as your boots.",
      hereNight: "You can't tell the ground from the water until you put your foot on it. Something cries out across the bog, and it doesn't sound like a bird.",
      hereStorm: "The wind is knocking over the dead trees out in the bog. You hear a long crack, and then a crash, and then the next one starts to creak."
    },
  };

  // Each way between two tiles, in miles. Every way works both directions.
  var EDGES = [
    ["pv", "r1", 8],
    ["r1", "r2", 8],
    ["pv", "ar1", 8],
    ["ar1", "ar2", 8],
    ["ar2", "af", 8],
    ["r1", "bw", 6],
    ["ar1", "mc", 6],
    ["af", "cf", 8],
    ["cf", "sw", 8],
    ["cf", "fv", 8],
    ["af", "rv", 8],
    ["rv", "wf", 9],
    ["af", "lc", 7],
    ["lc", "wf", 8],
    // The Splitjaw is a dead-end mountain approach, not a road and not a pass through the Coldspine.
    ["wf", "sj", 4, "overland"],
    ["lc", "bs", 7],
    ["mc", "lc", 10],
    ["r2", "r3", 8],
    // The Ashrun Cutoff (the user, 2026-11-01): a road from Ashrun Mouth north-east across the middle of the map to the Crossfield Road, so the centre is not empty. 14 miles in all, my number from the drawn length, in two halves of seven round a tile at the middle (the user drew a circular node there).
    ["r2", "ac", 7],
    ["ac", "cf", 7],
    // Forest links are map travel connections, not roads or maintained tracks: overland, twice the time a road mile takes.
    ["r3", "lf", 6, "overland"],
    ["lf", "tm", 6, "overland"],
    ["lf", "fo", 6, "overland"],
    ["r3", "tm", 8],
    ["tm", "fv", 6],
    ["tm", "fo", 9],
    // The forest round Ashrun Holt (the user's sketch): the village to each of three tiles, West Longshade to Upper Longshade, and West Longshade back to the Longshade, all pathless; the timber road below is the exception.
    ["fo", "ua", 6, "overland"],
    ["fo", "ln", 5, "overland"],
    ["fo", "le", 5, "overland"],
    ["ua", "ln", 7, "overland"],
    // The timber road: Timbermouth to Northeast Longshade to Upper Longshade (both woodroad tiles), a real road, not pathless.
    ["tm", "le", 5],
    ["ln", "le", 5],
    ["ua", "lf", 10, "overland"],
    // Fellgate: the timber road runs on west from Upper Longshade to the fort (a real road, so it can be supplied); West Longshade to the fort is pathless forest.
    ["fg", "ln", 6],
    ["fg", "ua", 5, "overland"],
    // The Deep Longshade (hidden until its quest is done): two and three miles of pathless forest, from the dungeon's own step counts to the grove.
    ["dl", "lf", 2, "overland"],
    ["dl", "ua", 3, "overland"],
    // The Western Vale (the user's sketch): Fellgate's western gate, along the wagon road to Langston.
    ["fg", "wv", 8],
    ["wv", "lg", 8],
    // Roi's Grove (hidden until the visit to Tomlin is done): a seldom-used dirt track to Langston and another to Western Vale Road.
    ["lg", "rg", 6, "track"],
    // Westwood (hidden until the mayor's map is in hand): forest paths from Langston's west side.
    ["lg", "ww", 6, "track"],
    // The placeholder road to the north-west and village to the north (the user, 2026-11-01): real roads, 8 and 7 miles (my numbers; pulled in to about 70% of the drawn distance at the user's request, 2026-11-01).
    ["lg", "nw", 8],
    ["lg", "nv", 7],
    // The roads drawn between the new places (the user, 2026-11-01): Barolo to the road tile, and the road tile to Broadmead and Fallowmere, which join each other; miles from the drawn lengths (my numbers).
    ["nw", "nv", 5],
    ["nw", "bm", 10],
    ["bm", "fm", 9],
    ["fm", "nw", 8],
    // The small forest trails drawn through Westwood (the user, 2026-11-01): from the road tile down to Westwood, and on to Roi's Grove (both hidden until their flags are set, like the tracks to them).
    ["nw", "ww", 5, "track"],
    ["ww", "rg", 6, "track"],
    ["rg", "wv", 7, "track"],
    // House Gault's wider peerage (WESTERN_VALE_NOBILITY_PLAN.md, 2026-11-12): Dunmow, Harwick, Hartwell and their eight villages, first drawn in Inkscape.
    // Every tile and road in this file is now edited in the Overworld tab of the planning tools (tools/overworld_tool.js), or by hand; the GEN marks below are left from the retired script.
    // GEN:BEGIN places
    ["bm", "rn1", 6],
    ["rn1", "fn", 7],
    ["rn1", "rn2", 7],
    ["rn2", "rn3", 8],
    ["bm", "rn3", 8],
    ["rn3", "fm", 7],
    ["fw", "rn3", 7],
    ["es", "fw", 7],
    ["es", "rn2", 6],
    ["cb", "hk", 7],
    ["hk", "es", 6],
    ["cb", "oc", 7],
    ["rn2", "rn8", 6],
    ["es", "rn8", 6],
    ["hk", "rn7", 6],
    ["rm", "dm", 7],
    ["rm", "rn5", 7],
    ["rn5", "ml", 7],
    ["ml", "ox", 6],
    ["rn8", "ml", 7],
    ["ht", "ml", 7],
    ["ht", "rn2", 6],
    ["ht", "pc", 7],
    ["fn", "pc", 7],
    ["oc", "rn7", 7],
    ["ad", "fw", 7],
    ["ox", "rm", 7],
    ["rn7", "rn8", 6],
    ["dm", "ox", 6],
    ["rn1", "ht", 7],
    ["pc", "rn5", 8],
    ["ox", "rn5", 6],
    ["hk", "ad", 6],
    // GEN:END places
    // Wild area spurs (2026-12-03): a dirt track over open ground, rough ground through marsh, scree and gorge, overland through forest.
    ["bw", "bx", 7, "rough"],
    ["mc", "hm", 6, "track"],
    ["sw", "rf", 7, "rough"],
    ["rn3", "cp", 5, "track"],
    ["hk", "sh", 4, "rough"],
    ["rm", "tf", 8, "overland"],
    ["bm", "gg", 6, "rough"],
    // The Ashstone Barrow (2026-12-05): the Act 2 ruin of the Amulet quest, a track off the forest road.
    ["r3", "ab", 5, "track"],
    ["sw", "bp", 7],
    ["bp", "ts", 6],
    ["bp", "wt", 6],
    ["hg", "bp", 7],
    ["pr", "hg", 7],
    ["dr", "wt", 7],
    ["dr", "pr", 7],
    ["hg", "se", 7],
    ["se", "ts", 7],
    ["dr", "kd", 7],
    ["kd", "un", 6],
    ["un", "as", 6],
    ["hv", "kd", 7],
    ["hv", "un", 6],
    ["se", "fe", 8],
    ["fe", "ts", 7],
    ["as", "cc", 7],
    ["cc", "hv", 7],
    ["hr", "se", 7],
    ["hr", "hg", 7],
    ["or", "cc", 7],
    ["or", "as", 7],
    ["or", "dt", 6],
    ["fn", "br", 6],
    ["br", "ig", 7],
    ["ig", "dt", 6],
    ["sb", "or", 7],
    ["dt", "sb", 7],
    ["or", "cd", 6, "rough"],
    ["sb", "sf", 7],
    ["sf", "cc", 7],
    ["pr", "bd", 7],
    ["bd", "kb", 6],
    ["bd", "hl", 6],
    ["sf", "hl", 7],
    ["hl", "hv", 7],
    ["wn", "hv", 6, "track"],
    ["kb", "hr", 6],
    ["kb", "fr", 6],
    ["fr", "ws", 7],
    ["fr", "kg", 6],
    ["ag", "sf", 6],
    ["kr", "kb", 7],
    ["kr", "hl", 7],
    ["kr", "bd", 6],
    ["ag", "kk", 7],
    ["kk", "kg", 7],
    ["kk", "kr", 6],
    ["ws", "mr", 6],
    ["mr", "hr", 5],
    ["mr", "fr", 6],
    ["cp", "es", 6, "track"],
    ["nv", "gg", 6, "rough"],
    ["wn", "pr", 7, "track"],
    ["vwn", "ws", 7, "track"],
    ["vwn", "mr", 8, "track"],
    ["vwn", "vw", 7, "track"],
    ["vw", "hr", 8, "track"],
    ["vw", "se", 6, "track"],
    ["fe", "vws", 5, "track"],
    ["vws", "vw", 8, "track"],
  ];

  // Is a tile on the map yet? A tile with a requires (the name of a saved flag) is hidden, and cannot be routed to or through, until that flag is true. Read from the live stats, so it opens the moment the flag is set.
  function flagSet(flag) { var v = (root.stats || {})[flag]; return v === true || v === "true"; }
  // Is a tile drawn at all? Not while its own hiddenUntil flag, or its territory's, is unset.
  function hiddenFlag(id) { var n = NODES[id], t = n && TERRITORIES[n.territory]; return (n && n.hiddenUntil !== undefined ? n.hiddenUntil : t && t.hiddenUntil) || ""; }
  function isShown(id) { var f = hiddenFlag(id); return !!NODES[id] && (!f || flagSet(f)); }
  function isOpen(id) {
    var n = NODES[id];
    if (!n || !isShown(id)) return false;
    return !n.requires || flagSet(n.requires);
  }

  var adj = {};
  Object.keys(NODES).forEach(function (id) { adj[id] = []; });
  EDGES.forEach(function (e) {
    var terrain = e[3] || "road", T = TERRAIN[terrain];
    if (!T || !(T.pace > 0)) return;   // a blocked way is drawn on the map but never walked
    adj[e[0]].push({ to: e[1], miles: e[2], terrain: terrain, pace: T.pace });
    adj[e[1]].push({ to: e[0], miles: e[2], terrain: terrain, pace: T.pace });
  });

  // The QUICKEST way from one tile to another (by time, so a mile of pathless forest counts double), by Dijkstra: the map is tiny, so a plain scan is enough.
  function route(from, to) { return quickest(from, to, false); }
  // The way a wagon goes (2026-12-31, the user): only on "road", never on a dirt track or across country, so a new track on the map never moves a caravan (caravan-data.js,
  // hall_escort.txt). tools/freight_routes.js keeps the trade's wagons to the roads the same way. tools/check_overworld_map.js checks that every caravan line has such a way.
  function wagonRoute(from, to) { return quickest(from, to, true); }
  function quickest(from, to, roadsOnly) {
    if (!isOpen(from) || !isOpen(to)) return { ok: false, path: [], legs: [], miles: 0, minutes: 0 };
    var dist = {}, prev = {}, done = {};
    Object.keys(NODES).forEach(function (id) { dist[id] = Infinity; });
    dist[from] = 0;
    for (; ;) {
      var cur = null, best = Infinity;
      Object.keys(dist).forEach(function (id) { if (!done[id] && dist[id] < best) { best = dist[id]; cur = id; } });
      if (cur === null || cur === to) break;
      done[cur] = true;
      adj[cur].forEach(function (n) {
        if (!isOpen(n.to) || (roadsOnly && n.terrain !== "road")) return;
        var d = dist[cur] + n.miles * n.pace;
        if (d < dist[n.to]) { dist[n.to] = d; prev[n.to] = cur; }
      });
    }
    if (dist[to] === Infinity) return { ok: false, path: [], legs: [], miles: 0, minutes: 0 };
    var path = [to];
    while (path[0] !== from) path.unshift(prev[path[0]]);
    // one entry per road walked, so a journey can be charged leg by leg (the weather changes while you walk)
    var legs = [], miles = 0, minutes = 0;
    for (var i = 0; i < path.length - 1; i++) {
      var m = 0, pace = 100, terrain = "road";
      // the cheapest way between the two tiles, if a pair were ever joined twice
      var bestCost = Infinity;
      adj[path[i]].forEach(function (n) { if (n.to === path[i + 1] && !(roadsOnly && n.terrain !== "road") && n.miles * n.pace < bestCost) { bestCost = n.miles * n.pace; m = n.miles; pace = n.pace; terrain = n.terrain; } });
      var mins = Math.round(m * MINUTES_PER_MILE * pace / 100);
      legs.push({ from: path[i], to: path[i + 1], miles: m, pace: pace, terrain: terrain, minutes: mins });
      miles += m; minutes += mins;
    }
    return { ok: true, path: path, legs: legs, miles: miles, minutes: minutes };
  }

  // Tolls (2026-12-03, the user's design): a gate that charges a rider for crossing INTO a territory, once a day. Two gates: Fellgate's western gate (from the
  // Western Vale Road) and Stonewatch's north gate (from Black Pike; 2026-12-28, the user). Riding in to the Valen Reach costs 5c for a horse the player owns (ridden or led); walkers pass free, leaving is free, and an escort's caravan never comes
  // this way (hall_escort.txt has its own road). tollOn(from, to) gives the toll on the quickest route, or null; overworld.txt ow_travel charges it (each gate marks its own `day` variable) and
  // turns a rider with no coin back at the gate, and the map card shows it before the player sets off.
  var TOLLS = [{ from: "wv", to: "fg", fee: 5, gate: "Fellgate", day: "fg_toll_day" }, { from: "bp", to: "sw", fee: 5, gate: "Stonewatch", day: "sw_toll_day" }];
  function tollOn(from, to) {
    var r = route(from, to);
    for (var i = 0; i < r.legs.length; i++) for (var j = 0; j < TOLLS.length; j++) if (r.legs[i].from === TOLLS[j].from && r.legs[i].to === TOLLS[j].to) return TOLLS[j];
    return null;
  }

  // "about 12 hours", "about a day", "about a day and a half", "about 2 days".
  function duration(minutes) {
    var hours = Math.round(minutes / 60);
    if (hours < 1) return "under an hour";
    if (hours < 24) return "about " + hours + (hours === 1 ? " hour" : " hours");
    var halfDays = Math.round(hours / 12);   // in half days
    if (halfDays === 2) return "about a day";
    if (halfDays === 3) return "about a day and a half";
    if (halfDays % 2 === 0) return "about " + (halfDays / 2) + " days";
    return "about " + ((halfDays - 1) / 2) + " and a half days";
  }

  // The walking time, which is what the clock will run. A "days of travel" figure was tried (2026-10-07) and removed: it assumed a camp after every 8 hours, and nothing forces one, so
  // it would have promised a time the game does not take. The player decides where to camp.
  function span(minutes) {
    return duration(minutes) + " of walking";
  }

  function label(from, to) {
    var r = route(from, to);
    if (!r.ok) return "";
    if (from === to) return "you are here";
    return r.miles + " miles, " + span(r.minutes);
  }

  // The same pure route forecast used by the map card and overworld.txt. It walks a mile at a
  // time so a route can change pace exactly when it crosses dusk, night or dawn. Darkness needs
  // a usable light; poor visibility forces the same roadside halt. A halt waits until 07:00 and
  // then the route continues, so picking a far tile never silently ignores the night.
  // slowPct: how much longer a mile takes for a load over the limit (inventory.js loadOf extraPct, the stat load_over_pct); 0 or left out is none.
  function travelPlan(from, to, startMinute, hasNightLight, poorVisibility, mounted, bondedMount, slowPct) {
    var slow = Math.max(0, Number(slowPct) || 0);
    var r = route(from, to);
    if (!r.ok) return { ok: false, miles: 0, walkMinutes: 0, haltMinutes: 0, minutes: 0, nightMiles: 0, duskMiles: 0, nightStops: 0, arrivalMinute: 0, arrivalDayOffset: 0 };
    var fastMount = !!(mounted && bondedMount), kind = mountKind(mounted);
    // C8: leading a second mount (mount-data.js syncLed): the slower kind's pace, the trusted pace only when both are trusted, and the lead's drag after the terrain
    var led = mounted && mounted === true && root.stats && root.stats.mount_led_name ? root.stats : null;
    if (led) { kind = { pace: Math.max(kind.pace, hNum(led.horse_pace)), trustedPace: Math.max(kind.trustedPace, hNum(led.horse_pace_trusted)), rough: Math.max(kind.rough || 200, hNum(led.horse_rough) || 200) }; if (!hTrue(led.mount_led_trust)) fastMount = false; }
    var t = Math.max(0, Math.floor(Number(startMinute) || 0)) % 1440;
    var dayOffset = 0, walk = 0, halt = 0, nightMiles = 0, duskMiles = 0, stops = 0, ends = [];
    function advance(n) { t += n; while (t >= 1440) { t -= 1440; dayOffset++; } }
    for (var i = 0; i < r.legs.length; i++) {
      for (var m = 0; m < r.legs[i].miles; m++) {
        var dark = (t >= NIGHT_START || t < DAYLIGHT_START);
        if (dark && (!hasNightLight || poorVisibility)) {
          var wait = (DAYLIGHT_START - t + 1440) % 1440;
          if (wait === 0) wait = 1440;
          halt += wait; stops++; advance(wait);
          continue;
        }
        var pace = dark ? DARK_MINUTES_PER_MILE : (t >= DUSK_START ? DUSK_MINUTES_PER_MILE : MINUTES_PER_MILE);
        if (mounted) pace = Math.round(pace * (fastMount ? kind.trustedPace : kind.pace) / 100);
        // the terrain of this leg: a mile of pathless forest takes twice the time (calendar.txt travel_step applies the same percent, so the forecast and the trip agree)
        // breeds: off the road a rider's mile is the mount's own rough percent in place of the ground's (mount-data.js rough; the horse's is the ground's 200)
        var legPace = r.legs[i].pace || 100;
        if (mounted && legPace !== 100 && kind.rough) legPace = kind.rough;
        pace = Math.round(pace * legPace / 100);
        // C8: a led mount drags 10% on a road or track, 25% off them (calendar.txt travel_step, the same order)
        if (led) pace = Math.round(pace * ((r.legs[i].pace || 100) === 100 ? 110 : 125) / 100);
        // an overloaded pack, after the terrain (calendar.txt travel_step does the same, in the same order)
        if (slow > 0) pace = Math.round(pace * (100 + slow) / 100);
        if (dark) nightMiles++;
        else if (t >= DUSK_START) duskMiles++;
        walk += pace; advance(pace);
      }
      ends.push(t);
    }
    return { mounted: !!mounted, bondedMount: fastMount, ends: ends, ok: true, miles: r.miles, walkMinutes: walk, haltMinutes: halt, minutes: walk + halt, nightMiles: nightMiles, duskMiles: duskMiles, nightStops: stops, arrivalMinute: t, arrivalDayOffset: dayOffset };
  }

  function hash100(seed, salt) {
    var h = (Math.floor(seed) * 2654435761 + Math.floor(salt) * 40503 + 12345) >>> 0;
    h ^= h >>> 15; h = Math.imul(h, 2246822519) >>> 0; h ^= h >>> 13; h = Math.imul(h, 3266489917) >>> 0; h ^= h >>> 16;
    return (h >>> 0) % 10000;
  }
  // The effective danger of a tile: its own number plus its territory's patrol, kept between 0 and 3.
  function dangerOf(n) {
    var raw = Math.floor(Number(n && n.danger) || 0), t = n && TERRITORIES[n.territory], shift = n && n.patrol !== undefined ? Math.floor(Number(n.patrol) || 0) : Math.floor(Number(t && t.patrol) || 0), d = raw + shift;
    return d < 0 ? 0 : d > 3 ? 3 : d;
  }
  // A "woodroad" (a road under close trees) matches an event row that lists either "road" or "forest".
  function kindIn(list, kind) { return list.indexOf(kind) >= 0 || (kind === "woodroad" && (list.indexOf("road") >= 0 || list.indexOf("forest") >= 0)); }
  function haltEligible(n) { return n.kind === "road" || n.kind === "woodroad" || n.kind === "forest" || n.kind === "hills"; }
  // ── HORSES AWAY FROM THE RIDER (MECHANIC_IDEAS.md, step 4, 2026-12-08). One roll a night while the horse waits on a tile (calendar.txt horse_away_nights calls horseNight
  // once per day with four d100 rolls). The odds come from the tile's danger (2/5/10/20% at danger 0-3); the player's pitched camp on the tile or an Alarm ward there halves them,
  // and live enemies at the entrance (ENTRANCE_GUARDS) double them. A failed roll by bond: 0-2 it runs for the nearest stable, 3-5 it bolts (horse_state "bolted": searched for on
  // the tile), 6+ it only spooks, and half the time a thief takes one thing from the saddlebags. Left past its graze limit (2/4/6 days by bond) it wanders to the nearest stable
  // whatever the rolls. The camp stash gets half the horse's odds on each night nobody is at the camp; a loss is one unit of one thing.
  var HORSE_ODDS = [2, 5, 10, 20];
  var ENTRANCE_GUARDS = { ab: function (s) { return String(s.ab_brigands) !== "dead"; } };
  function hTrue(v) { return v === true || v === "true"; }
  function hNum(v) { return Number(v) || 0; }
  function nearestStable(from) {
    var best = "", miles = Infinity;
    Object.keys(NODES).forEach(function (id) {
      if (!hasStable(id)) return;
      var r = route(from, id);
      if (r.ok && r.miles < miles) { miles = r.miles; best = id; }
    });
    return best;
  }
  // A whistle carries to a tile next to this one, or to one within about 5 miles as the crow flies (0.8 map units; the map runs about 6 miles to the unit): the bond-10 recall.
  // The reach is the mount's row (mount-data.js whistleReach): a courser hears it from 1.3 units, about 8 miles.
  function MKof(s) { return root.MountKinds ? root.MountKinds.of(s) : null; }
  function inWhistleRange(a, b) { var A = NODES[a], B = NODES[b]; return !!(A && B) && ((adj[a] || []).some(function (e) { return e.to === b; }) || Math.hypot(A.x - B.x, A.y - B.y) <= mountKind().whistleReach); }
  function campStands(s) { return !!s.camp_tile && hNum(s.campaign_day) <= hNum(s.camp_day) + 10; }
  function nightOdds(s, tile, forHorse) {
    var p = HORSE_ODDS[dangerOf(NODES[tile])] || 0, now = hNum(s.campaign_day) * 1440 + hNum(s.clock_hour) * 60 + hNum(s.clock_minute);
    if (forHorse) p *= mountKind(MKof(s)).alone;
    if (forHorse && campStands(s) && String(s.camp_tile) === tile) p /= 2;
    if (String(s.camp_alarm_tile) === tile && hNum(s.camp_alarm_end) > now) p /= 2;
    if (ENTRANCE_GUARDS[tile] && ENTRANCE_GUARDS[tile](s)) p *= 2;
    return p;
  }
  function horseToStable(s) {
    var to = nearestStable(String(s.horse_lost_at || s.horse_at));
    if (!to) return;
    s.horse_state = "stable"; s.horse_stable_why = "found"; s.horse_at = to; s.horse_stable_day = hNum(s.campaign_day); s.horse_known = false;
  }
  // Step 5: a stable holds a horse for HORSE_HOLD_DAYS, then sells it, saddlebags and all; the toast (index.html showHorseToast) says so. The horse is gone for good.
  var HORSE_HOLD_DAYS = 10;
  // C5: a mount boarded at a stable (horse_stable_why "boarded") is paid for through horse_paid_to; once that day is past the stable holds it BOARD_HOLD_DAYS more, then sells it.
  var BOARD_HOLD_DAYS = 30;
  function boarded(s) { return s.horse_state === "stable" && s.horse_stable_why === "boarded"; }
  // C6: the player's homes stall mounts and never sell one. Two stalls each: the mews behind No. 7 Lantern Lane (its stable upgrade), where the lane boy's wage
  // of 1c a day a mount runs up as a bill paid on taking the mount out, and the byre at the Pellam farm (pf_owned), free. Keyed by the map tile.
  var HOMES = {
    pv: { stalls: 2, rate: 1, name: "your mews on Lantern Lane", owned: function (s) { return hTrue(s.mw_holding_owned) && hTrue(s.mw_holding_stable_upgrade); } },
    fv: { stalls: 2, rate: 0, name: "the byre at the Pellam farm", owned: function (s) { return hTrue(s.pf_owned); } }
  };
  function homeAt(s, tile) { var h = HOMES[String(tile)]; return h && h.owned(s) ? h : null; }
  function atHome(s) { return s.horse_state === "stable" && s.horse_stable_why === "home"; }
  // Stalls still empty at the home on this tile (0 where there is none).
  function homeFree(s, tile) {
    var h = homeAt(s, tile), R = root.MountRoster;
    if (!h) return 0;
    var used = (R ? R.views(s) : [s]).filter(function (v) { return (atHome(v) || (v.horse_state === "sent" && hTrue(v.horse_send_home))) && String(v.horse_at) === String(tile); }).length;
    return Math.max(0, h.stalls - used);
  }
  function horseHoldLeft(s) { if (atHome(s)) return Infinity; return boarded(s) ? hNum(s.horse_paid_to) + BOARD_HOLD_DAYS - hNum(s.campaign_day) : hNum(s.horse_stable_day) + HORSE_HOLD_DAYS - hNum(s.campaign_day); }
  // The days of board still paid for (0 once the board has run out).
  function boardLeft(s) { return boarded(s) ? Math.max(0, hNum(s.horse_paid_to) - hNum(s.campaign_day)) : 0; }
  // The copper a day a stable on this tile asks for the mount's kind (mount-data.js board), or 0 where there is no stable (not a village, town or city, or an empty one).
  function boardRate(s, tile) {
    var n = NODES[String(tile)], k = n && n.kind, b = mountKind(MKof(s)).board;
    if (!hasStable(tile)) return 0;
    return k === "village" ? b.village : b.town;
  }
  function horseSold(s) {
    var P = root.InventoryPanel, n = NODES[String(s.horse_at)], bags = (P && P.containerSummary) ? P.containerSummary("saddlebags", s, 5) : { n: 0, list: "" };
    if (P && P.emptyContainer) P.emptyContainer("saddlebags", s);
    var w = mountKind(MKof(s)).words || { kept: "stable", bags: "saddlebags" };
    // several mounts can be sold on one night (C2): each notice joins the ones already waiting
    s.horse_toast = (s.horse_toast ? s.horse_toast + " " : "") + "The " + w.kept + " at " + (n ? n.name : "the town") + " has sold " + String(s.horse_name) + (bags.n > 0 ? ", with everything in the " + w.bags + ": " + bags.list + "." : ".");
    ["horse_at", "horse_where", "horse_lost_at", "horse_state", "horse_stable_why", "horse_news"].forEach(function (k) { s[k] = ""; });
    s.has_horse = false; s.horse_known = false; s.horse_bond = 0; s.horse_groom_day = 0; s.horse_feed_day = 0; s.horse_miles_since_shoe = 0; s.horse_loose_shoe = false; s.horse_owed = 0; s.horse_unpaid_days = 0; s.horse_paid_to = 0; s.horse_board_note = 0;
  }
  // C5: the two notices for a boarded mount, each once (horse_board_note 1 and 2): two days of board left, and the board run out.
  function boardNotice(s) {
    var left = hNum(s.horse_paid_to) - hNum(s.campaign_day), note = hNum(s.horse_board_note), n = NODES[String(s.horse_at)], w = mountKind(MKof(s)).words || { kept: "stable" };
    var where = "the " + w.kept + " at " + (n ? n.name : "the town"), msg = "";
    if (left < 0 && note < 2) { s.horse_board_note = 2; msg = "The board you paid for " + String(s.horse_name) + " at " + where + " has run out. The " + w.kept + " holds " + String(s.horse_obj || "it") + " " + BOARD_HOLD_DAYS + " more days, then sells " + String(s.horse_obj || "it") + "."; }
    else if (left >= 0 && left <= 2 && note < 1) { s.horse_board_note = 1; msg = "The board you paid for " + String(s.horse_name) + " at " + where + " runs out " + (left === 0 ? "today." : left === 1 ? "tomorrow." : "in 2 days."); }
    if (msg) s.horse_toast = (s.horse_toast ? s.horse_toast + " " : "") + msg;
  }
  // C5b: board paid ahead for a boarded mount from the stable on this tile. Every boarded mount of the player's is listed (the slot first, then the roster, in
  // MountRoster.views order); one boarded at another stable costs POST_FEE more, for the post rider who carries the coin there. pick is 1-based in that order.
  var POST_FEE = 10;
  function hasStable(tile) { var n = NODES[String(tile)], k = n && n.kind; return !!n && !n.empty && (k === "village" || k === "town" || k === "city"); }
  function postTargets(s, tile) {
    var R = root.MountRoster, out = [], slot = R ? R.slotFull(s) : true;
    if (!hasStable(tile)) return out;
    (R ? R.views(s) : [s]).forEach(function (v, j) {
      if (!boarded(v)) return;
      var n = NODES[String(v.horse_at)];
      out.push({ view: j, roster: slot ? j - 1 : j, name: String(v.horse_name), place: n ? n.name : "", rate: boardRate(v, v.horse_at), left: hNum(v.horse_paid_to) - hNum(s.campaign_day), fee: String(v.horse_at) === String(tile) ? 0 : POST_FEE });
    });
    return out;
  }
  // The cost of days more board for the pick'th target (0 when there is none).
  function postCost(s, tile, pick, days) { var p = postTargets(s, tile)[hNum(pick) - 1]; return p ? p.fee + p.rate * hNum(days) : 0; }
  // Adds the days to that mount's horse_paid_to. Days owed past a run-out board are paid first, as the paid-to day only moves on. The notices start again
  // when the board is more than 2 days ahead once more. Returns the name, or "" when there is no such target.
  function postBoard(s, tile, pick, days) {
    var p = postTargets(s, tile)[hNum(pick) - 1], R = root.MountRoster;
    if (!p) return "";
    var add = function (v) { v.horse_paid_to = hNum(v.horse_paid_to) + hNum(days); var left = hNum(v.horse_paid_to) - hNum(v.campaign_day); v.horse_board_note = left > 2 ? 0 : left >= 0 ? Math.max(1, hNum(v.horse_board_note)) : 2; };
    if (p.roster < 0) add(s);
    else { var list = R.list(s); R.withRecord(s, list[p.roster], add); R.save(s, list); }
    return p.name;
  }
  // C7: sending for a mount. From the stable on this tile the player has a mount boarded or stalled at home elsewhere brought here, or sent home (a home on
  // another tile with a stall free). A groom leads it SEND_MILES_A_DAY miles a day; the fee is SEND_BASE plus SEND_DAY a day on the road, plus whatever the
  // stable it leaves is owed (or less what it hands back for unused board, horseFee). On the road it is horse_state "sent", horse_at the place it is going,
  // due on horse_arrive_day; horse_send_home says it goes into a home's stall there. It arrives on that night (sentNight).
  var SEND_MILES_A_DAY = 20, SEND_BASE = 10, SEND_DAY = 10;
  function sendTargets(s, tile) {
    var R = root.MountRoster, out = [], slot = R ? R.slotFull(s) : true;
    if (!hasStable(tile)) return out;
    (R ? R.views(s) : [s]).forEach(function (v, j) {
      if (v.horse_state !== "stable" || !hTrue(v.horse_known) || (v.horse_stable_why !== "boarded" && v.horse_stable_why !== "home")) return;
      var from = String(v.horse_at), n = NODES[from], dests = [];
      var add = function (to, home) {
        if (to === from) return;
        var r = route(from, to);
        if (!r.ok) return;
        var days = Math.max(1, Math.ceil(r.miles / SEND_MILES_A_DAY)), h = home ? homeAt(s, to) : null;
        dests.push({ tile: to, home: !!home, name: home ? h.name : "the " + ((mountKind(MKof(v)).words || {}).kept || "stable") + " at " + NODES[to].name, miles: r.miles, days: days, cost: SEND_BASE + SEND_DAY * days + horseFee(v) });
      };
      add(String(tile), false);
      Object.keys(HOMES).forEach(function (id) { if (homeAt(s, id) && homeFree(s, id) > 0) add(id, true); });
      if (!dests.length) return;
      var hm = v.horse_stable_why === "home" ? homeAt(s, from) : null;
      out.push({ roster: slot ? j - 1 : j, name: String(v.horse_name), obj: String(v.horse_obj || "it"), place: hm ? hm.name : "the " + ((mountKind(MKof(v)).words || {}).kept || "stable") + " at " + (n ? n.name : ""), dests: dests });
    });
    return out;
  }
  // Puts the pick'th target (1-based) on the road to its d'th destination. Returns the name, or "" when there is no such pair.
  function sendMount(s, tile, pick, d) {
    var p = sendTargets(s, tile)[hNum(pick) - 1], R = root.MountRoster, to = p && p.dests[hNum(d) - 1];
    if (!to) return "";
    var go = function (v) {
      v.horse_state = "sent"; v.horse_stable_why = ""; v.horse_at = to.tile; v.horse_where = to.tile; v.horse_lost_at = to.tile; v.horse_known = true;
      v.horse_arrive_day = hNum(v.campaign_day) + to.days; v.horse_send_home = to.home; v.horse_paid_to = 0; v.horse_board_note = 0; v.horse_owed = 0;
      v.horse_stable_name = (NODES[to.tile] || {}).name || "";
    };
    if (p.roster < 0) go(s);
    else { var list = R.list(s); R.withRecord(s, list[p.roster], go); R.save(s, list); }
    return p.name;
  }
  // The night a mount on the road arrives: into the home's stall, or boarded at the stable there from today, its board owed from then on (horseFee) and
  // held like any boarded mount once collected late (horseHoldLeft). The notice says it is there.
  function sentNight(s) {
    var today = hNum(s.campaign_day);
    if (today < hNum(s.horse_arrive_day)) return;
    var home = hTrue(s.horse_send_home), h = home ? homeAt(s, s.horse_at) : null, n = NODES[String(s.horse_at)], w = mountKind(MKof(s)).words || { kept: "stable" };
    s.horse_state = "stable"; s.horse_stable_day = today; s.horse_send_home = false;
    if (h) s.horse_stable_why = "home";
    else { s.horse_stable_why = "boarded"; s.horse_paid_to = today; s.horse_board_note = 2; }
    var msg = String(s.horse_name) + " has reached " + (h ? h.name : "the " + w.kept + " at " + (n ? n.name : "the town")) + ".";
    s.horse_toast = (s.horse_toast ? s.horse_toast + " " : "") + msg;
  }
  // mountOnly: the mount's night alone and not the camp stash's, for a mount in the roster (rosterNights), so the stash is rolled once a night
  function horseNight(s, r1, r2, r3, r4, mountOnly) {
    var P = root.InventoryPanel;
    if (s.horse_state === "sent") sentNight(s);
    if (s.horse_state === "stable" && horseHoldLeft(s) < 0) horseSold(s);
    if (boarded(s)) boardNotice(s);
    if (s.horse_at && !hTrue(s.has_horse) && s.horse_state !== "stable" && s.horse_state !== "sent") {
      var bond = hNum(s.horse_bond), graze = bond <= 2 ? 2 : bond <= 5 ? 4 : 6, tile = String(s.horse_at);
      if (hNum(s.campaign_day) - hNum(s.horse_left_day) > graze) horseToStable(s);
      // Step 6: every 2 days alone costs 1 bond (never below 0); a stable tends the horse, so this stops once it is at one.
      if (s.horse_state !== "stable") {
        var due = Math.floor((hNum(s.campaign_day) - hNum(s.horse_left_day)) / 2), take = Math.min(Math.max(0, due - hNum(s.horse_neglect_n)), hNum(s.horse_bond));
        if (due > hNum(s.horse_neglect_n)) s.horse_neglect_n = due;
        if (take > 0) { s.horse_bond = hNum(s.horse_bond) - take; s.horse_bond_lost = hNum(s.horse_bond_lost) + take; bond = hNum(s.horse_bond); }
      }
      if (!s.horse_state && hNum(r1) <= nightOdds(s, tile, true)) {
        if (bond <= 2) horseToStable(s);
        else if (bond <= 5) s.horse_state = "bolted";
        else if (hNum(r2) <= 50 && P && P.loseUnit) { var nm = P.loseUnit("saddlebags", s, r3); if (nm) s.horse_news = (s.horse_news ? s.horse_news + ", " : "") + nm; }
      }
    }
    if (!mountOnly && campStands(s) && !(hTrue(s.ow_on) && String(s.ow_pos) === String(s.camp_tile)) && P && P.containerSummary && P.containerSummary("camp", s).n > 0 && hNum(r4) <= nightOdds(s, String(s.camp_tile), false) / 2) {
      var lost = P.loseUnit("camp", s, r3);
      if (lost) s.camp_stash_news = (s.camp_stash_news ? s.camp_stash_news + ", " : "") + lost;
    }
  }
  // Every mount in the roster (mount-data.js MountRoster) has the same night as the one in the slot: the hold and the sale at a stable, the nightly roll
  // and the neglect for one left on a tile. calendar.txt horse_away_nights calls it once a night after horseNight. Each mount rolls its own four numbers,
  // drawn from the night's (hash100), so a run replays the same. A mount the stable sold leaves the roster (horseSold empties its place and leaves it unridden).
  function rosterNights(s, r1, r2, r3, r4) {
    var R = root.MountRoster;
    if (!R) return;
    var list = R.list(s), day = hNum(s.campaign_day);
    if (!list.length) return;
    list.forEach(function (rec, i) {
      var roll = function (r, k) { return Math.floor(hash100(day * 31 + i * 7 + k, hNum(r)) / 100) + 1; };
      R.withRecord(s, rec, function (t) { horseNight(t, roll(r1, 1), roll(r2, 2), roll(r3, 3), roll(r4, 4), true); });
    });
    R.save(s, list.filter(function (rec) { return !!rec.at || rec.with; }));
  }

  // What the stable asks: the board for each day the horse waited (1 copper a day at a village, 2 elsewhere), plus 5 Silver Marks to the finder for a horse brought in loose,
  // or the board the player already owed for one it kept.
  // C5: for a boarded mount it is the board for the days past horse_paid_to, or less than nothing (the unused days handed back) when it is taken out early.
  function horseFee(s) {
    if (boarded(s)) return boardRate(s, s.horse_at) * (hNum(s.campaign_day) - hNum(s.horse_paid_to));
    if (atHome(s)) return ((HOMES[String(s.horse_at)] || {}).rate || 0) * Math.max(0, hNum(s.campaign_day) - hNum(s.horse_stable_day));
    var b = mountKind(MKof(s)).board, n = NODES[String(s.horse_at)], rate = n && n.kind === "village" ? b.village : b.town, board = rate * Math.max(0, hNum(s.campaign_day) - hNum(s.horse_stable_day));
    return board + (s.horse_stable_why === "kept" ? hNum(s.horse_owed) : 50);
  }

  function coinText(copper) {
    var f = Math.max(0, Math.floor(Number(copper) || 0)), g = Math.floor(f / 100), s = Math.floor((f % 100) / 10), c = f % 10, parts = [];
    if (g) parts.push(g + (g === 1 ? " Gold Crown" : " Gold Crowns"));
    if (s) parts.push(s + (s === 1 ? " Silver Mark" : " Silver Marks"));
    if (c) parts.push(c + (c === 1 ? " Copper Bit" : " Copper Bits"));
    return parts.join(", ") || "nothing";
  }

  // Jobs taken at a tile credit its territory's authority (inventory-data.js Insignia ids). Anything unknown credits the Gilded Scales, as every job did before the Vale.
  function governmentOf(id) {
    var n = NODES[id], t = n && TERRITORIES[n.territory];
    return (t && t.government) || "scales";
  }

  // The zone a tile is in: the tile's own weather, else its territory's, else the default (a typo falls back to the default; the checker catches it).
  function weatherZoneOfTile(id) {
    var n = NODES[id], t = n && TERRITORIES[n.territory], z = (n && n.weather) || (t && t.weather);
    return WEATHER_ZONES[z] ? z : DEFAULT_WEATHER_ZONE;
  }
  // The zone the player is in now, from the state: a forced zone (a portal or plane) first, then the tile on the overworld, then the district they are in. tileId asks about another tile (a leg of a journey).
  function weatherZoneOf(stats, tileId) {
    if (tileId) return weatherZoneOfTile(tileId);
    var forced = String(stats.wx_force_zone || "");
    if (forced && WEATHER_ZONES[forced]) return forced;
    // a caravan on the road is in the zone of the leg it is walking (es_w_node, set before each leg by hall_escort.txt es_walk), not of the town it left
    if (stats.rj_escort_road && stats.es_w_node) return weatherZoneOfTile(String(stats.es_w_node));
    if (stats.ow_on) return weatherZoneOfTile(stats.ow_pos);
    // a job page opened from the map (a road job, a search, a bounty) has left the map but the player is still standing on the tile
    if (String(stats.current_district || "") === "overworld" && NODES[stats.ow_pos]) return weatherZoneOfTile(stats.ow_pos);
    var z = DISTRICT_ZONE[String(stats.current_district || "")];
    return WEATHER_ZONES[z] ? z : DEFAULT_WEATHER_ZONE;
  }
  // Moves the player's weather to the zone they are in. A no-op, safe to call at any time and as often as you like, when the zone has not changed. Otherwise the zone being left is parked in
  // stats.wx_slots and the one being entered is loaded. A zone entered for the first time has no slot: nothing is rolled here (no randomness, so a page that runs it again from a save comes out the same),
  // the globals keep the weather the player brought across for the moment and stats.wx_fresh is set. calendar.txt update_weather_flags sees it and rolls that zone's first days (a fresh today and tomorrow by
  // its profile, no streaks) before it derives the weather flags, so the first arrival is not the weather the player walked in with. The caller refreshes the flags with update_weather_flags.
  function weatherSync(stats, tileId) {
    var to = weatherZoneOf(stats, tileId), from = WEATHER_ZONES[stats.wx_zone] ? String(stats.wx_zone) : DEFAULT_WEATHER_ZONE;
    if (to === from) { stats.wx_zone = from; return false; }
    var slots = {}, k;
    try { slots = JSON.parse(stats.wx_slots || "{}") || {}; } catch (e) { slots = {}; }
    var leaving = {};
    for (k in WEATHER_FIELDS) leaving[k] = stats[WEATHER_FIELDS[k]];
    slots[from] = leaving;
    if (slots[to]) { for (k in WEATHER_FIELDS) if (slots[to][k] !== undefined) stats[WEATHER_FIELDS[k]] = slots[to][k]; }
    else stats.wx_fresh = true;
    delete slots[to];
    stats.wx_zone = to;
    stats.wx_profile = WEATHER_ZONES[to].profile;
    stats.wx_slots = JSON.stringify(slots);
    return true;
  }

  // THE DAILY ROLL FOR THE ZONES THE PLAYER IS NOT IN (calendar.txt advance_time). The roll itself stays in ChoiceScript (*rand, so a saved page replays the same); these three only move the weather
  // in and out of the globals so the same wx_day_step can roll each zone. weatherRollBegin holds the player's zone aside and queues the parked ones; weatherRollNext parks the zone just rolled, loads the
  // next queued one (wx_more true, wx_profile its profile) or, when none are left, puts the player's own weather back (wx_more false). Both are safe to call with nothing parked.
  function parseJSON(text, fallback) { try { var v = JSON.parse(text); return v === null || v === undefined ? fallback : v; } catch (e) { return fallback; } }
  function readWeather(stats) { var out = {}, k; for (k in WEATHER_FIELDS) out[k] = stats[WEATHER_FIELDS[k]]; return out; }
  function writeWeather(stats, from) { for (var k in WEATHER_FIELDS) if (from[k] !== undefined) stats[WEATHER_FIELDS[k]] = from[k]; }
  function weatherRollBegin(stats) {
    var slots = parseJSON(stats.wx_slots, {});
    stats.wx_hold = JSON.stringify({ zone: stats.wx_zone, weather: readWeather(stats) });
    stats.wx_queue = JSON.stringify(Object.keys(slots));
    stats.wx_cur = "";
    stats.wx_more = false;
  }
  function weatherRollNext(stats) {
    var slots = parseJSON(stats.wx_slots, {}), queue = parseJSON(stats.wx_queue, []), next = null;
    if (stats.wx_cur) { slots[stats.wx_cur] = readWeather(stats); stats.wx_cur = ""; }
    while (queue.length && !next) { next = queue.shift(); if (!slots[next] || !WEATHER_ZONES[next]) next = null; }
    if (next) {
      writeWeather(stats, slots[next]);
      stats.wx_cur = next;
      stats.wx_profile = WEATHER_ZONES[next].profile;
      stats.wx_more = true;
    } else {
      var hold = parseJSON(stats.wx_hold, null);
      if (hold) { writeWeather(stats, hold.weather); stats.wx_profile = (WEATHER_ZONES[hold.zone] || WEATHER_ZONES[DEFAULT_WEATHER_ZONE]).profile; }
      stats.wx_hold = "";
      stats.wx_more = false;
    }
    stats.wx_slots = JSON.stringify(slots);
    stats.wx_queue = JSON.stringify(queue);
  }

  root.Overworld = { weatherZones: WEATHER_ZONES, weatherProfiles: WEATHER_PROFILES, weatherFields: WEATHER_FIELDS, districtZone: DISTRICT_ZONE, defaultWeatherZone: DEFAULT_WEATHER_ZONE, weatherZoneOf: weatherZoneOf, weatherSync: weatherSync, governmentOf: governmentOf, weatherRollBegin: weatherRollBegin, weatherRollNext: weatherRollNext, isOpen: isOpen, isShown: isShown, hiddenFlag: hiddenFlag, MINUTES_PER_MILE: MINUTES_PER_MILE, features: FEATURES, terrains: TERRAIN, nodes: NODES, edges: EDGES, territories: TERRITORIES, coinText: coinText, horseNight: horseNight, rosterNights: rosterNights, horseFee: horseFee, horseHoldLeft: horseHoldLeft, boardRate: boardRate, boardLeft: boardLeft, postTargets: postTargets, sendTargets: sendTargets, sendMount: sendMount, homeAt: homeAt, homeFree: homeFree, postCost: postCost, postBoard: postBoard, nearestStable: nearestStable, inWhistleRange: inWhistleRange, dangerOf: function (id) { return dangerOf(NODES[id]); }, route: route, wagonRoute: wagonRoute, tollOn: tollOn, tolls: TOLLS, duration: duration, span: span, label: label, travelPlan: travelPlan, north: NORTH, hash100: hash100, dangerOfNode: dangerOf, kindIn: kindIn, haltEligible: haltEligible, daylightStart: DAYLIGHT_START, duskStart: DUSK_START, nightStart: NIGHT_START };
})(typeof window !== "undefined" ? window : global);
