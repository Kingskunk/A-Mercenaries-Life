/*
 * names-data.js: the name generator's lists and its one function, NameGen.make.
 *
 * A scene calls it through scenes/names.txt (label name_make). The same race, gender, region and seed always give the
 * same name, so a quest keeps ONE number (a seed) instead of a name string, and asks again whenever it needs the name:
 * on the posting, at the door, at the reward. A page refresh cannot change a name, because nothing here is random.
 *
 *   NameGen.make("human", "f", "port", 1007)  ->  { first: "Dove", last: "Salter", full: "Dove Salter", gender: "f" }
 *
 * race    "human", "dwarf", "elf", "halfling", "half_orc", "half_elf" or "tiefling". An unknown race throws, so a typo is found while
 *         writing, not by a player. Half-orcs have a single name and no surname.
 * gender  "m", "f", or "any" (the seed picks one).
 * region  which surnames are in play: "port" (Port Valen), "marches" (the Grey Marches), "any" (all of them). Only humans have
 *         regional surnames; every other race has one list, so any region works for them.
 * seed    any whole number. A radiant posting uses its five-day block; a one-off person stores a number once.
 *
 * Two more calls go with it:
 *   NameGen.pickRace(seed, "middle_ward")   a race for one person, weighted by the place ("middle_ward", "quarter", "docks")
 *   NameGen.look("dwarf", "f", seed, "clothes hands")   (the last argument is optional: details to leave out)
 *   ... returns                              { phrase: "a stocky dwarven woman", detail: "with iron-grey braids pinned up",
 *                                              full: "A stocky dwarven woman with iron-grey braids pinned up" }
 *   NameGen.roll(seed, salt, 6)               a whole number 0-5, one more independent choice (a building, a creature)
 * The same seed gives the same person from all three, so a quest keeps one number for the name, the race and the look.
 *
 * Names that belong to a named character in the game are never generated: see RESERVED.
 * tools/check_reserved_names.js checks that every Lorebook person is in RESERVED, and --fix adds the missing ones.
 * The lists came from quest/Random Name Generator.md, curated: numbering, duplicates and names that did not fit are cut.
 */
(function (root) {
  "use strict";

  // Every named person the player can already meet, first or last name. The generator skips these.
  var RESERVED = ["Hew", "Sayer", "Owen", "Yardley", "Kellan", "Brook", "Bryn", "Caldwell", "Edra", "Kestrel", "Tolliver", "Ysolde", "Varren", "Vane", "Voss", "Thale", "Elric", "Halda", "Ambrose", "Hollis",
    "Vael", "Lyra", "Karr", "Skell", "Gault", "Rorik", "Odessa", "Bran", "Brant", "Hendryk", "Torvald", "Janna", "Maura",
    "Tobiah", "Loomis", "Ysanne", "Rushby", "Emeric", "Maddern", "Dorrit", "Perpetua", "Pottle", "Talia", "Morzan", "Judith", "Thorley", "Philippa", "Nance", "Lydia", "Wray", "Conrad", "Rennick", "Farrow", "Marda", "Corwen", "Oswin", "Maret", "Odalie", "Hollowell", "Olof", "Dagny", "Marren", "Mardred", "Birchstone", "Aubrey", "Fenn", "Ione", "Brackett", "Piers", "Weller", "Edmon", "Crowe", "Sigrin", "Copperpot", "Bramwell", "Bram", "Tallow", "Odda", "Pellam", "Joss", "Grell", "Ede", "Marrick", "Cobb", "Anneth", "Nell", "Pip", "Merel", "Linnet", "Aldis", "Hob", "Wat", "Davy", "Osmund", "Tredge", "Emmet", "Rowe", "Sefton", "Strickland", "Abner", "Ruddock", "Edwy", "Corran", "Myles", "Buckman", "Thistle", "Agnes", "Fenwick", "Nora", "Greer", "Korrigan", "Anwen", "Jory", "Flùràlainn", "Daven", "Vera", "Marsh", "Willem", "Halstead", "Merrit", "Appleby", "Orik", "Sabine", "Kess", "Renata", "Dray", "Harland", "Kemp", "Tamsin", "Webb", "Gavin", "Holt", "Hugh", "Carver", "Petra", "Larkin", "Orla", "Finch", "Hanna", "Croft", "Bess", "Loran", "Callum", "Mercer", "Clara", "Jonas", "Marlow", "Margot", "Giles", "Stroud", "Tam", "Garrow", "Jerrold", "Quayle", "Rafe", "Sutton", "Mabel", "Pryor", "Marion", "Cole", "Bennet", "Gervase", "Elinor", "Cecily", "Otis", "Harrow", "Merek", "Corbett", "Esmond", "Keldmer", "Ilsa", "Darrow", "Tobias", "Selby", "Dagna", "Colm", "Wetherby", "Doran", "Creel", "Ruth", "Rudge", "Ewan", "Nolan", "Lyle", "Hurst", "Osric", "Severin", "Corisande", "Morvath", "Brannock", "Grell", "Yara", "Cade", "Cedric", "Osbert", "Waddon", "Ellis", "Thacker", "Wilf", "Henshaw", "Greta", "Brent", "Martin", "Crake", "Lukas", "Elspeth", "Ashby", "Joan", "Prowse", "Ivo", "Thwaite", "Ralf", "Cotter", "Royce", "Bellamy", "Mabry", "Hadley", "Edwin", "Garside", "Corbin", "Moss", "Halden", "Pryce", "Toby", "Barker", "Edith", "Cellan", "Durnell", "Lester", "Pym", "Derrick", "Kestner", "Imke", "Garth", "Pruett", "Ludo", "Prosser", "Tibbet", "Honora", "Lisle", "Dickon", "Garrick", "Marta", "Berrin", "Tench", "Tilda", "Wilmot", "Constance", "Amory", "Peregrine", "Rosalind", "Harcourt", "Jessamy", "Lorimer", "Felix", "Drury",
    "Joshua", "Ostrand", "Maren", "Orlov", "Corbel", "Edda", "Cale", "Nerin", "Bale", "Hessa", "Vail", "Perrin", "Mara", "Venn", "Ilyra", "Fen", "Berek", "Aldous", "Nessa", "Pell", "Lina", "Verner", "Kelm", "Rowland", "Shaw", "Tanya", "Anathram", "Tomlin", "Roi", "Sunderhammer", "Solaine", "Harlan", "Vetch", "Ansel", "Reed", "Hobart", "Thring", "Edric", "Merrow", "Maybelline", "Harl", "Cutter", "Dell", "Wenna", "Rusk", "Tomas", "Saye", "Nadi", "Simeon", "Penn", "Merrin", "Sella", "Morren", "Pike", "Broadbelt", "Hesta", "Rill", "Iria", "Tovin", "Alyndra", "Odo", "Hask", "Angel", "Sable", "Brinna", "Anselm", "Hale", "Denna", "Brask", "Gerrit", "Lund", "Maris", "Quillon", "Corwin", "Ashe", "Alys", "Threnn", "Bronner", "Trent", "Ulrich", "Avir", "Vey", "Idris", "Aldren", "Cassia", "Rell", "Ressa", "Roan", "Hart", "Lysa", "Thorn", "Durgan",
    "Thorne", "Corin", "Ashdown", "Tove", "Moberg", "Baldric", "Reyner",
    "Rosamund", "Dunstan", "Penrose", "Ned", "Tarrant",
    "Hilda", "Griggs", "Miriam", "Clough", "Sabra", "Oakes",
    "Gilbert", "Hargrave",
    "Gorm", "Taggart",
    "Barnaby", "Telford",
    "Clemency", "Wickes", "Tansy", "Perkin", "Dallow", "Warin", "Holbeck",
    "Niles", "Fisk",
    "Jasper", "Briggs",
    "Linnea", "Arden",
    "Ewart", "Renshaw", "Brindle",
    "Edlyn", "Rufin", "Elfrida", "Belward", "Kitto", "Godfrey", "Aldwin", "Merriden",
    "Clarice", "Harlby", "Lambert", "Lydell", "Garran", "Avenel",
    "Lionel", "Wraxall", "Fabian", "Everard", "Marchmont", "Juliana",
    "Gideon", "Platt",
    "Maude", "Harker",
    "Granary", "Dallin", "Breck",
    "Eamon", "Balfour", "Magistrate", "Cordelia", "Fenner",
    "Canon", "Esther", "Bramley", "Theron", "Selwyn",
    "Marit", "Holmgren",
    "Arvid", "Lindgren",
    "Nettie", "Pennycook",
    "Gudrun",
    "Beric", "Weyland",
    "Sten", "Nygaard", "Dilly", "Hayward", "Anders", "Rask",
    "Ragna", "Aune", "Kaspar", "Wendel", "Torsten", "Halvard", "Strand", "Olle",
    "Hjalmar", "Borghild", "Toft",
    "Thyra", "Ivar", "Dahl", "Bjarne", "Foss", "Sigrid",
    "Brokk", "Rustad", "Turid", "Halla", "Vik", "Oddny"];

  var HUMAN = {
    male: [
      "Ander", "Darvin", "Grigor", "Malark", "Renne", "Anton", "Dorn", "Gunner", "Marcon", "Romero", "Bor", "Elijah", "Gunthar",
      "Menard", "Taman", "Borivik", "Gaillard", "Jandar", "Otmar", "Tedric", "Bran", "Garrison", "Janko", "Pieron", "Toldek",
      "Carsten", "Geth", "Khemed", "Ramas", "Warrick", "Colan", "Gorstag", "Lander", "Ramoth", "Winston",
      "Darion", "Alistair", "Garrett", "Bram", "Cedric", "Eric", "Felix", "Gideon", "Hugo", "Kenneth", "Lucas", "Myles", "Nolan",
      "Orin", "Quentin", "Raymond", "Silas", "Tristram", "Ulric", "Vance", "Walter", "Yorick", "Alden", "Beric", "Cassian",
      "Edmund", "Francis", "Gavin", "Hal", "Idris", "Julian", "Kellan", "Leif", "Merrick", "Nash", "Owen", "Pascal", "Roland",
      "Tobin", "Urban", "Vaughn", "Wade", "Wymond", "Aylmer", "Wystan", "Humfrey"
    ],
    female: [
      "Angeline", "Dona", "Kathleen", "Maira", "Atala", "Elena", "Kaya", "Marta", "Priska", "Betha", "Esvele", "Keri", "Maura",
      "Rena", "Cefrey", "Fara", "Miri", "Rose", "Celia", "Jasmal", "Kethra", "Narla", "Urtha", "Chloris", "Joscelyn", "Leoba",
      "Olma", "Violet", "Clara", "Joy", "Livvi", "Patience",
      "Ada", "Bianca", "Cora", "Daphne", "Evangeline", "Freya", "Greta", "Hannah", "Iona", "Katherina", "Lucinda", "Marceline",
      "Nadine", "Odette", "Phoebe", "Rae", "Ramona", "Sabrina", "Tallulah", "Ursuline", "Vivian", "Winona", "Yvotte", "Zada",
      "Amity", "Bryn", "Cassia", "Dove", "Fay", "Gemma", "Hope", "Jewell", "Lark", "Maren", "Pearl", "Raven", "Sage", "Tove",
      "Vesper", "Winter", "Amara", "Linnea", "Corina", "Rosalind", "Saffron", "Tressa", "Hester", "Avice", "Sybil", "Edith"
    ],
    surnames: {
      // Named for a trade. Port Valen is full of them.
      trade: ["Baker", "Carver", "Fisher", "Glover", "Joiner", "Mason", "Reeve", "Shepherd", "Tanner", "Weaver", "Fletcher",
        "Mercer", "Hunter", "Locke", "Knight", "Palmer", "Keller", "Jager", "Roper", "Dyer", "Salter", "Souter", "Shipwright"],
      // Named for a place on the ground: a ford, a hill, a lake.
      place: ["Bell", "Camp", "Dell", "Edge", "Ford", "Glen", "Hill", "Isle", "Kirk", "Lake", "Moor", "Park", "Shaw", "Trent",
        "Vale", "West", "York", "Cross", "Brook", "Upton", "Underhill", "Barrow", "Caldwell", "Galloway", "Holloway", "Langdon",
        "Oakley", "Whitfield", "Yardley", "Newhouse", "Elmsworth", "Eastbound", "Davenport", "Pemberton", "Ashworth", "Oakes"],
      // Plain family names, some from far shores. A port town has plenty of both.
      plain: ["Agosto", "Chernin", "Pashar", "Baveg", "Jenor", "Kilon", "Rhasser", "Bersk", "Dotsk", "Rodod", "Heno", "Helder",
        "Nocram", "Starag", "Rein", "Bekham", "Adler", "Castellan", "Vandermeer", "Zimmerman", "Zeiler", "Yeager", "Sinclair",
        "Lawson", "Jennings", "Ingram", "Randal", "Garret", "Naylor", "Ross", "Owen", "Quincy", "Quirk", "Albright", "Thorne",
        "Young", "Sterling", "Ivory", "Joy", "Drake", "Vance", "Winter", "Sorel", "Varenne", "Rovet", "Bramelin"],
      // Joined words: older, harder names, the kind the Marches keep.
      compound: ["Brightman", "Eaglecut", "Lowguard", "Sagebane", "Amberfall", "Brightwood", "Evenwood", "Ashfallow", "Buckman",
        "Tallstag", "Barleymight", "Tarrenblade", "Underwitch", "Dawnridge", "Valor", "Lightspear", "Yellowbird", "Blackwood",
        "Everhart", "Foxglove", "Hawthorne", "Ironwood", "Morningstar", "Nightshade", "Ravenscroft", "Duskryn", "Caskhorn",
        "Queller", "Alderwick", "Brackenfold", "Reedcombe", "Kettleshaw", "Ryeacre"]
    },
    // Which surname groups each region draws from. A group listed once is one share of the pool, so lists are weighted by size.
    regions: {
      port: ["trade", "place", "plain"],
      marches: ["compound", "place", "trade"],
      any: ["trade", "place", "plain", "compound"]
    }
  };

  // Dwarves: a given name and a clan name.
  var DWARF = {
    male: ["Adrik", "Darrak", "Grammin", "Morgran", "Thoradin", "Alberich", "Delg", "Grenmar", "Orsik", "Baern", "Eberk", "Harbek",
      "Oskar", "Tordek", "Barendd", "Einkil", "Hardur", "Rangrim", "Traubon", "Brottor", "Fargrim", "Kildrak", "Regmus", "Ulfgar",
      "Flint", "Magdar", "Rurik", "Veit", "Gardain", "Melram", "Taklinn", "Vondal", "Keldrik", "Hadrun"],
    female: ["Amber", "Eldeth", "Hlin", "Ketsyl", "Riswynn", "Artin", "Eldille", "Jynra", "Kristryd", "Sannl", "Audhild", "Falkrunn",
      "Ingva", "Lasros", "Torbera", "Bardryn", "Finellin", "Kathra", "Liftrasa", "Tordelle", "Bellinn", "Gunnloda", "Karra", "Lyswin",
      "Torgga", "Dagnal", "Gurdis", "Katleen", "Mardred", "Tyssael", "Diesa", "Helja", "Ketris", "Redrielle", "Ungart",
      "Brenhild", "Orsva"],
    surnames: {
      clan: ["Axebreaker", "Frostbeard", "Junipkil", "Oathseeker", "Stormhammer", "Balderk", "Frosthammer", "Kraghammer",
        "Redjaw", "Stormreaver", "Gorunn", "Kragjaw", "Rockbreaker", "Strakeln", "Birchstone", "Gritsword", "Loderr", "Rockhammer",
        "Torunn", "Brawnanvil", "Holderhek", "Lutgehr", "Rumnaheim", "Underbane", "Dankil", "Ironfist", "Silverbeard", "Undershield",
        "Fireforge", "Ironjaw", "Mountainhall", "Stormbreaker", "Slatebrow", "Kilnhand", "Deepmantle"]
    },
    regions: { any: ["clan"] }
  };

  // Elves: a given name and a family name.
  var ELF = {
    male: ["Adran", "Berrian", "Faelar", "Laucian", "Riardon", "Aelar", "Carric", "Gaelin", "Lysanthir", "Rolen", "Aien", "Delmuth",
      "Galinndan", "Mindartis", "Soveliss", "Aramil", "Elwin", "Hadarai", "Paelias", "Thamior", "Arranis", "Enialis", "Heian",
      "Paeral", "Tharivol", "Aust", "Erdan", "Himo", "Peren", "Theren", "Beiro", "Erevan", "Immeral", "Quarion", "Varis",
      "Lethir", "Elaren"],
    female: ["Adrie", "Birel", "Ielenia", "Meriele", "Shannairra", "Althaea", "Caelynn", "Jelenneth", "Shava", "Anastrianna",
      "Drusilia", "Kaylin", "Naivara", "Sharia", "Andraste", "Enna", "Quelenna", "Silaqui", "Antinua", "Esta", "Quillathe", "Soora",
      "Ava", "Faylen", "Leshanna", "Saria", "Thia", "Bethrynna", "Felosial", "Lia", "Sariel", "Valanthe", "Aveniel", "Thessara"],
    surnames: {
      family: ["Ashgrove", "Gemblossom", "Moonbrook", "Oakstaff", "Starflower", "Gemflower", "Moonsnow", "Riverbreeze",
        "Stillhawk", "Dawnhorn", "Goldbrook", "Moonwhisper", "Runemaster", "Sunweaver", "Diamonddew", "Goldpetal", "Nightbreeze",
        "Silverfrond", "Windstar", "Echorn", "Greencloak", "Nightmeadow", "Silverhand", "Windwalker", "Eroth", "Irian", "Nightwing",
        "Silverspear", "Yhendorn", "Everlove", "Melruth", "Oakenpetal", "Slenderbow", "Yrindae", "Aspenveil", "Alderwake"]
    },
    regions: { any: ["family"] }
  };

  // Halflings: a given name and a family name.
  var HALFLING = {
    male: ["Ander", "Arlos", "Barver", "Cade", "Corrin", "Eldon", "Erhorn", "Errich", "Faldon", "Finnan", "Garret", "Kaswan",
      "Lindal", "Linton", "Lyle", "Merric", "Milo", "Norwrick", "Orios", "Osborn", "Pankin", "Panner", "Perrin", "Reed", "Roscoe",
      "Tegin", "Wellby", "Nim"],
    female: ["Andry", "Anwyn", "Bree", "Breelle", "Bremia", "Callie", "Chenda", "Cora", "Diana", "Euphemia", "Faymia", "Jillian",
      "Jaysica", "Kella", "Lavinia", "Ledove", "Lidda", "Merla", "Nedda", "Paela", "Portia", "Seraphina", "Shaena", "Trym", "Vani",
      "Verna", "Mallow", "Clover"],
    surnames: {
      family: ["Brushgather", "Goodbarrel", "Greenbottle", "Highhill", "Hilltopple", "Leagallow", "Tealeaf", "Thorngage",
        "Tosscobble", "Underbough", "Feathershine", "Humblesun", "Hazelstream", "Ironflow", "Palebranch", "Raindraft", "Sunvale",
        "Turnvale", "Earthflower", "Cinderspark", "Starthorn", "Bramblewell", "Ruskettle", "Oatbottle"]
    },
    regions: { any: ["family"] }
  };

  // Half-orcs: a single name, no surname.
  var HALF_ORC = {
    male: ["Dench", "Gell", "Holg", "Krusk", "Shump", "Feng", "Henk", "Imsh", "Ront", "Thokk", "Argran", "Braak", "Brok", "Brulog",
      "Brug", "Cagak", "Drull", "Gorgrim", "Gorrdic", "Grul", "Grulnash", "Grumthak", "Karnok", "Kashek", "Khorerg", "Khormud",
      "Krug", "Kurnok", "Mhurren", "Olof", "Orm", "Ovak", "Shlob", "Threnak", "Tushok", "Urgak", "Vrekha", "Volen", "Wraog", "Yorg",
      "Drenk", "Vorgun", "Sarnak"],
    female: ["Baggi", "Engong", "Sutha", "Emen", "Myev", "Ownka", "Vola", "Yevelda", "Aeka", "Alavara", "Amlorna", "Arha", "Ashga",
      "Bilga", "Brakka", "Fynara", "Kansif", "Kavalin", "Lurka", "Neega", "Rhorui", "Tylvanya", "Ushara", "Voranika", "Xilvara",
      "Zarkoth", "Theldra", "Grix", "Shana", "Kalla", "Drusa", "Korra", "Mazoga", "Azra", "Bolka", "Graia", "Hilda", "Mogra", "Raska",
      "Svala", "Tula", "Vraka", "Yvaine", "Zora", "Bragga", "Vesha", "Korga", "Dreva"],
    surnames: null
  };

  // Half-elves: a given name, and a family name that may sound like either side of the family.
  var HALF_ELF = {
    male: ["Adran", "Aelin", "Aramil", "Arannis", "Aust", "Berrian", "Brewster", "Caleb", "Callion", "Danal", "Davros", "Edmond",
      "Elenion", "Erion", "Fallon", "Fenn", "Galen", "Genn", "Halvar", "Heward", "Iban", "Ilamin", "Jandar", "Kellan", "Kendal",
      "Liam", "Lorin", "Merrick", "Myastan", "Nathan", "Orvyn", "Penn", "Radley", "Rayner", "Ryalis", "Sammel", "Tam", "Taran", "Ulf",
      "Uveth", "Vesper", "William", "Wyn", "Yorick", "Rellan"],
    female: ["Adrie", "Aelestra", "Althaea", "Amaris", "Beth", "Caelynn", "Catrin", "Cora", "Delia", "Dara", "Elen", "Elenora",
      "Enna", "Erryn", "Faelael", "Farrah", "Gwyneth", "Gwendolyn", "Hanna", "Hesper", "Ilana", "Iole", "Jael", "Jane", "Kaela",
      "Katia", "Liana", "Lia", "Marissa", "Meredith", "Naivara", "Nuala", "Opal", "Orla", "Piper", "Penelope", "Quill", "Quinn",
      "Raina", "Roslyn", "Seria", "Shana", "Tarynn", "Tessa", "Vadania", "Varda", "Willow", "Mirelle"],
    surnames: {
      family: ["Amastacia", "Ashmere", "Autumnwood", "Balder", "Beech", "Blackwood", "Brightwood", "Brook", "Carrow",
        "Castellan", "Chase", "Clearwater", "Coldwater", "Cooper", "Copperleaf", "Correl", "Crest", "Crow", "Dale", "Darken", "Dawn",
        "Dawnsinger", "Dew", "Dewdrop", "Drake", "Dusk", "Duskwalker", "Dwyer", "Everbloom", "Everhart", "Fairwind", "Falcon", "Fern",
        "Finch", "Forest", "Fox", "Frost", "Galanodel", "Gale", "Goldleaf", "Green", "Greenwood", "Hale", "Hall", "Hart", "Hawk",
        "Hawthorn", "Heath", "Heron", "Hill", "Holos", "Honey", "Horn", "Hunter", "Illian", "Jewell", "Keryndal", "Lake", "Leaf",
        "Leagreen", "Lockwood", "Lyari", "Marsh", "Meadow", "Mill", "Moonbrook", "Moonleaf", "Moor", "Morely", "Morningstar", "Moss",
        "Naylor", "Needle", "Oak", "Palmer", "Parker", "Quorindel", "Rain", "River", "Rose", "Silverstrand", "Starmere", "Sunbrook",
        "Swift", "Vaelora", "Wrenlow"]
    },
    regions: { any: ["family"] }
  };

  // Tieflings: a given name and a family name of the old, grave kind. The edgier entries in the source table are left out.
  var TIEFLING = {
    male: ["Akmenos", "Amnon", "Damakos", "Kairon", "Leucis", "Melech", "Pelaios", "Therai", "Cairos", "Ekemon", "Iados", "Morthos",
      "Barakas", "Damian", "Erebus", "Malakor", "Mordai", "Theron", "Zargon", "Balthazar", "Draven", "Fornax", "Kallrak", "Lucian",
      "Malphas", "Samael", "Azazel", "Dante", "Fenris", "Magnus", "Qadir", "Nereth", "Othran"],
    female: ["Akta", "Bryseis", "Criella", "Farideh", "Iridessa", "Kallista", "Orianna", "Rieta", "Anakis", "Lerissa", "Nymessa",
      "Phelaia", "Valerei", "Zari", "Bellona", "Calliope", "Damia", "Fira", "Giselle", "Hecate", "Isolde", "Kira", "Morana", "Ophelia",
      "Pandora", "Vespera", "Xenia", "Zephyra", "Ashara", "Corvina", "Ursa", "Yara", "Malvea", "Istraya"],
    surnames: {
      virtue: ["Ashen", "Cinder", "Emberfall", "Grimwood", "Hollow", "Quietude", "Sorrow", "Umbral", "Obsidian", "Pallid",
        "Mourn", "Zeal", "Forbearance", "Solace", "Temperance", "Vigil"]
    },
    regions: { any: ["virtue"] }
  };

  // Stenmark's humans have names of their own, first and last (2026-12-28). Every other race uses its one list there too.
  HUMAN.surnames.stenmark = ["Ahlberg", "Aslund", "Berglund", "Bergstrom", "Bjerke", "Blom", "Dahl", "Dahlgren", "Ekberg", "Eklund", "Engstrom", "Falk",
    "Fjeld", "Forsberg", "Granlund", "Hagen", "Haugen", "Hedlund", "Hellstrom", "Hjort", "Holm", "Kvist", "Lindahl", "Lindholm", "Ljung", "Lofgren",
    "Lunde", "Moen", "Nordahl", "Nordby", "Norling", "Nyberg", "Ostby", "Rosvold", "Rudberg", "Sandvik", "Sjoberg", "Skog", "Skoglund", "Solberg",
    "Stenberg", "Strand", "Sundby", "Tangen", "Thorsen", "Tveit", "Vik", "Wahlgren", "Westby"];
  HUMAN.regions.stenmark = ["stenmark"];
  HUMAN.firsts = {
    stenmark: {
      male: ["Aksel", "Alrik", "Arne", "Asger", "Birger", "Bjarke", "Bjorn", "Dag", "Einar", "Eirik", "Eskil", "Frode", "Geir", "Gunnar", "Hakon",
        "Halvard", "Harald", "Henrik", "Ivar", "Jens", "Jorgen", "Kettil", "Knut", "Lars", "Leif", "Magnus", "Mats", "Nils", "Oddvar", "Olav", "Orm",
        "Ragnar", "Roald", "Rolf", "Rune", "Sigurd", "Sindre", "Stellan", "Stig", "Sven", "Torben", "Torsten", "Trygve", "Ulf", "Vidar", "Viggo"],
      female: ["Agneta", "Alva", "Annika", "Asta", "Astrid", "Birgit", "Bodil", "Brita", "Dagmar", "Ebba", "Elin", "Elsa", "Embla", "Freja", "Frida",
        "Gerda", "Gro", "Gunhild", "Gunvor", "Hedda", "Hedvig", "Helga", "Inga", "Ingrid", "Jorunn", "Kaja", "Karin", "Kerstin", "Kirsten", "Liv",
        "Magnhild", "Malin", "Ragna", "Ragnhild", "Randi", "Ronja", "Runa", "Signe", "Sigrid", "Siri", "Solveig", "Sunniva", "Svea", "Thora", "Tuva",
        "Ulla", "Vigdis", "Ylva"]
    }
  };

  var RACES = { human: HUMAN, dwarf: DWARF, elf: ELF, halfling: HALFLING, half_orc: HALF_ORC, half_elf: HALF_ELF, tiefling: TIEFLING };

  function reservedSet() {
    var set = {};
    for (var i = 0; i < RESERVED.length; i++) set[RESERVED[i].toLowerCase()] = true;
    return set;
  }
  var reserved = reservedSet();

  function clean(list) {
    var seen = {}, out = [];
    for (var i = 0; i < list.length; i++) {
      var key = list[i].toLowerCase();
      if (seen[key] || reserved[key]) continue;
      seen[key] = true;
      out.push(list[i]);
    }
    return out;
  }

  // The finished lists, built once: reserved and repeated names removed.
  var built = {};
  function build(race) {
    if (built[race]) return built[race];
    var data = RACES[race];
    if (!data) throw new Error("NameGen: unknown race \"" + race + "\". Known: " + Object.keys(RACES).join(", "));
    var b = { male: clean(data.male), female: clean(data.female), surnames: {} };
    if (data.surnames) {
      Object.keys(data.regions).forEach(function (region) {
        var all = [];
        data.regions[region].forEach(function (group) { all = all.concat(data.surnames[group]); });
        b.surnames[region] = clean(all);
      });
    }
    b.firsts = {};
    Object.keys(data.firsts || {}).forEach(function (region) {
      b.firsts[region] = { male: clean(data.firsts[region].male), female: clean(data.firsts[region].female) };
    });
    built[race] = b;
    return b;
  }

  // A small integer hash. Same seed and salt, same number, on every browser and every refresh.
  function mix(seed, salt) {
    var h = Math.imul((seed | 0) ^ Math.imul(salt + 1, 0x9E3779B1), 0x85EBCA6B);
    h ^= h >>> 13;
    h = Math.imul(h, 0xC2B2AE35);
    h ^= h >>> 16;
    return h >>> 0;
  }

  // "m", "f" or "any" (the seed picks) to "m" or "f". make() and look() both use this, so one seed is one person.
  function resolveGender(gender, seed) {
    var g = gender;
    if (g === "any") g = (mix(seed, 3) % 2) ? "f" : "m";
    if (g === "male") g = "m";
    if (g === "female") g = "f";
    if (g !== "m" && g !== "f") throw new Error("NameGen: gender must be \"m\", \"f\" or \"any\", got \"" + gender + "\"");
    return g;
  }

  function make(race, gender, region, seed) {
    var b = build(race);
    // A race with no surnames (the half-orcs) gives a single name. A race with one surname list of its own ("any") uses it for
    // every region, so a quest can ask for a region without knowing which races have regional surnames.
    var noSurname = Object.keys(b.surnames).length === 0;
    var sur = b.surnames[region] || (Object.keys(b.surnames).length === 1 ? b.surnames.any : undefined);
    if (!noSurname && !sur) throw new Error("NameGen: unknown region \"" + region + "\" for " + race + ". Known: " + Object.keys(b.surnames).join(", "));
    seed = Math.floor(Number(seed)) || 0;
    var g = resolveGender(gender, seed);
    var own = b.firsts[region] || b;   // a region may have first names of its own (Stenmark's humans)
    var firsts = (g === "m") ? own.male : own.female;
    var first = firsts[mix(seed, 1) % firsts.length];
    var last = noSurname ? "" : sur[mix(seed, 2) % sur.length];
    return { first: first, last: last, full: last ? first + " " + last : first, gender: g };
  }

  // ---- Who lives where: the mix of races a place has. Weights are shares of a hundred (they need not add up to 100). ----
  var RACE_WEIGHTS = {
    middle_ward: { human: 70, halfling: 8, dwarf: 8, half_elf: 5, elf: 3, half_orc: 3, tiefling: 3 },
    quarter: { human: 78, elf: 6, half_elf: 5, dwarf: 4, tiefling: 4, halfling: 2, half_orc: 1 },
    docks: { human: 62, half_orc: 10, dwarf: 8, halfling: 6, tiefling: 6, half_elf: 5, elf: 3 },
    // The country around Timbermouth (2026-10-07): a farming village leans halfling, a forest village leans dwarf and half-elf, a road town is mostly human with dwarf craftsmen.
    village: { human: 60, halfling: 20, dwarf: 8, half_elf: 5, half_orc: 3, elf: 2, tiefling: 2 },
    forest_village: { human: 58, dwarf: 14, half_elf: 10, elf: 6, halfling: 6, half_orc: 4, tiefling: 2 },
    town: { human: 68, dwarf: 12, halfling: 7, half_elf: 5, half_orc: 4, elf: 2, tiefling: 2 },
    // Stenmark (STENMARK_PLAN.md, the People line of each place). A place with no line of its own uses karr_town or karr_village: contracts-data.js peopleOf.
    karr_town: { human: 62, dwarf: 16, half_orc: 14, halfling: 5, tiefling: 3 },
    karr_village: { human: 74, halfling: 10, dwarf: 8, half_orc: 6, tiefling: 2 },
    karr_bp: { human: 62, halfling: 28, dwarf: 5, half_orc: 3, tiefling: 2 },
    karr_wt: { human: 58, halfling: 42 },
    karr_hl: { human: 50, halfling: 50 },
    karr_hg: { human: 97, dwarf: 3 },
    karr_ts: { human: 62, half_orc: 38 },
    karr_kb: { human: 85, half_orc: 15 },
    karr_sb: { human: 80, dwarf: 20 },
    karr_kg: { dwarf: 75, human: 25 },
    karr_ag: { human: 34, half_orc: 18, dwarf: 18, halfling: 16, tiefling: 14 }
  };

  // The race of one person, from a place and a seed. The same place and seed always give the same race.
  function pickRace(seed, setting) {
    var weights = RACE_WEIGHTS[setting];
    if (!weights) throw new Error("NameGen: unknown setting \"" + setting + "\". Known: " + Object.keys(RACE_WEIGHTS).join(", "));
    var names = Object.keys(weights), total = 0, i;
    for (i = 0; i < names.length; i++) total += weights[names[i]];
    var roll = mix(Math.floor(Number(seed)) || 0, 5) % total;
    for (i = 0; i < names.length; i++) {
      if (roll < weights[names[i]]) return names[i];
      roll -= weights[names[i]];
    }
    return names[0];
  }

  // ---- What the player can see of a person: build and a visible detail, never a job. ----
  // adj      one word or short phrase for build or age: "a stocky dwarven woman"
  // marks    a detail either gender can have, written to follow the person: "...woman with braids pinned up"
  // male / female   details only that gender takes (a beard, a braid). Merged with marks for that gender.
  // kind     the race word in the noun: "dwarven" -> "dwarven woman". Humans have none.
  // Details are things you see: a scar, a ring, a tusk, a shawl. Anything that would name a trade (an apron, a hammer, a
  // ledger) belongs to the building's own description, which knows what the person is doing.
  var LOOKS = {
    human: {
      kind: "",
      builds: ["lean", "heavyset", "stooped", "broad-shouldered", "wiry", "short", "tall", "long-legged",
        "compact and muscular", "narrow-waisted"],
      marks: ["with a scar through one eyebrow", "with dark hair tied back with a cord", "with a gap between the front teeth",
        "with red, chapped hands", "with grey-streaked hair cut short", "with freckled forearms",
        "with a nose that has been broken once and set badly", "with grey eyes under straight dark brows",
        "in a patched coat", "in a good wool coat gone shiny at the elbows", "with a shawl pinned at the throat",
        "with fine lines at the corners of the eyes", "with freckles across the bridge of the nose",
        "with copper curls at the temples", "with a broad smile that shows one crooked tooth",
        "with a long nose and a slight bump at the bridge", "with one eyebrow tilted higher than the other",
        "with a lower lip tucked between the teeth", "with a small frown that creases the bridge of the nose"],
      male: ["with a short beard gone patchy at the jaw", "with a heavy moustache", "with stubble and a split lip"],
      female: ["with a long braid over one shoulder", "with her hair pinned up under a scarf", "with full lips and a small dimple in her chin",
        "with dark, heavy-lidded eyes", "with high cheekbones dusted with freckles",
        "with green eyes and long lashes pale at the tips", "with a wide grin that lifts both cheeks"],
      // A wanted notice leaves out expressions (a smile, a frown); these fixed features stand in for them, one for each left out.
      wantedMarks: ["with a burn scar along one side of the neck", "with a missing earlobe", "with heavy brows that meet over the nose"],
      wantedFemale: ["with a scar across her upper lip"]
    },
    dwarf: {
      kind: "dwarven",
      builds: ["stocky", "broad-shouldered", "short and square", "barrel-chested", "wiry", "narrow-shouldered",
        "thick-waisted", "compact and muscular", "softly rounded", "straight-backed"],
      marks: ["with iron-grey braids pinned up", "with a scarred, soot-dark knuckle", "with a nose flattened and healed crooked",
        "with a brass ring in one ear", "with deep-set brown eyes", "with a flat cap pulled low",
        "with a strong jaw and a cleft chin", "with copper-brown curls", "with a dimple in one cheek",
        "with laugh lines around the eyes", "with a pale scar under the chin", "with wide, level brows",
        "with silver beginning at the temples", "in a dark wool coat with horn buttons", "with a broad nose dusted with freckles",
        "with a wide nose that wrinkles at the bridge", "with a low brow and a heavy upper lip",
        "with a tight mouth and a faint crease between the brows", "with broad cheekbones and a small notch in the lower lip"],
      male: ["with a braided beard tucked into the belt", "with a beard shot with grey and tied in two"],
      female: ["with her braids coiled and pinned with bone pins", "with a short, thick plait down the back",
        "with soft, full cheeks and a cleft chin", "with dark lashes and a straight nose", "with a wide mouth that lifts at one corner",
        "with a wry smile set deep into one cheek", "with strong, arched brows and deep-set green eyes"],
      // A wanted notice leaves out expressions (a smile, a frown); these fixed features stand in for them, one for each left out.
      wantedMarks: ["with an old burn across one cheek"],
      wantedFemale: ["with a scar through her lower lip", "with grey eyes and a heavy jaw"]
    },
    elf: {
      kind: "elven",
      builds: ["lean", "long-limbed", "slight", "tall and spare", "broad-shouldered", "short and sturdy",
        "narrow-waisted", "softly rounded", "straight-backed", "long-legged"],
      marks: ["with pointed ears showing through straight dark hair", "with ears notched at the tips",
        "with pale grey eyes", "with long, slender fingers", "with pale hair cut blunt at the jaw",
        "with high cheekbones and a narrow chin", "with a dimple at one corner of the mouth", "with tawny skin and dark freckles",
        "with fine lines fanning out from the eyes", "with black curls threaded with silver", "with a silver ring in one pointed ear",
        "in a short wool coat with a turned-up collar", "with dark brows that nearly meet", "with a small gap between the front teeth",
        "with a thin white scar across the bridge of the nose", "with a narrow nose and a high bridge",
        "with a level stare beneath pale brows", "with one eyebrow raised in a fine arch", "with a closed-mouth smile that creases both cheeks"],
      male: ["with hair cut to the jaw", "with a thin, clean-shaven face"],
      female: ["with hair in one long plait", "with her hair held back by a single bone pin", "with dark, hooded eyes and high cheekbones",
        "with fine brows and a full lower lip", "with close-cropped curls that leave both pointed ears bare",
        "with pale lashes over dark blue eyes", "with a fine-boned face and a small, lopsided grin"],
      // A wanted notice leaves out expressions (a smile, a frown); these fixed features stand in for them, one for each left out.
      wantedMarks: ["with a torn lobe on one pointed ear", "with a pale birthmark at the temple", "with a long scar down one cheek"],
      wantedFemale: ["with a narrow face and a mole beside one eye"]
    },
    halfling: {
      kind: "halfling",
      builds: ["small", "compact", "sturdy", "stout", "slight", "broad-shouldered", "narrow-waisted", "wiry",
        "softly rounded", "straight-backed"],
      marks: ["with curly hair going to grey", "with a quick, wide smile", "in a coat cut down to fit",
        "with broad hands and blunt fingertips", "with a scattering of freckles high on the cheeks", "with round brown eyes",
        "with a sharp chin and a small upturned nose", "with fine lines at the corners of the mouth", "with copper coils at the temples",
        "with a chipped front tooth", "with dark skin and a pale scar at the jaw", "with one ear that sticks out through the curls",
        "in a wool coat with a mended elbow", "with thick brows and a broad nose", "with a small mole above the upper lip",
        "with a pinched little frown", "with pink cheeks and a crease across the bridge of the nose",
        "with a grin tucked into one corner of the mouth", "with one eye squeezed nearly shut beneath a lifted brow"],
      male: ["with mutton-chop whiskers", "with a clean-shaven, dimpled chin"],
      female: ["with a mop of dark curls", "with her sleeves rolled to the elbow", "with silver at her temples and laugh lines around her eyes",
        "with full cheeks and a dimple that shows when she smiles", "with a wide mouth and a dusting of freckles across her nose",
        "with amber eyes beneath short, dark lashes", "with a round, rosy face and a smile that shows the tips of her front teeth"],
      // A wanted notice leaves out expressions (a smile, a frown); these fixed features stand in for them, one for each left out.
      wantedMarks: ["with a bald patch where an old scar runs through the curls", "with a nose bent to one side", "with a missing front tooth", "with a burn scar on one cheek"],
      wantedFemale: ["with a ragged scar along her jaw"]
    },
    half_orc: {
      kind: "half-orc",
      builds: ["broad-shouldered", "heavyset", "tall", "thick-necked", "long-legged", "lean", "wiry", "softly rounded",
        "compact and muscular", "narrow-shouldered"],
      marks: ["with lower tusks showing past the lip", "with one tusk snapped short", "with a grey-green cast to the skin",
        "with a notch in one ear", "with wide-set amber eyes", "with a square jaw and a deep cleft in the chin",
        "with a dimple just beside one tusk", "with silver at the temples", "with a white scar through one eyebrow",
        "with deep brown skin and copper freckles", "with dark curls cropped close", "with laugh lines around the eyes",
        "with a brass ring in one ear", "in a wool coat with a high collar", "with broad hands and scarred knuckles",
        "with a wide nose and pale freckles along the bridge", "with a flat stare and one tusk just visible",
        "with a raised eyebrow and lips pressed tight over the tusks", "with a grin that bares one curved tusk"],
      male: ["with a shaved head and a ridged scalp", "with a chin beard braided in a single tail"],
      female: ["with her hair shaved on one side", "with a thick braid wrapped around the head",
        "with high cheekbones and a crooked smile", "with small polished tusks that frame a wide smile",
        "with dark, long-lashed eyes and a pronounced brow", "with soft cheeks and a small scar just above one tusk",
        "with green-grey eyes and a smile that pulls deeper on one side"],
      // A wanted notice leaves out expressions (a smile, a frown); these fixed features stand in for them, one for each left out.
      wantedMarks: ["with a tusk capped in brass", "with one ear cut short", "with a broad, twice-broken nose"],
      wantedFemale: ["with a scar running from brow to cheek", "with a pierced lip and a heavy brow", "with a pale scar down her neck"]
    },
    half_elf: {
      kind: "half-elf",
      builds: ["lean", "slight", "tall", "long-legged", "sturdy", "broad-shouldered", "wiry", "softly rounded",
        "compact and muscular", "narrow-waisted"],
      marks: ["with ears just pointed at the tips", "with hazel eyes flecked with gold", "with dark hair worn loose",
        "with silver at the temples and smooth cheeks", "with a strong jaw and high cheekbones", "with deep-set grey eyes",
        "with a white scar beside the mouth", "with brown skin and a sprinkling of freckles", "with one pointed ear visible through the curls",
        "with a gap between the front teeth", "with a round chin and a crooked smile", "with long, freckled fingers",
        "in a short coat fastened with bronze buttons", "with fine lines at the corners of the eyes", "with thick brows and a straight nose",
        "with a long upper lip and a narrow chin", "with a slanted smile and a single raised brow",
        "with wide-set brown eyes and faint shadows under them", "with a small crease between the brows and the mouth set straight"],
      male: ["with a day's stubble", "with hair tied back at the neck"],
      female: ["with a single braid threaded with a green ribbon", "with her hair cropped short", "with softly rounded cheeks and a pointed chin",
        "with dark eyes and a small mole beside her mouth", "with a full lower lip and a crease in one cheek when she smiles",
        "with hazel eyes beneath thick, swept lashes", "with a soft smile and deep lines around the mouth"],
      // A wanted notice leaves out expressions (a smile, a frown); these fixed features stand in for them, one for each left out.
      wantedMarks: ["with one blue eye and one brown", "with a burn scar along the jaw", "with a crooked nose"],
      wantedFemale: ["with a scar across her chin"]
    },
    tiefling: {
      kind: "tiefling",
      builds: ["tall", "lean", "straight-backed", "long-legged", "broad-shouldered", "compact and muscular", "softly rounded",
        "narrow-waisted", "wiry", "short and sturdy"],
      marks: ["with small horns curving back from the brow", "with skin the colour of old wine",
        "with eyes that are solid amber", "with ridged horns filed short", "with a tail curled loosely behind one leg",
        "with a collar buttoned to the chin", "with a pale chip in one horn", "with a dimple in one cheek",
        "with copper freckles across the nose", "with silver at the temples beneath swept-back horns",
        "with charcoal-grey skin and a pale line across the chin", "with a strong jaw and a broad mouth",
        "with a tail that tapers to a narrow point", "with a thin brass band around one horn", "with dark, blunt nails",
        "with silver eyes beneath a deeply creased brow", "with an uneven grin that exposes one pointed tooth",
        "with narrow black eyes and a small notch in one brow", "with lips pursed beneath a straight, high-bridged nose"],
      male: ["with a trimmed beard and horns swept back", "with hair cropped close around the horns"],
      female: ["with her horns wrapped in a dark cloth", "with dark curls slipping over one horn", "with full lips and a crooked smile",
        "with high cheekbones and a small cleft chin", "with deep-set eyes the colour of polished copper",
        "with violet-grey skin and a dark beauty mark beneath one eye", "with a faint grin that deepens the lines beside her mouth"],
      // A wanted notice leaves out expressions (a smile, a frown); these fixed features stand in for them, one for each left out.
      wantedMarks: ["with one horn broken off near the root", "with a forked tail"],
      wantedFemale: ["with red skin and a scar along one horn", "with horns that curl tight against the skull"]
    }
  };

  var WOMENS_BUILDS = ["full-figured", "wide-hipped"];

  // "a stocky dwarven woman" plus "with iron-grey braids pinned up". The same race, gender and seed always give the same
  // person, and the gender resolves the way make() resolves it, so a name and a look made from one seed describe one person.
  // A look can leave out the details a scene has already covered. skip is a string of words: "clothes" drops details that describe
  // what the person wears, "hands" drops details about hands, forearms and fingers (the scene has them holding something).
  var CLOTHES = /^in |\bcoat\b|\bcap\b|\bscarf\b|\bshawl\b|\bcollar\b|\bcloth\b|\bribbon\b|\bsleeves\b/;
  // "expression" drops a passing look on the face (a smile, a grin, a frown, a stare), which a wanted notice cannot describe, and adds the
  // race's wantedMarks and wantedFemale in their place.
  var EXPRESSION = /\bsmile\b|\bgrin\b|\bfrown\b|\bstare\b|\braised\b|\blifted brow|\bsqueezed\b|\bpursed\b|\bpressed tight|\bset straight|\btight mouth|\blifts at one corner|\btucked between/;
  var HANDS = /\bhands?\b|\bforearms?\b|\bknuckles?\b|\bfingers?\b|\bfingertips?\b|\bnails\b|\bsleeves\b/;

  function pickLookDetail(marks, seed, skip) {
    var skipClothes = /clothes/.test(skip);
    var skipHands = /hands/.test(skip);
    var bestRank = Infinity;
    var detail = "";
    // Rank by the original index so a skip only changes the choice when it excludes the preferred detail.
    for (var i = 0; i < marks.length; i++) {
      var mark = marks[i];
      if ((skipClothes && CLOTHES.test(mark)) || (skipHands && HANDS.test(mark))) continue;
      var rank = mix(seed, 1000 + i);
      if (rank < bestRank) {
        bestRank = rank;
        detail = mark;
      }
    }
    return detail;
  }

  function look(race, gender, seed, skip) {
    var data = LOOKS[race];
    if (!data) throw new Error("NameGen: no look for race \"" + race + "\". Known: " + Object.keys(LOOKS).join(", "));
    seed = Math.floor(Number(seed)) || 0;
    var g = resolveGender(gender, seed);
    var builds = g === "m" ? data.builds : data.builds.concat(WOMENS_BUILDS);
    var build = builds[mix(seed, 6) % builds.length];
    var marks = data.marks.concat(g === "m" ? data.male : data.female);
    if (/expression/.test(String(skip || ""))) marks = marks.filter(function (m) { return !EXPRESSION.test(m); }).concat(data.wantedMarks || [], g === "m" ? [] : (data.wantedFemale || []));
    var detail = pickLookDetail(marks, seed, String(skip || ""));
    var noun = (data.kind ? data.kind + " " : "") + (g === "m" ? "man" : "woman");
    var article = /^[aeiou]/i.test(build) ? "an" : "a";
    var phrase = article + " " + build + " " + noun;
    return { phrase: phrase, detail: detail, full: phrase.charAt(0).toUpperCase() + phrase.slice(1) + " " + detail, gender: g };
  }

  // One more independent choice from the same seed: a whole number from 0 to n-1. The salt keeps different choices apart (the
  // building and the creature of one posting use two salts, so they do not rise and fall together).
  function roll(seed, salt, n) {
    return mix(Math.floor(Number(seed)) || 0, Math.floor(Number(salt)) || 0) % Math.max(1, Math.floor(Number(n)) || 1);
  }

  // How many of each, for a quick check that a list did not shrink by mistake.
  function sizes(race) {
    var b = build(race), out = { male: b.male.length, female: b.female.length };
    Object.keys(b.surnames).forEach(function (r) { out["surnames_" + r] = b.surnames[r].length; });
    return out;
  }

  root.NameGen = { make: make, look: look, pickRace: pickRace, roll: roll, sizes: sizes, races: function () { return Object.keys(RACES); }, settings: function () { return Object.keys(RACE_WEIGHTS); }, RESERVED: RESERVED };
})(typeof window !== "undefined" ? window : global);
