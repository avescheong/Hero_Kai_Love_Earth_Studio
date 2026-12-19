// Phases 4–7 (v2.2): Love & Earth Armory, Eco-Props, Eco-Cleanup Event, 5-Hit Flipped Enemies & Real Status VFX
(function () {
  const Reg = window.CapyStudio.ModuleRegistry;

  Reg.registerPhase({
    id: 4, shortTitle: "Armory", title: "Eco-Armory & Visible Loadout Dock",
    steps: [
      { id: "4.1", title: "Equip Hero Kai's Eco-Cleanup Tool", spell: "Spell 5 · Equipment String",
        story: "Equip Hero Kai's Love & Earth cleanup tool: Bamboo Litter Tongs, Purifying Watering Can, Eco-Sort Gloves, or Upcycle Ribbon Cutter!",
        syntax: 'weapon = "bamboo_tongs"', starter: 'weapon = "bamboo_tongs"',
        chips: ['weapon = "bamboo_tongs"', 'weapon = "watering_can"', 'weapon = "eco_gloves"', 'weapon = "ribbon_cutter"'],
        hints: { apprentice: 'Pick weapon = "bamboo_tongs" and watch Kai swing his tongs + fill the Live Eco-Armory Dock!', wizard: 'Purifying Watering Can gives +10 ATK; Bamboo Litter Tongs gives +6 ATK.', master: 'Check the glowing Live Eco-Armory Dock on the left side of the stage!' },
        validate: (s) => Boolean(s.world.armory.weapon) },
      { id: "4.2", title: "Wear 4-Tier Eco-Apron on Layer Z=4", spell: "Spell 5 · Tiered Gear",
        story: "Layer Z=4 renders Hero Kai's glowing Eco-Apron aura and fills the ARMOR slot in the Live Eco-Armory Dock on the left of the stage!",
        syntax: 'armor = "chef_apron"', starter: 'armor = "chef_apron"',
        chips: ['armor = "leaf_apron"', 'armor = "chef_apron"', 'armor = "volunteer_vest"', 'armor = "lotus_apron"'],
        hints: { apprentice: 'Click armor = "chef_apron" and look at the glowing aura ring around Kai + the Live Armory Dock!', wizard: 'Higher armor tiers glow brighter on Z=4 and add Max HP.', master: 'Equip "lotus_apron" for Tier 4 Golden Lotus Master Apron radiance!' },
        validate: (s) => Boolean(s.world.armory.armor) },
      { id: "4.3", title: "Equip the Solar Microgrid Aegis Shield", spell: "Spell 5 · Defense Gear",
        story: "Equip a protective eco-shield to project a glowing energy barrier arc in front of Hero Kai and populate the SHIELD slot in the Live Armory Dock!",
        syntax: 'shield_gear = "solar_aegis"', starter: 'shield_gear = "solar_aegis"',
        chips: ['shield_gear = "eco_shield"', 'shield_gear = "rain_barrier"', 'shield_gear = "solar_aegis"'],
        hints: { apprentice: 'Type shield_gear = "solar_aegis" and watch the golden energy shield arc appear in front of Kai!', wizard: 'Solar Aegis instantly boosts your Shield Bar to at least 55.', master: 'Look at the Live Eco-Armory Dock on the left to see Weapon, Armor & Shield together!' },
        validate: (s) => Boolean(s.world.armory.shieldGear) },
      { id: "4.4", title: "Lock Your Loadout in a Python Tuple", spell: "Spell 3 · Tuples (a, b)",
        story: "A Python tuple uses parentheses ( ) to lock your gear together! Watch the 🔒 TUPLE slot light up inside the Live Eco-Armory Dock on the stage!",
        syntax: "loadout = (weapon, armor)", starter: "loadout = (weapon, armor)",
        chips: ["loadout = (weapon, armor)", 'loadout = ("watering_can", "lotus_apron")'],
        hints: { apprentice: "Type loadout = (weapon, armor) and watch the 🔒 TUPLE badge lock on the Live Armory Dock!", wizard: "Python looks up your weapon and armor variables and packs them into an immutable tuple.", master: "Run print(loadout) next to inspect your locked tuple in the Adventure Log!" },
        validate: (s) => Array.isArray(s.world.armory.loadoutTuple) && s.world.armory.loadoutTuple.length >= 2 },
      { id: "4.5", title: "Announce Your Eco-Armory Loadout", spell: "Spell 2 · Printing Variables",
        story: "Inspect your locked loadout in the Adventure Log using print(loadout) to confirm your gear is ready!",
        syntax: "print(loadout)", starter: "print(loadout)", chips: ["print(loadout)", 'kai.say("My eco-gear is ready for Penang!")'],
        hints: { apprentice: "Type print(loadout) without quotes around loadout!", wizard: "No quotes tells Python to print the value inside the variable.", master: "Print both loadout and atk together!" },
        validate: (s) => s.logs.some((l) => l.message.includes("loadout =")) }
    ]
  });

  Reg.registerPhase({
    id: 5, shortTitle: "Camp", title: "Eco-Stations, Plant-Based Kitchen & Cleanup Event",
    steps: [
      { id: "5.1", title: "Place a Community Eco-Prop on Layer Z=2", spell: "Spell 5 · Scene Prop",
        story: "Place interactive Love & Earth props along the road: 4-Bin Recycling Station, Mindful Bell, Compassionate Lotus Shrine, Community Tea Stand, or Solar Bench!",
        syntax: 'prop = "recycling_station"', starter: 'prop = "recycling_station"',
        chips: ['prop = "recycling_station"', 'prop = "mindful_bell"', 'prop = "lotus_shrine"', 'prop = "community_tea"', 'prop = "solar_bench"'],
        hints: { apprentice: 'Click prop = "recycling_station" or "mindful_bell" to watch the 16-FPS prop appear on Z=2!', wizard: 'Props sit on Z=2 behind Kai (Z=3) so he walks cleanly in front.', master: 'Try switching props to match your current Penang landmark!' },
        validate: (s) => Boolean(s.world.road.prop) },
      { id: "5.2", title: "Spawn a Clickable Eco-Pickup", spell: "Spell 5 · Interactive Object",
        story: "Spawn a Plant-Based Bento Tray, Solar Clean-Energy Orb, or Golden Seed Sprout — then CLICK it on the stage canvas to collect!",
        syntax: 'pickup = "veggie_bento"', starter: 'pickup = "veggie_bento"',
        chips: ['pickup = "veggie_bento"', 'pickup = "solar_orb"', 'pickup = "eco_sprout"'],
        hints: { apprentice: 'Run pickup = "veggie_bento", then click the glowing bento tray on the stage!', wizard: 'Canvas click hit-testing checks if your mouse landed inside the pickup box.', master: 'Collect the pickup to earn Gold and HP!' },
        validate: (s) => Boolean(s.world.road.pickup) },
      { id: "5.3", title: "Open the 100% Plant-Based Kitchen Menu", spell: "Spell 4 · Player Choices",
        story: "Every Love & Earth rest stop serves 100% plant-based food! Give the player a 2-dish choice: Steamed Veggie Bao or Salt-Steamed Orange Tea.",
        syntax: 'choose("bao", "orange_tea")', starter: 'choose("bao", "orange_tea")',
        chips: ['choose("bao", "orange_tea")', 'choose("nasi_lemak", "lotus_soup")'],
        hints: { apprentice: 'Run choose("bao", "orange_tea") and pick a dish in the popup!', wizard: 'Steamed Veggie Bao heals +35 HP; Salt-Steamed Orange Tea cleanses +50 Harmony!', master: 'Watch Hero Kai play his 16-FPS cooking animation when you pick a meal!' },
        validate: (s) => s.world.road.campfireChoiceMade === true },
      { id: "5.4", title: "Visit the Compassionate Lotus Shrine", spell: "Spell 1 · Shrine Function",
        story: "Call visit_shrine() to receive a Jing Si wisdom aphorism, cleanse all debuffs, and gain a +25 Lotus Barrier Shield!",
        syntax: "visit_shrine()", starter: "visit_shrine()", chips: ["visit_shrine()"],
        hints: { apprentice: "Type visit_shrine() and read Hero Kai's 10-second Jing Si wisdom bubble!", wizard: "Notice the pink-and-gold Lotus Sanctuary animation on Z=7.", master: "Run visit_shrine() twice to read different Jing Si proverbs!" },
        validate: (s) => s.world.road.shrineVisited === true },
      { id: "5.5", title: "Run the Flying-Bag Eco-Cleanup Event!", spell: "Interactive Bonus Event",
        story: "A gust of Penang sea wind blows stray plastic bags across the street! Call eco_clean_event() so Hero Kai leaps into action to catch and sort them at the 4-Bin Station for +30 Gold & +15 Harmony!",
        syntax: "eco_clean_event()", starter: "eco_clean_event()", chips: ["eco_clean_event()", "sort_trash()"],
        hints: { apprentice: "Click eco_clean_event() and watch Kai's 16-FPS flying-bag catch animation + confetti burst!", wizard: "Special events break up the journey with fun rewards and animations.", master: "Watch both your Gold and Harmony climb!" },
        validate: (s) => s.world.road.ecoCleanDone === true || s.world.road.pickupCollected === true }
    ]
  });

  Reg.registerPhase({
    id: 6, shortTitle: "Battle", title: "Pollution Monsters & 5-Hit Auto-Battle",
    steps: [
      { id: "6.1", title: "Summon a Pollution Monster Facing Hero Kai", spell: "Spell 5 · Enemy Entity",
        story: "Every pollution monster faces LEFT directly toward Hero Kai! Summon a Plastic Bottle Blob, Ghost-Net Kraken, Rusty E-Waste Golem, or Smog Puff Gremlin!",
        syntax: 'enemy = "plastic_blob"', starter: 'enemy = "plastic_blob"',
        chips: ['enemy = "plastic_blob"', 'enemy = "ghost_kraken"', 'enemy = "ewaste_golem"', 'enemy = "smog_gremlin"'],
        hints: { apprentice: 'Click enemy = "plastic_blob" and watch it face left toward Hero Kai!', wizard: 'Each enemy uses its own unique Love & Earth 16-FPS sprite and tanks at least 5 hits!', master: 'Try summoning "ewaste_golem" (320 HP) for an epic multi-turn duel!' },
        validate: (s) => Boolean(s.world.combat.enemyKey) },
      { id: "6.2", title: "Tune Enemy HP Balance", spell: "Spell 5 · Balancing Stats",
        story: "Game designers tune enemy HP so battles feel exciting and last at least 5 turns! Set enemy_hp = 250!",
        syntax: "enemy_hp = 250", starter: "enemy_hp = 250", chips: ["enemy_hp = 200", "enemy_hp = 250", "enemy_hp = 350"],
        hints: { apprentice: "Type enemy_hp = 250 and watch the crimson Enemy HP bar update!", wizard: "Higher enemy_hp gives you more turns to test crits, parries, and magic.", master: "Try enemy_hp = 350 before testing your Phase 8 Ultimate!" },
        validate: (s) => s.vars.enemy_hp !== undefined },
      { id: "6.3", title: "Set Your Critical Cleanse Chance (%)", spell: "Spell 9 · Probability Stat",
        story: "When a cleanse crits, damage doubles and triggers the Eco-Recycle Star burst! Set crit_rate = 35.",
        syntax: "crit_rate = 35", starter: "crit_rate = 35", chips: ["crit_rate = 25", "crit_rate = 50", "crit_rate = 100"],
        hints: { apprentice: "Type crit_rate = 35 (or 100 to guarantee a CRITICAL! burst!).", wizard: "The combat engine rolls 0–100 and checks if roll < crit_rate.", master: "Try crit_rate = 100 to inspect the Eco-Star critical animation!" },
        validate: (s) => s.world.combat.critCoded === true },
      { id: "6.4", title: "Run a 5-Hit Auto-Battle Turn with Retaliation!", spell: "Spell 1 · Combat Loop",
        story: "Call battle() to exchange a full combat turn — Hero Kai strikes, the enemy tanks at least 5 hits, and you'll watch the enemy lunge left to RETALIATE!",
        syntax: "battle()", starter: "battle()", chips: ["battle()", "attack()"],
        hints: { apprentice: "Type battle() and watch BOTH Hero Kai's strike AND the enemy's retaliation lunge!", wizard: "Every enemy is balanced to survive at least 5 hits so you can see full multi-turn combat.", master: "Watch your Shield absorb enemy retaliation damage first!" },
        validate: (s) => s.world.combat.battleTriggered === true },
      { id: "6.5", title: "Conditional Crit Check with if", spell: "Spell 10 · if Statement",
        story: "Write a real Python if-statement: if crit: battle() so Hero Kai executes a focused strike when the condition is True!",
        syntax: "if crit: battle()", starter: "if crit: battle()", chips: ["if crit: battle()", "if hp > 20: battle()"],
        hints: { apprentice: "Type if crit: battle() — don't forget the golden colon (:)!", wizard: "In Python, the colon : starts the action controlled by the if condition.", master: "Try if hp > 50: battle() to only attack when healthy!" },
        validate: (s) => s.scriptHistory.some((l) => /^if\s+.+:\s*(battle|attack)/i.test(l)) }
    ]
  });

  Reg.registerPhase({
    id: 7, shortTitle: "Parry", title: "Parry & Animated Status Afflictions",
    steps: [
      { id: "7.1", title: "Enable the Golden Colon : Parry Window", spell: "Spell 10 · Colon Syntax",
        story: 'Python blocks need a colon (:). Turn on parry = "on" to activate the glowing Golden Colon Parry Window during combat!',
        syntax: 'parry = "on"', starter: 'parry = "on"', chips: ['parry = "on"', 'parry = "off"'],
        hints: { apprentice: 'Type parry = "on" and notice the golden Wash & Shield Parry button light up!', wizard: 'When the Golden Colon ring pulses, pressing Parry blocks 100% damage.', master: 'Keep an eye on the glowing Z=5 ring around Hero Kai!' },
        validate: (s) => s.world.combat.parryEnabled === true },
      { id: "7.2", title: "Execute a 180% ATK Parry Counter!", spell: "Spell 10 · Conditional Counter",
        story: "Trigger parry_strike() (or click Wash & Shield on stage) to unleash a 180% ATK counter!",
        syntax: "if parry_hit: parry_strike()", starter: "if parry_hit: parry_strike()", chips: ["if parry_hit: parry_strike()", "parry_strike()"],
        hints: { apprentice: "Run if parry_hit: parry_strike() and watch Kai's soap-bubble shield riposte!", wizard: "Parry deals 1.8x ATK and prevents enemy status ailments.", master: "Test clicking the stage Wash & Shield button right after a Battle Turn!" },
        validate: (s) => s.world.combat.parrySucceeded === true },
      { id: "7.3", title: "Test Real Animated Status Afflictions", spell: "Spell 5 · Status State",
        story: "Wire our custom Love & Earth 16-FPS status animations! Try burn (Impatience Puff), freeze (Worry Raincloud), silence (Sleepy Moon), bleed (Itchy Mosquito), poison, or confuse — and watch BOTH Hero Kai AND the top-left Kai-Cam emote react!",
        syntax: 'status = "burn"', starter: 'status = "burn"',
        chips: ['status = "burn"', 'status = "freeze"', 'status = "silence"', 'status = "bleed"', 'status = "poison"', 'status = "confuse"'],
        hints: { apprentice: 'Click status = "burn" or "freeze" to see the real 16-FPS cloud animation over Kai + Kai-Cam emote!', wizard: 'Notice how the top-left Kai-Cam portrait automatically swaps to match Kai\'s status!', master: 'Test all 6 statuses to inspect every custom Love & Earth status sheet!' },
        validate: (s) => s.world.combat.statusTested === true },
      { id: "7.4", title: "Check Status with == Comparison", spell: "Spell 9 · Equality (==)",
        story: "Double equals (==) asks a Yes/No question! Check if Hero Kai is afflicted, then cleanse cleanly.",
        syntax: 'if status == "burn": cleanse()', starter: 'if status == "burn": cleanse()',
        chips: ['if status == "burn": cleanse()', 'if status == "freeze": cleanse()', 'if status != "none": cleanse()'],
        hints: { apprentice: 'Remember: single = sets a value, double == compares values!', wizard: 'If status matches, cleanse() automatically activates Lotus Sanctuary + Sparkle Cure Kai-Cam!', master: 'Try status = "poison" followed by if status == "poison": cleanse()!' },
        validate: (s) => s.scriptHistory.some((l) => /==|!=/.test(l) && /cleanse/i.test(l)) },
      { id: "7.5", title: "Purify Debuffs with cleanse()", spell: "Spell 11 · Recovery Logic",
        story: "Cast cleanse() to summon Calm Clarity Sparkles + Golden Lotus Radiance, wiping all status ailments and granting +25 Shield!",
        syntax: "cleanse()", starter: "cleanse()", chips: ["cleanse()"],
        hints: { apprentice: "Type cleanse() and watch the Calm Clarity sparkles + Sparkle Cure Kai-Cam purify Hero Kai!", wizard: "Cleansing also lifts Silence so Kai can cast Phase 8 magic.", master: "Notice how both visit_shrine() and orange_tea also cleanse debuffs!" },
        validate: (s) => s.world.combat.cleansed === true }
    ]
  });
})();
