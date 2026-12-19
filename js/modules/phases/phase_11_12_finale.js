// Phases 11–12: Day-60 Hexapod Bug King Boss Hack, Passport & Publisher
(function () {
  const Reg = window.CapyStudio.ModuleRegistry;

  Reg.registerPhase({
    id: 11, shortTitle: "Boss", title: "Day-60 Boss & Python Hack",
    steps: [
      { id: "11.1", title: "Schedule the Day-60 Chapter Boss", spell: "Boss Timeline",
        story: "Every 60-Day Love & Earth Penang chapter builds toward the Day-60 Eco-Boss Showdown! Schedule the Mega Landfill Titan for Day 60.",
        syntax: 'schedule_boss(60, "bug_king")', starter: 'schedule_boss(60, "bug_king")',
        chips: ['schedule_boss(60, "bug_king")', 'biome = "citadel_core"', "day = 60"],
        hints: { apprentice: 'Run schedule_boss(60, "bug_king") to lock Day 60 as your Boss Showdown!', wizard: 'You can also switch to biome = "citadel_core" for the Citadel of the Core throne room.', master: 'Jump straight to day = 60 after scheduling to enter the final arena!' },
        validate: (s) => s.world.boss.scheduledKey === "bug_king" },
      { id: "11.2", title: "Summon the 6-Limbed Hexapod Bug King", spell: "Final Boss Spawn",
        story: "Summon the Mega Landfill Titan (Bug King) with 650 HP, 3 Eco-Shields, and a 3-Pip Stagger Shield!",
        syntax: 'spawn_boss("bug_king")', starter: 'spawn_boss("bug_king")', chips: ['spawn_boss("bug_king")'],
        hints: { apprentice: 'Type spawn_boss("bug_king") and watch the Citadel of the Core & Bug King appear!', wizard: 'Look above the Bug King\'s HP bar — those 3 golden diamonds are his 3-Pip Stagger Shield.', master: 'Test # boss.attack() to silence his rage before breaking his stagger!' },
        validate: (s) => s.world.boss.active === true || s.world.boss.purified === true },
      { id: "11.3", title: "Shatter 3-Pip Stagger with while Loop", spell: "while Loop & break",
        story: "A `while` loop repeats as long as a condition stays True! Use `while stagger > 0: break_stagger()` to crack all 3 Boss Stagger pips!",
        syntax: "while stagger > 0: break_stagger()", starter: "while stagger > 0: break_stagger()",
        chips: ["while stagger > 0: break_stagger()", "break_stagger()"],
        hints: { apprentice: "Type while stagger > 0: break_stagger() and watch all 3 golden pips shatter!", wizard: "Each loop cracks 1 pip until stagger hits 0 and the loop stops cleanly.", master: "You can also write this as a 2-line indented block!" },
        validate: (s) => s.world.boss.whileLoopUsed === true && s.world.boss.staggerPips === 0 },
      { id: "11.4", title: "Define Your Boss Hack Function with def", spell: "Functions · def()",
        story: "Real Python masters pack reusable spells into functions using `def`! Define `def purify_boss():` to unleash Hero Kai's purifying ultimate.",
        syntax: 'def purify_boss(): cast("ouroboros")', starter: 'def purify_boss(): cast("ouroboros")',
        chips: ['def purify_boss(): cast("ouroboros")', 'def purify_boss(): cast("lotus")'],
        hints: { apprentice: 'Type def purify_boss(): cast("ouroboros") — defining a function teaches Python a brand-new spell!', wizard: "Notice that defining a function doesn't run it yet — we call it in Step 11.5!", master: "Try writing a 2-line indented def block!" },
        validate: (s) => s.world.boss.purifyFnDefined === true },
      { id: "11.5", title: "Call purify_boss() for Lotus Purification!", spell: "Function Call · Finale",
        story: "Call your brand-new function `purify_boss()` to shatter the Bug King into the Golden Cocoon and purify him into the Baby Praying Mantis!",
        syntax: "purify_boss()", starter: "purify_boss()", chips: ["purify_boss()"],
        hints: { apprentice: "Type purify_boss() and watch the Golden Cocoon Lotus Purification!", wizard: "Calling purify_boss() executes the spell you stored inside def purify_boss():!", master: "Proceed to Phase 12 to sign your game and publish your own playable .html file!" },
        validate: (s) => s.world.boss.purified === true }
    ]
  })

  Reg.registerPhase({
    id: 12, shortTitle: "Publish", title: "Passport & Publish Game",
    steps: [
      { id: "12.1", title: "Sign Your Game Title & Author Banner", spell: "Game Metadata",
        story: "Every game creator signs their masterpiece! Set `game_title` and `author` to display your custom title banner right on the stage.",
        syntax: 'game_title = "My Penang Eco-Quest!"\nauthor = "Hero Coder"',
        starter: 'game_title = "My Penang Eco-Quest!"\nauthor = "Hero Coder"',
        chips: ['game_title = "My Penang Eco-Quest!"', 'author = "Hero Coder"', 'game_title = "Starlight Pythonia GO!"'],
        hints: { apprentice: 'Set both game_title = "..." and author = "..." with your own name!', wizard: "Your custom title and author name will be baked into your published HTML game.", master: "Give your game an original chapter title!" },
        validate: (s) => Boolean(s.world.publish.gameTitle) && Boolean(s.world.publish.author) },
      { id: "12.2", title: "Tune Final Difficulty & Web Audio SFX", spell: "Polish & Audio",
        story: 'Choose your game\'s difficulty ("story", "normal", or "heroic") and make sure Web Audio chiptune SFX are turned on!',
        syntax: 'difficulty = "normal"\nsfx = "on"', starter: 'difficulty = "normal"\nsfx = "on"',
        chips: ['difficulty = "story"', 'difficulty = "normal"', 'difficulty = "heroic"', 'sfx = "on"'],
        hints: { apprentice: 'Run difficulty = "normal" and sfx = "on"!', wizard: "Heroic mode challenges players with tougher encounters in the published game.", master: "Test toggling the topbar 🔊 SFX button too!" },
        validate: (s) => s.world.publish.difficultyCoded === true },
      { id: "12.3", title: "Open Your 12-Chapter Mastery Passport", spell: "Mastery Passport",
        story: "Inspect all 12 Python concepts you mastered with `show_passport()` — and export your Passport JSON for your teacher or Kai Wikipedia!",
        syntax: "show_passport()", starter: "show_passport()", chips: ["show_passport()"],
        hints: { apprentice: "Type show_passport() (or click 🎓 Passport in the top bar)!", wizard: "You can copy or download your Mastery Passport JSON right from the modal.", master: "Check how many of the 12 chapters already show green checkmarks!" },
        validate: (s) => s.world.publish.passportViewed === true },
      { id: "12.4", title: "Run a Full-Journey Playtest Check", spell: "QA Verification",
        story: "Before publishing, real studios run a final QA check! Call `playtest_summary()` to verify your biome, loadout, companions, and boss setup.",
        syntax: "playtest_summary()", starter: "playtest_summary()", chips: ["playtest_summary()"],
        hints: { apprentice: "Type playtest_summary() and read your studio QA report in the Adventure Log!", wizard: "Playtest summaries confirm zero missing stats before shipping.", master: "Switch to Playtest Mode and test all stage buttons one last time!" },
        validate: (s) => s.world.publish.playtestChecked === true },
      { id: "12.5", title: "Publish Your Standalone Love & Earth Game", spell: "60/60 Graduation!",
        story: "The grand finale! Run `publish_game()` (or click 🚀 Publish) to compile and download your very own offline-playable `.html` Love & Earth game to share with family and friends!",
        syntax: "publish_game()", starter: "publish_game()", chips: ["publish_game()"],
        hints: { apprentice: "Type publish_game() and press Run to download your standalone playable game!", wizard: "Your exported .html file runs completely offline in any web browser — no studio needed!", master: "Congratulations on completing all 60/60 steps of Hero Kai: Love & Earth Studio!" },
        validate: (s) => s.world.publish.published === true }
    ]
  })
})();
