(function () {
  "use strict";

  const FRAME_MS = [55, 55, 55, 55, 42, 60, 60, 42, 65, 65, 65, 65, 75, 75, 75, 75];
  const TOTAL_CYCLE = FRAME_MS.reduce((a, b) => a + b, 0);

  function getSakugaFrame(elapsedMs, speed) {
    const scaled = (elapsedMs * (speed || 1)) % TOTAL_CYCLE;
    let acc = 0;
    for (let i = 0; i < FRAME_MS.length; i++) {
      acc += FRAME_MS[i];
      if (scaled < acc) return i;
    }
    return 0;
  }

  function drawSheet4x4(ctx, img, frameIdx, pivotX, pivotY, width, height) {
    if (!img || !img.complete || img.naturalWidth === 0) return;
    const cellW = img.naturalWidth / 4;
    const cellH = img.naturalHeight / 4;
    const col = frameIdx % 4;
    const row = Math.floor(frameIdx / 4);
    const dx = Math.round(pivotX - width * 0.5);
    const dy = Math.round(pivotY - height);
    ctx.drawImage(img, col * cellW, row * cellH, cellW, cellH, dx, dy, width, height);
  }

  const LANDMARKS = [
    {
      id: "penang_first_bridge",
      img: "assets/biomes/biome_penang_first_bridge.webp",
      en: {
        title: "Penang 1st Bridge",
        prompt: "Strong sea gusts blow plastic bottles across Penang 1st Bridge!",
        bonus: "Sea Breeze: +15% Eco-Cleanse ATK on the Bridge",
        optA: "Rapid Bin Sort (+25 Shield)",
        logA: "Sorted bridge recyclables (+25 Shield, +18% Eco-Health)!",
        optB: "Share Veggie Bao (+25 HP, +20G)",
        logB: "Shared warm vegetable bao with bridge volunteers (+25 HP, +20G)!"
      },
      zh: {
        title: "檳城大橋",
        prompt: "強勁海風將塑膠瓶吹過檳城大橋！",
        bonus: "海風助力：大橋上環保淨化攻擊 +15%",
        optA: "快速分類回收（+25 護盾）",
        logA: "完成檳城大橋環保分類（+25 護盾，+18% 生態健康）！",
        optB: "分享熱騰騰素包（+25 體力，+20 金幣）",
        logB: "與大橋志工分享熱素包（+25 體力，+20 金幣）！"
      }
    },
    {
      id: "penang_second_bridge",
      img: "assets/biomes/biome_penang_second_bridge.webp",
      en: {
        title: "Penang 2nd Bridge (Sultan Abdul Halim)",
        prompt: "A solar sensor lamp along Penang 2nd Bridge flickers under sea-salt mist!",
        bonus: "Solar Span: +10 Harmony each turn",
        optA: "Wipe Solar Panel (+20 Shield, +15G)",
        logA: "Cleaned solar lamps on Penang 2nd Bridge (+20 Shield, +15G, +18% Eco-Health)!",
        optB: "Mantis Wind Check (+25 Harmony, +20 HP)",
        logB: "Guided cyclists safely across Penang 2nd Bridge (+25 Harmony, +20 HP)!"
      },
      zh: {
        title: "檳城第二大橋",
        prompt: "檳城第二大橋的太陽能感應燈被海霧蒙住了！",
        bonus: "太陽能跨海：每回合 +10 和諧值",
        optA: "擦亮太陽能板（+20 護盾，+15 金幣）",
        logA: "清潔了檳城第二大橋的太陽能燈（+20 護盾，+15 金幣，+18% 生態健康）！",
        optB: "小螳螂導引海風（+25 和諧，+20 體力）",
        logB: "安全護送單車騎士通過二橋（+25 和諧，+20 體力）！"
      }
    },
    {
      id: "tzu_chi_edu_centre",
      img: "assets/biomes/biome_tzu_chi_edu_centre.webp",
      en: {
        title: "Penang Buddhist Tzu-Chi Education Centre",
        prompt: "Young scribes at Penang Buddhist Tzu-Chi Education Centre want to code a Zero-Waste Pledge!",
        bonus: "Kindness Aura: +15 Shield on every turn",
        optA: "Co-Code Eco-Pledge (+30 Harmony, +15G)",
        logA: "Co-coded a Zero-Waste Pledge at Tzu-Chi Education Centre (+30 Harmony, +15G)!",
        optB: "Share Veggie Bento (+30 HP, +15 Shield)",
        logB: "Shared plant-based bento at Tzu-Chi Education Centre (+30 HP, +15 Shield)!"
      },
      zh: {
        title: "檳城慈濟教育中心",
        prompt: "慈濟教育中心的小學員想一起寫出「零廢棄公約」程式！",
        bonus: "善念光環：每回合 +15 護盾",
        optA: "共同編寫環保公約（+30 和諧，+15 金幣）",
        logA: "在慈濟教育中心共寫零廢棄公約（+30 和諧，+15 金幣）！",
        optB: "分享蔬食便當（+30 體力，+15 護盾）",
        logB: "在慈濟教育中心分享蔬食便當（+30 體力，+15 護盾）！"
      }
    },
    {
      id: "tzu_chi_sri_nibong",
      img: "assets/biomes/biome_tzu_chi_sri_nibong.webp",
      en: {
        title: "Tzu Chi EPEC Taman Sri Nibong",
        prompt: "Neighbors at Tzu Chi Taman Sri Nibong EPEC bring stacks of cardboard and glass jars!",
        bonus: "4-Bin Sort: +10 bonus Gold per eco-action",
        optA: "Sort 5-Bin Station (+25G, +20 Shield)",
        logA: "Sorted 5-bin recyclables at Taman Sri Nibong EPEC (+25G, +20 Shield)!",
        optB: "Serve Jing Si Tea (+25 HP, +25 Harmony)",
        logB: "Served warm herbal tea to Sri Nibong volunteers (+25 HP, +25 Harmony)!"
      },
      zh: {
        title: "慈濟雙溪里蒙環保站",
        prompt: "雙溪里蒙社區鄰居帶來一疊疊紙箱與玻璃瓶！",
        bonus: "四色分類：每次環保行動 +10 金幣",
        optA: "五色回收分類（+25 金幣，+20 護盾）",
        logA: "完成雙溪里蒙環保站五色分類（+25 金幣，+20 護盾）！",
        optB: "奉上靜思好茶（+25 體力，+25 和諧）",
        logB: "為雙溪里蒙志工奉上溫熱靜思茶（+25 體力，+25 和諧）！"
      }
    },
    {
      id: "tzu_chi_lumba_kuda",
      img: "assets/biomes/biome_tzu_chi_lumba_kuda.webp",
      en: {
        title: "Buddhist Tzu-Chi Lumba Kuda EPEC",
        prompt: "Volunteers at Tzu Chi Lumba Kuda EPEC invite Hero Kai to lead a 4-Bin Eco Workshop!",
        bonus: "EPEC Shield: +15 Shield per cleanse or turn",
        optA: "Fortify Eco-Shield (+30 Shield)",
        logA: "Led Tzu Chi 4-Bin Eco Workshop (+30 Shield, +22% Eco-Health)!",
        optB: "Jing Si Harmony (+35 Harmony, +20 HP)",
        logB: "Shared Jing Si kindness aphorism (+35 Harmony, +20 HP, +20% Eco-Health)!"
      },
      zh: {
        title: "慈濟峇都眼東環保教育站",
        prompt: "慈濟峇都眼東環保站志工邀請凱英雄帶領四色分類工作坊！",
        bonus: "環保站守護：每回合 +15 護盾",
        optA: "強化環保護盾（+30 護盾）",
        logA: "帶領慈濟四色環保工作坊（+30 護盾，+22% 生態健康）！",
        optB: "靜思語和諧分享（+35 和諧，+20 體力）",
        logB: "分享靜思善念好話（+35 和諧，+20 體力，+20% 生態健康）！"
      }
    },
    {
      id: "george_town_heritage",
      img: "assets/biomes/biome_george_town_heritage.webp",
      en: {
        title: "George Town Heritage Walk",
        prompt: "A heritage shophouse auntie in George Town shares warm vegetarian tea with passing eco-guards!",
        bonus: "Heritage Harmony: +12 Harmony from community cheers",
        optA: "Sip Herbal Tea (+35 HP, +10 Shield)",
        logA: "Rested at George Town Heritage tea stall (+35 HP, +10 Shield)!",
        optB: "Restore Mural Wall (+35G, +20 Harmony)",
        logB: "Helped restore a George Town eco-mural (+35G, +20 Harmony)!"
      },
      zh: {
        title: "喬治市古蹟步道",
        prompt: "喬治市老屋阿姨端出溫熱養生茶，招待路過的環保小尖兵！",
        bonus: "古蹟和諧：社區加油 +12 和諧值",
        optA: "品嚐養生花茶（+35 體力，+10 護盾）",
        logA: "在喬治市古蹟茶攤休憩補充元氣（+35 體力，+10 護盾）！",
        optB: "修復環保壁畫（+35 金幣，+20 和諧）",
        logB: "協助修復喬治市環保主題壁畫（+35 金幣，+20 和諧）！"
      }
    },
    {
      id: "penang_hill_habitat",
      img: "assets/biomes/biome_penang_hill_habitat.webp",
      en: {
        title: "Penang Hill & The Habitat Canopy",
        prompt: "Dusky leaf monkeys watch curiously as mist rolls across The Habitat rainforest canopy!",
        bonus: "Canopy Gale: +30% Eco-Skill Magic DMG",
        optA: "Plant Native Ferns (+25 Shield, +24% Eco)",
        logA: "Planted native ferns along Penang Hill Canopy (+25 Shield, +24% Eco-Health)!",
        optB: "Canopy Breath (+30 HP, +25 Harmony)",
        logB: "Breathed cool Penang Hill mist (+30 HP, +25 Harmony)!"
      },
      zh: {
        title: "升旗山生態園區",
        prompt: "山嵐飄過升旗山雨林樹冠，可愛的鬱葉猴好奇地張望著！",
        bonus: "樹冠清風：環保技能威力 +30%",
        optA: "種植原生蕨類（+25 護盾，+24% 生態）",
        logA: "在升旗山樹冠步道種下原生蕨類（+25 護盾，+24% 生態健康）！",
        optB: "森林靜心深呼吸（+30 體力，+25 和諧）",
        logB: "呼吸升旗山清涼山嵐（+30 體力，+25 和諧）！"
      }
    },
    {
      id: "penang_botanic_gardens",
      img: "assets/biomes/biome_penang_botanic_gardens.webp",
      en: {
        title: "Penang Botanic Gardens",
        prompt: "Park rangers at Penang Botanic Gardens need help labeling rare medicinal herbs!",
        bonus: "Botanic Bloom: +10 HP regeneration each turn",
        optA: "Tag 10 Herb Beds (+30G, +15 Shield)",
        logA: "Labeled medicinal herbs at Penang Botanic Gardens (+30G, +15 Shield)!",
        optB: "Water Lotus Pond (+25 HP, +30 Harmony)",
        logB: "Refreshed the Botanic Gardens lotus pond (+25 HP, +30 Harmony)!"
      },
      zh: {
        title: "檳城植物園",
        prompt: "檳城植物園的園丁需要幫忙為珍稀草藥區掛上名牌！",
        bonus: "植物綻放：每回合回復 +10 體力",
        optA: "標示十處草藥圃（+30 金幣，+15 護盾）",
        logA: "完成檳城植物園草藥標示（+30 金幣，+15 護盾）！",
        optB: "澆灌蓮花池（+25 體力，+30 和諧）",
        logB: "為植物園蓮花池注入清泉（+25 體力，+30 和諧）！"
      }
    },
    {
      id: "chew_jetty_waterfront",
      img: "assets/biomes/biome_chew_jetty_waterfront.webp",
      en: {
        title: "Chew Jetty Waterfront",
        prompt: "Low tide exposes tangled fishing twine beneath the wooden planks of Chew Jetty!",
        bonus: "Tide Guard: +12 Water Shield each turn",
        optA: "Upcycle Twine (+25G, +20 Shield)",
        logA: "Cleared fishing twine at Chew Jetty Waterfront (+25G, +20 Shield)!",
        optB: "Hang Eco-Lanterns (+30 Harmony, +15 HP)",
        logB: "Lit solar lanterns along Chew Jetty (+30 Harmony, +15 HP)!"
      },
      zh: {
        title: "姓周橋海濱",
        prompt: "退潮時，姓周橋木棧道下露出了纏繞的廢棄漁線！",
        bonus: "潮汐守護：每回合 +12 水護盾",
        optA: "清理並再生漁線（+25 金幣，+20 護盾）",
        logA: "清理了姓周橋海濱的纏繞漁線（+25 金幣，+20 護盾）！",
        optB: "掛上太陽能燈籠（+30 和諧，+15 體力）",
        logB: "點亮姓周橋太陽能環保燈籠（+30 和諧，+15 體力）！"
      }
    },
    {
      id: "penang_national_park",
      img: "assets/biomes/biome_penang_national_park.webp",
      en: {
        title: "Penang National Park & Turtle Beach",
        prompt: "Baby green sea turtles hatch on Pantai Kerachut under the moonlight!",
        bonus: "Turtle Rescue: +15 Gold & +10% Crit",
        optA: "Shield Dark-Sky Path (+25 Shield, +25 Harmony)",
        logA: "Guided baby turtles safely to sea (+25 Shield, +25 Harmony, +25% Eco-Health)!",
        optB: "Clear Beach Driftwood (+30G, +20 HP)",
        logB: "Cleared beach path at Penang National Park (+30G, +20 HP, +22% Eco-Health)!"
      },
      zh: {
        title: "檳城國家公園海龜灘",
        prompt: "月光下，小綠蠵龜正在格拉朱海灘破殼而出！",
        bonus: "海龜救援：+15 金幣與 +10% 會心率",
        optA: "守護無光害通道（+25 護盾，+25 和諧）",
        logA: "平安護送小海龜回到大海（+25 護盾，+25 和諧，+25% 生態健康）！",
        optB: "清理海灘漂流木（+30 金幣，+20 體力）",
        logB: "清理檳城國家公園沙灘通道（+30 金幣，+20 體力，+22% 生態健康）！"
      }
    },
    {
      id: "kek_lok_si_pagoda",
      img: "assets/biomes/biome_kek_lok_si_pagoda.webp",
      en: {
        title: "Kek Lok Si Pagoda & Lotus Gardens",
        prompt: "Monks and families at Kek Lok Si invite Hero Kai to ring the Compassion Bell!",
        bonus: "Lotus Blessing: +15 HP regeneration each turn",
        optA: "Ring Compassion Bell (+35 Harmony, +20 Shield)",
        logA: "Rang the Compassion Bell at Kek Lok Si (+35 Harmony, +20 Shield)!",
        optB: "Vegetarian Noodle Feast (+40 HP)",
        logB: "Enjoyed warm vegetarian noodles at Kek Lok Si (+40 HP)!"
      },
      zh: {
        title: "極樂寺寶塔與蓮池",
        prompt: "極樂寺的法師與家庭邀請凱英雄一同敲響慈悲和平鐘！",
        bonus: "蓮花祝福：每回合回復 +15 體力",
        optA: "敲響慈悲鐘（+35 和諧，+20 護盾）",
        logA: "在極樂寺敲響慈悲和平鐘（+35 和諧，+20 護盾）！",
        optB: "享用溫熱素麵（+40 體力）",
        logB: "在極樂寺享用暖心素食湯麵（+40 體力）！"
      }
    },
    {
      id: "batu_ferringhi_sunset",
      img: "assets/biomes/biome_batu_ferringhi_sunset.webp",
      en: {
        title: "Batu Ferringhi Sunset Beach",
        prompt: "Golden sunset crowds at Batu Ferringhi join a 10-minute beach sweep!",
        bonus: "Sunset Focus: +20% Eco-Cleanse ATK",
        optA: "Lead Beach Sweep (+30G, +20 Shield)",
        logA: "Led a sunset sweep at Batu Ferringhi (+30G, +20 Shield, +24% Eco-Health)!",
        optB: "Sip Fresh Coconut (+30 HP, +20 Harmony)",
        logB: "Shared fresh coconuts at Batu Ferringhi (+30 HP, +20 Harmony)!"
      },
      zh: {
        title: "峇都丁宜夕陽海灘",
        prompt: "峇都丁宜金色夕陽下的遊客一起加入十分鐘淨灘行動！",
        bonus: "夕陽專注：淨灘淨化攻擊 +20%",
        optA: "帶領夕陽淨灘（+30 金幣，+20 護盾）",
        logA: "帶領峇都丁宜夕陽淨灘行動（+30 金幣，+20 護盾，+24% 生態健康）！",
        optB: "共享新鮮椰子水（+30 體力，+20 和諧）",
        logB: "在峇都丁宜分享清甜椰子水（+30 體力，+20 和諧）！"
      }
    },
    {
      id: "tropical_spice_garden",
      img: "assets/biomes/biome_tropical_spice_garden.webp",
      en: {
        title: "Tropical Spice Garden",
        prompt: "Aromatic lemongrass and torch ginger bloom along the terraced Tropical Spice Garden!",
        bonus: "Herbal Clarity: +12 HP & clears fatigue faster",
        optA: "Brew Lemongrass Tea (+35 HP, +15 Harmony)",
        logA: "Brewed fresh lemongrass tea at Tropical Spice Garden (+35 HP, +15 Harmony)!",
        optB: "Harvest Compost Mulch (+25G, +20 Shield)",
        logB: "Spread organic mulch at Tropical Spice Garden (+25G, +20 Shield)!"
      },
      zh: {
        title: "熱帶香料園",
        prompt: "熱帶香料園梯田間綻放著清香的香茅與火炬薑！",
        bonus: "草本清新：+12 體力並更快消除疲憊",
        optA: "沖泡香茅草本茶（+35 體力，+15 和諧）",
        logA: "在熱帶香料園沖泡新鮮香茅茶（+35 體力，+15 和諧）！",
        optB: "鋪設有機堆肥（+25 金幣，+20 護盾）",
        logB: "為熱帶香料園鋪設天然有機堆肥（+25 金幣，+20 護盾）！"
      }
    },
    {
      id: "entopia_butterfly_farm",
      img: "assets/biomes/biome_entopia_butterfly_farm.webp",
      en: {
        title: "Entopia Butterfly Sanctuary",
        prompt: "Hundreds of Rajah Brooke's Birdwings flutter around Baby Mantis in the glass sanctuary!",
        bonus: "Butterfly Swirl: +25% Eco-Skill Magic DMG",
        optA: "Refill Nectar Feeders (+30 Harmony, +20 HP)",
        logA: "Refilled nectar feeders at Entopia (+30 Harmony, +20 HP, +22% Eco-Health)!",
        optB: "Pollinator Shield (+30 Shield, +15G)",
        logB: "Protected pollinator beds at Entopia (+30 Shield, +15G)!"
      },
      zh: {
        title: "蟲鳴大地蝴蝶公園",
        prompt: "玻璃生態館裡，上百隻國王蝴蝶在小螳螂身旁翩翩起舞！",
        bonus: "蝶舞氣旋：環保技能威力 +25%",
        optA: "補充花蜜餵食器（+30 和諧，+20 體力）",
        logA: "為蟲鳴大地補充天然花蜜（+30 和諧，+20 體力，+22% 生態健康）！",
        optB: "守護授粉花圃（+30 護盾，+15 金幣）",
        logB: "守護蟲鳴大地授粉花圃（+30 護盾，+15 金幣）！"
      }
    },
    {
      id: "esplanade_padang_kota",
      img: "assets/biomes/biome_esplanade_padang_kota.webp",
      en: {
        title: "Esplanade & Padang Kota Lama",
        prompt: "Families gather along Esplanade Padang Kota Lama for an evening Zero-Plastic Picnic!",
        bonus: "Penang Finale: +25% Finale Eco-Power",
        optA: "Lend Reusable Tiffins (+30G, +20 Harmony)",
        logA: "Shared reusable tiffins at Esplanade (+30G, +20 Harmony, +22% Eco-Health)!",
        optB: "Sea-Wall Guard (+25 Shield, +20 HP)",
        logB: "Restored the Esplanade seafront promenade (+25 Shield, +20 HP)!"
      },
      zh: {
        title: "舊關仔角海濱草場",
        prompt: "許多家庭在舊關仔角海濱舉辦無塑野餐音樂會！",
        bonus: "檳城終章：終極環保力量 +25%",
        optA: "出借環保鐵飯盒（+30 金幣，+20 和諧）",
        logA: "在舊關仔角分享循環環保餐盒（+30 金幣，+20 和諧，+22% 生態健康）！",
        optB: "巡護海堤步道（+25 護盾，+20 體力）",
        logB: "守護舊關仔角海濱步道整潔（+25 護盾，+20 體力）！"
      }
    }
  ];

  const SPELLS = [
    {
      sprite: "assets/sprites/kai_walk.webp",
      code: 'biome = "penang_first_bridge"\nsky = "dusk"\nweather = "fireflies"\nhero = "kai"\nkai.say("Let us clean Penang together!")',
      en: {
        tab: "Penang Sky",
        title: "Summon a living Penang landmark",
        desc: "Declare variables to render a 21:9 seamless Penang backdrop, dusk sky lighting, and fireflies."
      },
      zh: {
        tab: "檳城場景",
        title: "召喚檳城實景舞台",
        desc: "用簡單變數即可渲染 21:9 無縫檳城地標、黃昏天色與螢火蟲光影。"
      }
    },
    {
      sprite: "assets/sprites/kai_sword.webp",
      code: 'weapon = "bamboo_tongs"\nenemy = "plastic_blob"\nif parry_hit:\n  parry_strike()\nelse:\n  battle()',
      en: {
        tab: "Eco-Cleanse",
        title: "Time parries and cleanse litter",
        desc: "Branch with if/else logic to wash away smog, block hazards with bamboo tongs, and protect health."
      },
      zh: {
        tab: "環保淨化",
        title: "把握格擋與淨化節奏",
        desc: "透過條件判斷化解危機，用環保竹夾與護盾守住生態健康。"
      }
    },
    {
      sprite: "assets/sprites/kai_levelup.webp",
      code: 'pet_name = "String"\nguardian = "baby_mantis"\nfor hit in range(3):\n  pet_tag_in("string")',
      en: {
        tab: "Trio Tag-In",
        title: "Team up with String and Baby Mantis",
        desc: "Loop companion tag-ins so golden String and green Baby Mantis assist Hero Kai on every combo."
      },
      zh: {
        tab: "夥伴接力",
        title: "與小黃弦和小螳螂並肩作戰",
        desc: "使用 for 迴圈發動夥伴接力，與凱英雄聯手完成環保連擊。"
      }
    },
    {
      sprite: "assets/sprites/boss_purify_cocoon.webp",
      code: 'def purify_boss():\n  cast("three_loves_wave")\n\npurify_boss()\npublish_game()',
      en: {
        tab: "Purify & Ship",
        title: "Transform the landfill into an eco-park",
        desc: "Write your own Python function to purify Day 60's boss and export a standalone offline HTML game."
      },
      zh: {
        tab: "淨化與發佈",
        title: "將垃圾山淨化為生態公園",
        desc: "自訂 Python 函式淨化第 60 天魔王，並一鍵匯出可離線遊玩的獨立網頁遊戲。"
      }
    }
  ];

  const UI_STRINGS = {
    en: {
      brand: "Hero Kai: Love & Earth",
      navBiomes: "Biomes",
      navCurriculum: "How it works",
      navPassport: "Passport",
      navHub: "avescheong Hub ↗",
      playCta: "Play Studio",
      heroTitle: "Code kindness across Penang",
      heroSub: "Build and play a 60-step Python eco-adventure across 15 hand-painted Penang landmarks right in your browser.",
      heroCta: "Play Love & Earth Studio",
      biomesTitle: "Fifteen Penang landmarks to restore",
      biomesLead: "Travel four days per landmark from Penang 1st Bridge to Esplanade Padang Kota. Each site carries a distinct eco-event and passive bonus.",
      bonusLabel: "Landmark passive bonus",
      currTitle: "Learn Python by building a playable world",
      currLead: "Start from an empty canvas and unlock every visual layer, companion, and battle rule through 60 guided steps.",
      arc1Title: "Phase 1 to 3: Worldbuilding across Penang",
      arc1Desc: "Set biomes, weather particles, variables, and plant-based veggie bao gear.",
      arc2Title: "Phase 4 to 7: Eco-cleanse and mindful parry",
      arc2Desc: "Master conditionals, critical combos, status cleansing, and # comment mutes.",
      arc3Title: "Phase 8 to 10: Companions and 3-card drafts",
      arc3Desc: "Code lists and for-loops with String and Baby Mantis, plus lucky synergy wheels.",
      arc4Title: "Phase 11 to 12: Purify the landfill and export",
      arc4Desc: "Write functions with while-loops to restore Day 60's boss and export your standalone HTML game.",
      currCta: "Open Code Studio",
      passTitle: "Bilingual kindness choices and passport stamps",
      passLead: "Switch seamlessly between English and Traditional Chinese inside any landmark event, earn all 15 Penang stamps, and save your Mastery Passport.",
      footerCredit: "Cheong Hon Loong (avescheong) · Penang, Malaysia · Zero-CDN HTML5 Canvas Studio v2.8",
      footerHub: "avescheong Ecosystem Hub",
      footerStudio: "Open Studio",
      footerRepo: "GitHub Repository"
    },
    zh: {
      brand: "凱英雄：愛與地球工作室",
      navBiomes: "檳城地標",
      navCurriculum: "學習路徑",
      navPassport: "善良護照",
      navHub: "avescheong 主頁 ↗",
      playCta: "進入工作室",
      heroTitle: "用程式編寫檳城善心冒險",
      heroSub: "在瀏覽器中透過 60 道 Python 引導關卡，親自打造並遊玩橫跨 15 座檳城手繪地標的生態冒險遊戲。",
      heroCta: "立即開啟愛與地球工作室",
      biomesTitle: "探索十五座檳城手繪環保地標",
      biomesLead: "從檳城大橋啟程直到舊關仔角海濱，每四天造訪一座地標，觸發專屬社區環保事件與守護加成。",
      bonusLabel: "地標被動守護加成",
      currTitle: "透過打造可玩遊戲學習 Python",
      currLead: "從空白畫布出發，透過 60 個循序漸進的實作步驟，逐步解鎖場景、夥伴與生態對戰規則。",
      arc1Title: "第 1 至 3 階段：打造檳城生態舞台",
      arc1Desc: "設定 21:9 檳城地標、天候粒子、角色變數與全植物性蔬食裝備。",
      arc2Title: "第 4 至 7 階段：環保淨化與專注格擋",
      arc2Desc: "學會條件判斷、會心連擊、情緒淨化與 # 註解靜音咒語。",
      arc3Title: "第 8 至 10 階段：夥伴接力與三選一卡牌",
      arc3Desc: "用串列與 for 迴圈召喚小黃弦與小螳螂，並啟動幸運轉盤協同效應。",
      arc4Title: "第 11 至 12 階段：淨化垃圾山與匯出遊戲",
      arc4Desc: "撰寫函式與 while 迴圈淨化第 60 天魔王，並一鍵發佈專屬離線 HTML 遊戲。",
      currCta: "開啟程式工作室",
      passTitle: "雙語善念抉擇與十五枚檳城印章",
      passLead: "在每個地標事件中即時切換英文與繁體中文，蒐集全部 15 枚檳城善良護照印章並匯出學習護照。",
      footerCredit: "Cheong Hon Loong (avescheong) · 馬來西亞檳城 · 零外部依賴 HTML5 Canvas 工作室 v2.8",
      footerHub: "avescheong 生態系主頁",
      footerStudio: "開啟工作室",
      footerRepo: "GitHub 原始碼"
    }
  };

  let lang = "en";
  let activeLandmarkIdx = 0;
  let activeSpellIdx = 0;
  let selectedChoice = "a";

  const reducedMotion = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  const header = document.getElementById("site-header");
  const biomeSelect = document.getElementById("landmark-select");
  const biomeRail = document.getElementById("biome-rail");
  const biomeCounter = document.getElementById("biome-counter");
  const biomeImage = document.getElementById("biome-image");
  const biomeTitle = document.getElementById("biome-title");
  const biomePrompt = document.getElementById("biome-prompt");
  const biomeBonus = document.getElementById("biome-bonus");

  const spellTabs = Array.from(document.querySelectorAll(".spell-tab"));
  const spellCode = document.getElementById("spell-code");
  const spellTitle = document.getElementById("spell-outcome-title");
  const spellDesc = document.getElementById("spell-outcome-desc");

  const choiceLocation = document.getElementById("choice-location");
  const choicePrompt = document.getElementById("choice-prompt");
  const choiceBtnA = document.getElementById("choice-opt-a");
  const choiceBtnB = document.getElementById("choice-opt-b");
  const choiceLog = document.getElementById("choice-log");
  const passportGrid = document.getElementById("passport-grid");

  // Load sprite images for hero & spell canvases
  const spriteSources = {
    kai: "assets/sprites/kai_idle.webp",
    string: "assets/sprites/pet_string.webp",
    mantis: "assets/sprites/pet_mantis.webp",
    lotus: "assets/sprites/vfx_lotus.webp",
    sprout: "assets/sprites/vfx_sprout.webp"
  };
  const loadedSprites = {};
  Object.keys(spriteSources).forEach((key) => {
    const img = new Image();
    img.src = spriteSources[key];
    loadedSprites[key] = img;
  });
  SPELLS.forEach((spell) => {
    const img = new Image();
    img.src = spell.sprite;
    spell._img = img;
  });

  function updateHeaderScroll() {
    if (!header) return;
    header.classList.toggle("is-scrolled", window.scrollY > 24);
  }
  window.addEventListener("scroll", updateHeaderScroll, { passive: true });
  updateHeaderScroll();

  function buildLandmarkControls() {
    biomeSelect.innerHTML = "";
    biomeRail.innerHTML = "";
    passportGrid.innerHTML = "";

    LANDMARKS.forEach((lm, idx) => {
      const opt = document.createElement("option");
      opt.value = String(idx);
      opt.textContent = `${String(idx + 1).padStart(2, "0")}. ${lm[lang].title}`;
      biomeSelect.appendChild(opt);

      const tab = document.createElement("button");
      tab.type = "button";
      tab.className = "biome-tab";
      tab.setAttribute("role", "tab");
      tab.setAttribute("aria-selected", idx === activeLandmarkIdx ? "true" : "false");
      tab.textContent = lm[lang].title;
      tab.addEventListener("click", () => selectLandmark(idx));
      biomeRail.appendChild(tab);

      const stamp = document.createElement("button");
      stamp.type = "button";
      stamp.className = "stamp-tile" + (idx === activeLandmarkIdx ? " is-selected" : "");
      const thumb = document.createElement("img");
      thumb.className = "stamp-thumb";
      thumb.src = lm.img;
      thumb.alt = lm[lang].title;
      thumb.loading = "lazy";
      const label = document.createElement("span");
      label.className = "stamp-name";
      label.textContent = lm[lang].title;
      stamp.appendChild(thumb);
      stamp.appendChild(label);
      stamp.addEventListener("click", () => selectLandmark(idx));
      passportGrid.appendChild(stamp);
    });
    biomeSelect.value = String(activeLandmarkIdx);
  }

  function renderActiveLandmark() {
    const lm = LANDMARKS[activeLandmarkIdx];
    const copy = lm[lang];
    biomeImage.src = lm.img;
    biomeImage.alt = copy.title;
    biomeTitle.textContent = copy.title;
    biomePrompt.textContent = copy.prompt;
    biomeBonus.textContent = copy.bonus;
    biomeCounter.textContent = lang === "en"
      ? `Landmark ${activeLandmarkIdx + 1} of ${LANDMARKS.length}`
      : `第 ${activeLandmarkIdx + 1} / ${LANDMARKS.length} 座地標`;

    biomeSelect.value = String(activeLandmarkIdx);
    Array.from(biomeRail.children).forEach((btn, idx) => {
      btn.setAttribute("aria-selected", idx === activeLandmarkIdx ? "true" : "false");
    });
    Array.from(passportGrid.children).forEach((tile, idx) => {
      tile.classList.toggle("is-selected", idx === activeLandmarkIdx);
    });

    choiceLocation.textContent = copy.title;
    choicePrompt.textContent = copy.prompt;
    choiceBtnA.textContent = copy.optA;
    choiceBtnB.textContent = copy.optB;
    choiceBtnA.setAttribute("aria-pressed", selectedChoice === "a" ? "true" : "false");
    choiceBtnB.setAttribute("aria-pressed", selectedChoice === "b" ? "true" : "false");
    choiceLog.textContent = selectedChoice === "a" ? copy.logA : copy.logB;
  }

  function selectLandmark(idx) {
    activeLandmarkIdx = Math.max(0, Math.min(LANDMARKS.length - 1, idx));
    renderActiveLandmark();
  }

  biomeSelect.addEventListener("change", () => {
    selectLandmark(Number(biomeSelect.value) || 0);
  });

  choiceBtnA.addEventListener("click", () => {
    selectedChoice = "a";
    renderActiveLandmark();
  });

  choiceBtnB.addEventListener("click", () => {
    selectedChoice = "b";
    renderActiveLandmark();
  });

  function renderSpell() {
    const sp = SPELLS[activeSpellIdx];
    spellCode.textContent = sp.code;
    spellTitle.textContent = sp[lang].title;
    spellDesc.textContent = sp[lang].desc;
    spellTabs.forEach((tab, idx) => {
      tab.textContent = SPELLS[idx][lang].tab;
      tab.setAttribute("aria-selected", idx === activeSpellIdx ? "true" : "false");
    });
  }

  spellTabs.forEach((tab, idx) => {
    tab.addEventListener("click", () => {
      activeSpellIdx = idx;
      renderSpell();
    });
  });

  function applyLanguage(nextLang) {
    lang = nextLang === "zh" ? "zh" : "en";
    document.documentElement.lang = lang === "zh" ? "zh-Hant" : "en";
    const dict = UI_STRINGS[lang];
    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const key = el.getAttribute("data-i18n");
      if (key && dict[key]) el.textContent = dict[key];
    });
    document.querySelectorAll(".lang-opt").forEach((btn) => {
      const active = btn.getAttribute("data-lang") === lang;
      btn.classList.toggle("is-active", active);
      btn.setAttribute("aria-pressed", active ? "true" : "false");
    });
    buildLandmarkControls();
    renderActiveLandmark();
    renderSpell();
  }

  document.querySelectorAll(".lang-opt").forEach((btn) => {
    btn.addEventListener("click", () => applyLanguage(btn.getAttribute("data-lang")));
  });

  // Live 16-FPS Sakuga Stage Renderer for Hero + Spell Preview Canvases
  const heroCanvas = document.getElementById("hero-stage-canvas");
  const heroCtx = heroCanvas ? heroCanvas.getContext("2d") : null;
  const spellCanvas = document.getElementById("spell-canvas");
  const spellCtx = spellCanvas ? spellCanvas.getContext("2d") : null;

  const startMs = performance.now();

  function drawCanvases(nowMs) {
    const elapsed = reducedMotion ? 0 : Math.max(0, nowMs - startMs);
    const frameKai = getSakugaFrame(elapsed, 0.85);
    const frameCompanion = getSakugaFrame(elapsed + 240, 0.9);
    const frameVfx = getSakugaFrame(elapsed + 120, 1.0);

    if (heroCtx && heroCanvas) {
      const w = heroCanvas.width;
      const h = heroCanvas.height;
      heroCtx.clearRect(0, 0, w, h);

      // Subtle horizon ground glow
      const grad = heroCtx.createRadialGradient(w * 0.5, h * 0.92, 16, w * 0.5, h * 0.92, w * 0.44);
      grad.addColorStop(0, "rgba(16, 185, 129, 0.24)");
      grad.addColorStop(1, "rgba(7, 20, 18, 0)");
      heroCtx.fillStyle = grad;
      heroCtx.fillRect(0, 0, w, h);

      const groundY = h - 10;
      drawSheet4x4(heroCtx, loadedSprites.lotus, frameVfx, w * 0.22, groundY - 12, 86, 86);
      drawSheet4x4(heroCtx, loadedSprites.sprout, frameVfx, w * 0.78, groundY - 12, 82, 82);
      drawSheet4x4(heroCtx, loadedSprites.string, frameCompanion, w * 0.36, groundY, 108, 108);
      drawSheet4x4(heroCtx, loadedSprites.kai, frameKai, w * 0.5, groundY + 4, 152, 152);
      drawSheet4x4(heroCtx, loadedSprites.mantis, frameCompanion, w * 0.64, groundY, 104, 104);
    }

    if (spellCtx && spellCanvas) {
      const sw = spellCanvas.width;
      const sh = spellCanvas.height;
      spellCtx.clearRect(0, 0, sw, sh);
      const spImg = SPELLS[activeSpellIdx]._img;
      drawSheet4x4(spellCtx, spImg, getSakugaFrame(elapsed, 0.95), sw * 0.5, sh - 6, 98, 98);
    }

    if (!reducedMotion) {
      requestAnimationFrame(drawCanvases);
    }
  }

  applyLanguage("en");
  if (reducedMotion) {
    window.addEventListener("load", () => drawCanvases(startMs), { once: true });
    drawCanvases(startMs);
  } else {
    requestAnimationFrame(drawCanvases);
  }
})();
