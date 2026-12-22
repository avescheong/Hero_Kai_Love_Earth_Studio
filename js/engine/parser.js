// Safe Sandboxed Python-Subset DSL Parser (v1.0 FINAL — Phases 1–12) + Detective Error Translator (Zero eval)
window.CapyStudio = window.CapyStudio || {};

window.CapyStudio.Parser = (function () {
  const Catalog = window.CapyStudio.Catalog;
  const Combat = window.CapyStudio.CombatChain;
  const customCommands = [];
  const customProperties = {};

  function registerCommand(regex, handler) {
    customCommands.push({ regex, handler });
  }

  function registerProperty(key, handler) {
    customProperties[key] = handler;
  }

  function unquote(val) {
    const s = val.trim();
    if ((s.startsWith('"') && s.endsWith('"')) || (s.startsWith("'") && s.endsWith("'"))) return s.slice(1, -1);
    return null;
  }

  function evalMathExpr(expr, vars) {
    const tokens = [];
    let i = 0;
    const s = expr.trim();
    while (i < s.length) {
      const ch = s[i];
      if (/\s/.test(ch)) { i++; continue; }
      if ("+-*/()".includes(ch)) { tokens.push({ type: "op", value: ch }); i++; continue; }
      if (/[0-9.]/.test(ch)) {
        let numStr = "";
        while (i < s.length && /[0-9.]/.test(s[i])) numStr += s[i++];
        const n = Number(numStr);
        if (Number.isNaN(n)) return { error: `Hmm, "${numStr}" doesn't look like a valid number.` };
        tokens.push({ type: "num", value: n });
        continue;
      }
      if (/[a-zA-Z_]/.test(ch)) {
        let id = "";
        while (i < s.length && /[a-zA-Z0-9_]/.test(s[i])) id += s[i++];
        if (Object.prototype.hasOwnProperty.call(vars, id) && typeof vars[id] === "number") {
          tokens.push({ type: "num", value: vars[id] });
        } else {
          return { error: `Detective Clue: I don't know the number variable "${id}" yet! Define it first, like ${id} = 1.` };
        }
        continue;
      }
      return { error: `Detective Clue: Unexpected symbol "${ch}" inside your math formula.` };
    }
    let pos = 0;
    function parseAddSub() {
      let left = parseMulDiv(); if (left.error) return left;
      while (pos < tokens.length && (tokens[pos].value === "+" || tokens[pos].value === "-")) {
        const op = tokens[pos++].value; const right = parseMulDiv(); if (right.error) return right;
        left = { value: op === "+" ? left.value + right.value : left.value - right.value };
      }
      return left;
    }
    function parseMulDiv() {
      let left = parseAtom(); if (left.error) return left;
      while (pos < tokens.length && (tokens[pos].value === "*" || tokens[pos].value === "/")) {
        const op = tokens[pos++].value; const right = parseAtom(); if (right.error) return right;
        if (op === "/" && right.value === 0) return { error: "Detective Clue: Division by zero makes Pythonia wobble!" };
        left = { value: op === "*" ? left.value * right.value : Math.round((left.value / right.value) * 100) / 100 };
      }
      return left;
    }
    function parseAtom() {
      if (pos >= tokens.length) return { error: "Detective Clue: Your math formula ended early!" };
      const tok = tokens[pos];
      if (tok.type === "op" && tok.value === "-") { pos++; const inner = parseAtom(); return inner.error ? inner : { value: -inner.value }; }
      if (tok.type === "op" && tok.value === "(") {
        pos++; const inner = parseAddSub(); if (inner.error) return inner;
        if (pos >= tokens.length || tokens[pos].value !== ")") return { error: 'Detective Clue: Missing closing ")"!' };
        pos++; return inner;
      }
      if (tok.type === "num") { pos++; return { value: tok.value }; }
      return { error: `Detective Clue: Expected a number, but saw "${tok.value}".` };
    }
    const res = parseAddSub();
    if (res.error) return res;
    if (pos < tokens.length) return { error: `Detective Clue: Extra symbol "${tokens[pos].value}" at end of formula.` };
    return { value: res.value };
  }

  function evalCondition(condStr, state) {
    const s = condStr.trim();
    if (s.includes(" and ")) return s.split(" and ").every((part) => evalCondition(part, state));
    if (s.includes(" or ")) return s.split(" or ").some((part) => evalCondition(part, state));
    if (s.startsWith("not ")) return !evalCondition(s.slice(4), state);
    const cmp = s.match(/^([a-zA-Z_][a-zA-Z0-9_]*)\s*(==|!=|>=|<=|>|<)\s*(.+)$/);
    if (cmp) {
      const varName = cmp[1], op = cmp[2], rhsRaw = cmp[3].trim();
      let lhs = state.vars[varName];
      if (varName === "rage") lhs = state.world.hud.rage;
      if (varName === "hp") lhs = state.world.hud.hp;
      if (varName === "status") lhs = state.world.combat.status || "";
      if (varName === "day") lhs = state.world.day;
      if (varName === "stagger") lhs = state.world.boss.staggerPips;
      const rhsStr = unquote(rhsRaw);
      const rhs = rhsStr !== null ? rhsStr : Number(rhsRaw);
      if (op === "==") return lhs == rhs;
      if (op === "!=") return lhs != rhs;
      if (op === ">=") return Number(lhs) >= Number(rhs);
      if (op === "<=") return Number(lhs) <= Number(rhs);
      if (op === ">") return Number(lhs) > Number(rhs);
      if (op === "<") return Number(lhs) < Number(rhs);
    }
    if (s === "silenced") return state.world.combat.status === "silence";
    if (s === "parry_hit") return state.world.combat.parryEnabled;
    if (s === "crit") return true;
    return Boolean(state.vars[s]);
  }

  function syncBiomeForDay(state, SM) {
    const order = Catalog.PENANG_JOURNEY_ORDER || [];
    if (order.length === 0 || state.world.day < 1) return null;
    const stopIdx = Math.floor((state.world.day - 1) / 4) % order.length;
    const nextBiome = order[stopIdx];
    if (state.world.biome !== nextBiome) {
      state.world.biome = nextBiome;
      state.vars.biome = nextBiome;
      state.world.ambientScroll = true;
      state.world.road.propActive = false;
      const bCfg = Catalog.BIOMES[nextBiome];
      if (bCfg && bCfg.defaultWeather) state.world.weather = bCfg.defaultWeather;
      SM.spawnFloatingText(`🗺️ NEW BIOME: ${bCfg ? bCfg.title : nextBiome}!`, "#34d399", 640, 260);
      SM.addLog("PENANG TOUR", `Arrived at Stop ${stopIdx + 1}/15: ${bCfg ? bCfg.title : nextBiome}!`, "stat");
      window.CapyStudio.SFX.play("phaseUp");
      return bCfg ? bCfg.title : nextBiome;
    }
    return null;
  }

  function advanceDay(state, SM) {
    if (!state.world.dayUnlocked) { state.world.dayUnlocked = true; state.world.day = 1; }
    else state.world.day = Math.min(state.world.maxDays, state.world.day + 1);
    state.world.nextDayUnlocked = true;
    state.vars.day = state.world.day;
    SM.triggerHeroAction("walk", 1400);
    const changedTo = syncBiomeForDay(state, SM);
    const msg = Catalog.DAY_FLAVOR_EVENTS[(state.world.day - 1) % Catalog.DAY_FLAVOR_EVENTS.length];
    SM.addLog(`DAY ${state.world.day}`, msg, "day");
    window.CapyStudio.SFX.play("nextDay");
    return changedTo
      ? `Day ${state.world.day} / ${state.world.maxDays}: Arrived at ${changedTo}!`
      : `Day ${state.world.day} / ${state.world.maxDays}: Hero Kai marches forward!`;
  }

  function executeSingleStatement(rawLine, SM) {
    const state = SM.getState();
    const line = rawLine.trim();
    if (!line) return { ok: true, skipped: true };

    // Active # Comment-Mute Spell
    if (line.startsWith("#")) {
      if (/enemy\.|rage|boss|attack/i.test(line)) {
        state.world.combat.enemyMuted = true;
        state.world.magic.commentMuteUsed = true;
        SM.triggerHeroAction("magic_mute", 1200);
        SM.spawnFloatingText("# COMMENT MUTED!", "#94a3b8", 860, 390);
        SM.addLog("SHADOW #", `Comment-Mute spell cast: "${line}" — Enemy rage silenced!`, "story");
        window.CapyStudio.SFX.play("magic");
        return { ok: true, message: `Shadow # Comment-Mute activated! "${line.slice(1).trim()}" is silenced!` };
      }
      return { ok: true, skipped: true, message: "Comment noted!" };
    }

    // Plug-and-play custom commands registered by future modules (Phase 13+)
    for (let ci = 0; ci < customCommands.length; ci++) {
      const m = line.match(customCommands[ci].regex);
      if (m) return customCommands[ci].handler(m, SM);
    }

    // v2.1 Penang Seamless 21:9 Biome helpers: set_biome("penang_first_bridge") & scroll_biome("on")
    const setBiomeMatch = line.match(/^set_biome\s*\((.*)\)$/);
    if (setBiomeMatch) {
      const bVal = unquote(setBiomeMatch[1]);
      if (!bVal || !Catalog.BIOMES[bVal.toLowerCase()]) {
        return { ok: false, error: `Detective Clue: Choose a biome from: ${Object.keys(Catalog.BIOMES).join(", ")}.` };
      }
      const bk = bVal.toLowerCase();
      state.world.biome = bk; state.vars.biome = bk;
      if (Catalog.BIOMES[bk].seamless21x9) state.world.ambientScroll = true;
      return { ok: true, message: `Loaded Z=0 Biome: ${Catalog.BIOMES[bk].title}!` };
    }
    const scrollBiomeMatch = line.match(/^scroll_biome\s*\((.*)\)$/);
    if (scrollBiomeMatch) {
      const sVal = unquote(scrollBiomeMatch[1]);
      if (!sVal || !["on", "off"].includes(sVal.toLowerCase())) {
        return { ok: false, error: 'Detective Clue: Use scroll_biome("on") or scroll_biome("off").' };
      }
      state.world.ambientScroll = sVal.toLowerCase() === "on";
      return { ok: true, message: `Infinite 21:9 biome scrolling turned ${sVal.toUpperCase()}!` };
    }

    // Phase 11: def purify_boss(): <body_stmt>
    const defMatch = line.match(/^def\s+([a-zA-Z_]\w*)\s*\(\s*\)\s*:\s*(.+)$/);
    if (defMatch) {
      const fnName = defMatch[1];
      const fnBody = defMatch[2].trim();
      state.world.boss.purifyFnDefined = true;
      state.world.boss.purifyFnBody = fnBody;
      state.vars["fn_" + fnName] = fnBody;
      SM.addLog("FUNCTION", `Defined Python function def ${fnName}(): ${fnBody}`, "system");
      return { ok: true, message: `Defined new Python function ${fnName}()! Now call ${fnName}() to execute it!` };
    }

    // Phase 11: Bounded while loop: while stagger > 0: break_stagger()
    const whileMatch = line.match(/^while\s+(.+?)\s*:\s*(.+)$/);
    if (whileMatch) {
      const cond = whileMatch[1];
      const body = whileMatch[2].trim();
      state.world.boss.whileLoopUsed = true;
      let guard = 0;
      let lastMsg = "While condition was already False.";
      while (evalCondition(cond, state) && guard < 10) {
        guard++;
        const r = executeSingleStatement(body, SM);
        if (!r.ok) return r;
        lastMsg = r.message;
      }
      return { ok: true, message: `While loop ran ${guard}x cleanly! (${lastMsg})` };
    }

    // Inline if
    const inlineIf = line.match(/^if\s+(.+?)\s*:\s*(.+)$/);
    if (inlineIf) {
      return evalCondition(inlineIf[1], state)
        ? executeSingleStatement(inlineIf[2], SM)
        : { ok: true, message: `Checked condition (${inlineIf[1]}) -> False, skipped safely.` };
    }

    // Bounded for loop
    const inlineFor = line.match(/^for\s+[a-zA-Z_]\w*\s+in\s+range\s*\(\s*(\d+)\s*\)\s*:\s*(.+)$/);
    if (inlineFor) {
      const count = Math.min(10, Math.max(1, Number(inlineFor[1])));
      state.world.companions.forLoopUsed = true;
      let lastMsg = "";
      for (let k = 0; k < count; k++) {
        const r = executeSingleStatement(inlineFor[2], SM);
        if (!r.ok) return r;
        lastMsg = r.message;
      }
      return { ok: true, message: `Ran loop ${count}x! (${lastMsg})` };
    }

    // Phase 11 Boss Commands
    const schedMatch = line.match(/^schedule_boss\s*\(\s*(\d+)\s*,\s*(.+)\)$/);
    if (schedMatch) {
      const bDay = Number(schedMatch[1]);
      const bKey = unquote(schedMatch[2]);
      if (!bKey) return { ok: false, error: 'Detective Clue: Put quotes around the boss name, like schedule_boss(60, "bug_king").' };
      state.world.boss.scheduledDay = bDay;
      state.world.boss.scheduledKey = bKey.toLowerCase();
      SM.addLog("BOSS PLAN", `Scheduled Day-${bDay} Chapter Boss: ${bKey}!`, "system");
      return { ok: true, message: `Scheduled Day-${bDay} Boss Showdown (${bKey})!` };
    }

    const spawnBossMatch = line.match(/^spawn_boss\s*\((.*)\)$/);
    if (spawnBossMatch) {
      const bKey = (unquote(spawnBossMatch[1]) || "bug_king").toLowerCase();
      const cfg = Catalog.ENEMIES.bug_king;
      state.world.biome = "citadel_core";
      state.world.combat.enemyKey = "bug_king";
      state.world.combat.enemyHp = cfg.hp;
      state.world.combat.enemyMaxHp = cfg.hp;
      state.world.combat.enemyShields = cfg.ecoShields || 3;
      state.world.combat.enemyMaxShields = state.world.combat.enemyShields;
      state.world.combat.enemyMuted = false;
      state.world.boss.active = true;
      state.world.boss.purified = false;
      state.world.boss.staggerPips = 3;
      state.world.boss.maxStaggerPips = 3;
      state.world.road.propActive = false;
      SM.triggerCallout("vfx_boom", 900);
      SM.spawnFloatingText("⚠️ DAY-60 LANDFILL TITAN!", "#f43f5e", 860, 350);
      SM.addLog("BOSS", `Day 60: ${cfg.label} descends (${cfg.hp} HP, ${state.world.combat.enemyShields} Eco-Shields, 3 Stagger Pips)!`, "day");
      return { ok: true, message: `Spawned ${cfg.label} (${bKey}) with 3-Pip Stagger Shield!` };
    }

    if (/^break_stagger\s*\(.*\)$/.test(line)) {
      if (state.world.boss.staggerPips > 0) {
        state.world.boss.staggerPips -= 1;
        SM.triggerHeroAction("hammer", 900);
        SM.triggerCallout("vfx_crit", 800);
        SM.spawnFloatingText(`💥 STAGGER PIP CRACKED (${state.world.boss.staggerPips}/3)`, "#fbbf24", 860, 370);
        window.CapyStudio.SFX.play("crit");
        return { ok: true, message: `Cracked Boss Stagger Pip! Remaining pips: ${state.world.boss.staggerPips}.` };
      }
      return { ok: true, message: "Boss Stagger Shield is already shattered (0/3)!" };
    }

    if (/^purify_boss\s*\(\s*\)$/.test(line)) {
      if (!state.world.boss.purifyFnDefined) {
        return { ok: false, error: 'Detective Clue: Define your function first with def purify_boss(): cast("ouroboros")!' };
      }
      state.world.boss.purified = true;
      state.world.boss.active = false;
      state.world.combat.enemyHp = 0;
      state.world.companions.mantisUnlocked = true;
      SM.triggerHeroAction("magic_ouroboros", 1600);
      SM.triggerCallout("vfx_lotus", 1600);
      SM.spawnFloatingText("🪷 LOTUS PURIFICATION!", "#f472b6", 860, 340);
      SM.setSpeech("The Mega Landfill Titan is purified into a Lush Eco-Park!", SM.SPEECH_DURATION_MS);
      SM.addLog("FINALE", "Executed purify_boss()! Mega Landfill Titan purified into a Lush Eco-Park!", "stat");
      window.CapyStudio.SFX.play("phaseUp");
      return { ok: true, message: "LOTUS PURIFICATION! You purified the Day-60 Mega Landfill Titan!" };
    }

    // Phase 12 Commands
    if (/^show_passport\s*\(\s*\)$/.test(line)) {
      state.world.publish.passportViewed = true;
      if (window.CapyStudio.ExportBuilder && typeof document !== "undefined") {
        window.CapyStudio.ExportBuilder.openPassportModal(state);
      }
      return { ok: true, message: "Opened your 12-Chapter Mastery Passport!" };
    }

    if (/^playtest_summary\s*\(\s*\)$/.test(line)) {
      state.world.publish.playtestChecked = true;
      const summary = `QA PASS · Title: "${state.world.publish.gameTitle || "Hero Kai: Love & Earth"}" | Biome: ${state.world.biome || "silent_village"} | ATK: ${Combat.getTotalAtk(state)} | Skills: ${state.world.draft.draftedSkills.length} | Boss Purified: ${state.world.boss.purified ? "YES" : "NO"}`;
      SM.addLog("QA CHECK", summary, "stat");
      return { ok: true, message: summary };
    }

    if (/^publish_game\s*\(\s*\)$/.test(line)) {
      state.world.publish.published = true;
      if (window.CapyStudio.ExportBuilder) {
        window.CapyStudio.ExportBuilder.publishStandaloneGame(state);
      }
      SM.setSpeech("🎉 60/60 COMPLETE! Your standalone Love & Earth game is published!", SM.SPEECH_DURATION_MS);
      return { ok: true, message: "Published your standalone offline-playable Love & Earth HTML game!" };
    }

    // Phase 1–10 Commands
    const gridMatch = line.match(/^stage_grid\s*\((.*)\)$/);
    if (gridMatch) {
      const arg = unquote(gridMatch[1]);
      if (!arg || (arg.toLowerCase() !== "on" && arg.toLowerCase() !== "off")) return { ok: false, error: 'Detective Clue: stage_grid() accepts "on" or "off".' };
      const turnOn = arg.toLowerCase() === "on";
      state.world.gridOn = turnOn;
      if (turnOn) state.world.gridActivated = true;
      return { ok: true, message: `Blueprint Stage Grid turned ${arg.toUpperCase()}!` };
    }

    const printMatch = line.match(/^print\s*\((.*)\)$/);
    if (printMatch) {
      const argRaw = printMatch[1].trim();
      const str = unquote(argRaw);
      if (str !== null) { SM.addLog("PRINT", str, "story"); return { ok: true, message: `Printed: "${str}"` }; }
      if (Object.prototype.hasOwnProperty.call(state.vars, argRaw)) {
        SM.addLog("PRINT", `${argRaw} = ${JSON.stringify(state.vars[argRaw])}`, "story");
        return { ok: true, message: `Printed variable ${argRaw}.` };
      }
      return { ok: false, error: 'Detective Clue: Put quotes around words in print("...").' };
    }

    const sayMatch = line.match(/^(?:kai\.)?say\s*\((.*)\)$/);
    if (sayMatch) {
      const str = unquote(sayMatch[1]);
      if (str === null) return { ok: false, error: 'Detective Clue: Wrap Kai\'s words in quotes.' };
      if (!state.world.heroSpawned) return { ok: false, error: 'Detective Clue: Spawn Hero Kai first with hero = "kai"!' };
      SM.setSpeech(str, SM.SPEECH_DURATION_MS);
      SM.addLog("KAI", `"${str}"`, "story");
      return { ok: true, message: `Hero Kai speaks for 10 seconds: "${str}"` };
    }

    if (/^(next_day|kai\.walk)\s*\(\s*\)$/.test(line)) {
      if (!state.world.heroSpawned) return { ok: false, error: 'Detective Clue: Spawn Hero Kai first with hero = "kai"!' };
      return { ok: true, message: advanceDay(state, SM) };
    }

    const chooseMatch = line.match(/^(?:choose|eat)\s*\((.*)\)$/);
    if (chooseMatch) {
      const parts = chooseMatch[1].split(",").map((p) => unquote(p)).filter(Boolean);
      if (parts.length === 0) return { ok: false, error: 'Detective Clue: Pass vegetarian dish names in quotes, like choose("bao", "orange_tea").' };
      const first = parts[0].toLowerCase();
      if (!Catalog.VEG_FOODS[first]) return { ok: false, error: `Detective Clue: 100% Vegetarian menu! Choose from: ${Object.keys(Catalog.VEG_FOODS).join(", ")}.` };
      state.world.road.campfireChoiceMade = true;
      if (parts.length >= 2 && window.CapyStudio.DraftModal && typeof document !== "undefined") {
        window.CapyStudio.DraftModal.openCampfire(parts);
        return { ok: true, message: "Opened 100% Vegetarian Campfire menu!" };
      }
      const dish = Catalog.VEG_FOODS[first];
      state.world.hud.hpUnlocked = true;
      state.world.hud.hp = Math.min(state.world.hud.maxHp, (state.world.hud.hp || 65) + dish.hp);
      if (dish.rage) { state.world.hud.rageUnlocked = true; state.world.hud.rage = Math.min(100, state.world.hud.rage + dish.rage); }
      if (dish.cleanse) state.world.combat.status = null;
      SM.triggerHeroAction("eat", 1300);
      SM.spawnFloatingText(`+${dish.hp} HP ${dish.icon || "🥟"}`, "#34d399", 360, 400);
      SM.addLog("CAMPFIRE", `Ate ${dish.label}: ${dish.desc}`, "stat");
      return { ok: true, message: `Enjoyed ${dish.label}!` };
    }

    if (/^visit_shrine\s*\(\s*\)$/.test(line)) {
      state.world.road.shrineVisited = true;
      const quote = Catalog.JING_SI_APHORISMS[Math.floor(Math.random() * Catalog.JING_SI_APHORISMS.length)];
      Combat.cleanseStatus(SM);
      SM.setSpeech(`Jing Si Wisdom: "${quote}"`, SM.SPEECH_DURATION_MS);
      SM.addLog("JING SI", `"${quote}"`, "story");
      return { ok: true, message: "Visited Compassionate Lotus Shrine!" };
    }

    if (/^(battle|attack)\s*\(\s*\)$/.test(line)) {
      if (!state.world.heroSpawned) return { ok: false, error: 'Detective Clue: Spawn Hero Kai first with hero = "kai"!' };
      return { ok: true, message: Combat.runBattleTurn(SM, false) };
    }

    if (/^(parry_strike|counter)\s*\(.*\)$/.test(line)) return { ok: true, message: Combat.triggerParryCounter(SM) };
    if (/^cleanse\s*\(\s*\)$/.test(line)) return { ok: true, message: Combat.cleanseStatus(SM) };

    const castMatch = line.match(/^cast\s*\((.*)\)$/);
    if (castMatch) {
      const school = unquote(castMatch[1]);
      if (!school) return { ok: false, error: 'Detective Clue: Put quotes around spell name, like cast("starlight").' };
      return Combat.castMagic(SM, school.toLowerCase());
    }

    const drawMatch = line.match(/^draw_three\s*\((.*)\)$/);
    if (drawMatch) {
      const pool = state.world.draft.skillPool.length >= 3 ? state.world.draft.skillPool : ["dagger", "lightning", "lotus"];
      if (window.CapyStudio.DraftModal && typeof document !== "undefined") window.CapyStudio.DraftModal.openSkillDraft(pool);
      else state.world.draft.draftedSkills.push(pool[0]);
      return { ok: true, message: "Dealt 3 Roguelike Skill Cards!" };
    }

    if (/^clear_prop\s*\(\s*\)$/.test(line)) {
      state.world.road.propActive = false;
      return { ok: true, message: "Cleared roadside prop from stage." };
    }

    if (/^(eco_clean_event|sort_trash)\s*\(\s*\)$/.test(line)) {
      state.world.road.ecoCleanDone = true;
      state.world.road.pickupCollected = true;
      state.world.hud.goldUnlocked = true; state.world.hud.gold += 30;
      state.world.hud.rageUnlocked = true; state.world.hud.rage = Math.min(100, (state.world.hud.rage || 0) + 15);
      SM.triggerHeroAction("catch_bag", 1600);
      SM.triggerCallout("vfx_crit", 1100);
      SM.spawnFloatingText("♻️ ECO-CLEANUP +30G +15% HARMONY!", "#34d399", 540, 355);
      SM.addLog("ECO-EVENT", "Hero Kai caught flying plastic bags & sorted them into the 4-Bin Station (+30 Gold, +15% Harmony)!", "stat");
      window.CapyStudio.SFX.play("phaseUp");
      if (window.CapyStudio.RendererZ8 && window.CapyStudio.RendererZ8.triggerConfetti) window.CapyStudio.RendererZ8.triggerConfetti(55);
      return { ok: true, message: "Eco-Cleanup Event Complete! Caught flying plastic bags (+30 Gold, +15% Harmony)!" };
    }

    const synMatch = line.match(/^synergy\s*\((.*)\)$/);
    if (synMatch) {
      const parts = synMatch[1].split(",").map((p) => unquote(p)).filter(Boolean);
      if (parts.length < 2) return { ok: false, error: 'Detective Clue: Pass 2 skills, like synergy("dagger", "lightning").' };
      const pair = `${parts[0]}+${parts[1]}`;
      if (!state.world.draft.synergies.includes(pair)) state.world.draft.synergies.push(pair);
      SM.triggerHeroAction("levelup", 1500);
      SM.triggerFxOverlay("synergy", `🌿 SYNERGY: ${parts[0].toUpperCase()} + ${parts[1].toUpperCase()} (+8 ATK)!`, "vfx_sprout", 2400);
      SM.spawnFloatingText(`⚡ SYNERGY: ${pair.toUpperCase()}!`, "#facc15", 560, 320);
      SM.addLog("SYNERGY", `Unlocked combo synergy [${parts[0]} + ${parts[1]}] (+8 Bonus ATK)!`, "stat");
      window.CapyStudio.SFX.play("phaseUp");
      if (window.CapyStudio.RendererZ8 && window.CapyStudio.RendererZ8.triggerConfetti) window.CapyStudio.RendererZ8.triggerConfetti(60);
      return { ok: true, message: `Synergy unlocked: ${parts[0]} + ${parts[1]} (+8 ATK)!` };
    }

    if (/^spin_wheel\s*\(\s*\)$/.test(line)) {
      state.world.draft.wheelSpun = true;
      state.world.hud.goldUnlocked = true; state.world.hud.gold += 40;
      SM.triggerHeroAction("levelup", 1500);
      SM.triggerFxOverlay("wheel", "🎡 LUCKY WHEEL JACKPOT · +40 GOLD!", "vfx_lucky_wheel", 2600);
      SM.spawnFloatingText("🎡 LUCKY WHEEL +40 GOLD!", "#facc15", 640, 290);
      SM.addLog("GACHA", "Lucky Spin Wheel spun & landed on Golden Jackpot (+40 Gold)!", "stat");
      window.CapyStudio.SFX.play("phaseUp");
      if (window.CapyStudio.RendererZ8 && window.CapyStudio.RendererZ8.triggerConfetti) window.CapyStudio.RendererZ8.triggerConfetti(70);
      return { ok: true, message: "Lucky Spin Wheel spun and awarded +40 Gold!" };
    }

    if (/^open_chest\s*\(\s*\)$/.test(line)) {
      state.world.draft.chestOpened = true;
      state.world.hud.goldUnlocked = true; state.world.hud.gold += 60;
      SM.triggerHeroAction("levelup", 1500);
      SM.triggerFxOverlay("chest", "🎁 MYTHIC CHEST OPENED · +60 GOLD!", "vfx_mythic_chest", 2600);
      SM.spawnFloatingText("🎁 MYTHIC CHEST +60 GOLD!", "#fbbf24", 640, 290);
      SM.addLog("CHEST", "Mythic Treasure Chest bounced open with a Golden Fountain (+60 Gold)!", "stat");
      window.CapyStudio.SFX.play("phaseUp");
      if (window.CapyStudio.RendererZ8 && window.CapyStudio.RendererZ8.triggerConfetti) window.CapyStudio.RendererZ8.triggerConfetti(80);
      return { ok: true, message: "Opened Mythic Treasure Chest (+60 Gold)!" };
    }

    const tagMatch = line.match(/^pet_tag_in\s*\((.*)\)$/);
    if (tagMatch) {
      const whoArg = unquote(tagMatch[1]);
      return { ok: true, message: Combat.triggerCompanionTagIn(SM, whoArg ? whoArg.toLowerCase() : null) };
    }

    if (/^[a-zA-Z_][a-zA-Z0-9_]*\s*==\s*.+$/.test(line)) {
      return { ok: false, error: 'Detective Clue: Use a single "=" to store a value (e.g. hp = 100), not "=="!' };
    }

    // Variable Assignments
    const assignMatch = line.match(/^([a-zA-Z_][a-zA-Z0-9_]*)\s*=\s*(.+)$/);
    if (assignMatch) {
      const key = assignMatch[1];
      const rhsRaw = assignMatch[2].trim();

      if (rhsRaw.startsWith("[") && rhsRaw.endsWith("]")) {
        const inner = rhsRaw.slice(1, -1).trim();
        const items = inner ? inner.split(",").map((x) => unquote(x)).filter(Boolean) : [];
        if (items.length === 0) return { ok: false, error: 'Detective Clue: Put quoted names inside brackets [].' };
        state.vars[key] = items;
        if (key === "skills" || key === "skill_pool") {
          state.world.draft.skillPool = items.map((s) => s.toLowerCase());
          return { ok: true, message: `Created Python skill list: [${items.join(", ")}]!` };
        }
        return { ok: true, message: `Stored list ${key}.` };
      }

      if (rhsRaw.startsWith("(") && rhsRaw.endsWith(")")) {
        const inner = rhsRaw.slice(1, -1).trim();
        const parts = inner.split(",").map((p) => { const t = p.trim(); const u = unquote(t); return u !== null ? u : (state.vars[t] !== undefined ? state.vars[t] : t); });
        state.vars[key] = parts;
        if (key === "loadout") {
          state.world.armory.loadoutTuple = parts; state.world.armory.flashUntil = performance.now() + 2400; SM.spawnFloatingText("🔒 LOADOUT LOCKED!", "#34d399", 210, 240);
          SM.addLog("ARMORY", `Locked loadout tuple: (${parts.join(", ")})`, "stat");
          return { ok: true, message: `Locked loadout tuple (${parts.join(", ")})!` };
        }
        return { ok: true, message: `Stored tuple ${key}.` };
      }

      const strVal = unquote(rhsRaw);
      if (Object.prototype.hasOwnProperty.call(customProperties, key)) {
        return customProperties[key](strVal !== null ? strVal : rhsRaw, SM);
      }

      // Phase 12 string properties
      if (key === "game_title") {
        if (!strVal) return { ok: false, error: 'Detective Clue: Put quotes around your game title, like game_title = "Hero Kai: Love & Earth".' };
        state.world.publish.gameTitle = strVal; state.vars.game_title = strVal;
        return { ok: true, message: `Game Title Banner set to "${strVal}"!` };
      }
      if (key === "author") {
        if (!strVal) return { ok: false, error: 'Detective Clue: Put quotes around your name, like author = "Hero Coder".' };
        state.world.publish.author = strVal; state.vars.author = strVal;
        return { ok: true, message: `Author credited: "${strVal}"!` };
      }
      if (key === "difficulty") {
        if (!strVal || !["story", "normal", "heroic"].includes(strVal.toLowerCase())) {
          return { ok: false, error: 'Detective Clue: Choose difficulty = "story", "normal", or "heroic".' };
        }
        state.world.publish.difficulty = strVal.toLowerCase();
        state.world.publish.difficultyCoded = true;
        return { ok: true, message: `Difficulty tuned to ${strVal.toUpperCase()}!` };
      }
      if (key === "sfx") {
        if (!strVal || !["on", "off"].includes(strVal.toLowerCase())) return { ok: false, error: 'Detective Clue: Set sfx = "on" or "off".' };
        const wantMute = strVal.toLowerCase() === "off";
        if (window.CapyStudio.SFX.isMuted() !== wantMute) window.CapyStudio.SFX.toggleMute();
        return { ok: true, message: `Web Audio SFX turned ${strVal.toUpperCase()}!` };
      }

      // Phase 1–10 string properties
      if (key === "biome") {
        if (!strVal || !Catalog.BIOMES[strVal.toLowerCase()]) return { ok: false, error: `Detective Clue: Choose biome from: ${Object.keys(Catalog.BIOMES).join(", ")}.` };
        state.world.biome = strVal.toLowerCase(); state.vars.biome = state.world.biome; if (Catalog.BIOMES[state.world.biome].seamless21x9) state.world.ambientScroll = true;
        return { ok: true, message: `Painted Z=0 Biome: ${Catalog.BIOMES[state.world.biome].title}!` };
      }
      if (key === "sky") {
        if (!strVal || !Catalog.SKIES[strVal.toLowerCase()]) return { ok: false, error: 'Detective Clue: Choose sky = "day", "dusk", or "night".' };
        state.world.sky = strVal.toLowerCase(); state.vars.sky = state.world.sky;
        return { ok: true, message: `Sky lighting: ${Catalog.SKIES[state.world.sky].label}!` };
      }
      if (key === "weather") {
        if (!strVal || !Catalog.WEATHERS[strVal.toLowerCase()]) return { ok: false, error: 'Detective Clue: Choose weather = "dandelion", "fireflies", "sakura", "snow", or "embers".' };
        state.world.weather = strVal.toLowerCase(); state.vars.weather = state.world.weather;
        return { ok: true, message: `Weather active: ${Catalog.WEATHERS[state.world.weather].label}!` };
      }
      if (key === "hero") {
        if (!strVal) return { ok: false, error: 'Detective Clue: Wrap hero name in quotes, like hero = "kai".' };
        state.world.heroSpawned = true; state.world.heroName = strVal.toLowerCase() === "kai" ? "Hero Kai" : strVal; state.vars.hero = strVal;
        state.world.gridOn = false;
        SM.triggerHeroAction("levelup", 1100);
        return { ok: true, message: `${state.world.heroName} materialized on Z=3! (Blueprint grid auto-hidden — use stage_grid("on") anytime.)` };
      }
      if (key === "weapon") {
        if (!strVal || !Catalog.WEAPONS[strVal.toLowerCase()]) return { ok: false, error: `Detective Clue: Choose weapon from: ${Object.keys(Catalog.WEAPONS).join(", ")}.` };
        const wk = strVal.toLowerCase(); const wCfg = Catalog.WEAPONS[wk];
        state.world.armory.weapon = wk; state.vars.weapon = wk; state.world.armory.flashUntil = performance.now() + 2200;
        const wAction = wCfg.action || (wCfg.sheet === "kai_hammer" ? "hammer" : "sword");
        SM.triggerHeroAction(wAction, 1800);
        SM.spawnFloatingText(`${wCfg.icon} ${wCfg.label.toUpperCase()}!`, "#34d399", 360, 410);
        return { ok: true, message: `Equipped ${wCfg.label}!` };
      }
      if (key === "armor") {
        if (!strVal || !Catalog.ARMORS[strVal.toLowerCase()]) return { ok: false, error: `Detective Clue: Choose armor from: ${Object.keys(Catalog.ARMORS).join(", ")}.` };
        const ak = strVal.toLowerCase(); state.world.armory.armor = ak; state.vars.armor = ak; state.world.armory.flashUntil = performance.now() + 2400; SM.spawnFloatingText(`${Catalog.ARMORS[ak].icon} T${Catalog.ARMORS[ak].tier} ARMOR!`, Catalog.ARMORS[ak].aura, 360, 410);
        return { ok: true, message: `Equipped Tier ${Catalog.ARMORS[ak].tier} ${Catalog.ARMORS[ak].label}!` };
      }
      if (key === "shield_gear") {
        if (!strVal || !Catalog.SHIELDS[strVal.toLowerCase()]) return { ok: false, error: `Detective Clue: Choose shield_gear from: ${Object.keys(Catalog.SHIELDS).join(", ")}.` };
        const sk = strVal.toLowerCase(); state.world.armory.shieldGear = sk; state.world.hud.shieldUnlocked = true;
        state.world.hud.shield = Math.max(state.world.hud.shield, Catalog.SHIELDS[sk].shieldBonus); state.vars.shield_gear = sk; state.world.armory.flashUntil = performance.now() + 2400; SM.spawnFloatingText(`${Catalog.SHIELDS[sk].icon} +${Catalog.SHIELDS[sk].shieldBonus} SHIELD!`, Catalog.SHIELDS[sk].color || "#38bdf8", 360, 410);
        return { ok: true, message: `Equipped ${Catalog.SHIELDS[sk].label}!` };
      }
      if (key === "prop") {
        if (strVal && strVal.toLowerCase() === "none") {
          state.world.road.propActive = false;
          state.vars.prop = "none";
          return { ok: true, message: "Cleared roadside prop from stage." };
        }
        if (!strVal || !Catalog.PROPS[strVal.toLowerCase()]) return { ok: false, error: `Detective Clue: Choose prop from: ${Object.keys(Catalog.PROPS).join(", ")} (or "none").` };
        const pk = strVal.toLowerCase();
        state.world.road.prop = pk; state.world.road.propActive = true; state.vars.prop = pk;
        return { ok: true, message: `Placed roadside prop: ${Catalog.PROPS[pk].label} (click it on stage to activate)!` };
      }
      if (key === "pickup") {
        if (!strVal || !Catalog.PICKUPS[strVal.toLowerCase()]) return { ok: false, error: `Detective Clue: Choose pickup from: ${Object.keys(Catalog.PICKUPS).join(", ")}.` };
        state.world.road.pickup = strVal.toLowerCase(); state.world.road.pickupCollected = false; state.vars.pickup = state.world.road.pickup;
        return { ok: true, message: `Spawned clickable ${Catalog.PICKUPS[state.world.road.pickup].label} on the road!` };
      }
      if (key === "enemy") {
        if (!strVal || !Catalog.ENEMIES[strVal.toLowerCase()]) return { ok: false, error: `Detective Clue: Choose enemy from: ${Object.keys(Catalog.ENEMIES).join(", ")}.` };
        const ek = strVal.toLowerCase(); const cfg = Catalog.ENEMIES[ek];
        state.world.road.propActive = false;
        state.world.combat.enemyKey = ek; state.world.combat.enemyHp = cfg.hp; state.world.combat.enemyMaxHp = cfg.hp;
        state.world.combat.enemyShields = cfg.ecoShields || (cfg.isBoss ? 3 : 1); state.world.combat.enemyMaxShields = state.world.combat.enemyShields;
        state.world.combat.hitsTaken = 0; state.world.combat.enemyMuted = false; state.vars.enemy = ek; state.vars.enemy_hp = cfg.hp;
        return { ok: true, message: `Spawned ${cfg.label} (${cfg.hp} HP)!` };
      }
      if (key === "parry") {
        if (!strVal || !["on", "off"].includes(strVal.toLowerCase())) return { ok: false, error: 'Detective Clue: Set parry = "on" or "off".' };
        state.world.combat.parryEnabled = strVal.toLowerCase() === "on";
        if (state.world.combat.parryEnabled) state.world.combat.parryWindowUntil = performance.now() + 5000;
        return { ok: true, message: `Golden Colon : Parry turned ${strVal.toUpperCase()}!` };
      }
      if (key === "status") {
        if (!strVal || !Catalog.STATUSES[strVal.toLowerCase()]) return { ok: false, error: `Detective Clue: Choose status from: ${Object.keys(Catalog.STATUSES).join(", ")}.` };
        return { ok: true, message: Combat.applyStatus(SM, strVal.toLowerCase()) };
      }
      if (key === "magic") {
        if (!strVal || !Catalog.MAGIC_SCHOOLS[strVal.toLowerCase()]) return { ok: false, error: `Detective Clue: Choose magic from: ${Object.keys(Catalog.MAGIC_SCHOOLS).join(", ")}.` };
        const mk = strVal.toLowerCase();
        const mCfg = Catalog.MAGIC_SCHOOLS[mk];
        state.world.magic.equippedSchool = mk; state.vars.magic = mk;
        state.world.magic.auraUntil = performance.now() + 2600;
        SM.triggerHeroAction(mCfg.heroAction || "magic_starlight", 1500);
        SM.triggerCallout(mCfg.vfx || "vfx_sunbeam", 1300);
        SM.spawnFloatingText(`✨ ${mCfg.label}!`, mCfg.color, 380, 370);
        window.CapyStudio.SFX.play("magic");
        return { ok: true, message: `Attuned Magic School: ${mCfg.label} (Live animation triggered)!` };
      }
      if (key === "pet_name") {
        if (!strVal) return { ok: false, error: 'Detective Clue: Name your loyal terrier: pet_name = "String".' };
        if (strVal.toLowerCase() === "ember") return { ok: false, error: 'Lore Guardrail (Zero Ember Rule): Hero Kai\'s terrier is named "String" (#D89B4C)!' };
        state.world.companions.stringUnlocked = true; state.vars.pet_name = strVal;
        SM.spawnFloatingText("🐾 STRING JOINED!", "#D89B4C", 250, 420);
        return { ok: true, message: `String (#D89B4C) joined Hero Kai!` };
      }
      if (key === "guardian") {
        if (!strVal || strVal.toLowerCase() !== "baby_mantis") return { ok: false, error: 'Detective Clue: Summon guardian = "baby_mantis".' };
        state.world.companions.mantisUnlocked = true; state.vars.guardian = "baby_mantis";
        SM.spawnFloatingText("🦗 BABY MANTIS JOINED!", "#2ECC71", 230, 380);
        return { ok: true, message: "Baby Mantis (#2ECC71) joined!" };
      }
      if (key === "mount") {
        if (!strVal || !Catalog.MOUNTS[strVal.toLowerCase()]) return { ok: false, error: `Detective Clue: Choose mount from: ${Object.keys(Catalog.MOUNTS).join(", ")}.` };
        const mk = strVal.toLowerCase(); const mCfg = Catalog.MOUNTS[mk];
        state.world.companions.mount = mk; state.vars.mount = mk;
        state.world.ambientScroll = true;
        state.world.hud.maxHp = Math.max(state.world.hud.maxHp, 100 + (mCfg.hpBonus || 0));
        SM.spawnFloatingText(`${mCfg.icon} MOUNTED ${mCfg.label.toUpperCase()}!`, "#34d399", 380, 370);
        window.CapyStudio.SFX.play("phaseUp");
        return { ok: true, message: `Mounted ${mCfg.label} (+${mCfg.hpBonus} Max HP, +Speed)!` };
      }
      if (strVal !== null) { state.vars[key] = strVal; return { ok: true, message: `Stored string ${key} = "${strVal}".` }; }

      const mathRes = evalMathExpr(rhsRaw, state.vars);
      if (mathRes.error) return { ok: false, error: mathRes.error };
      const num = mathRes.value;
      const hadOperator = /[+*/]/.test(rhsRaw) || /\S\s*-\s*\S/.test(rhsRaw);
      state.vars[key] = num;

      if (key === "day") {
        const prevDay = state.world.day;
        state.world.dayUnlocked = true; state.world.day = Math.max(1, Math.min(state.world.maxDays, Math.round(num))); state.vars.day = state.world.day;
        if (state.world.day > prevDay && prevDay > 0) { state.world.nextDayUnlocked = true; SM.triggerHeroAction("walk", 1400); }
        if ((prevDay > 0 && Math.floor((state.world.day - 1) / 4) !== Math.floor((prevDay - 1) / 4)) || (prevDay === 0 && state.world.day >= 1 && !state.world.biome)) { syncBiomeForDay(state, SM); }
        SM.addLog(`DAY ${state.world.day}`, `Day set to ${state.world.day} / ${state.world.maxDays}.`, "day");
        return { ok: true, message: `Day set to ${state.world.day} / ${state.world.maxDays}!` };
      }
      if (key === "max_days") { state.world.maxDays = Math.max(5, Math.min(120, Math.round(num))); state.vars.max_days = state.world.maxDays; return { ok: true, message: `Journey length: ${state.world.maxDays} days!` }; }
      if (key === "speed") { state.speed = Math.max(0.25, Math.min(3.0, num)); state.world.speedCoded = true; return { ok: true, message: `Speed set to ${state.speed}x!` }; }
      if (key === "hp") { state.world.hud.hpUnlocked = true; state.world.hud.hp = Math.max(0, Math.round(num)); if (state.world.hud.hp > state.world.hud.maxHp) state.world.hud.maxHp = state.world.hud.hp; SM.spawnFloatingText(`HP ${state.world.hud.hp}`, "#34d399", 330); return { ok: true, message: `HP: ${state.world.hud.hp} / ${state.world.hud.maxHp}!` }; }
      if (key === "max_hp") { state.world.hud.hpUnlocked = true; state.world.hud.maxHp = Math.max(10, Math.round(num)); if (state.world.hud.hp === 0) state.world.hud.hp = state.world.hud.maxHp; return { ok: true, message: `Max HP: ${state.world.hud.maxHp}!` }; }
      if (key === "shield") { state.world.hud.shieldUnlocked = true; state.world.hud.shield = Math.max(0, Math.round(num)); SM.spawnFloatingText(`+${state.world.hud.shield} SHIELD`, "#38bdf8", 380); return { ok: true, message: `Shield: ${state.world.hud.shield}!` }; }
      if (key === "rage") { state.world.hud.rageUnlocked = true; state.world.hud.rage = Math.max(0, Math.min(100, Math.round(num))); SM.spawnFloatingText(`RAGE ${state.world.hud.rage}%`, "#fb923c", 400); return { ok: true, message: `Rage: ${state.world.hud.rage}%!` }; }
      if (key === "level") { state.world.hud.level = Math.max(1, Math.round(num)); return { ok: true, message: `Level: ${state.world.hud.level}!` }; }
      if (key === "atk") { state.world.hud.atkUnlocked = true; state.world.hud.atk = Math.max(1, Math.round(num)); if (hadOperator) state.world.hud.formulaTested = true; SM.spawnFloatingText(`ATK ${state.world.hud.atk}`, "#fbbf24", 350); return { ok: true, message: `ATK: ${state.world.hud.atk}!` }; }
      if (key === "gold") { state.world.hud.goldUnlocked = true; state.world.hud.gold = Math.max(0, Math.round(num)); SM.spawnFloatingText(`+${state.world.hud.gold} GOLD`, "#facc15", 390); return { ok: true, message: `Gold: ${state.world.hud.gold}!` }; }
      if (key === "enemy_hp") { state.world.combat.enemyHp = Math.max(1, Math.round(num)); state.world.combat.enemyMaxHp = Math.max(state.world.combat.enemyMaxHp, state.world.combat.enemyHp); return { ok: true, message: `Enemy HP: ${state.world.combat.enemyHp}!` }; }
      if (key === "crit_rate") { state.world.combat.critRate = Math.max(0, Math.min(100, Math.round(num))); state.world.combat.critCoded = true; return { ok: true, message: `Crit Chance: ${state.world.combat.critRate}%!` }; }

      if (hadOperator) state.world.hud.formulaTested = true;
      return { ok: true, message: `Stored variable ${key} = ${num}.` };
    }

    return { ok: false, error: `Detective Clue: I didn't recognize "${line}". Check the Target Python Syntax box or click a Choice Chip!` };
  }

  function runCode(codeText, SM) {
    const rawLines = String(codeText || "").split(/\r?\n/);
    const messages = [];
    let executedAny = false;

    for (let i = 0; i < rawLines.length; i++) {
      const raw = rawLines[i];
      const trimmed = raw.trim();
      if (!trimmed) continue;
      executedAny = true;

      // Support 2-line indented block for def / while / for / if
      if (/^(def|while|for|if)\s+.+:$/.test(trimmed) && i + 1 < rawLines.length && /^\s+/.test(rawLines[i + 1])) {
        const body = rawLines[i + 1].trim();
        const res = executeSingleStatement(`${trimmed} ${body}`, SM);
        if (!res.ok) {
          SM.triggerHeroAction("debug", 1800);
          SM.setSpeech(`Line ${i + 1} clue: ${res.error}`, SM.SPEECH_DURATION_MS);
          window.CapyStudio.SFX.play("error");
          return { ok: false, line: i + 1, error: `Line ${i + 1}: ${res.error}` };
        }
        SM.recordScriptLine(trimmed);
        SM.recordScriptLine("    " + body);
        messages.push(res.message);
        i++;
        continue;
      }

      const res = executeSingleStatement(raw, SM);
      if (!res.ok) {
        const state = SM.getState();
        if (state.world.heroSpawned) {
          SM.triggerHeroAction("debug", 1800);
          SM.setSpeech(`Line ${i + 1} clue: ${res.error}`, SM.SPEECH_DURATION_MS);
        }
        window.CapyStudio.SFX.play("error");
        return { ok: false, line: i + 1, error: `Line ${i + 1}: ${res.error}` };
      }
      if (!res.skipped) {
        SM.recordScriptLine(raw);
        messages.push(res.message);
      }
    }

    if (!executedAny) return { ok: false, error: "Type a line of Python or click a Choice Chip first, then press Run!" };
    window.CapyStudio.SFX.play("compile");
    SM.notify();
    return { ok: true, message: messages[messages.length - 1] || "Python spell executed!" };
  }

  return { runCode, advanceDay, registerCommand, registerProperty };
})();
