// Portable Standalone Asset Loader (v2.2 — 69 Verified Love & Earth + 15 Seamless 21:9 Penang Biomes)
window.CapyStudio = window.CapyStudio || {};

window.CapyStudio.AssetManager = (function () {
  const images = {};
  let loadedCount = 0;
  let totalCount = 0;

  const MANIFEST = {
    biome_silent_village: { type: "biome", path: "assets/biomes/biome_silent_village.webp", label: "Ch. 1: Sunlit Recycling Garden" },
    biome_loom_forest: { type: "biome", path: "assets/biomes/biome_loom_forest.webp", label: "Ch. 2: Elder Village Tea Lane" },
    biome_iron_outpost: { type: "biome", path: "assets/biomes/biome_iron_outpost.webp", label: "Ch. 3: Riverbank Cleanup Bridge" },
    biome_whispering_woods: { type: "biome", path: "assets/biomes/biome_whispering_woods.webp", label: "Ch. 4: Coastal Mangrove & Turtle Bay" },
    biome_crystal_cave: { type: "biome", path: "assets/biomes/biome_crystal_cave.webp", label: "Ch. 7: Rainy Flood-Relief Square" },
    biome_citadel_core: { type: "biome", path: "assets/biomes/biome_citadel_core.webp", label: "Ch. 11: Solar Rooftop Eco-School" },
    biome_penang_first_bridge: { type: "biome21x9", path: "assets/biomes/biome_penang_first_bridge.webp", label: "Penang 01: Penang 1st Bridge" },
    biome_penang_second_bridge: { type: "biome21x9", path: "assets/biomes/biome_penang_second_bridge.webp", label: "Penang 02: Penang 2nd Bridge" },
    biome_tzu_chi_edu_centre: { type: "biome21x9", path: "assets/biomes/biome_tzu_chi_edu_centre.webp", label: "Penang 03: Tzu-Chi Education Centre" },
    biome_tzu_chi_sri_nibong: { type: "biome21x9", path: "assets/biomes/biome_tzu_chi_sri_nibong.webp", label: "Penang 04: Tzu Chi EPEC Sri Nibong" },
    biome_tzu_chi_lumba_kuda: { type: "biome21x9", path: "assets/biomes/biome_tzu_chi_lumba_kuda.webp", label: "Penang 05: Tzu-Chi Lumba Kuda EPEC" },
    biome_george_town_heritage: { type: "biome21x9", path: "assets/biomes/biome_george_town_heritage.webp", label: "Penang 06: George Town Heritage Walk" },
    biome_penang_hill_habitat: { type: "biome21x9", path: "assets/biomes/biome_penang_hill_habitat.webp", label: "Penang 07: Penang Hill & Habitat" },
    biome_penang_botanic_gardens: { type: "biome21x9", path: "assets/biomes/biome_penang_botanic_gardens.webp", label: "Penang 08: Penang Botanic Gardens" },
    biome_chew_jetty_waterfront: { type: "biome21x9", path: "assets/biomes/biome_chew_jetty_waterfront.webp", label: "Penang 09: Chew Jetty Waterfront" },
    biome_penang_national_park: { type: "biome21x9", path: "assets/biomes/biome_penang_national_park.webp", label: "Penang 10: Penang National Park" },
    biome_kek_lok_si_pagoda: { type: "biome21x9", path: "assets/biomes/biome_kek_lok_si_pagoda.webp", label: "Penang 11: Kek Lok Si Pagoda" },
    biome_batu_ferringhi_sunset: { type: "biome21x9", path: "assets/biomes/biome_batu_ferringhi_sunset.webp", label: "Penang 12: Batu Ferringhi Sunset" },
    biome_tropical_spice_garden: { type: "biome21x9", path: "assets/biomes/biome_tropical_spice_garden.webp", label: "Penang 13: Tropical Spice Garden" },
    biome_entopia_butterfly_farm: { type: "biome21x9", path: "assets/biomes/biome_entopia_butterfly_farm.webp", label: "Penang 14: Entopia Butterfly Sanctuary" },
    biome_esplanade_padang_kota: { type: "biome21x9", path: "assets/biomes/biome_esplanade_padang_kota.webp", label: "Penang 15: Esplanade & Padang Kota" },

    kai_idle: { type: "sheet4x4", path: "assets/sprites/kai_idle.webp", frames: 16, label: "LOV_KAI_30 Gratitude Idle" },
    kai_walk: { type: "sheet4x4", path: "assets/sprites/kai_walk.webp", frames: 16, label: "LOV_KAI_11 Walk" },
    kai_debug: { type: "sheet4x4", path: "assets/sprites/kai_debug.webp", frames: 16, label: "LOV_KAI_21 Mindful Debug" },
    kai_levelup: { type: "sheet4x4", path: "assets/sprites/kai_levelup.webp", frames: 16, label: "LOV_ENRICH_10 Trio High-Five" },
    kai_catch_bag: { type: "sheet4x4", path: "assets/sprites/kai_catch_bag.webp", frames: 16, label: "LOV_ENRICH_04 Catch Flying Bag" },
    kaicam_portrait: { type: "sheet4x4", path: "assets/sprites/kaicam_portrait.webp", frames: 16, label: "LOV_VFX_10A Kai-Cam Joyful" },
    kaicam_poison: { type: "sheet4x4", path: "assets/sprites/kaicam_poison.webp", frames: 16, label: "LOV_STFX_10A Kai-Cam Sweat" },
    kaicam_confuse: { type: "sheet4x4", path: "assets/sprites/kaicam_confuse.webp", frames: 16, label: "LOV_STFX_10B Kai-Cam Queasy" },
    kaicam_bleed: { type: "sheet4x4", path: "assets/sprites/kaicam_bleed.webp", frames: 16, label: "LOV_STFX_10C Kai-Cam Ouch" },
    kaicam_cure: { type: "sheet4x4", path: "assets/sprites/kaicam_cure.webp", frames: 16, label: "LOV_STFX_10D Kai-Cam Sparkle Cure" },
    kai_sword: { type: "sheet4x4", path: "assets/sprites/kai_sword.webp", frames: 16, label: "LOV_TOOL_01 Bamboo Tongs" },
    kai_gloves: { type: "sheet4x4", path: "assets/sprites/kai_gloves.webp", frames: 16, label: "LOV_TOOL_02 Eco-Sort Gloves" },
    kai_ribbon: { type: "sheet4x4", path: "assets/sprites/kai_ribbon.webp", frames: 16, label: "LOV_TOOL_08 Upcycle Ribbon Cutter" },
    kai_hammer: { type: "sheet4x4", path: "assets/sprites/kai_hammer.webp", frames: 16, label: "LOV_TOOL_04 Watering Can" },
    kai_parry: { type: "sheet4x4", path: "assets/sprites/kai_parry.webp", frames: 16, label: "LOV_ENRICH_01 Wash & Shield" },
    kai_eat_bao: { type: "sheet4x4", path: "assets/sprites/kai_eat_bao.webp", frames: 16, label: "LOV_KAI_14 Veggie Wok" },
    armor_4tier: { type: "sheet4x4", path: "assets/sprites/armor_4tier.webp", frames: 16, label: "LOV_GEAR_04 Eco-Apron" },
    prop_campfire: { type: "sheet4x4", path: "assets/sprites/prop_campfire.webp", frames: 16, label: "LOV_PROP_01 4-Bin Station" },
    prop_solar_bench: { type: "sheet4x4", path: "assets/sprites/prop_solar_bench.webp", frames: 16, label: "LOV_PROP_07 Solar Park Charging Bench" },
    prop_tea_stall: { type: "sheet4x4", path: "assets/sprites/prop_tea_stall.webp", frames: 16, label: "LOV_PROP_02 Community Tea & Bento Stall" },
    prop_bell: { type: "sheet4x4", path: "assets/sprites/prop_bell.webp", frames: 16, label: "LOV_PROP_10 Mindful Bell" },
    pickup_crate: { type: "sheet4x4", path: "assets/sprites/pickup_crate.webp", frames: 16, label: "LOV_PROP_03 Veggie Bento" },
    enemy_minions: { type: "sheet4x4", path: "assets/sprites/enemy_minions.webp", frames: 16, label: "LOV_ENM_01 Plastic Blob" },
    enemy_kraken: { type: "sheet4x4", path: "assets/sprites/enemy_kraken.webp", frames: 16, label: "LOV_ENM_04 Ghost-Net Kraken" },
    enemy_golem: { type: "sheet4x4", path: "assets/sprites/enemy_golem.webp", frames: 16, label: "LOV_ENM_06 Rusty E-Waste Golem" },
    enemy_smog: { type: "sheet4x4", path: "assets/sprites/enemy_smog.webp", frames: 16, label: "LOV_ENM_05 Smog Puff Gremlin" },
    status_burn: { type: "sheet4x4", path: "assets/sprites/status_burn.webp", frames: 16, label: "LOV_VFX_07B Impatience Puff" },
    status_freeze: { type: "sheet4x4", path: "assets/sprites/status_freeze.webp", frames: 16, label: "LOV_VFX_07A Worry Raincloud" },
    status_silence: { type: "sheet4x4", path: "assets/sprites/status_silence.webp", frames: 16, label: "LOV_VFX_07C Sleepy Fatigue" },
    status_cleanse: { type: "sheet4x4", path: "assets/sprites/status_cleanse.webp", frames: 16, label: "LOV_VFX_07D Calm Clarity" },
    status_itchy: { type: "sheet4x4", path: "assets/sprites/status_itchy.webp", frames: 16, label: "LOV_KSTAT_08 Itchy Scratch" },
    vfx_crit: { type: "sheet4x4", path: "assets/sprites/vfx_crit.webp", frames: 16, label: "LOV_VFX_01A Eco Star" },
    vfx_pow: { type: "sheet4x4", path: "assets/sprites/vfx_pow.webp", frames: 16, label: "LOV_PWR_05 Kindness Sunbeam" },
    vfx_boom: { type: "sheet4x4", path: "assets/sprites/vfx_boom.webp", frames: 16, label: "LOV_PWR_06 Zen Ripple" },
    vfx_lotus: { type: "sheet4x4", path: "assets/sprites/vfx_lotus.webp", frames: 16, label: "LOV_VFX_01D Golden Lotus" },
    vfx_card_flip: { type: "sheet4x4", path: "assets/sprites/vfx_card_flip.webp", frames: 16, label: "LOV_VFX_09 Clockwise Card Flip" },
    vfx_sprout: { type: "sheet4x4", path: "assets/sprites/vfx_sprout.webp", frames: 16, label: "LOV_VFX_01B Green Sprout Bloom" },
    vfx_heart: { type: "sheet4x4", path: "assets/sprites/vfx_heart.webp", frames: 16, label: "LOV_VFX_01C Kindness Heart Pop" },
    vfx_sunbeam: { type: "sheet4x4", path: "assets/sprites/vfx_sunbeam.webp", frames: 16, label: "LOV_VFX_06 Solar Sunbeam" },
    vfx_lucky_wheel: { type: "sheet4x4", path: "assets/sprites/vfx_lucky_wheel.webp", frames: 16, label: "VFX_MISC_21 Lucky Spin Wheel" },
    vfx_mythic_chest: { type: "sheet4x4", path: "assets/sprites/vfx_mythic_chest.webp", frames: 16, label: "VFX_MISC_31 Mythic Treasure Chest" },
    kai_mag_fire: { type: "sheet4x4", path: "assets/sprites/kai_mag_fire.webp", frames: 16, label: "LOV_TOOL_05 Solar Lantern" },
    kai_mag_starlight: { type: "sheet4x4", path: "assets/sprites/kai_mag_starlight.webp", frames: 16, label: "LOV_TOOL_07 Filter Splash" },
    kai_mag_hash_mute: { type: "sheet4x4", path: "assets/sprites/kai_mag_hash_mute.webp", frames: 16, label: "LOV_TOOL_09 Rescue Net" },
    kai_mag_ouroboros: { type: "sheet4x4", path: "assets/sprites/kai_mag_ouroboros.webp", frames: 16, label: "LOV_TOOL_10 Three Loves Wave" },
    pet_string: { type: "sheet4x4", path: "assets/sprites/pet_string.webp", frames: 16, label: "LOV_ANI_01 String (#D89B4C)" },
    pet_mantis: { type: "sheet4x4", path: "assets/sprites/pet_mantis.webp", frames: 16, label: "LOV_ANI_02 Baby Mantis (#2ECC71)" },
    kai_mounts: { type: "sheet4x4", path: "assets/sprites/kai_mounts.webp", frames: 16, label: "KAI_ACT_15 Capybara Mount Gallop" },
    mount_turtle: { type: "sheet4x4", path: "assets/sprites/mount_turtle.webp", frames: 16, label: "LOV_ANI_03 Sea Turtle Guide" },
    mount_bird: { type: "sheet4x4", path: "assets/sprites/mount_bird.webp", frames: 16, label: "LOV_ANI_05A Songbird Scout" },
    boss_bug_king: { type: "sheet4x4", path: "assets/sprites/boss_bug_king.webp", frames: 16, label: "LOV_ENM_10 Mega Landfill Titan" },
    boss_purify_cocoon: { type: "sheet4x4", path: "assets/sprites/boss_purify_cocoon.webp", frames: 16, label: "LOV_CLNS_10 Landfill to Eco-Park" }
  };

  function registerAsset(key, spec) {
    MANIFEST[key] = spec;
    if (typeof Image !== "undefined" && spec.path) {
      const img = new Image();
      img.onload = () => { images[key] = img; };
      img.src = spec.path;
    }
  }

  function preloadAll(onComplete) {
    const embedded = window.EMBEDDED_PREVIEW_ASSETS || {};
    const keys = Object.keys(MANIFEST);
    totalCount = keys.length;
    loadedCount = 0;
    if (totalCount === 0) { if (onComplete) onComplete(); return; }

    keys.forEach((key) => {
      const src = MANIFEST[key].path || embedded[key];
      if (!src) { loadedCount++; if (loadedCount >= totalCount && onComplete) onComplete(); return; }
      const img = new Image();
      img.onload = () => { images[key] = img; loadedCount++; if (loadedCount >= totalCount && onComplete) onComplete(); };
      img.onerror = () => {
        if (embedded[key] && img.src !== embedded[key]) {
          img.src = embedded[key];
          return;
        }
        loadedCount++;
        if (loadedCount >= totalCount && onComplete) onComplete();
      };
      img.src = src;
    });
  }

  return {
    MANIFEST,
    registerAsset,
    preloadAll,
    get: (k) => images[k] || null,
    getStats: () => ({ loaded: loadedCount, total: totalCount })
  };
})();
