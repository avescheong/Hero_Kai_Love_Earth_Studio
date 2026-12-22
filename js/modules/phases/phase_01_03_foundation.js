// Phases 1–3 (v2.2): Penang 15-Biome Seamless World, Hero Kai & 60-Day Loop (4 Days/Biome), Vital Bars & Math
(function () {
  const Reg = window.CapyStudio.ModuleRegistry;

  Reg.registerPhase({
    id: 1, shortTitle: "World", title: "Empty Void & Penang 21:9 World Painting",
    steps: [
      { id: "1.1", title: "Awaken the Blueprint Grid", spell: "Spell 1 · Function Call",
        story: "Every Love & Earth world starts in a blank dark void. Turn on the 16:9 Stage Blueprint Grid so we can see where each Z-layer will live!",
        syntax: 'stage_grid("on")', starter: 'stage_grid("on")', chips: ['stage_grid("on")', 'stage_grid("off")'],
        hints: { apprentice: 'Click stage_grid("on") and press Run!', wizard: 'Parentheses () and quotes "on" pass a string to a function.', master: 'Toggle Z-Layers in Tools to inspect Z=0 to Z=7.' },
        validate: (s) => s.world.gridOn === true || s.world.gridActivated === true },
      { id: "1.2", title: "Paint Your Seamless 21:9 Penang Biome (Z=0)", spell: "Spell 5 · String Variable",
        story: "Paint our brand-new seamless 21:9 Penang background layer (Z=0)! Pick Penang 1st Bridge, Penang 2nd Bridge, Tzu-Chi Education Centre, Sri Nibong EPEC, or George Town Heritage Walk.",
        syntax: 'biome = "penang_first_bridge"', starter: 'biome = "penang_first_bridge"',
        chips: ['biome = "penang_first_bridge"', 'biome = "penang_second_bridge"', 'biome = "tzu_chi_edu_centre"', 'biome = "tzu_chi_sri_nibong"', 'biome = "george_town_heritage"'],
        hints: { apprentice: 'Click biome = "penang_first_bridge" and press Run to watch the seamless 21:9 scroll!', wizard: 'Variables are labeled vaults: biome stores your Penang landmark key.', master: 'All 15 Penang biomes auto-cycle every 4 days across your 60-day journey!' },
        validate: (s) => Boolean(s.world.biome) },
      { id: "1.3", title: "Set the Time of Day Lighting", spell: "Spell 5 · String Variable",
        story: "Across Penang, days shift from sunlit morning to golden dusk and starlit night. Set your stage lighting!",
        syntax: 'sky = "day"', starter: 'sky = "day"', chips: ['sky = "day"', 'sky = "dusk"', 'sky = "night"'],
        hints: { apprentice: 'Type sky = "day", "dusk", or "night".', wizard: 'Notice how the atmospheric tint blends smoothly over Z=0.', master: 'Try biome = "batu_ferringhi_sunset" with sky = "dusk"!' },
        validate: (s) => Boolean(s.world.sky) },
      { id: "1.4", title: "Summon Living Ambient Weather", spell: "Spell 5 · String Variable",
        story: "Bring your Penang biome to life with drifting particles on Layer Z=2: dandelions, fireflies, lotus petals, frost, or solar sparkles.",
        syntax: 'weather = "dandelion"', starter: 'weather = "dandelion"',
        chips: ['weather = "dandelion"', 'weather = "fireflies"', 'weather = "sakura"', 'weather = "snow"', 'weather = "embers"'],
        hints: { apprentice: 'Pick any weather chip and run!', wizard: 'Match "sakura" lotus petals with "tzu_chi_edu_centre" or "fireflies" with "penang_hill_habitat".', master: 'Run sky = "night" and weather = "fireflies" together!' },
        validate: (s) => s.world.weather && s.world.weather !== "none" },
      { id: "1.5", title: "Awaken the Adventure Log with print()", spell: "Spell 1 · print() Voice",
        story: "Cast Spell 1 — print() — to unlock your 60-Day Penang Eco-Journey Adventure Log and announce Day 1!",
        syntax: 'print("Day 1: Hero Kai begins the Penang Love & Earth Tour!")', starter: 'print("Day 1: Hero Kai begins the Penang Love & Earth Tour!")',
        chips: ['print("Day 1: Hero Kai begins the Penang Love & Earth Tour!")', 'print("Love Earth, Love Others, Love Self!")'],
        hints: { apprentice: 'Wrap your message in quotes inside print("...").', wizard: 'Text inside quotes is a Python string (str).', master: 'Write your own custom chapter prologue!' },
        validate: (s) => s.world.logUnlocked && s.logs.length > 0 }
    ]
  });

  Reg.registerPhase({
    id: 2, shortTitle: "Hero", title: "Hero Kai & 60-Day Penang Loop",
    steps: [
      { id: "2.1", title: "Summon Hero Kai on Layer Z=3", spell: "Spell 5 · Character Variable",
        story: 'Setting hero = "kai" spawns Hero Kai\'s 16-FPS Sakuga sprite on Z=3 and activates the top-left Kai-Cam portrait!',
        syntax: 'hero = "kai"', starter: 'hero = "kai"', chips: ['hero = "kai"'],
        hints: { apprentice: 'Type hero = "kai" and click Run!', wizard: 'Hero Kai uses a bottom-center pivot so his boots stand on the road.', master: 'Check Z-Layers to see Z=3 and Z=7 Kai-Cam!' },
        validate: (s) => s.world.heroSpawned === true },
      { id: "2.2", title: "Give Hero Kai a 10-Second Speech Bubble", spell: "Spell 6 · Object Method",
        story: "Call kai.say(...) to pop up a friendly speech bubble that stays readable for 10 full seconds.",
        syntax: 'kai.say("Let us care for Penang and Mother Earth!")', starter: 'kai.say("Let us care for Penang and Mother Earth!")',
        chips: ['kai.say("Let us care for Penang and Mother Earth!")', 'kai.say("Ready for our 60-Day Penang Journey!")'],
        hints: { apprentice: 'Type kai.say("Let us care for Penang and Mother Earth!") and press Run.', wizard: 'The dot (.) calls a method on the hero object.', master: 'Write your own kindness motto!' },
        validate: (s) => Boolean(s.speech.text) || s.logs.some((l) => l.tag === "KAI") },
      { id: "2.3", title: "Create the 60-Day Penang Counter", spell: "Spell 5 · Integer Variables",
        story: "Our 60-Day Penang Tour visits all 15 seamless Penang landmarks — switching to a brand-new biome every 4 days! Create day = 1 and max_days = 60!",
        syntax: "day = 1\nmax_days = 60", starter: "day = 1\nmax_days = 60", chips: ["day = 1", "max_days = 60"],
        hints: { apprentice: "Numbers do NOT need quotes! Run day = 1 and max_days = 60.", wizard: "15 Penang biomes × 4 days each = 60 full days of eco-adventure!", master: "Watch the Penang Journey Progress Ribbon light up at the top of the stage!" },
        validate: (s) => s.world.dayUnlocked && s.world.day >= 1 },
      { id: "2.4", title: "Code the Next-Day March Step (Biome Switches Every 4 Days!)", spell: "Spell 8 · Counter Increment",
        story: "Advance to the next day with next_day() or day = day + 1! Every 4 days, Hero Kai arrives at the next seamless 21:9 Penang landmark automatically!",
        syntax: "next_day()", starter: "next_day()", chips: ["next_day()", "day = day + 1", "day = day + 4"],
        hints: { apprentice: "Type next_day() and watch Hero Kai march! Click NEXT DAY 4 times to see the biome change!", wizard: "Try day = day + 4 to jump straight to the next Penang landmark!", master: "Watch the Penang Tour ribbon count down to the next biome!" },
        validate: (s) => s.world.nextDayUnlocked === true },
      { id: "2.5", title: "Tune Your 16-FPS Sakuga Speed", spell: "Spell 7 · Float Numbers",
        story: "Decimal numbers like 1.5 are floats. Set speed = 1.5 to control Hero Kai's 16-FPS animation and scroll speed!",
        syntax: "speed = 1.5", starter: "speed = 1.5", chips: ["speed = 0.5", "speed = 1.0", "speed = 1.5", "speed = 2.0"],
        hints: { apprentice: "Type speed = 1.5 and press Run.", wizard: "Floats allow smooth slow-mo (0.5) or turbo (2.0) tuning.", master: "Watch the 21:9 seamless Penang background scroll smoothly!" },
        validate: (s) => s.world.speedCoded === true }
    ]
  });

  Reg.registerPhase({
    id: 3, shortTitle: "Stats", title: "Vital Bars & Math Alchemy",
    steps: [
      { id: "3.1", title: "Materialize the HP Vital Bar", spell: "Spell 5 · Integer Stat",
        story: "Hero Kai needs Health Points! Code hp = 100 to materialize the emerald HP bar on Layer Z=7.",
        syntax: "hp = 100", starter: "hp = 100", chips: ["hp = 100", "hp = 150", "max_hp = 150"],
        hints: { apprentice: "Type hp = 100 and watch the emerald HP bar appear!", wizard: "Try max_hp = 150 and hp = 120.", master: "Test hp = hp + 20!" },
        validate: (s) => s.world.hud.hpUnlocked === true },
      { id: "3.2", title: "Forge Shield & Harmony Bars", spell: "Spell 5 · Multi-Vaults",
        story: "Block hits with Shield and unleash Three Loves Harmony at 100% Rage/Harmony. Materialize both with shield = 30 and rage = 25!",
        syntax: "shield = 30\nrage = 25", starter: "shield = 30\nrage = 25", chips: ["shield = 30", "rage = 25", "rage = 100"],
        hints: { apprentice: "Run shield = 30 and rage = 25.", wizard: "Cyan Shield and orange Harmony bars materialize on Z=7.", master: "Set rage = 100 for the MAX HARMONY glow!" },
        validate: (s) => s.world.hud.shieldUnlocked && s.world.hud.rageUnlocked },
      { id: "3.3", title: "Set Base Eco-Power & Hero Level", spell: "Spell 5 · Combat Stats",
        story: "Give Hero Kai his starting level and eco-cleanse power so he's ready for the Eco-Armory!",
        syntax: "level = 1\natk = 18", starter: "level = 1\natk = 18", chips: ["level = 1", "atk = 18", "atk = 25"],
        hints: { apprentice: "Type level = 1 and atk = 18.", wizard: "Both variables will feed into your level-up formula next.", master: "Try Tank vs. High-Power stats!" },
        validate: (s) => s.world.hud.atkUnlocked === true },
      { id: "3.4", title: "Arithmetic Alchemy: Level-Up Formula", spell: "Spell 8 · Math (+ - * /)",
        story: "Game designers use math formulas so heroes scale each level! Compute Kai's eco-power with * and +.",
        syntax: "atk = 15 + level * 4", starter: "atk = 15 + level * 4", chips: ["atk = 15 + level * 4", "level = level + 1"],
        hints: { apprentice: "Type atk = 15 + level * 4 and press Run!", wizard: "Python multiplies level * 4 first, then adds 15.", master: "Set level = 5 then run atk = 15 + level * 4!" },
        validate: (s) => s.world.hud.formulaTested === true },
      { id: "3.5", title: "Open the Plant-Based Market Treasury", spell: "Spell 8 · Economy Variable",
        story: "Add gold = 50 so Hero Kai can stock up on Steamed Vegetable Bao and eco-station upgrades.",
        syntax: "gold = 50", starter: "gold = 50", chips: ["gold = 50", "gold = gold + 25"],
        hints: { apprentice: "Type gold = 50 and press Run!", wizard: "Try gold = gold + 25 to add coins.", master: "Save your progress in Slot 1!" },
        validate: (s) => s.world.hud.goldUnlocked === true }
    ]
  });
})();
