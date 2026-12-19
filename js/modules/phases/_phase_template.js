// =============================================================================
// PLUG-AND-PLAY PHASE MODULE TEMPLATE (Copy this file to add Phase 13, 14, 15+)
// =============================================================================
// How to activate a new module in 2 steps (zero edits to core engine or CSS!):
// 1. Copy this file to js/modules/phases/phase_13_my_feature.js and edit below.
// 2. Add ONE <script src="js/modules/phases/phase_13_my_feature.js"><\/script>
//    tag in index.html under Section 3 (Plug-and-Play Phase Packs).
//    The sidebar tab (P13) and step progress counter update automatically!
// =============================================================================

/*
(function () {
  const Reg = window.CapyStudio.ModuleRegistry;
  const Parser = window.CapyStudio.Parser;

  // Optional: Register a brand-new Python command without editing parser.js!
  Parser.registerCommand(/^summon_rainbow\s*\(\s*\)$/, function (match, SM) {
    const st = SM.getState();
    st.vars.rainbow_active = true;
    SM.spawnFloatingText("🌈 RAINBOW BLESSING!", "#f472b6", 640, 340);
    SM.addLog("PLUGIN", "Custom Phase 13 command summon_rainbow() executed!", "story");
    return { ok: true, message: "Rainbow blessing summoned!" };
  });

  // Register the new Phase with ModuleRegistry (tab P13 renders automatically!)
  Reg.registerPhase({
    id: 13,
    shortTitle: "Bonus",
    title: "Phase 13: Custom Expansion Module",
    steps: [
      {
        id: "13.1",
        title: "Cast Your Custom Plugin Spell",
        spell: "Extension Spell",
        story: "Test your brand-new plug-and-play module without touching any core engine file!",
        syntax: "summon_rainbow()",
        starter: "summon_rainbow()",
        chips: ["summon_rainbow()"],
        hints: {
          apprentice: "Type summon_rainbow() and press Run!",
          wizard: "Notice how Parser.registerCommand() added this command dynamically.",
          master: "Add 4 more steps (13.2–13.5) and register custom sprites via AssetManager.registerAsset()!"
        },
        validate: (s) => s.vars.rainbow_active === true
      }
    ]
  });
})();
*/
