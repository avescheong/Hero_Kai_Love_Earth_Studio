// Complete v2.2 Catalog: 15 Seamless 21:9 Penang Biomes (60 Days @ 4 Days Each), Love & Earth Armory, Enemies, Status VFX & Mounts
window.CapyStudio = window.CapyStudio || {};

window.CapyStudio.Catalog = {
  PENANG_JOURNEY_ORDER: [
    "penang_first_bridge",
    "penang_second_bridge",
    "tzu_chi_edu_centre",
    "tzu_chi_sri_nibong",
    "tzu_chi_lumba_kuda",
    "george_town_heritage",
    "penang_hill_habitat",
    "penang_botanic_gardens",
    "chew_jetty_waterfront",
    "penang_national_park",
    "kek_lok_si_pagoda",
    "batu_ferringhi_sunset",
    "tropical_spice_garden",
    "entopia_butterfly_farm",
    "esplanade_padang_kota"
  ],

  BIOMES: {
    penang_first_bridge: { assetKey: "biome_penang_first_bridge", title: "Penang 1st Bridge", chapter: "PG01", defaultWeather: "dandelion", penang: true, seamless21x9: true },
    penang_second_bridge: { assetKey: "biome_penang_second_bridge", title: "Penang 2nd Bridge (Sultan Abdul Halim)", chapter: "PG02", defaultWeather: "dandelion", penang: true, seamless21x9: true },
    tzu_chi_edu_centre: { assetKey: "biome_tzu_chi_edu_centre", title: "Penang Buddhist Tzu-Chi Education Centre", chapter: "PG03", defaultWeather: "sakura", penang: true, seamless21x9: true },
    tzu_chi_sri_nibong: { assetKey: "biome_tzu_chi_sri_nibong", title: "Tzu Chi EPEC · Taman Sri Nibong", chapter: "PG04", defaultWeather: "dandelion", penang: true, seamless21x9: true },
    tzu_chi_lumba_kuda: { assetKey: "biome_tzu_chi_lumba_kuda", title: "Buddhist Tzu-Chi Lumba Kuda EPEC", chapter: "PG05", defaultWeather: "fireflies", penang: true, seamless21x9: true },
    george_town_heritage: { assetKey: "biome_george_town_heritage", title: "George Town Heritage Walk", chapter: "PG06", defaultWeather: "dandelion", penang: true, seamless21x9: true },
    penang_hill_habitat: { assetKey: "biome_penang_hill_habitat", title: "Penang Hill & The Habitat Canopy", chapter: "PG07", defaultWeather: "fireflies", penang: true, seamless21x9: true },
    penang_botanic_gardens: { assetKey: "biome_penang_botanic_gardens", title: "Penang Botanic Gardens", chapter: "PG08", defaultWeather: "dandelion", penang: true, seamless21x9: true },
    chew_jetty_waterfront: { assetKey: "biome_chew_jetty_waterfront", title: "Chew Jetty Waterfront", chapter: "PG09", defaultWeather: "fireflies", penang: true, seamless21x9: true },
    penang_national_park: { assetKey: "biome_penang_national_park", title: "Penang National Park & Turtle Beach", chapter: "PG10", defaultWeather: "dandelion", penang: true, seamless21x9: true },
    kek_lok_si_pagoda: { assetKey: "biome_kek_lok_si_pagoda", title: "Kek Lok Si Pagoda & Lotus Gardens", chapter: "PG11", defaultWeather: "sakura", penang: true, seamless21x9: true },
    batu_ferringhi_sunset: { assetKey: "biome_batu_ferringhi_sunset", title: "Batu Ferringhi Sunset Beach", chapter: "PG12", defaultWeather: "sakura", penang: true, seamless21x9: true },
    tropical_spice_garden: { assetKey: "biome_tropical_spice_garden", title: "Tropical Spice Garden", chapter: "PG13", defaultWeather: "fireflies", penang: true, seamless21x9: true },
    entopia_butterfly_farm: { assetKey: "biome_entopia_butterfly_farm", title: "Entopia Butterfly Sanctuary", chapter: "PG14", defaultWeather: "sakura", penang: true, seamless21x9: true },
    esplanade_padang_kota: { assetKey: "biome_esplanade_padang_kota", title: "Esplanade & Padang Kota Lama", chapter: "PG15", defaultWeather: "dandelion", penang: true, seamless21x9: true },

    // Legacy / Classic Love & Earth Chapter Biomes (preserved for backward compatibility)
    silent_village: { assetKey: "biome_silent_village", title: "Sunlit Recycling Garden", chapter: 1, defaultWeather: "dandelion" },
    loom_forest: { assetKey: "biome_loom_forest", title: "Elder Village Tea Lane", chapter: 2, defaultWeather: "fireflies" },
    iron_outpost: { assetKey: "biome_iron_outpost", title: "Riverbank Cleanup Bridge", chapter: 3, defaultWeather: "embers" },
    whispering_woods: { assetKey: "biome_whispering_woods", title: "Coastal Mangrove & Turtle Bay", chapter: 4, defaultWeather: "fireflies" },
    crystal_cave: { assetKey: "biome_crystal_cave", title: "Rainy Flood-Relief Square", chapter: 7, defaultWeather: "snow" },
    citadel_core: { assetKey: "biome_citadel_core", title: "Solar Rooftop Eco-School", chapter: 11, defaultWeather: "sakura" }
  },

  LANDMARK_BONUSES: {
    penang_first_bridge: { tag: "🌊 Sea Breeze", type: "atkPct", val: 1.15, desc: "+15% Eco-Cleanse ATK on the Bridge" },
    penang_second_bridge: { tag: "⚡ Solar Span", type: "harmony", val: 10, desc: "+10 Harmony each turn" },
    tzu_chi_edu_centre: { tag: "🪷 Kindness Aura", type: "shield", val: 15, desc: "+15 Shield on every battle turn" },
    tzu_chi_sri_nibong: { tag: "♻️ 4-Bin Sort", type: "gold", val: 10, desc: "+10 bonus Gold per eco-action" },
    tzu_chi_lumba_kuda: { tag: "🛡️ EPEC Shield", type: "shield", val: 15, desc: "+15 Shield per cleanse or turn" },
    george_town_heritage: { tag: "🏮 Heritage Harmony", type: "harmony", val: 12, desc: "+12 Harmony from community cheers" },
    penang_hill_habitat: { tag: "🍃 Canopy Gale", type: "magicPct", val: 1.30, desc: "+30% Eco-Skill Magic DMG" },
    penang_botanic_gardens: { tag: "🌱 Botanic Bloom", type: "heal", val: 10, desc: "+10 HP regeneration each turn" },
    chew_jetty_waterfront: { tag: "💧 Tide Guard", type: "shield", val: 12, desc: "+12 Water Shield each turn" },
    penang_national_park: { tag: "🐢 Turtle Rescue", type: "gold", val: 15, desc: "+15 Gold & +10% Crit for Turtle Rescue" },
    kek_lok_si_pagoda: { tag: "🪷 Lotus Blessing", type: "heal", val: 15, desc: "+15 HP Lotus Blessing each turn" },
    batu_ferringhi_sunset: { tag: "🌅 Sunset Focus", type: "atkPct", val: 1.20, desc: "+20% Eco-Cleanse ATK at Sunset" },
    tropical_spice_garden: { tag: "🌿 Herbal Clarity", type: "heal", val: 12, desc: "+12 HP & clears fatigue faster" },
    entopia_butterfly_farm: { tag: "🦋 Butterfly Swirl", type: "magicPct", val: 1.25, desc: "+25% Eco-Skill Magic DMG" },
    esplanade_padang_kota: { tag: "🏆 Penang Finale", type: "atkPct", val: 1.25, desc: "+25% Finale Eco-Power" }
  },

  LANDMARK_EVENTS: {
    penang_first_bridge: {
      prompt: "Strong sea gusts blow plastic bottles across Penang 1st Bridge!",
      a: { label: "♻️ Rapid Bin Sort (+25 Shield)", shield: 25, eco: 18, log: "Sorted bridge recyclables (+25 Shield, +18% Eco-Health)!" },
      b: { label: "🥟 Share Veggie Bao (+25 HP, +20G)", hp: 25, gold: 20, eco: 12, log: "Shared warm vegetable bao with bridge volunteers (+25 HP, +20G)!" }
    },
    penang_second_bridge: {
      prompt: "A solar sensor lamp along Penang 2nd Bridge flickers under sea-salt mist!",
      a: { label: "☀️ Wipe Solar Panel (+20 Shield, +15G)", shield: 20, gold: 15, eco: 18, log: "Cleaned solar lamps on Penang 2nd Bridge (+20 Shield, +15G, +18% Eco-Health)!" },
      b: { label: "🦗 Mantis Wind Check (+25 Harmony, +20 HP)", rage: 25, hp: 20, eco: 20, log: "Guided cyclists safely across Penang 2nd Bridge (+25 Harmony, +20 HP)!" }
    },
    tzu_chi_edu_centre: {
      prompt: "Young scribes at Penang Buddhist Tzu-Chi Education Centre want to code a Zero-Waste Pledge!",
      a: { label: "💻 Co-Code Eco-Pledge (+30 Harmony, +15G)", rage: 30, gold: 15, eco: 22, log: "Co-coded a Zero-Waste Pledge at Tzu-Chi Education Centre (+30 Harmony, +15G)!" },
      b: { label: "🥟 Share Veggie Bento (+30 HP, +15 Shield)", hp: 30, shield: 15, eco: 18, log: "Shared plant-based bento at Tzu-Chi Education Centre (+30 HP, +15 Shield)!" }
    },
    tzu_chi_sri_nibong: {
      prompt: "Neighbors at Tzu Chi Taman Sri Nibong EPEC bring stacks of cardboard and glass jars!",
      a: { label: "📦 Sort 5-Bin Station (+25G, +20 Shield)", gold: 25, shield: 20, eco: 20, log: "Sorted 5-bin recyclables at Taman Sri Nibong EPEC (+25G, +20 Shield)!" },
      b: { label: "🍵 Serve Jing Si Tea (+25 HP, +25 Harmony)", hp: 25, rage: 25, eco: 22, log: "Served warm herbal tea to Sri Nibong volunteers (+25 HP, +25 Harmony)!" }
    },
    tzu_chi_lumba_kuda: {
      prompt: "Volunteers at Tzu Chi Lumba Kuda EPEC invite Hero Kai to lead a 4-Bin Eco Workshop!",
      a: { label: "🛡️ Fortify Eco-Shield (+30 Shield)", shield: 30, eco: 22, log: "Led Tzu Chi 4-Bin Eco Workshop (+30 Shield, +22% Eco-Health)!" },
      b: { label: "🪷 Jing Si Harmony (+35 Harmony, +20 HP)", rage: 35, hp: 20, eco: 20, log: "Shared Jing Si kindness aphorism (+35 Harmony, +20 HP, +20% Eco-Health)!" }
    },
    george_town_heritage: {
      prompt: "A heritage shophouse auntie in George Town shares warm vegetarian tea with passing eco-guards!",
      a: { label: "🍵 Sip Herbal Tea (+35 HP, +10 Shield)", hp: 35, shield: 10, eco: 15, log: "Rested at George Town Heritage tea stall (+35 HP, +10 Shield)!" },
      b: { label: "🎨 Restore Mural Wall (+35G, +20 Harmony)", gold: 35, rage: 20, eco: 20, log: "Helped restore a George Town eco-mural (+35G, +20 Harmony)!" }
    },
    penang_hill_habitat: {
      prompt: "Dusky leaf monkeys watch curiously as mist rolls across The Habitat rainforest canopy!",
      a: { label: "🌱 Plant Native Ferns (+25 Shield, +24% Eco)", shield: 25, eco: 24, log: "Planted native ferns along Penang Hill Canopy (+25 Shield, +24% Eco-Health)!" },
      b: { label: "🧘 Canopy Breath (+30 HP, +25 Harmony)", hp: 30, rage: 25, eco: 18, log: "Breathed cool Penang Hill mist (+30 HP, +25 Harmony)!" }
    },
    penang_botanic_gardens: {
      prompt: "Park rangers at Penang Botanic Gardens need help labeling rare medicinal herbs!",
      a: { label: "🪴 Tag 10 Herb Beds (+30G, +15 Shield)", gold: 30, shield: 15, eco: 20, log: "Labeled medicinal herbs at Penang Botanic Gardens (+30G, +15 Shield)!" },
      b: { label: "💧 Water Lotus Pond (+25 HP, +30 Harmony)", hp: 25, rage: 30, eco: 22, log: "Refreshed the Botanic Gardens lotus pond (+25 HP, +30 Harmony)!" }
    },
    chew_jetty_waterfront: {
      prompt: "Low tide exposes tangled fishing twine beneath the wooden planks of Chew Jetty!",
      a: { label: "✂️ Upcycle Twine (+25G, +20 Shield)", gold: 25, shield: 20, eco: 22, log: "Cleared fishing twine at Chew Jetty Waterfront (+25G, +20 Shield)!" },
      b: { label: "🏮 Hang Eco-Lanterns (+30 Harmony, +15 HP)", rage: 30, hp: 15, eco: 18, log: "Lit solar lanterns along Chew Jetty (+30 Harmony, +15 HP)!" }
    },
    penang_national_park: {
      prompt: "Baby green sea turtles hatch on Pantai Kerachut under the moonlight!",
      a: { label: "🔦 Shield Dark-Sky Path (+25 Shield, +25 Harmony)", shield: 25, rage: 25, eco: 25, log: "Guided baby turtles safely to sea (+25 Shield, +25 Harmony, +25% Eco-Health)!" },
      b: { label: "🌿 Clear Beach Driftwood (+30G, +20 HP)", gold: 30, hp: 20, eco: 22, log: "Cleared beach path at Penang National Park (+30G, +20 HP, +22% Eco-Health)!" }
    },
    kek_lok_si_pagoda: {
      prompt: "Monks and families at Kek Lok Si invite Hero Kai to ring the Compassion Bell!",
      a: { label: "🔔 Ring Compassion Bell (+35 Harmony, +20 Shield)", rage: 35, shield: 20, eco: 22, log: "Rang the Compassion Bell at Kek Lok Si (+35 Harmony, +20 Shield)!" },
      b: { label: "🥣 Vegetarian Noodle Feast (+40 HP)", hp: 40, eco: 18, log: "Enjoyed warm vegetarian noodles at Kek Lok Si (+40 HP)!" }
    },
    batu_ferringhi_sunset: {
      prompt: "Golden sunset crowds at Batu Ferringhi join a 10-minute beach sweep!",
      a: { label: "🏖️ Lead Beach Sweep (+30G, +20 Shield)", gold: 30, shield: 20, eco: 24, log: "Led a sunset sweep at Batu Ferringhi (+30G, +20 Shield, +24% Eco-Health)!" },
      b: { label: "🥥 Sip Fresh Coconut (+30 HP, +20 Harmony)", hp: 30, rage: 20, eco: 18, log: "Shared fresh coconuts at Batu Ferringhi (+30 HP, +20 Harmony)!" }
    },
    tropical_spice_garden: {
      prompt: "Aromatic lemongrass and torch ginger bloom along the terraced Tropical Spice Garden!",
      a: { label: "🍵 Brew Lemongrass Tea (+35 HP, +15 Harmony)", hp: 35, rage: 15, eco: 20, log: "Brewed fresh lemongrass tea at Tropical Spice Garden (+35 HP, +15 Harmony)!" },
      b: { label: "🧺 Harvest Compost Mulch (+25G, +20 Shield)", gold: 25, shield: 20, eco: 22, log: "Spread organic mulch at Tropical Spice Garden (+25G, +20 Shield)!" }
    },
    entopia_butterfly_farm: {
      prompt: "Hundreds of Rajah Brooke's Birdwings flutter around Baby Mantis in the glass sanctuary!",
      a: { label: "🌸 Refill Nectar Feeders (+30 Harmony, +20 HP)", rage: 30, hp: 20, eco: 22, log: "Refilled nectar feeders at Entopia (+30 Harmony, +20 HP, +22% Eco-Health)!" },
      b: { label: "🛡️ Pollinator Shield (+30 Shield, +15G)", shield: 30, gold: 15, eco: 20, log: "Protected pollinator beds at Entopia (+30 Shield, +15G)!" }
    },
    esplanade_padang_kota: {
      prompt: "Families gather along Esplanade Padang Kota Lama for an evening Zero-Plastic Picnic!",
      a: { label: "🧺 Lend Reusable Tiffins (+30G, +20 Harmony)", gold: 30, rage: 20, eco: 22, log: "Shared reusable tiffins at Esplanade (+30G, +20 Harmony, +22% Eco-Health)!" },
      b: { label: "🛡️ Sea-Wall Guard (+25 Shield, +20 HP)", shield: 25, hp: 20, eco: 20, log: "Restored the Esplanade seafront promenade (+25 Shield, +20 HP)!" }
    },
    default: {
      prompt: "Local Penang students join Hero Kai's eco-patrol with reusable tiffin carriers!",
      a: { label: "🥟 Share Veggie Bao (+25 HP, +15 Shield)", hp: 25, shield: 15, eco: 18, log: "Shared plant-based meal with Penang students (+25 HP, +15 Shield)!" },
      b: { label: "♻️ Sort Recyclables (+25G, +25 Harmony)", gold: 25, rage: 25, eco: 20, log: "Sorted recyclables together (+25G, +25 Harmony, +20% Eco-Health)!" }
    }
  },

  LANDMARK_EVENTS_ZH: {
  "penang_first_bridge": {
    "title": "檳城大橋",
    "prompt": "強勁海風將塑膠瓶吹過檳城大橋！",
    "aLabel": "♻️ 快速分類回收（+25 護盾）",
    "aLog": "完成檳城大橋環保分類（+25 護盾，+18% 生態健康）！",
    "bLabel": "🥟 分享熱騰騰素包（+25 體力，+20 金幣）",
    "bLog": "與大橋志工分享熱素包（+25 體力，+20 金幣）！"
  },
  "penang_second_bridge": {
    "title": "檳城第二大橋",
    "prompt": "檳城第二大橋的太陽能感應燈被海霧蒙住了！",
    "aLabel": "☀️ 擦亮太陽能板（+20 護盾，+15 金幣）",
    "aLog": "清潔了檳城第二大橋的太陽能燈（+20 護盾，+15 金幣，+18% 生態健康）！",
    "bLabel": "🦗 小螳螂導引海風（+25 和諧，+20 體力）",
    "bLog": "安全護送單車騎士通過二橋（+25 和諧，+20 體力）！"
  },
  "tzu_chi_edu_centre": {
    "title": "檳城慈濟教育中心",
    "prompt": "慈濟教育中心的小學員想一起寫出「零廢棄公約」程式！",
    "aLabel": "💻 共同編寫環保公約（+30 和諧，+15 金幣）",
    "aLog": "在慈濟教育中心共寫零廢棄公約（+30 和諧，+15 金幣）！",
    "bLabel": "🥟 分享蔬食便當（+30 體力，+15 護盾）",
    "bLog": "在慈濟教育中心分享蔬食便當（+30 體力，+15 護盾）！"
  },
  "tzu_chi_sri_nibong": {
    "title": "慈濟雙溪里蒙環保站",
    "prompt": "雙溪里蒙社區鄰居帶來一疊疊紙箱與玻璃瓶！",
    "aLabel": "📦 五色回收分類（+25 金幣，+20 護盾）",
    "aLog": "完成雙溪里蒙環保站五色分類（+25 金幣，+20 護盾）！",
    "bLabel": "🍵 奉上靜思好茶（+25 體力，+25 和諧）",
    "bLog": "為雙溪里蒙志工奉上溫熱靜思茶（+25 體力，+25 和諧）！"
  },
  "tzu_chi_lumba_kuda": {
    "title": "慈濟峇都眼東環保教育站",
    "prompt": "慈濟峇都眼東環保站志工邀請凱英雄帶領四色分類工作坊！",
    "aLabel": "🛡️ 強化環保護盾（+30 護盾）",
    "aLog": "帶領慈濟四色環保工作坊（+30 護盾，+22% 生態健康）！",
    "bLabel": "🪷 靜思語和諧分享（+35 和諧，+20 體力）",
    "bLog": "分享靜思善念好話（+35 和諧，+20 體力，+20% 生態健康）！"
  },
  "george_town_heritage": {
    "title": "喬治市古蹟步道",
    "prompt": "喬治市老屋阿姨端出溫熱養生茶，招待路過的環保小尖兵！",
    "aLabel": "🍵 品嚐養生花茶（+35 體力，+10 護盾）",
    "aLog": "在喬治市古蹟茶攤休憩補充元氣（+35 體力，+10 護盾）！",
    "bLabel": "🎨 修復環保壁畫（+35 金幣，+20 和諧）",
    "bLog": "協助修復喬治市環保主題壁畫（+35 金幣，+20 和諧）！"
  },
  "penang_hill_habitat": {
    "title": "升旗山生態園區",
    "prompt": "山嵐飄過升旗山雨林樹冠，可愛的鬱葉猴好奇地張望著！",
    "aLabel": "🌱 種植原生蕨類（+25 護盾，+24% 生態）",
    "aLog": "在升旗山樹冠步道種下原生蕨類（+25 護盾，+24% 生態健康）！",
    "bLabel": "🧘 森林靜心深呼吸（+30 體力，+25 和諧）",
    "bLog": "呼吸升旗山清涼山嵐（+30 體力，+25 和諧）！"
  },
  "penang_botanic_gardens": {
    "title": "檳城植物園",
    "prompt": "檳城植物園的園丁需要幫忙為珍稀草藥區掛上名牌！",
    "aLabel": "🪴 標示十處草藥圃（+30 金幣，+15 護盾）",
    "aLog": "完成檳城植物園草藥標示（+30 金幣，+15 護盾）！",
    "bLabel": "💧 澆灌蓮花池（+25 體力，+30 和諧）",
    "bLog": "為植物園蓮花池注入清泉（+25 體力，+30 和諧）！"
  },
  "chew_jetty_waterfront": {
    "title": "姓周橋海濱",
    "prompt": "退潮時，姓周橋木棧道下露出了纏繞的廢棄漁線！",
    "aLabel": "✂️ 清理並再生漁線（+25 金幣，+20 護盾）",
    "aLog": "清理了姓周橋海濱的纏繞漁線（+25 金幣，+20 護盾）！",
    "bLabel": "🏮 掛上太陽能燈籠（+30 和諧，+15 體力）",
    "bLog": "點亮姓周橋太陽能環保燈籠（+30 和諧，+15 體力）！"
  },
  "penang_national_park": {
    "title": "檳城國家公園海龜灘",
    "prompt": "月光下，小綠蠵龜正在格拉朱海灘破殼而出！",
    "aLabel": "🔦 守護無光害通道（+25 護盾，+25 和諧）",
    "aLog": "平安護送小海龜回到大海（+25 護盾，+25 和諧，+25% 生態健康）！",
    "bLabel": "🌿 清理海灘漂流木（+30 金幣，+20 體力）",
    "bLog": "清理檳城國家公園沙灘通道（+30 金幣，+20 體力，+22% 生態健康）！"
  },
  "kek_lok_si_pagoda": {
    "title": "極樂寺寶塔與蓮池",
    "prompt": "極樂寺的法師與家庭邀請凱英雄一同敲響慈悲和平鐘！",
    "aLabel": "🔔 敲響慈悲鐘（+35 和諧，+20 護盾）",
    "aLog": "在極樂寺敲響慈悲和平鐘（+35 和諧，+20 護盾）！",
    "bLabel": "🥣 享用溫熱素麵（+40 體力）",
    "bLog": "在極樂寺享用暖心素食湯麵（+40 體力）！"
  },
  "batu_ferringhi_sunset": {
    "title": "峇都丁宜夕陽海灘",
    "prompt": "峇都丁宜金色夕陽下的遊客一起加入十分鐘淨灘行動！",
    "aLabel": "🏖️ 帶領夕陽淨灘（+30 金幣，+20 護盾）",
    "aLog": "帶領峇都丁宜夕陽淨灘行動（+30 金幣，+20 護盾，+24% 生態健康）！",
    "bLabel": "🥥 共享新鮮椰子水（+30 體力，+20 和諧）",
    "bLog": "在峇都丁宜分享清甜椰子水（+30 體力，+20 和諧）！"
  },
  "tropical_spice_garden": {
    "title": "熱帶香料園",
    "prompt": "熱帶香料園梯田間綻放著清香的香茅與火炬薑！",
    "aLabel": "🍵 沖泡香茅草本茶（+35 體力，+15 和諧）",
    "aLog": "在熱帶香料園沖泡新鮮香茅茶（+35 體力，+15 和諧）！",
    "bLabel": "🧺 鋪設有機堆肥（+25 金幣，+20 護盾）",
    "bLog": "為熱帶香料園鋪設天然有機堆肥（+25 金幣，+20 護盾）！"
  },
  "entopia_butterfly_farm": {
    "title": "蟲鳴大地蝴蝶公園",
    "prompt": "玻璃生態館裡，上百隻國王蝴蝶在小螳螂身旁翩翩起舞！",
    "aLabel": "🌸 補充花蜜餵食器（+30 和諧，+20 體力）",
    "aLog": "為蟲鳴大地補充天然花蜜（+30 和諧，+20 體力，+22% 生態健康）！",
    "bLabel": "🛡️ 守護授粉花圃（+30 護盾，+15 金幣）",
    "bLog": "守護蟲鳴大地授粉花圃（+30 護盾，+15 金幣）！"
  },
  "esplanade_padang_kota": {
    "title": "舊關仔角海濱草場",
    "prompt": "許多家庭在舊關仔角海濱舉辦無塑野餐音樂會！",
    "aLabel": "🧺 出借環保鐵飯盒（+30 金幣，+20 和諧）",
    "aLog": "在舊關仔角分享循環環保餐盒（+30 金幣，+20 和諧，+22% 生態健康）！",
    "bLabel": "🛡️ 巡護海堤步道（+25 護盾，+20 體力）",
    "bLog": "守護舊關仔角海濱步道整潔（+25 護盾，+20 體力）！"
  },
  "default": {
    "title": "檳城環保地標",
    "prompt": "檳城在地學生提著環保鐵飯盒，加入凱英雄的守護行列！",
    "aLabel": "🥟 分享蔬食素包（+25 體力，+15 護盾）",
    "aLog": "與檳城學生分享蔬食餐點（+25 體力，+15 護盾）！",
    "bLabel": "♻️ 合作分類回收（+25 金幣，+25 和諧）",
    "bLog": "一起完成資源分類回收（+25 金幣，+25 和諧，+20% 生態健康）！"
  }
},

  SKIES: {
    day: { label: "Sunlit Day", tint: "rgba(255, 248, 220, 0.05)" },
    dusk: { label: "Golden Dusk", tint: "rgba(249, 115, 22, 0.22)" },
    night: { label: "Starlit Night", tint: "rgba(15, 23, 66, 0.44)" }
  },

  WEATHERS: {
    none: { label: "Clear", color: "transparent", count: 0 },
    dandelion: { label: "Golden Dandelions", color: "#fde68a", count: 28 },
    fireflies: { label: "Cyan Fireflies", color: "#67e8f9", count: 32 },
    sakura: { label: "Lotus Petals", color: "#f9a8d4", count: 28 },
    snow: { label: "Crystal Frost", color: "#e0f2fe", count: 38 },
    embers: { label: "Solar Sparkles", color: "#fb923c", count: 30 }
  },

  WEAPONS: {
    bamboo_tongs: { label: "Bamboo Litter Tongs", icon: "🥢", atkBonus: 6, sheet: "kai_sword", action: "sword", callout: "vfx_pow" },
    watering_can: { label: "Purifying Watering Can", icon: "🚿", atkBonus: 10, sheet: "kai_hammer", action: "hammer", callout: "vfx_boom" },
    eco_gloves: { label: "Eco-Sort Recycling Gloves", icon: "🧤", atkBonus: 8, sheet: "kai_gloves", action: "gloves", callout: "vfx_crit" },
    ribbon_cutter: { label: "Upcycle Ribbon Cutter", icon: "✂️", atkBonus: 7, sheet: "kai_ribbon", action: "ribbon", callout: "vfx_pow" },
    // Backward-compatible aliases
    iron_sword: { label: "Bamboo Litter Tongs", icon: "🥢", atkBonus: 6, sheet: "kai_sword", action: "sword", callout: "vfx_pow" },
    forge_hammer: { label: "Purifying Watering Can", icon: "🚿", atkBonus: 10, sheet: "kai_hammer", action: "hammer", callout: "vfx_boom" },
    twin_blades: { label: "Eco-Sort Recycling Gloves", icon: "🧤", atkBonus: 8, sheet: "kai_gloves", action: "gloves", callout: "vfx_crit" },
    flying_dagger: { label: "Upcycle Ribbon Cutter", icon: "✂️", atkBonus: 7, sheet: "kai_ribbon", action: "ribbon", callout: "vfx_pow" }
  },

  ARMORS: {
    leaf_apron: { label: "Cotton Leaf Eco-Apron", icon: "🌿", sheet: "armor_4tier", tier: 1, hpBonus: 15, aura: "#34d399" },
    chef_apron: { label: "Sage Linen Chef Apron", icon: "🥋", sheet: "armor_4tier", tier: 2, hpBonus: 25, aura: "#10b981" },
    volunteer_vest: { label: "Emerald Volunteer Vest", icon: "🦺", sheet: "armor_4tier", tier: 3, hpBonus: 55, aura: "#38bdf8" },
    lotus_apron: { label: "Golden Lotus Master Apron", icon: "🪷", sheet: "armor_4tier", tier: 4, hpBonus: 90, aura: "#f472b6" },
    // Backward-compatible aliases
    novice_hoodie: { label: "Cotton Leaf Eco-Apron", icon: "🌿", sheet: "armor_4tier", tier: 1, hpBonus: 15, aura: "#34d399" },
    moss_cloak: { label: "Sage Linen Chef Apron", icon: "🥋", sheet: "armor_4tier", tier: 2, hpBonus: 25, aura: "#10b981" },
    steel_plate: { label: "Emerald Volunteer Vest", icon: "🦺", sheet: "armor_4tier", tier: 3, hpBonus: 55, aura: "#38bdf8" },
    lotus_cape: { label: "Golden Lotus Master Apron", icon: "🪷", sheet: "armor_4tier", tier: 4, hpBonus: 90, aura: "#f472b6" }
  },

  SHIELDS: {
    eco_shield: { label: "Eco-Preparedness Shield", icon: "🛡️", shieldBonus: 20, color: "#34d399" },
    rain_barrier: { label: "Rainwater Barrier Shield", icon: "💧", shieldBonus: 35, color: "#38bdf8" },
    solar_aegis: { label: "Solar Microgrid Aegis", icon: "☀️", shieldBonus: 55, color: "#fbbf24" },
    // Backward-compatible aliases
    wooden_buckler: { label: "Eco-Preparedness Shield", icon: "🛡️", shieldBonus: 20, color: "#34d399" },
    iron_heater: { label: "Rainwater Barrier Shield", icon: "💧", shieldBonus: 35, color: "#38bdf8" },
    sun_aegis: { label: "Solar Microgrid Aegis", icon: "☀️", shieldBonus: 55, color: "#fbbf24" }
  },

  PROPS: {
    recycling_station: { label: "4-Bin Recycling Station", icon: "♻️", sheet: "prop_campfire", reward: { gold: 20, eco: 15, text: "♻️ Sorted 4-Bin Station (+20G, +15% Eco)!" } },
    mindful_bell: { label: "Mindful Bell & Lotus Cushion", icon: "🔔", sheet: "prop_bell", reward: { rage: 20, cleanse: true, text: "🔔 Mindful Bell Cleansed (+20 Harmony)!" } },
    lotus_shrine: { label: "Compassionate Lotus Shrine", icon: "🪷", sheet: "vfx_lotus", reward: { hp: 25, shield: 20, text: "🪷 Lotus Blessing (+25 HP, +20 Shield)!" } },
    community_tea: { label: "Community Tea & Bento Stand", icon: "🍵", sheet: "prop_tea_stall", reward: { hp: 30, rage: 10, text: "🍵 Warm Herbal Tea (+30 HP, +10 Harmony)!" } },
    solar_bench: { label: "Solar Park Charging Bench", icon: "☀️", sheet: "prop_solar_bench", reward: { shield: 25, rage: 15, text: "☀️ Solar Charge (+25 Shield, +15 Harmony)!" } },
    // Backward-compatible aliases
    campfire: { label: "4-Bin Recycling Station", icon: "♻️", sheet: "prop_campfire", reward: { gold: 20, eco: 15, text: "♻️ Sorted 4-Bin Station (+20G, +15% Eco)!" } },
    wishing_well: { label: "Mindful Bell & Lotus Cushion", icon: "🔔", sheet: "prop_bell", reward: { rage: 20, cleanse: true, text: "🔔 Mindful Bell Cleansed (+20 Harmony)!" } },
    loom: { label: "Community Tea & Bento Stand", icon: "🍵", sheet: "prop_tea_stall", reward: { hp: 30, rage: 10, text: "🍵 Warm Herbal Tea (+30 HP, +10 Harmony)!" } },
    anvil: { label: "Solar Park Charging Bench", icon: "☀️", sheet: "prop_solar_bench", reward: { shield: 25, rage: 15, text: "☀️ Solar Charge (+25 Shield, +15 Harmony)!" } }
  },

  PICKUPS: {
    veggie_bento: { label: "Plant-Based Bento & Tea Tray", gold: 15, hp: 10, icon: "🍱", sheet: "pickup_crate" },
    solar_orb: { label: "Solar Clean-Energy Orb", gold: 10, hp: 20, icon: "☀️", sheet: "vfx_sunbeam" },
    eco_sprout: { label: "Golden Seed Sprout", gold: 20, hp: 15, icon: "🌱", sheet: "vfx_sprout" },
    // Backward-compatible aliases
    crate: { label: "Plant-Based Bento & Tea Tray", gold: 15, hp: 10, icon: "🍱", sheet: "pickup_crate" },
    energy_orb: { label: "Solar Clean-Energy Orb", gold: 10, hp: 20, icon: "☀️", sheet: "vfx_sunbeam" },
    bounce_spring: { label: "Golden Seed Sprout", gold: 20, hp: 15, icon: "🌱", sheet: "vfx_sprout" }
  },

  VEG_FOODS: {
    bao: { label: "Steamed Vegetable Bao", icon: "🥟", hp: 35, rage: 0, cleanse: false, desc: "100% plant-based bamboo steamer bao: restores +35 HP!" },
    nasi_lemak: { label: "Plant-Based Nasi Lemak", icon: "🍛", hp: 40, rage: 10, cleanse: false, desc: "Fragrant coconut rice & sambal: +40 HP and +10 Harmony!" },
    orange_tea: { label: "Salt-Steamed Orange (盐蒸橙子) & Ginseng Tea", icon: "🍊", hp: 15, rage: 50, cleanse: true, desc: "Cleanses status ailments and grants +50 Harmony!" },
    lotus_soup: { label: "Compassionate Lotus Soup", icon: "🪷", hp: 30, rage: 25, cleanse: true, desc: "Purifies debuffs, +30 HP, and +25 Harmony!" }
  },

  JING_SI_APHORISMS: [
    "Speak kind words, think good thoughts, and do good deeds.",
    "True strength is gentle, steady, and compassionate.",
    "Mistakes are stepping stones toward wisdom — debug with a calm heart.",
    "A single spark of kindness can illuminate a whole village."
  ],

  ENEMIES: {
    plastic_blob: { label: "Plastic Bottle Blob", hp: 220, atk: 14, status: "silence", sheet: "enemy_minions", isBoss: false, ecoShields: 1, weakness: "bamboo_tongs" },
    ghost_kraken: { label: "Ghost-Net Kraken", hp: 260, atk: 16, status: "poison", sheet: "enemy_kraken", isBoss: false, ecoShields: 1, weakness: "ribbon_cutter" },
    ewaste_golem: { label: "Rusty E-Waste Golem", hp: 320, atk: 19, status: "burn", sheet: "enemy_golem", isBoss: false, ecoShields: 2, weakness: "eco_gloves" },
    smog_gremlin: { label: "Smog Puff Gremlin", hp: 280, atk: 17, status: "bleed", sheet: "enemy_smog", isBoss: false, ecoShields: 1, weakness: "watering_can" },
    // Backward-compatible aliases
    glitch_slime: { label: "Plastic Bottle Blob", hp: 220, atk: 14, status: "silence", sheet: "enemy_minions", isBoss: false },
    tangled_spider: { label: "Ghost-Net Kraken", hp: 260, atk: 16, status: "poison", sheet: "enemy_kraken", isBoss: false },
    scrap_golem: { label: "Rusty E-Waste Golem", hp: 320, atk: 19, status: "burn", sheet: "enemy_golem", isBoss: false },
    mist_wolf: { label: "Smog Puff Gremlin", hp: 280, atk: 17, status: "bleed", sheet: "enemy_smog", isBoss: false },
    frost_bat: { label: "Styrofoam Box Slime", hp: 240, atk: 15, status: "freeze", sheet: "enemy_minions", isBoss: false },
    mirage_clone: { label: "Fast-Fashion Rag Phantom", hp: 290, atk: 18, status: "confuse", sheet: "enemy_smog", isBoss: false },
    bug_king: { label: "Mega Landfill Titan (Day-60 Eco-Boss)", hp: 650, atk: 26, status: "confuse", sheet: "boss_bug_king", isBoss: true, ecoShields: 3, weakness: "watering_can" }
  },

  STATUSES: {
    burn: { label: "Impatience Puff", color: "#fb923c", icon: "💨", dot: 10, vfxSheet: "status_burn", kaiCamSheet: "kaicam_bleed", desc: "Impatience puff cloud above head: 10 DMG/turn." },
    freeze: { label: "Worry Raincloud", color: "#38bdf8", icon: "🌧️", dot: 5, vfxSheet: "status_freeze", kaiCamSheet: "kaicam_poison", desc: "Worry raincloud chills Hero Kai and slows speed." },
    silence: { label: "Sleepy Fatigue (# Mute)", color: "#94a3b8", icon: "🌙", dot: 0, vfxSheet: "status_silence", kaiCamSheet: "kaicam_confuse", desc: "Sleepy moon blocks magic until cleansed!" },
    bleed: { label: "Itchy Mosquito Bite", color: "#fb7185", icon: "🩹", dot: 7, vfxSheet: "status_itchy", kaiCamSheet: "kaicam_bleed", desc: "Mosquito bite itch: 7 DMG/turn until cleansed." },
    poison: { label: "Tummy Ache Sweat", color: "#4ade80", icon: "🧪", dot: 8, vfxSheet: "status_freeze", kaiCamSheet: "kaicam_poison", desc: "Drains 8 HP per turn — drink warm ginger tea or cleanse()!" },
    confuse: { label: "Dizzy Queasy Cloud", color: "#c084fc", icon: "💫", dot: 6, vfxSheet: "status_silence", kaiCamSheet: "kaicam_confuse", desc: "Dizzy spiral stars! Cleanse with mindful breath." }
  },

  MAGIC_SCHOOLS: {
    water: { label: "Clean Water Filter Splash", color: "#00B4D8", dmgMult: 1.4, sheet: "kai_mag_starlight", heroAction: "magic_starlight", vfx: "vfx_sunbeam" },
    fire: { label: "Solar Lantern Flash", color: "#FF4500", dmgMult: 1.7, sheet: "kai_mag_fire", heroAction: "magic_fire", vfx: "vfx_sunbeam" },
    ice: { label: "Cool Breeze Mist", color: "#48CAE4", dmgMult: 1.5, sheet: "kai_mag_starlight", heroAction: "magic_starlight", vfx: "status_cleanse" },
    lightning: { label: "Solar Spark Chain", color: "#FEE440", dmgMult: 1.8, sheet: "kai_mag_fire", heroAction: "magic_fire", vfx: "vfx_sunbeam" },
    wind: { label: "Fresh Canopy Gale", color: "#52B788", dmgMult: 1.45, sheet: "kai_mag_starlight", heroAction: "magic_starlight", vfx: "vfx_sprout" },
    nature: { label: "Emerald Sprout Bloom", color: "#2D6A4F", dmgMult: 1.4, sheet: "kai_mag_starlight", heroAction: "magic_starlight", vfx: "vfx_sprout" },
    starlight: { label: "Clean Water Filter Splash", color: "#7209B7", dmgMult: 1.9, sheet: "kai_mag_starlight", heroAction: "magic_starlight", vfx: "vfx_sunbeam" },
    earth: { label: "Compost Terra Pulse", color: "#C28840", dmgMult: 1.6, sheet: "kai_mag_fire", heroAction: "magic_fire", vfx: "vfx_sprout" },
    lotus: { label: "Jing Si Lotus Radiance", color: "#F472B6", dmgMult: 1.3, heal: 25, sheet: "vfx_lotus", heroAction: "magic_starlight", vfx: "vfx_lotus" },
    chrono: { label: "Mindful Breath Loop", color: "#2DD4BF", dmgMult: 1.65, sheet: "kai_mag_starlight", heroAction: "magic_starlight", vfx: "status_cleanse" },
    shadow: { label: "Wildlife Rescue Net Sweep", color: "#64748B", dmgMult: 1.35, mutes: true, sheet: "kai_mag_hash_mute", heroAction: "magic_mute", vfx: "vfx_pow" },
    ouroboros: { label: "Three Loves Harmony Wave (100% Harmony)", color: "#D4AF37", dmgMult: 3.2, ultimate: true, sheet: "kai_mag_ouroboros", heroAction: "magic_ouroboros", vfx: "vfx_boom" }
  },

  SKILLS_DB: {
    dagger: { label: "Eco-Sort Star Snap", rarity: "Rare", icon: "♻️", atkBonus: 6, desc: "Launches extra eco-sort stars every turn (+6 ATK)." },
    lightning: { label: "Solar Spark Clean Flash", rarity: "Epic", icon: "⚡", atkBonus: 8, desc: "Zaps pollution with clean solar energy (+8 ATK)." },
    lotus: { label: "Lotus Sanctuary Barrier", rarity: "Epic", icon: "🪷", shieldBonus: 25, desc: "Grants +25 Shield and cleanses debuffs." },
    fire: { label: "Kindness Boost Sunbeam", rarity: "Rare", icon: "☀️", atkBonus: 7, desc: "Warms the stage with +7 bonus solar ATK." },
    parry_master: { label: "Pure Harmony Zen Ripple", rarity: "Legendary", icon: "🛡️", shieldBonus: 35, desc: "Boosts Parry counter damage and +35 Shield." },
    starlight: { label: "Earth Heal Globe Pulse", rarity: "Legendary", icon: "🌍", atkBonus: 12, desc: "Rains purifying light across Penang (+12 ATK)." }
  },

  COMPANIONS: {
    string: { name: "String", color: "#D89B4C", role: "Golden-Tan Terrier · Recycling Fetch", atkBonus: 14, sheet: "pet_string" },
    baby_mantis: { name: "Baby Mantis", color: "#2ECC71", role: "Eco-Helper · Seed Planter", atkBonus: 16, sheet: "pet_mantis" }
  },

  MOUNTS: {
    golden_capy: { label: "Hot-Spring Capybara Mount", icon: "🦫", hpBonus: 55, speedBonus: 0.25, sheet: "kai_mounts", riderIncluded: true },
    sea_turtle: { label: "Rescued Sea Turtle Guide", icon: "🐢", hpBonus: 40, speedBonus: 0.2, sheet: "mount_turtle", riderIncluded: false },
    songbird_scout: { label: "Songbird Eco-Scout", icon: "🐦", hpBonus: 30, speedBonus: 0.35, sheet: "mount_bird", riderIncluded: false },
    // Backward-compatible aliases
    crystal_turtle: { label: "Rescued Sea Turtle Guide", icon: "🐢", hpBonus: 40, speedBonus: 0.2, sheet: "mount_turtle", riderIncluded: false },
    cloud_ram: { label: "Songbird Eco-Scout", icon: "🐦", hpBonus: 30, speedBonus: 0.35, sheet: "mount_bird", riderIncluded: false }
  },

  MASTERY_CONCEPTS: [
    { phase: 1, concept: "print() & Penang 21:9 World Setup", spell: "Spell 1" },
    { phase: 2, concept: "Variables, Object Methods & 60-Day Penang Loop", spell: "Spells 5–6" },
    { phase: 3, concept: "Integers, Floats & Arithmetic Formulas", spell: "Spells 7–8" },
    { phase: 4, concept: "Eco-Armory Strings & Immutable Tuples ()", spell: "Spells 2–3" },
    { phase: 5, concept: "Player Choices, Props & Eco-Cleanup Events", spell: "Spell 4" },
    { phase: 6, concept: "Comparisons & 5-Hit Auto-Battle State Machine", spell: "Spell 9" },
    { phase: 7, concept: "if / == Conditionals, Parry & Status VFX", spell: "Spells 10–11" },
    { phase: 8, concept: "Boolean Logic (and/not) & # Comment Mute", spell: "Spell 11" },
    { phase: 9, concept: "Python Lists [] & 3-Card Clockwise Flip Draft", spell: "Spell 5A" },
    { phase: 10, concept: "Bounded for Loops, Companions & Mounts", spell: "for / range" },
    { phase: 11, concept: "while Loops, break & Python Functions def", spell: "def / while" },
    { phase: 12, concept: "Full Game Balancing, Passport & Publishing", spell: "Master Coder" }
  ],

  DAY_FLAVOR_EVENTS: [
    "Kai crosses the sea breeze on Penang 1st Bridge with his bamboo tongs ready.",
    "A warm breeze carries the scent of plant-based nasi lemak and herbal tea.",
    "Kai sorts clean recyclables beside the Tzu Chi eco-station!",
    "Starlight shimmers overhead as Penang's parks bloom brighter.",
    "A roadside signpost whispers a Jing Si proverb: 'Speak kind words, think good thoughts.'",
    "Kai checks his scroll satchel — every variable is neatly labeled!"
  ]
};
