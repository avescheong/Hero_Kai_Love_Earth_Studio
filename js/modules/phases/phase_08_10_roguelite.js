// Phases 8–10 (v2.2): Animated Magic Attunement, Clockwise Card Flip Draft, Synergy/Wheel/Chest Animations & Real Mounts
(function () {
  const Reg = window.CapyStudio.ModuleRegistry;

  Reg.registerPhase({
    id: 8, shortTitle: "Magic", title: "12 Eco-Magic Schools & # Mute",
    steps: [
      { id: "8.1", title: "Attune an Eco-Magic School (Live Animation!)", spell: "Spell 5 · Elemental School",
        story: "Attune one of Hero Kai's Love & Earth Magic Schools and watch Hero Kai IMMEDIATELY channel the elemental aura & 16-FPS animation on stage!",
        syntax: 'magic = "starlight"', starter: 'magic = "starlight"',
        chips: ['magic = "starlight"', 'magic = "fire"', 'magic = "nature"', 'magic = "lotus"', 'magic = "water"'],
        hints: { apprentice: 'Click magic = "starlight" or "fire" and watch Hero Kai perform his live magic animation!', wizard: 'This also unlocks the purple Eco-Skill button on the stage.', master: 'Try "lotus" for healing radiance or "fire" for Solar Lantern Flash!' },
        validate: (s) => Boolean(s.world.magic.equippedSchool) },
      { id: "8.2", title: "Cast Your Elemental Spell!", spell: "Spell 1 · Spell Casting",
        story: "Unleash your attuned spell with cast(\"starlight\") or cast(\"fire\") to watch Hero Kai's full 16-FPS spell strike!",
        syntax: 'cast("starlight")', starter: 'cast("starlight")',
        chips: ['cast("starlight")', 'cast("fire")', 'cast("nature")', 'cast("lotus")'],
        hints: { apprentice: 'Type cast("starlight") and press Run!', wizard: 'If Kai is Silenced, cleanse() first — Silence blocks non-Lotus spells!', master: 'Cast both fire and starlight to see both 16-FPS spell sheets!' },
        validate: (s) => s.world.magic.spellCastCount >= 1 },
      { id: "8.3", title: "Charge Harmony to 100% Overdrive", spell: "Spell 8 · Threshold Check",
        story: "Before unleashing the Three Loves Harmony Wave Ultimate, charge Hero Kai's Harmony bar to 100%!",
        syntax: "rage = 100", starter: "rage = 100", chips: ["rage = 100", "rage = rage + 50"],
        hints: { apprentice: "Type rage = 100 and watch the Harmony bar turn blazing gold!", wizard: "In Playtest Mode, each Battle Turn also adds +25% Harmony.", master: "Use rage = 100 before our compound boolean if-check next!" },
        validate: (s) => s.world.hud.rage >= 100 || s.world.magic.ultimateCast === true },
      { id: "8.4", title: "Unleash Three Loves Harmony Wave with and/not!", spell: "Spell 10 · Boolean Logic",
        story: "Combine two conditions with Python's `and` and `not` operators: cast the Three Loves Harmony Wave only when Rage >= 100 and Kai is not silenced!",
        syntax: 'if rage >= 100 and not silenced: cast("ouroboros")',
        starter: 'if rage >= 100 and not silenced: cast("ouroboros")',
        chips: ['if rage >= 100 and not silenced: cast("ouroboros")', 'cast("ouroboros")'],
        hints: { apprentice: "Click the Choice Chip and watch Three Loves Harmony Wave unleash!", wizard: "`and` requires BOTH sides to be True; `not silenced` flips False to True.", master: "Try setting status = \"silence\" to test how `not silenced` protects the guard!" },
        validate: (s) => s.world.magic.ultimateCast === true },
      { id: "8.5", title: "Cast the # Comment-Mute Spell!", spell: "Spell 11 · # Comments",
        story: "In Python, putting a # hash in front of code turns it into a comment so it won't run. Use # enemy.rage() to MUTE the enemy's rage attack!",
        syntax: "# enemy.rage()", starter: "# enemy.rage()", chips: ["# enemy.rage()", "# boss.attack()"],
        hints: { apprentice: "Type # enemy.rage() and watch Wildlife Rescue Net Sweep silence the enemy!", wizard: "Commenting out dangerous enemy code cuts their incoming attack damage by 60%!", master: "Notice the gray [# MUTED] badge appear right above the enemy's head!" },
        validate: (s) => s.world.magic.commentMuteUsed === true }
    ]
  });

  Reg.registerPhase({
    id: 9, shortTitle: "Draft", title: "Clockwise 3-Card Draft, Synergy & Gacha Animations",
    steps: [
      { id: "9.1", title: "Build a Python List of Eco-Skills []", spell: "Spell 5A · Python Lists []",
        story: "A Python List uses square brackets [ ] to store a whole deck of eco-skills for your Penang adventure!",
        syntax: 'skills = ["dagger", "lightning", "lotus"]',
        starter: 'skills = ["dagger", "lightning", "lotus"]',
        chips: ['skills = ["dagger", "lightning", "lotus"]', 'skills = ["fire", "parry_master", "starlight"]'],
        hints: { apprentice: 'Type skills = ["dagger", "lightning", "lotus"] and press Run!', wizard: 'Separate each quoted skill name with a comma inside [ ].', master: 'Add all 6 skills into one giant deck list!' },
        validate: (s) => s.world.draft.skillPool.length >= 3 },
      { id: "9.2", title: "Deal the Clockwise-Turning 3-Card Draft!", spell: "Spell 6 · Animated Draft",
        story: "Call draw_three(skills) to watch our custom clockwise-turning card animation spin and flip open into 3 selectable Eco-Skill cards!",
        syntax: "draw_three(skills)", starter: "draw_three(skills)", chips: ["draw_three(skills)"],
        hints: { apprentice: "Run draw_three(skills), watch the 3 cards spin clockwise, then pick your favorite!", wizard: "Drafted skills permanently boost your ATK or Shield for every turn.", master: "Use the blue Draft 3 Cards button on stage anytime to draft more!" },
        validate: (s) => s.world.draft.draftedSkills.length >= 1 },
      { id: "9.3", title: "Trigger an Animated Two-Skill Synergy!", spell: "Spell 3 · Combo Pairing",
        story: "Link two skills together with synergy(\"dagger\", \"lightning\") to trigger the Sprout & Heart Synergy Fusion animation (+8 Bonus ATK)!",
        syntax: 'synergy("dagger", "lightning")', starter: 'synergy("dagger", "lightning")',
        chips: ['synergy("dagger", "lightning")', 'synergy("lotus", "starlight")', 'synergy("fire", "dagger")'],
        hints: { apprentice: 'Type synergy("dagger", "lightning") and watch the center-stage fusion animation + confetti!', wizard: 'Each unlocked synergy adds +8 permanent combo ATK to every turn.', master: 'Stack 2 synergies and run battle() to see massive damage!' },
        validate: (s) => s.world.draft.synergies.length >= 1 },
      { id: "9.4", title: "Spin the Animated Lucky Wheel of Fortune!", spell: "Gacha Event",
        story: "Call spin_wheel() to summon the animated 16-FPS Lucky Wheel of Fortune on center stage and win +40 Gold!",
        syntax: "spin_wheel()", starter: "spin_wheel()", chips: ["spin_wheel()"],
        hints: { apprentice: "Type spin_wheel() and watch the Lucky Wheel spin & burst into a +40 Gold jackpot!", wizard: "Gacha events break up combat stretches in the 60-Day Penang pacing curve.", master: "Check your Gold counter at the top of the stage!" },
        validate: (s) => s.world.draft.wheelSpun === true },
      { id: "9.5", title: "Open the Animated Mythic Treasure Chest!", spell: "Loot Reward",
        story: "Celebrate mastering Python Lists by opening the animated 16-FPS Mythic Treasure Chest with open_chest()!",
        syntax: "open_chest()", starter: "open_chest()", chips: ["open_chest()"],
        hints: { apprentice: "Type open_chest() and watch the Mythic Chest bounce, pop open, and shower +60 Gold!", wizard: "Lists, drafts, wheels, and chests form the complete roguelike reward loop.", master: "Save to Slot 2 before entering Phase 10 Companions!" },
        validate: (s) => s.world.draft.chestOpened === true }
    ]
  });

  Reg.registerPhase({
    id: 10, shortTitle: "Pets", title: "String, Baby Mantis & Hero Mounts",
    steps: [
      { id: "10.1", title: 'Bind Loyal Companion pet_name = "String"', spell: "Spell 5 · Companion Lock",
        story: 'Name Hero Kai\'s scruffy golden-tan terrier (#D89B4C) using Python strings: pet_name = "String"!',
        syntax: 'pet_name = "String"', starter: 'pet_name = "String"', chips: ['pet_name = "String"'],
        hints: { apprentice: 'Type pet_name = "String" and watch String trot onto the stage beside Kai!', wizard: 'Notice the Zero Ember lore guardrail: Kai\'s loyal pup is always String!', master: 'Press [Q] in Playtest Mode or click [Q] String on stage to tag him in!' },
        validate: (s) => s.world.companions.stringUnlocked === true },
      { id: "10.2", title: "Summon the Baby Mantis Eco-Helper", spell: "Spell 5 · Spell Guardian",
        story: 'Summon the emerald Baby Praying Mantis (#2ECC71) with guardian = "baby_mantis" to hover behind Hero Kai!',
        syntax: 'guardian = "baby_mantis"', starter: 'guardian = "baby_mantis"', chips: ['guardian = "baby_mantis"'],
        hints: { apprentice: 'Type guardian = "baby_mantis" and press Run!', wizard: 'Now both canonical companions join Hero Kai on Layer Z=3.', master: 'Press [E] or click [E] Mantis on stage for a Seed Planter assist!' },
        validate: (s) => s.world.companions.mantisUnlocked === true },
      { id: "10.3", title: "Trigger a Companion Tag-In Assist", spell: "Spell 6 · Tag-In Assist",
        story: "Call pet_tag_in(\"string\") or pet_tag_in(\"baby_mantis\") to launch a companion assist!",
        syntax: 'pet_tag_in("string")', starter: 'pet_tag_in("string")',
        chips: ['pet_tag_in("string")', 'pet_tag_in("baby_mantis")'],
        hints: { apprentice: 'Run pet_tag_in("string") to unleash String\'s Recycling Fetch!', wizard: 'Tag-ins scale with both companion power and half of Hero Kai\'s ATK.', master: 'Try both String [Q] and Baby Mantis [E] back-to-back!' },
        validate: (s) => s.world.companions.tagInCount >= 1 },
      { id: "10.4", title: "Code a 3-Hit Companion Combo with for Loop!", spell: "Spell 11 · for Loop & range()",
        story: "Instead of typing pet_tag_in() 3 times, use a Python `for` loop with `range(3)` to trigger a 3-hit companion combo in one clean line!",
        syntax: "for hit in range(3): pet_tag_in()", starter: "for hit in range(3): pet_tag_in()",
        chips: ["for hit in range(3): pet_tag_in()", 'for hit in range(4): pet_tag_in("baby_mantis")'],
        hints: { apprentice: "Type for hit in range(3): pet_tag_in() and watch 3 rapid hits land!", wizard: "range(3) repeats the action 3 times (bounded to max 10 for browser safety).", master: "Try writing it as a 2-line indented block too!" },
        validate: (s) => s.world.companions.forLoopUsed === true },
      { id: "10.5", title: "Ride Hero Kai's Galloping Mount!", spell: "Sprint 3 Capstone",
        story: "Summon a real rideable Mount for Hero Kai — Hot-Spring Capybara Mount, Rescued Sea Turtle Guide, or Songbird Eco-Scout — and watch Kai gallop across Penang!",
        syntax: 'mount = "golden_capy"', starter: 'mount = "golden_capy"',
        chips: ['mount = "golden_capy"', 'mount = "sea_turtle"', 'mount = "songbird_scout"'],
        hints: { apprentice: 'Click mount = "golden_capy" and watch Hero Kai ride his galloping Capybara mount!', wizard: 'Mounts grant bonus Max HP and boost your 21:9 Penang scroll speed!', master: 'Try all 3 mounts (golden_capy, sea_turtle, songbird_scout)!' },
        validate: (s) => Boolean(s.world.companions.mount) }
    ]
  });
})();
