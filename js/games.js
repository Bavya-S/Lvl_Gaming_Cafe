// ===================== GAMES DATA =====================
const GAMES = [
  { name: "FC 25", type: "Sports", players: "1-4", ps4: true, "ps5-55": true, "ps5-65": false, "ps5-pro": false, image: "assets/games/FC 25.jpg", rating: "4.3", dev: "EA Sports", year: "2024", playtime: "Substantial (Sports)", trailer: "pBM2xyco_Kg", popular: true, age: "E", story: "Take control of your favorite club with revamped tactical systems and realistic player motion modeling. Compete locally with friends in quick-play derbies or conquer seasonal divisions." },
  { name: "FC 26", type: "Sports", players: "1-4", ps4: false, "ps5-55": false, "ps5-65": true, "ps5-pro": true, image: "assets/games/FC 26.jpg", rating: "4.5", dev: "EA Sports", year: "2025", playtime: "Substantial (Sports)", trailer: "TSi0iJYSQ24", popular: true, age: "E", story: "Experience the breakthrough step in virtual competitive football simulations, featuring updated roster databases, micro-precision skill adjustments, and pro-station exclusive fluid physics animations." },
  { name: "WWE 2K25", type: "Fighting", players: "1-4", ps4: true, "ps5-55": true, "ps5-65": true, "ps5-pro": true, image: "assets/games/WWE 2k25.jpg", rating: "4.6", dev: "Visual Concepts", year: "2025", playtime: "30h+", trailer: "vvx8Vj2hk0k", popular: true, age: "T", story: "Step into the squared circle with current legends and retro superstars. Throw down in chaotic multi-man ladders, cages, and Royal Rumble matches using optimized controller input configurations." },
  { name: "Mad Max", type: "Adventure", players: "1", ps4: true, "ps5-55": false, "ps5-65": false, "ps5-pro": false, image: "assets/games/mad-max.jpg", rating: "4.4", dev: "Avalanche Studios", year: "2015", playtime: "20h - 60h", trailer: "uZkOgOHpf7M", popular: false, age: "M", story: "Become the lone post-apocalyptic warrior navigating an expansive open-world wasteland. Upgrade your fully customized battle vehicle, the Magnus Opus, to survive brutal highway vehicular skirmishes." },
  { name: "Mortal Kombat 11", type: "Fighting", players: "1-2", ps4: true, "ps5-55": true, "ps5-65": true, "ps5-pro": false, image: "assets/games/mk11.jpg", rating: "4.7", dev: "NetherRealm Studios", year: "2019", playtime: "8h - 50h", trailer: "7zwQPJmg-Kg", popular: true, age: "M", story: "Confront temporal distortion as timeline variants clash in ultra-visceral standard-setting competitive match fights. Pull off iconic crushing blows against rival players sitting right beside you." },
  { name: "Mortal Kombat 1", type: "Fighting", players: "1-2", ps4: false, "ps5-55": false, "ps5-65": false, "ps5-pro": true, image: "assets/games/mk1.jpg", rating: "4.8", dev: "NetherRealm Studios", year: "2023", playtime: "7h - 40h", trailer: "UZ6eFEjFfJ0", popular: true, age: "M", story: "A reborn universe crafted by Fire God Liu Kang. Discover a brand-new combat system template featuring specialized cameo partner assists, devastating custom strings, and gorgeous arenas." },
  { name: "Fantasy Strike", type: "Fighting", players: "1-2", ps4: true, "ps5-55": false, "ps5-65": false, "ps5-pro": false, image: "assets/games/Fantasy Strike.png", rating: "4.1", dev: "Sirlin Games", year: "2019", playtime: "Continuous", trailer: "18D9M5CeJLs", popular: false, age: "E10+", story: "An accessible, color-coordinated martial arts title focused on positioning strategy over complex execution inputs. Excellent for quick, pick-up-and-play casual showdown sessions." },
  { name: "Need for Speed Heat", type: "Racing", players: "1", ps4: true, "ps5-55": false, "ps5-65": false, "ps5-pro": false, image: "assets/games/nfs-heat.jpg", rating: "4.4", dev: "Ghost Games", year: "2019", playtime: "13h - 40h", trailer: "9ewiJJe_nYI", popular: false, age: "T", story: "Race by day and risk it all by night in high-stakes street circuit runs. Evade rogue tactical police forces across neon-soaked urban grid environments using highly personalized tuners." },
  { name: "Need for Speed Hot Pursuit", type: "Racing", players: "1", ps4: false, "ps5-55": true, "ps5-65": false, "ps5-pro": false, image: "assets/games/nfs-hot-pursuit.jpg", rating: "4.5", dev: "Criterion Games", year: "2020", playtime: "15h+", trailer: "fJdfuMRvx_U", popular: false, age: "E10+", story: "Feel the thrilling rush of both tactical tracking pursuits and high-octane escapes. Master super-powered interceptors equipped with spike strips and EMP shields to outwit the law." },
  { name: "Cricket 24", type: "Sports", players: "1-4", ps4: true, "ps5-55": true, "ps5-65": true, "ps5-pro": false, image: "assets/games/Cricket24.jpg", rating: "4.2", dev: "Big Ant Studios", year: "2023", playtime: "Continuous", trailer: "ZobU-Ka6K00", popular: true, age: "E", story: "The most realistic simulation of the gentleman’s game yet. Lead fully licensed international teams down to the pitch with precise batting strokes and tactical spin bowling options." },
  { name: "Rise of the Tomb Raider", type: "Adventure", players: "1", ps4: true, "ps5-55": false, "ps5-65": false, "ps5-pro": false, image: "assets/games/tomb-raider.jpg", rating: "4.7", dev: "Crystal Dynamics", year: "2015", playtime: "14h - 40h", trailer: "nFBrgeSjj-0", popular: false, age: "M", story: "Join Lara Croft on her first epic expedition into remote Siberia to discover the secret of immortality before a ruthless shadow syndicate beats her to the ancient truth." },
  { name: "A Way Out", type: "Roleplay", players: "2", ps4: true, "ps5-55": true, "ps5-65": true, "ps5-pro": true, image: "assets/games/A Way Out.jpg", rating: "4.8", dev: "Hazelight", year: "2018", playtime: "6h", trailer: "yGZGSdgJVPM", popular: true, age: "M", story: "An exclusive co-op story experience designed specifically for two side-by-side players. Control Leo and Vincent as they pull off an audacious prison break and outrun cross-state authorities." },
  { name: "Resident Evil Village", type: "Adventure", players: "1", ps4: true, "ps5-55": false, "ps5-65": false, "ps5-pro": false, image: "assets/games/re-village.png", rating: "4.8", dev: "Capcom", year: "2021", playtime: "10h - 25h", trailer: "JSapXD9vxYA", popular: true, age: "M", story: "Navigate the terrifying, snowy gothic domain of a mysterious European settlement. Help Ethan Winters battle terrifying bosses and giant monstrosities to save his captured daughter." },
  { name: "Batman Return of Arkham", type: "Adventure", players: "1", ps4: true, "ps5-55": false, "ps5-65": false, "ps5-pro": false, image: "assets/games/batman-arkham.jpg", rating: "4.7", dev: "Rocksteady / Virtuos", year: "2016", playtime: "25h - 60h", trailer: "AWv07fouYvs", popular: false, age: "T", story: "Step into the shadows as the Dark Knight in remastered fidelity. Put a stop to the devious plans of the Joker and Harley Quinn inside the asylum and across the walled districts of Arkham City." },
  { name: "Assassin's Creed Unity", type: "Roleplay", players: "1-4", ps4: false, "ps5-55": true, "ps5-65": false, "ps5-pro": false, image: "assets/games/ac-unity.jpg", rating: "4.3", dev: "Ubisoft", year: "2014", playtime: "17h - 80h", trailer: "m7Tb1pFl5_8", popular: false, age: "M", story: "Roam a gorgeously historical, massive scale rendition of Paris during the chaos of the French Revolution. Work together with fellow assassins in localized multiplayer co-op stealth missions." },
  { name: "Assassin's Creed Mirage", type: "Roleplay", players: "1", ps4: false, "ps5-55": false, "ps5-65": true, "ps5-pro": false, image: "assets/games/ac-mirage.jpg", rating: "4.5", dev: "Ubisoft", year: "2023", playtime: "12h - 30h", trailer: "IRNOoOYVn80", popular: true, age: "M", story: "Return to the historic roots of the franchise in 9th-century Baghdad. Follow Basim’s journey from a clever street thief to a master assassin utilizing traditional parkour tactics." },
  { name: "Brawlhalla", type: "Fighting", players: "1-4", ps4: false, "ps5-55": true, "ps5-65": true, "ps5-pro": true, image: "assets/games/brawlhalla.jpg", rating: "4.4", dev: "Blue Mammoth", year: "2017", playtime: "Continuous", trailer: "baixpNzE9es", popular: false, age: "E10+", story: "An energetic 2D platform brawler arena clash. Knock your friends off balancing ledges and grab floating weapon drops in rapid-fire local party match brackets." },
  { name: "Dirt 5", type: "Racing", players: "1-4", ps4: false, "ps5-55": true, "ps5-65": true, "ps5-pro": true, image: "assets/games/dirt5.jpg", rating: "4.3", dev: "Codemasters", year: "2020", playtime: "10h - 30h", trailer: "rPIj7Lxi-Q8", popular: false, age: "E", story: "Conquer mud, gravel, and ice-covered circuits worldwide. Experience intense arcade style split-screen four-player racing matches with ultra-responsive buggy vehicles." },
  { name: "Fortnite", type: "Roleplay", players: "1-4", ps4: false, "ps5-55": true, "ps5-65": false, "ps5-pro": false, image: "assets/games/Fortnite.png", rating: "4.6", dev: "Epic Games", year: "2017", playtime: "Continuous", trailer: "FG97IPDAmjA", popular: true, age: "T", story: "Drop out of the battle bus, gather materials, build structural cover, and outlast 99 other combatants in the definitive pop-culture battle royale experience." },
  { name: "GTA 5", type: "Roleplay", players: "1-4", ps4: false, "ps5-55": true, "ps5-65": true, "ps5-pro": true, image: "assets/games/GTA 5.jpg", rating: "4.9", dev: "Rockstar Games", year: "2013", playtime: "30h - 100h+", trailer: "tV95N0TIltc", popular: true, age: "M", story: "Weave through the interconnected criminal underworld lives of three unique anti-heroes in Los Santos. Pull off complex multi-stage heists across a vast modern sandbox." },
  { name: "GTA 6 Ultimate Edition", type: "Roleplay", players: "1", ps4: false, "ps5-55": false, "ps5-65": true, "ps5-pro": true, image: "assets/games/GTA 6.jpg", rating: "5.0", dev: "Rockstar Games", year: "2026", playtime: "50h+", trailer: "QdBZY2fkU-0", popular: true, age: "M", keywords: "gta 6 gta6 grand theft auto vi ultimate edition", story: "Experience Rockstar Games' Grand Theft Auto VI Ultimate Edition across Vice City and Leonida — out now and playable in 4K HDR on PlayStation 5 (65\") and PlayStation 5 Pro at LVL Gaming Café." },
  { name: "It Takes Two", type: "Roleplay", players: "2", ps4: false, "ps5-55": true, "ps5-65": true, "ps5-pro": true, image: "assets/games/it-takes-two.jpg", rating: "4.9", dev: "Hazelight", year: "2021", playtime: "14h", trailer: "ohClxMmNLQQ", popular: true, age: "T", story: "An award-winning platforming challenge narrative built explicitly for split-screen co-op. Work through wild, imaginative obstacles together to mend a broken relationship." },
  { name: "Marvel's Spider-Man Remastered", type: "Adventure", players: "1", ps4: false, "ps5-55": false, "ps5-65": true, "ps5-pro": false, image: "assets/games/Spider-Man.png", rating: "4.8", dev: "Insomniac Games", year: "2020", playtime: "17h - 45h", trailer: "q4GdJVvdxss", popular: true, age: "T", keywords: "marvel spider man remastered spiderman", story: "Swing effortlessly across a remastered 4K Manhattan skyline with ray-traced reflections and DualSense triggers. Battle iconic Super Villains using acrobatic martial arts combos and web gadgets." },
  { name: "Spider-Man Miles Morales", type: "Adventure", players: "1", ps4: false, "ps5-55": true, "ps5-65": true, "ps5-pro": false, image: "assets/games/miles-morales.png", rating: "4.8", dev: "Insomniac Games", year: "2020", playtime: "8h - 18h", trailer: "U-1cn1yOKYc", popular: true, age: "T", story: "Watch young hero Miles Morales learn to wield incredible bio-electric venom blast powers and optical camouflage to defend his snowy East Harlem neighborhood from a turf war." },
  { name: "Marvel's Spider-Man 2", type: "Adventure", players: "1", ps4: false, "ps5-55": false, "ps5-65": false, "ps5-pro": true, image: "assets/games/spiderman2.jpeg", rating: "4.9", dev: "Insomniac Games", year: "2023", playtime: "15h - 30h", trailer: "9fVYKsEmuRo", popular: true, age: "T", story: "Switch dynamically between Peter Parker and Miles Morales. Confront the horrifying emergence of Venom and Kraven the Hunter across an expanded New York City map grid." },
  { name: "Power Rangers", type: "Fighting", players: "1-2", ps4: false, "ps5-55": true, "ps5-65": true, "ps5-pro": false, image: "assets/games/power-rangers.jpg", rating: "4.2", dev: "nWay", year: "2019", playtime: "5h+", trailer: "TGRxUGGHGIQ", popular: false, age: "T", story: "Battle across eras of the franchise's history in premium tag-team layouts. Master air juggles, assists, and giant Megazord summon mechanics to smash your local opponents." },
  { name: "Rocket League", type: "Sports", players: "1-4", ps4: false, "ps5-55": true, "ps5-65": true, "ps5-pro": true, image: "assets/games/Rocket League.jpg", rating: "4.7", dev: "Psyonix", year: "2015", playtime: "Continuous", trailer: "OmMF9EDbmQQ", popular: true, age: "E", story: "High-flying arcade vehicular soccer. Boost up walls and perform acrobatic aerial flips to smash a giant soccer ball directly into your opponent's net frame." },
  { name: "Sackboy", type: "Adventure", players: "1-4", ps4: false, "ps5-55": true, "ps5-65": false, "ps5-pro": false, image: "assets/games/Sackboy.jpg", rating: "4.6", dev: "Sumo Digital", year: "2020", playtime: "11h - 30h", trailer: "ZOk3fj5ujNM", popular: false, age: "E", story: "Embark on a charming 3D cooperative platforming expedition with friends. Navigate unique craft worlds, using tools and expressions to defeat Vex’s nightmare constructs." },
  { name: "Ninja Turtles", type: "Fighting", players: "1-4", ps4: false, "ps5-55": true, "ps5-65": false, "ps5-pro": false, image: "assets/games/Ninja Turtles.jpg", rating: "4.6", dev: "Tribute Games", year: "2022", playtime: "3h - 10h", trailer: "b_RnIOj126E", popular: false, age: "E10+", story: "A radical, beautifully styled retro pixel beat 'em up action game. Pick your favorite half-shell ninja turtle or ally and slice through Shredder’s Foot Clan." },
  { name: "Asphalt Legends", type: "Racing", players: "1-4", ps4: false, "ps5-55": false, "ps5-65": true, "ps5-pro": true, image: "assets/games/Asphalt Legends.jpg", rating: "4.3", dev: "Gameloft", year: "2018", playtime: "Continuous", trailer: "9j7XtelJYkk", popular: false, age: "E", story: "Tear through hyper-realistic world tracks in real-world licensed hypercars. Deploy intense nitro charges and perform 360-degree spins to smash through other racers." },
  { name: "Contra", type: "Adventure", players: "1-2", ps4: false, "ps5-55": false, "ps5-65": true, "ps5-pro": true, image: "assets/games/Contra.jpg", rating: "4.0", dev: "WayForward", year: "2024", playtime: "5h+", trailer: "S-CZ59JP058", popular: false, age: "E10+", story: "Reimagine the legendary run-and-gun arcade shooter framework. Blast through alien swarms using multi-tiered upgrades, defensive dashes, and cooperative combo setups." },
  { name: "Crash Team Racing Nitro-Fueled", type: "Racing", players: "1-4", ps4: false, "ps5-55": false, "ps5-65": true, "ps5-pro": true, image: "assets/games/Crash Team Racing Nitro-Fueled.jpg", rating: "4.6", dev: "Beenox", year: "2019", playtime: "10h - 40h", trailer: "dr2BCMRk_xc", popular: false, age: "E", story: "Power slide and rocket boost across wacky kart tracks from the Crash Bandicoot universe. Grab powerups to blast friends sitting next to you on the couch." },
  { name: "UFC 4", type: "Fighting", players: "1-2", ps4: false, "ps5-55": false, "ps5-65": true, "ps5-pro": false, image: "assets/games/ufc4.jpg", rating: "4.4", dev: "EA Vancouver", year: "2020", playtime: "12h+", trailer: "-Pq2ENj4Ekw", popular: false, age: "T", story: "Develop your fighting style in high-stakes octagon matches. Features deep clinch positioning frameworks, reworked takedown systems, and intense striking feedback mechanics." },
  { name: "Ghost of Tsushima", type: "Adventure", players: "1", ps4: false, "ps5-55": false, "ps5-65": true, "ps5-pro": false, image: "assets/games/ghost-of-tsushima.jpg", rating: "4.9", dev: "Sucker Punch", year: "2020", playtime: "25h - 60h+", trailer: "iqysmS4lxwQ", popular: true, age: "M", story: "Unbound by rigid samurai tradition, a desperate warrior must take up the mantle of the Ghost to wage an unconventional guerrilla liberation war for feudal Tsushima." },
  { name: "God of War", type: "Adventure", players: "1", ps4: false, "ps5-55": false, "ps5-65": true, "ps5-pro": false, image: "assets/games/God of War.jpeg", rating: "4.9", dev: "Santa Monica Studio", year: "2018", playtime: "20h - 50h", trailer: "HqQMh_tij0c", popular: true, age: "M", story: "Living as a man outside the shadow of the Greek gods, Kratos must venture into the brutal Norse realm of Midgard alongside his son Atreus on a deeply personal quest." },
  { name: "God of War Ragnarök", type: "Adventure", players: "1", ps4: false, "ps5-55": false, "ps5-65": true, "ps5-pro": false, image: "assets/games/God of War Ragnarok.jpg", fallback: "assets/games/God of War Ragnarök.jpg", rating: "4.9", dev: "Santa Monica Studio", year: "2022", playtime: "25h - 60h", trailer: "EE-4GvjKcfs", popular: true, age: "M", story: "Fimbulwinter approaches. Kratos and Atreus must journey across all Nine Realms seeking answers as Asgardian forces prepare for a prophesied war to end the world." },
  { name: "God of War 3 Remastered", type: "Adventure", players: "1", ps4: false, "ps5-55": false, "ps5-65": true, "ps5-pro": true, image: "assets/games/God of War 3 Remastered.jpg", rating: "4.8", dev: "Santa Monica Studio", year: "2015", playtime: "10h", trailer: "EWghbLMynz0", popular: false, age: "M", story: "Scale the heights of Mount Olympus in raw fury. Control Kratos as he tears down ancient Greek deities and titans alike in a brutal, uncompromising quest for vengeance." },
  { name: "RDR 2", type: "Roleplay", players: "1", ps4: false, "ps5-55": false, "ps5-65": true, "ps5-pro": true, image: "assets/games/RDR 2.jpg", rating: "4.9", dev: "Rockstar Games", year: "2018", playtime: "50h - 150h+", trailer: "eaW0tYpxyp0", popular: true, age: "M", story: "Witness the dying days of the American Wild West outlaw era. Follow Arthur Morgan and the Van der Linde gang as they rob, fight, and survive across a massive landscape." },
  { name: "Stick Fight", type: "Fighting", players: "1-4", ps4: false, "ps5-55": false, "ps5-65": true, "ps5-pro": false, image: "assets/games/Stick Fight.png", rating: "4.4", dev: "Landfall Games", year: "2017", playtime: "Continuous", trailer: "kgKGxQ6Ro_A", popular: false, age: "T", story: "A physics-based couch brawler where stick-figure combatants battle across collapsing hazard platforms using laser rifles, melee weapons, and falling physics cubes." },
  { name: "The Last of Us Part 1", type: "Adventure", players: "1", ps4: false, "ps5-55": false, "ps5-65": true, "ps5-pro": false, image: "assets/games/tlou1.jpg", rating: "4.9", dev: "Naughty Dog", year: "2022", playtime: "15h", trailer: "W01L70IGBgE", popular: true, age: "M", story: "In a devastated post-pandemic civilization, a hardened survivor must smuggle a 14-year-old girl out of a military quarantine zone on a moving emotional journey across America." },
  { name: "The Last of Us Part 2 Remastered", type: "Adventure", players: "1", ps4: false, "ps5-55": false, "ps5-65": true, "ps5-pro": false, image: "assets/games/tlou2.jpg", rating: "4.9", dev: "Naughty Dog", year: "2024", playtime: "25h - 40h", trailer: "Ye3st9z6jQY", popular: true, age: "M", story: "Track Ellie as she pursues an unyielding path of raw vengeance following a sudden traumatic event, encountering complex factions and fierce dynamic stealth combat conditions." },
  { name: "Uncharted Legacy of Thieves", type: "Adventure", players: "1", ps4: false, "ps5-55": false, "ps5-65": true, "ps5-pro": false, image: "assets/games/uncharted.jpg", rating: "4.8", dev: "Naughty Dog", year: "2022", playtime: "30h+", trailer: "F3Wl-OiZCO4", popular: true, age: "M", story: "Follow Nathan Drake and Chloe Frazer across high-stakes standalone treasure-hunting escapades in remastered graphic clarity, traversing beautiful historical ruin complexes." },
  { name: "Until Dawn", type: "Adventure", players: "1", ps4: false, "ps5-55": false, "ps5-65": true, "ps5-pro": false, image: "assets/games/until-dawn.jpg", rating: "4.6", dev: "Supermassive Games", year: "2015", playtime: "8h", trailer: "3NcF7EOnjow", popular: false, age: "M", story: "Eight friends are trapped on a remote, freezing mountain retreat while a masked psycho tracks them. Every choice you make alters the structural branch narrative of who survives." },
  { name: "Wo Long Fallen Dynasty", type: "Roleplay", players: "1", ps4: false, "ps5-55": false, "ps5-65": true, "ps5-pro": false, image: "assets/games/Wo Long Fallen Dynasty.jpg", rating: "4.4", dev: "Team Ninja", year: "2023", playtime: "25h - 50h", trailer: "SWRcZN4jMW8", popular: false, age: "M", story: "A dark fantasy take on the Three Kingdoms era. Battle deadly demons and legendary warriors using rapid-fire sword play based directly on ancient Chinese martial arts styles." },
  { name: "Call of Duty", type: "Fighting", players: "1-2", ps4: false, "ps5-55": false, "ps5-65": false, "ps5-pro": true, image: "assets/games/cod.jpg", rating: "4.5", dev: "Activision", year: "2023", playtime: "Continuous", trailer: "jLbst85USN8", popular: true, age: "M", story: "Engage in fast-paced modern tactical combat encounters. Team up or lock horns with other setups inside hyper-smooth local split-screen shootout rounds." },
  { name: "Call of Duty Black Ops 3", type: "Fighting", players: "1-4", ps4: false, "ps5-55": false, "ps5-65": false, "ps5-pro": true, image: "assets/games/Call of Duty Black Ops 3.jpg", rating: "4.6", dev: "Treyarch", year: "2015", playtime: "Continuous", trailer: "qAUYNIDEJ6o", popular: false, age: "M", story: "Confront a dystopian tech future. Gather your squad to survive wave after wave of undead threats in the globally acclaimed, arcade-action Zombies mode." },
  { name: "Devil May Cry 5 SE", type: "Adventure", players: "1", ps4: false, "ps5-55": false, "ps5-65": false, "ps5-pro": true, image: "assets/games/Devil May Cry 5 SE.jpg", rating: "4.8", dev: "Capcom", year: "2020", playtime: "12h - 30h", trailer: "izY0cIOQ5ds", popular: false, age: "M", story: "Unleash flashy hack-and-slash combinations as legendary devil hunters. Push your performance meter rating to an SSS rank using newly optimized ultra-high framerate speeds." },
  { name: "F1 24", type: "Racing", players: "1-2", ps4: false, "ps5-55": false, "ps5-65": false, "ps5-pro": true, image: "assets/games/f1-24.jpg", rating: "4.4", dev: "Codemasters", year: "2024", playtime: "Continuous", trailer: "NnyCWsA6KSI", popular: false, age: "E", story: "Clutch the steering wheel of current aerodynamic Formula 1 racing builds. Push your physics engine traction limits through precision timing across officially licensed city tracks." },
  { name: "Split Fiction", type: "Adventure", players: "1", ps4: false, "ps5-55": false, "ps5-65": false, "ps5-pro": true, image: "assets/games/split-fiction.jpg", rating: "4.7", dev: "Hazelight Studios", year: "2025", playtime: "12h+", trailer: "fcwngWPXQtg", popular: false, age: "T", story: "A mind-bending puzzle narrative experience that dynamically morphs and divides your display screen space, challenging you to rethink cooperative level progression physics parameters." },
  { name: "Stellar Blade", type: "Adventure", players: "1", ps4: false, "ps5-55": false, "ps5-65": false, "ps5-pro": true, image: "assets/games/stellar-blade.jpg", rating: "4.8", dev: "Shift Up", year: "2024", playtime: "20h - 40h", trailer: "DSznLWimMlU", popular: true, age: "M", story: "Take up Eve's high-frequency blade to liberate a desolate, ruined Earth overrun by terrifying biological anomalies. Master parry frames and execute flashy counters." },
  { name: "Unravel Two", type: "Adventure", players: "2", ps4: false, "ps5-55": false, "ps5-65": false, "ps5-pro": true, image: "assets/games/unravel-two.jpg", rating: "4.6", dev: "Coldwood Interactive", year: "2018", playtime: "6h", trailer: "j2TmLrTl6gs", popular: false, age: "E", story: "Form an inseparable yarn bond between two adorable miniature creatures. Run, swing, and solve ingenious physics-based platform puzzles in seamless local co-op gameplay." },
  { name: "Valorant", type: "Fighting", players: "1", ps4: false, "ps5-55": false, "ps5-65": false, "ps5-pro": true, image: "assets/games/Valorant.jpg", rating: "4.5", dev: "Riot Games", year: "2020", playtime: "Continuous", trailer: "lWr6dhTcu-E", popular: true, age: "T", story: "Blend tactical, near-instantaneous gunplay loops with powerful, unique character superpower capabilities in high-stakes competitive attack-and-defend station rounds." },
  { name: "Where Winds Meet", type: "Roleplay", players: "1", ps4: false, "ps5-55": false, "ps5-65": false, "ps5-pro": true, image: "assets/games/where-winds-meet.jpg", rating: "4.7", dev: "Everstone Studio", year: "2025", playtime: "30h+", trailer: "3q0cUkf5z7w", popular: true, age: "M", story: "Immerse yourself in a vast martial arts open-world roleplay during the chaotic twilight era of ancient Chinese dynasties, executing gravity-defying Wuxia combat movements." },
  { name: "Ghost of Yōtei", type: "Adventure", players: "1", ps4: false, "ps5-55": false, "ps5-65": false, "ps5-pro": true, image: "assets/games/ghost-of-yotei.jpg", rating: "4.9", dev: "Sucker Punch", year: "2025", playtime: "30h+", trailer: "7z7kqwuf0a8", popular: true, age: "M", story: "Set out around the snow-crested wilderness of Mount Yōtei. Guide a lone warrior tracking down personal targets across beautiful wilderness landscapes." },
  { name: "Assassin's Creed IV: Black Flag", type: "Roleplay", players: "1", ps4: false, "ps5-55": false, "ps5-65": true, "ps5-pro": false, image: "assets/games/Assassin's Creed IV Black Flag.jpg", fallback: "/src/assets/images/game_black_flag_1797603227408.jpg", rating: "4.8", dev: "Ubisoft Montreal", year: "2013", playtime: "20h - 60h", trailer: "OwVe4ZNeQZk", popular: true, age: "M", keywords: "assassin creed 4 black flag pirate", story: "Sail the Golden Age of Piracy across the Caribbean as Edward Kenway — command your Jackdaw galleon, engage in naval broadsides, and explore uncharted islands." },
  { name: "Call of Duty: Modern Warfare 3", type: "Fighting", players: "1-2", ps4: false, "ps5-55": false, "ps5-65": true, "ps5-pro": false, image: "assets/games/Call of Duty Modern Warfare 3.jpg", fallback: "/src/assets/images/game_cod_mw3_1797603227646.jpg", rating: "4.5", dev: "Sledgehammer Games", year: "2023", playtime: "Continuous", trailer: "mHDEDDrGYvo", popular: true, age: "M", keywords: "call of duty modern warfare 3 mw3 cod", story: "Deploy with Task Force 141 in fast-paced Modern Warfare III tactical gunfights, classic multiplayer arenas, and Zombies co-op on a 65-inch 4K QLED screen." },
  { name: "Cricket 26", type: "Sports", players: "1-4", ps4: false, "ps5-55": false, "ps5-65": true, "ps5-pro": false, image: "assets/games/cricket26.jpg", rating: "4.6", dev: "Big Ant Studios", year: "2025", playtime: "Continuous", trailer: "ZobU-Ka6K00", popular: true, age: "E", story: "Take guard at the crease in Cricket 26 — sharper batting mechanics, realistic seam and spin physics, and intense 4-player couch rivalries on PS5 65\"." },
  { name: "MotoGP 26", type: "Racing", players: "1-2", ps4: false, "ps5-55": false, "ps5-65": true, "ps5-pro": false, image: "assets/games/motogp26.jpg", rating: "4.6", dev: "Milestone", year: "2026", playtime: "Continuous", trailer: "", popular: false, age: "E", keywords: "moto gp 26 motogp racing bikes", story: "Tuck in at 350 km/h in MotoGP 26 — razor-sharp bike handling, official championship circuits, and head-to-head split-screen racing on 65-inch 4K QLED." },
  { name: "WWE 2K26", type: "Fighting", players: "1-4", ps4: false, "ps5-55": false, "ps5-65": true, "ps5-pro": false, image: "assets/games/wwe2k26.jpg", rating: "4.7", dev: "Visual Concepts", year: "2026", playtime: "30h+", trailer: "vvx8Vj2hk0k", popular: true, age: "T", story: "Step back into the squared circle with WWE 2K26 — updated Superstars, high-impact finishers, and non-stop 4-player local couch mayhem on PS5 65\"." },
  { name: "Astro Bot", type: "Adventure", players: "1", ps4: false, "ps5-55": false, "ps5-65": false, "ps5-pro": true, image: "assets/games/Astro Bot.jpg", fallback: "/src/assets/images/game_astro_bot_1797603226204.jpg", rating: "4.9", dev: "Team Asobi", year: "2024", playtime: "12h - 20h", trailer: "wHmnEL3d8oM", popular: true, age: "E", keywords: "astro bot playstation", story: "Blast across 50+ imaginative galaxies in Sony's flagship 3D platformer — packed with DualSense haptics, PlayStation VIP bots, and silky PS5 Pro visuals." },
  { name: "College Football 25", type: "Sports", players: "1-4", ps4: false, "ps5-55": false, "ps5-65": false, "ps5-pro": true, image: "assets/games/CollegeFootball.jpg", rating: "4.7", dev: "EA Orlando", year: "2024", playtime: "Continuous", trailer: "", popular: false, age: "E", story: "Bring Saturday stadium noise indoors across 134 powerhouse programs — fast-paced CampusIQ gameplay and couch multiplayer showdowns on PS5 Pro." },
  { name: "F1 25", type: "Racing", players: "1-2", ps4: false, "ps5-55": false, "ps5-65": false, "ps5-pro": true, image: "assets/games/f125.jpg", rating: "4.7", dev: "Codemasters", year: "2025", playtime: "Continuous", trailer: "NnyCWsA6KSI", popular: true, age: "E", story: "Command the 2025 Formula 1 grid on PS5 Pro — laser-scanned international circuits, ray-traced lighting, and intense 2-player split-screen lap battles." },
  { name: "Gran Turismo 7", type: "Racing", players: "1-2", ps4: false, "ps5-55": false, "ps5-65": false, "ps5-pro": true, image: "assets/games/Gran Turismo 7.jpg", fallback: "/src/assets/images/game_gran_turismo_7_1797603225995.jpg", rating: "4.9", dev: "Polyphony Digital", year: "2022", playtime: "40h+", trailer: "1tBUsXIkG1A", popular: true, age: "E", keywords: "gran turismo 7 gt7 racing simulator", story: "The Real Driving Simulator enhanced for PS5 Pro — 400+ precision-modeled cars, dynamic weather circuits, ray-traced reflections, and ultra-responsive 120Hz racing." },
  { name: "Mafia: Definitive Edition", type: "Adventure", players: "1", ps4: false, "ps5-55": false, "ps5-65": false, "ps5-pro": true, image: "assets/games/mafia.jpg", rating: "4.7", dev: "Hangar 13", year: "2020", playtime: "12h", trailer: "vFWv44Z4Jhk", popular: false, age: "M", story: "Rise through the ranks of the Salieri crime family in 1930s Lost Heaven — a faithful ground-up cinematic remake featuring classic vehicles and tense gunfights." },
  { name: "Need for Speed Unbound", type: "Racing", players: "1", ps4: false, "ps5-55": false, "ps5-65": false, "ps5-pro": true, image: "assets/games/nesunbound.png", rating: "4.4", dev: "Criterion Games", year: "2022", playtime: "20h+", trailer: "H2Y8XCe7F9E", popular: false, age: "T", keywords: "nfs unbound racing", story: "Outsmart cops and own Lakeshore's underground street racing qualifiers with custom widebody builds, stylized smoke effects, and blistering 4K speeds on PS5 Pro." },
  { name: "Reanimal", type: "Adventure", players: "1-2", ps4: false, "ps5-55": false, "ps5-65": false, "ps5-pro": true, image: "assets/games/reanimal.jpg", rating: "4.6", dev: "Tarsier Studios", year: "2026", playtime: "8h - 14h", trailer: "", popular: false, age: "M", story: "From the creators of Little Nightmares — a haunting co-op horror adventure where two siblings brave a nightmarish island together on PS5 Pro." },
  { name: "Resident Evil 7: Biohazard Gold Edition", type: "Adventure", players: "1", ps4: false, "ps5-55": false, "ps5-65": false, "ps5-pro": true, image: "assets/games/REBio.jpg", rating: "4.8", dev: "Capcom", year: "2017", playtime: "12h - 25h", trailer: "W1OUs3HwIuo", popular: true, age: "M", keywords: "resident evil 7 biohazard gold edition re7", story: "Endure relentless first-person survival horror inside the Baker estate — Gold Edition includes Not a Hero, End of Zoe, and all Banned Footage chapters on PS5 Pro." },
  { name: "Star Wars Jedi: Survivor", type: "Adventure", players: "1", ps4: false, "ps5-55": false, "ps5-65": false, "ps5-pro": true, image: "assets/games/starwarjedi.jpg", rating: "4.8", dev: "Respawn Entertainment", year: "2023", playtime: "25h - 50h", trailer: "VRaobYxjBWc", popular: true, age: "T", story: "Master five lightsaber combat stances and Force abilities as Cal Kestis fights the Empire across sweeping planets — crisp PSSR 4K visuals on PS5 Pro." },
  { name: "Tekken 8", type: "Fighting", players: "1-2", ps4: false, "ps5-55": false, "ps5-65": false, "ps5-pro": true, image: "assets/games/Tekken 8.jpg", fallback: "/src/assets/images/game_tekken_8_1797603226187.jpg", rating: "4.9", dev: "Bandai Namco", year: "2024", playtime: "Continuous", trailer: "2hPuR--60qM", popular: true, age: "T", story: "Fist meets fate in Tekken 8 — explosive Heat System aggression, Unreal Engine 5 spectacle, and razor-sharp 1v1 couch rivalries on PlayStation 5 Pro." }
];
// Optimised WebP variants live in assets/games/web/ (generated from the originals).
// Titles without artwork render a styled typographic SVG cover.
const webSlug = (p) => p.split('/').pop().replace(/\.[^.]+$/, '').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
const isDirectImg = (p) => !!p && (p.startsWith('/') || p.startsWith('src/'));
const webSrc = (p, w) => !p ? '' : isDirectImg(p) ? p : `assets/games/web/${webSlug(p)}-${w}.webp`;
const netConn = typeof navigator !== 'undefined' && (navigator.connection || navigator.mozConnection || navigator.webkitConnection);
const saveBandwidth = Boolean(netConn && (netConn.saveData || /(^|-)2g$/.test(netConn.effectiveType || '')));
const imgFail = "if(!this.dataset.fb && this.dataset.orig && this.dataset.orig !== this.src){this.dataset.fb=1;this.src=this.dataset.orig;}else{this.style.display='none';if(this.nextElementSibling)this.nextElementSibling.classList.add('is-visible');}";
const gameSvgs = {
  Adventure: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M14.5 3.5 20.5 9.5 9 21H3v-6L14.5 3.5Z"/><path d="m12 6 6 6"/></svg>',
  Roleplay: '<svg viewBox="0 0 24 24" aria-hidden="true"><polygon points="12 2 15 9 22 12 15 15 12 22 9 15 2 12 9 9 12 2"/></svg>',
  Racing: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 17V5h12l-2 4 2 4H4"/><path d="M8 5v8M12 5v8"/></svg>',
  Sports: '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 3a15 15 0 0 0 0 18M3 12h18"/></svg>',
  Fighting: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M13 2 4.5 13.5H11L10 22l8.5-11.5H12L13 2Z"/></svg>'
};
const gameBgs = {
  Adventure: "radial-gradient(circle at 80% 20%,rgba(61,139,255,.32),transparent 58%),linear-gradient(135deg,#08142b,#140a24)",
  Roleplay: "radial-gradient(circle at 80% 20%,rgba(61,139,255,.3),transparent 58%),linear-gradient(135deg,#0a1930,#18091a)",
  Racing: "radial-gradient(circle at 85% 20%,rgba(255,45,77,.35),transparent 58%),linear-gradient(135deg,#180910,#081228)",
  Sports: "radial-gradient(circle at 80% 20%,rgba(61,139,255,.34),transparent 58%),linear-gradient(135deg,#071b2b,#0a1022)",
  Fighting: "radial-gradient(circle at 85% 20%,rgba(255,45,77,.38),transparent 58%),linear-gradient(135deg,#240812,#0a1024)"
};

// ===================== STATE CONFIGURATION =====================
let activeFilters = { console: 'all', players: 'all', genre: 'all' };
let searchQuery = '';
let sortBy = 'name-asc';

let currentSelectedGame = null;
let isTrailerPlaying = false;
let isModalOpen = false;
let lastFocus = null;

// ===================== SHARED HELPERS & TOP 10 NETFLIX RAIL =====================
const esc = s => String(s).replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');

function generateStars(rating) {
  const count = Math.round(parseFloat(rating));
  return "⭐".repeat(count) + ` ${rating}`;
}

// Curated Top 10 shared by index.html (#homeMostPlayedGrid) and games.html (#gamesMostPlayedGrid).
// 2:3 poster crops live in assets/games/poster/<slug>-360|540.webp.
const HOME_TOP = ["Marvel's Spider-Man 2", "God of War Ragnarök", "Ghost of Tsushima", "The Last of Us Part 1", "GTA 5", "RDR 2", "FC 26", "Mortal Kombat 1", "Spider-Man Miles Morales", "Uncharted Legacy of Thieves"];
const HOME_POSTERS = {"Marvel's Spider-Man 2": "spiderman2", "God of War Ragnarök": "god-of-war-ragnarok", "Ghost of Tsushima": "ghost-of-tsushima", "The Last of Us Part 1": "tlou1", "GTA 5": "gta-5", "RDR 2": "rdr-2", "FC 26": "fc-26", "Mortal Kombat 1": "mk1", "Spider-Man Miles Morales": "spider-man-miles-morales", "Uncharted Legacy of Thieves": "uncharted"};

function initMostPlayedRail(railId, { eagerAll = false } = {}) {
  const rail = document.getElementById(railId);
  if (!rail) return;
  const picks = HOME_TOP.map(n => GAMES.find(g => g.name === n)).filter(Boolean);
  rail.innerHTML = picks.map((g, i) => {
    const slug = HOME_POSTERS[g.name];
    const type = g.type.split('/')[0].trim();
    const pl = g.players === '1' ? '1 Player' : g.players === '2' ? '2 Players' : 'Multiplayer';
    const src360 = `assets/games/poster/${slug}-360.webp`;
    const srcset = saveBandwidth ? `${src360} 360w` : `assets/games/poster/${slug}-360.webp 360w, assets/games/poster/${slug}-540.webp 540w`;
    const loadNow = eagerAll || i < 2;
    const lazyAttr = eagerAll && i >= 4 ? 'loading="lazy"' : '';
    return `<article class="poster" role="listitem" tabindex="0" data-game-name="${esc(g.name)}" aria-label="#${i + 1} ${esc(g.name)}, ${esc(type)}. Open details">
      <div class="poster-art">
        <img ${loadNow ? `src="${src360}" srcset="${srcset}"` : `data-src="${src360}" data-srcset="${srcset}"`} sizes="(min-width:1024px) 268px, (min-width:768px) 236px, 56vw" width="360" height="540" alt="" ${i < 2 ? 'fetchpriority="high"' : lazyAttr} decoding="async">
        <span class="poster-rank" aria-hidden="true">${i + 1}</span>
        <div class="poster-meta"><h3>${esc(g.name)}</h3><p>${esc(type)} · ${pl}</p></div>
      </div>
    </article>`;
  }).join('');

  if (!eagerAll) {
    const lazyImgs = [...rail.querySelectorAll('img[data-src]')];
    const hydrate = img => { img.srcset = img.dataset.srcset; img.src = img.dataset.src; };
    if (lazyImgs.length && 'IntersectionObserver' in window) {
      const io = new IntersectionObserver(es => {
        if (es.some(e => e.isIntersecting)) { lazyImgs.forEach(hydrate); io.disconnect(); }
      }, { rootMargin: '300px 0px' });
      io.observe(rail);
    } else {
      lazyImgs.forEach(hydrate);
    }
  }

  const open = el => { const g = GAMES.find(x => x.name === el.dataset.gameName); if (g) openGameModal(g); };
  rail.addEventListener('click', e => { const p = e.target.closest('.poster'); if (p) open(p); });
  rail.addEventListener('keydown', e => { if ((e.key === 'Enter' || e.key === ' ') && e.target.classList.contains('poster')) { e.preventDefault(); open(e.target); } });

  const posters = [...rail.querySelectorAll('.poster')];
  let raf = 0;
  const focus = () => {
    raf = 0;
    const r = rail.getBoundingClientRect(), mid = r.left + r.width / 2;
    let best = null, bd = 1e9;
    posters.forEach(p => { const b = p.getBoundingClientRect(), d = Math.abs(b.left + b.width / 2 - mid); if (d < bd) { bd = d; best = p; } });
    posters.forEach(p => p.classList.toggle('is-focus', p === best));
  };
  const queue = () => { if (!raf) raf = requestAnimationFrame(focus); };
  rail.addEventListener('scroll', queue, { passive: true });
  window.addEventListener('resize', queue, { passive: true });
  posters[0]?.classList.add('is-focus');

  const wrap = rail.parentElement;
  const step = () => Math.max(260, rail.clientWidth * 0.72);
  wrap.querySelector('.mp-prev')?.addEventListener('click', () => rail.scrollBy({ left: -step(), behavior: 'smooth' }));
  wrap.querySelector('.mp-next')?.addEventListener('click', () => rail.scrollBy({ left: step(), behavior: 'smooth' }));
}

// ===================== RENDER PIPELINE =====================
function renderGames() {
  const grid = document.getElementById('gamesGrid');
  if (!grid) return;

  // 1. Filter games array
  let filtered = GAMES.filter(g => {
    const cf = activeFilters.console;
    const pf = activeFilters.players;
    const gf = activeFilters.genre;
    
    const consoleOk = cf === 'all' || g[cf];
    const playersOk = pf === 'all' || (pf === '1' && g.players === '1') || (pf === '2' && g.players === '2') || (pf === 'multi' && g.players.includes('-'));
    const genreOk = gf === 'all' || g.type.includes(gf);
   
    const norm = s => String(s || '').toLowerCase().replace(/[^a-z0-9]+/g, ' ').trim();
    const query = norm(searchQuery);
    const haystack = norm(`${g.name} ${g.dev} ${g.type} ${g.story} ${g.keywords || ''}`);
    const searchOk = !query || haystack.includes(query) || haystack.replace(/\s+/g, '').includes(query.replace(/\s+/g, ''));

    return consoleOk && playersOk && genreOk && searchOk;
  });

  // 2. Sort filtered array
  if (sortBy === 'rating-desc') {
    filtered.sort((a, b) => parseFloat(b.rating) - parseFloat(a.rating));
  } else if (sortBy === 'year-desc') {
    filtered.sort((a, b) => parseInt(b.year) - parseInt(a.year));
  } else if (sortBy === 'year-asc') {
    filtered.sort((a, b) => parseInt(a.year) - parseInt(b.year));
  } else if (sortBy === 'name-asc') {
    filtered.sort((a, b) => a.name.localeCompare(b.name));
  } else if (sortBy === 'name-desc') {
    filtered.sort((a, b) => b.name.localeCompare(a.name));
  }
  
  // Sync count elements
  const countEl = document.getElementById('gameCount');
  if (countEl) countEl.textContent = filtered.length;
  
  const countBadgeEl = document.getElementById('gameCountBadge');
  if (countBadgeEl) countBadgeEl.textContent = filtered.length;

  // 3. Render Cards to DOM (clicks & keyboard handled via single delegated listener on #gamesGrid)
  if (!filtered.length) {
    grid.innerHTML = `<div class="empty-state-canvas">
      <div class="empty-icon" aria-hidden="true">🎮</div>
      <h3>No matching games found</h3>
      <p>Try clearing a filter or searching another title, genre, or studio.</p>
      <button type="button" class="btn-outline empty-reset-btn" id="emptyResetBtn">Reset All Filters</button>
    </div>`;
    syncFilterUI(0);
    return;
  }

  const renderCoverArt = (g, type) => `<div class="game-thumb-art" style="background:${gameBgs[type] || gameBgs.Adventure}">
      <div class="gta-grid" aria-hidden="true"></div>
      <div class="gta-top">
        <span class="gta-icon">${gameSvgs[type] || gameSvgs.Adventure}</span>
        <span class="gta-year">${esc(g.year)}</span>
      </div>
      <div class="gta-name">${esc(g.name)}</div>
      <div class="gta-dev">${esc(g.dev)}</div>
    </div>`;

  grid.innerHTML = filtered.map((g, idx) => {
    const type = g.type.split('/')[0].trim();
    const pl = g.players === '1' ? '1 Player' : g.players === '2' ? '2 Players' : 'Multiplayer';
    const fam = [g.ps4 && '<span class="game-console-badge badge-ps4">PS4</span>',
                 (g['ps5-55'] || g['ps5-65']) && '<span class="game-console-badge badge-ps555">PS5</span>',
                 g['ps5-pro'] && '<span class="game-console-badge badge-pspro">PRO</span>'].filter(Boolean).join('');
    const hasImg = Boolean(g.image);
    const direct = isDirectImg(g.image);
    const imgMarkup = hasImg
      ? `<img class="game-thumb-bg" src="${webSrc(g.image, 480)}" ${direct || saveBandwidth ? '' : `srcset="${webSrc(g.image, 480)} 480w, ${webSrc(g.image, 640)} 640w" sizes="(max-width:599px) 48vw, 22vw"`} data-orig="${g.fallback || g.image || ''}" width="480" height="270" alt="" ${idx < 4 ? 'fetchpriority="high"' : 'loading="lazy"'} decoding="async" referrerpolicy="no-referrer" onerror="${imgFail}">
         <div class="game-thumb-fallback">${renderCoverArt(g, type)}</div>`
      : renderCoverArt(g, type);
    return `<div class="game-card" role="button" tabindex="0" data-index="${GAMES.indexOf(g)}">
      <div class="game-thumb">${imgMarkup}</div>
      <div class="game-info">
        <div class="game-title">${esc(g.name)}</div>
        <div class="game-meta">${esc(type)} · ${pl}</div>
        <div class="game-consoles">${fam}</div>
      </div>
    </div>`;
  }).join('');

  syncFilterUI(filtered.length);
}

// ===================== COMPACT FILTER UI (toggle, chips, clear all) =====================
const FILTER_LABEL = {
  console: { ps4: 'PS4', 'ps5-55': 'PS5 55"', 'ps5-65': 'PS5 65"', 'ps5-pro': 'PS5 PRO' },
  genre: { Adventure: 'Adventure', Roleplay: 'Roleplay', Racing: 'Racing', Sports: 'Sports', Fighting: 'Fighting' },
  players: { '1': 'Solo', '2': '2 Players', multi: 'Multiplayer' }
};
function setFilter(key, val) {
  activeFilters[key] = val;
  document.querySelectorAll(`.filter-btn[data-filter="${key}"]`).forEach(b => b.classList.toggle('active', b.dataset.value === val));
}
function syncFilterUI(count) {
  const chips = document.getElementById('activeChips');
  if (!chips) return;
  const active = Object.entries(activeFilters).filter(([, v]) => v !== 'all');
  chips.innerHTML = active.map(([k, v]) => `<button type="button" class="chip" data-key="${k}" aria-label="Remove filter ${FILTER_LABEL[k][v] || v}"><span>${FILTER_LABEL[k][v] || v}</span><i aria-hidden="true">×</i></button>`).join('')
    + (active.length > 1 ? '<button type="button" class="chip chip-clear" data-key="all">Clear all</button>' : '');
  const fc = document.getElementById('filterCount');
  if (fc) { fc.textContent = active.length; fc.hidden = !active.length; }
  const show = document.getElementById('filterShow'); if (show && count != null) show.textContent = count;
}
function wireFilterUI() {
  const toggle = document.getElementById('filterToggle'), panel = document.getElementById('filterPanel');
  if (!toggle || !panel) return;
  const setOpen = open => { panel.classList.toggle('open', open); toggle.setAttribute('aria-expanded', String(open)); };
  toggle.addEventListener('click', () => setOpen(!panel.classList.contains('open')));
  document.getElementById('filterDone')?.addEventListener('click', () => { setOpen(false); document.getElementById('gamesGrid')?.scrollIntoView({ behavior: 'smooth', block: 'start' }); });
  document.getElementById('filterClear')?.addEventListener('click', () => { ['console', 'genre', 'players'].forEach(k => setFilter(k, 'all')); renderGames(); });
  document.getElementById('activeChips')?.addEventListener('click', e => {
    const c = e.target.closest('.chip'); if (!c) return;
    if (c.dataset.key === 'all') ['console', 'genre', 'players'].forEach(k => setFilter(k, 'all')); else setFilter(c.dataset.key, 'all');
    renderGames();
  });
}

// ===================== MODAL MANAGEMENT & HISTORY HANDLING =====================
window.openGameModal = function(game) {
  currentSelectedGame = game;
  isTrailerPlaying = false;

  document.getElementById('modalTitle').textContent = game.name;
  document.getElementById('modalRating').textContent = generateStars(game.rating);
  document.getElementById('modalAgeRating').textContent = `Rating: ${game.age}`;
  document.getElementById('modalDev').textContent = game.dev;
  document.getElementById('modalYear').textContent = game.year;
  document.getElementById('modalPlaytime').textContent = game.playtime;
  document.getElementById('modalStory').textContent = game.story;

  setModalMediaMode(false);

  const listContainer = document.getElementById('modalConsoles');
  listContainer.innerHTML = [
    game.ps4 && '<div class="modal-console-badge">PlayStation 4 · 55" 4K TV</div>',
    game['ps5-55'] && '<div class="modal-console-badge">PlayStation 5 · 55" 4K Neo QLED</div>',
    game['ps5-65'] && '<div class="modal-console-badge">PlayStation 5 · 65" 4K QLED</div>',
    game['ps5-pro'] && '<div class="modal-console-badge">PlayStation 5 Pro · 65" 4K QLED</div>'
  ].filter(Boolean).join('');

  const bookBtn = document.querySelector('#gameModal .modal-btn-primary');
  if (bookBtn) {
    const firstConsole = ['ps5-pro', 'ps5-65', 'ps5-55', 'ps4'].find(k => game[k]) || '';
    bookBtn.href = `booking.html?game=${encodeURIComponent(game.name)}${firstConsole ? `&console=${encodeURIComponent(firstConsole)}` : ''}`;
  }

  const badgesContainer = document.getElementById('modalBadges');
  const pTag = game.players === '1' ? '👤 1 Player' : `👥 ${game.players} Players`;
  badgesContainer.innerHTML = `
    <span class="modal-badge-pill is-type">🎮 ${esc(game.type.toUpperCase())}</span>
    <span class="modal-badge-pill is-players">${pTag}</span>
    ${game.popular ? '<span class="modal-badge-pill is-popular">🔥 POPULAR</span>' : ''}
  `;

  // Display Modal
  const modal = document.getElementById('gameModal');
  if (modal) {
    lastFocus = document.activeElement;
    modal.classList.add('active');
    modal.setAttribute('aria-hidden','false');
    document.body.style.overflow = 'hidden'; // Lock background scrolling
    document.body.classList.add('modal-open');
    (modal.querySelector('.modal-close, [data-close-modal]') || modal).focus?.();
  }

  // Push history state for mobile back button behavior
  if (!isModalOpen) {
    isModalOpen = true;
    history.pushState({ modalOpen: true }, '', '#game-detail');
  }
};

window.closeGameModal = function() {
  const modal = document.getElementById('gameModal');
  if (modal) {
    document.getElementById('modalMediaContainer').innerHTML = '';
    modal.classList.remove('active');
    modal.setAttribute('aria-hidden','true');
    document.body.style.overflow = ''; // Restore scrolling
    document.body.classList.remove('modal-open');
    lastFocus?.focus?.();
  }

  if (isModalOpen) {
    isModalOpen = false;
    // If modal closed manually via X or overlay click, revert history state
    if (window.location.hash === '#game-detail') {
      history.back();
    }
  }
};

// Handle Browser and Mobile Physical Back Button Event
window.addEventListener('popstate', function() {
  const modal = document.getElementById('gameModal');
  if (modal && modal.classList.contains('active')) {
    document.getElementById('modalMediaContainer').innerHTML = '';
    modal.classList.remove('active');
    modal.setAttribute('aria-hidden','true');
    document.body.style.overflow = '';
    document.body.classList.remove('modal-open');
    isModalOpen = false;
  }
});

window.toggleTrailerMode = function() {
  if (!currentSelectedGame) return;
  isTrailerPlaying = !isTrailerPlaying;
  setModalMediaMode(isTrailerPlaying);
};

function setModalMediaMode(wantsVideo) {
  const container = document.getElementById('modalMediaContainer');
  const btn = document.getElementById('modalTrailerBtn');
  if (btn) btn.hidden = !currentSelectedGame.trailer;

  if (wantsVideo && currentSelectedGame.trailer) {
    container.innerHTML = `<iframe width="100%" height="100%" src="https://www.youtube.com/embed/${currentSelectedGame.trailer}?autoplay=1&mute=1" title="YouTube video player" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowfullscreen style="border:none;"></iframe>`;
    if (btn) btn.textContent = "🖼️ Show Image Cover";
  } else if (currentSelectedGame.image) {
    container.innerHTML = `<img src="${webSrc(currentSelectedGame.image, saveBandwidth ? 640 : 1280)}" data-orig="${currentSelectedGame.fallback || currentSelectedGame.image || ''}" alt="${esc(currentSelectedGame.name)}" referrerpolicy="no-referrer" style="width:100%; height:100%; object-fit:cover;" decoding="async" onerror="${imgFail}">
      <div class="game-thumb-fallback"><div class="game-thumb-art game-thumb-art-modal" style="background:${gameBgs[currentSelectedGame.type] || gameBgs.Adventure}"><div class="gta-grid" aria-hidden="true"></div><div class="gta-name">${esc(currentSelectedGame.name)}</div><div class="gta-dev">${esc(currentSelectedGame.dev)} · ${esc(currentSelectedGame.year)}</div></div></div>`;
    if (btn) btn.textContent = "▶ Play Trailer";
  } else {
    const t = currentSelectedGame.type.split('/')[0].trim();
    container.innerHTML = `<div class="game-thumb-art game-thumb-art-modal" style="background:${gameBgs[t] || gameBgs.Adventure}">
      <div class="gta-grid" aria-hidden="true"></div>
      <div class="gta-top"><span class="gta-icon">${gameSvgs[t] || gameSvgs.Adventure}</span><span class="gta-year">${esc(currentSelectedGame.year)}</span></div>
      <div class="gta-name">${esc(currentSelectedGame.name)}</div>
      <div class="gta-dev">${esc(currentSelectedGame.dev)}</div>
    </div>`;
    if (btn) btn.textContent = "▶ Play Trailer";
  }
}

// Global modal background click exit
document.getElementById('gameModal')?.addEventListener('click', (e) => {
  if (e.target.id === 'gameModal') closeGameModal();
});

// ===================== INITIALIZE EVENT LISTENERS =====================
document.addEventListener('DOMContentLoaded', () => {
  const urlParams = new URLSearchParams(window.location.search);
  const qConsole = urlParams.get('console');
  const qGenre = urlParams.get('genre');
  if (qConsole && ['ps4', 'ps5-55', 'ps5-65', 'ps5-pro'].includes(qConsole)) {
    setFilter('console', qConsole);
  }
  if (qGenre && ['Adventure', 'Roleplay', 'Racing', 'Sports', 'Fighting'].includes(qGenre)) {
    setFilter('genre', qGenre);
  }

  initMostPlayedRail('homeMostPlayedGrid');
  initMostPlayedRail('gamesMostPlayedGrid', { eagerAll: true });
  renderGames();

  // Delegated handlers for #gamesGrid (avoids re-binding listeners on every filter/search)
  const gamesGrid = document.getElementById('gamesGrid');
  if (gamesGrid) {
    gamesGrid.addEventListener('click', (e) => {
      if (e.target.closest('#emptyResetBtn')) {
        searchQuery = '';
        const si = document.getElementById('gameSearchInput');
        if (si) si.value = '';
        ['console', 'genre', 'players'].forEach(k => setFilter(k, 'all'));
        renderGames();
        return;
      }
      const card = e.target.closest('.game-card');
      if (card && GAMES[card.dataset.index]) openGameModal(GAMES[card.dataset.index]);
    });
    gamesGrid.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        const card = e.target.closest('.game-card');
        if (card && GAMES[card.dataset.index]) {
          e.preventDefault();
          openGameModal(GAMES[card.dataset.index]);
        }
      }
    });
  }

  // Category filters setup
  wireFilterUI();
  document.querySelectorAll('.filter-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      setFilter(btn.dataset.filter, btn.dataset.value);
      renderGames();
    });
  });

  // Search Input Listener (rAF-batched so rapid typing never thrashes renders)
  const searchInput = document.getElementById('gameSearchInput');
  if (searchInput) {
    let searchRaf = 0;
    searchInput.addEventListener('input', (e) => {
      searchQuery = e.target.value;
      if (!searchRaf) {
        searchRaf = requestAnimationFrame(() => {
          searchRaf = 0;
          renderGames();
        });
      }
    });
  }

  // Sorting Dropdown Listener
  const sortSelect = document.getElementById('gameSortSelect');
  if (sortSelect) {
    sortSelect.addEventListener('change', (e) => {
      sortBy = e.target.value;
      renderGames();
    });
  }
});

// ===================== MODAL: wiring that used to be inline onclick =====================
document.addEventListener('click', (e) => {
  if (e.target.closest('[data-close-modal]')) closeGameModal();
  if (e.target.closest('#modalTrailerBtn')) toggleTrailerMode();
  if (e.target.closest('#gameModal a[href]')) closeGameModal();
});
document.addEventListener('keydown', (e) => {
  const modal = document.getElementById('gameModal');
  if (!modal || !modal.classList.contains('active')) return;
  if (e.key === 'Escape') { closeGameModal(); return; }
  if (e.key === 'Tab') { // keep focus inside the dialog
    const f = [...modal.querySelectorAll('a[href],button:not([disabled])')].filter(x => x.offsetParent !== null);
    if (!f.length) return;
    const first = f[0], last = f[f.length - 1];
    if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
    else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
  }
});
