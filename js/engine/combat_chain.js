// Deterministic Combat Event Chain (v2.4): Real KO, Breakable Eco-Shields, Penang Landmark Modifiers, Timed Parry & Twin Eco-Assist
window.CapyStudio = window.CapyStudio || {};

window.CapyStudio.CombatChain = (function () {
  const Catalog = window.CapyStudio.Catalog;
  const SFX = window.CapyStudio.SFX;

  function getLandmarkBonus(state) {
    const bk = state.world.biome;
    return (bk && Catalog.LANDMARK_BONUSES && Catalog.LANDMARK_BONUSES[bk]) ? Catalog.LANDMARK_BONUSES[bk] : null;
  }

  function boostEcoHealth(state, delta) {
    state.world.ecoHealth = Math.min(100, Math.max(0, (state.world.ecoHealth || 35) + delta));
  }

  function getTotalAtk(state) {
    const base = Math.max(10, state.world.hud.atk || 15);
    const wCfg = state.world.armory.weapon ? Catalog.WEAPONS[state.world.armory.weapon] : null;
    const wBonus = wCfg ? wCfg.atkBonus : 0;
    const skillBonus = (state.world.draft.draftedSkills || []).reduce((acc, sk) => {
      const cfg = Catalog.SKILLS_DB[sk];
      return acc + (cfg && cfg.atkBonus ? cfg.atkBonus : 0);
    }, 0);
    const synBonus = (state.world.draft.synergies || []).length * 8;
    const lb = getLandmarkBonus(state);
    const mult = (lb && lb.type === "atkPct") ? lb.val : 1.0;
    return Math.round((base + wBonus + skillBonus + synBonus) * mult);
  }

  function ensureEnemy(state) {
    if (!state.world.combat.enemyKey || state.world.combat.enemyHp <= 0) {
      const key = state.world.combat.enemyKey || "plastic_blob";
      const cfg = Catalog.ENEMIES[key] || Catalog.ENEMIES.plastic_blob;
      state.world.combat.enemyKey = key;
      state.world.combat.enemyHp = cfg.hp;
      state.world.combat.enemyMaxHp = cfg.hp;
      state.world.combat.enemyShields = cfg.ecoShields || (cfg.isBoss ? 3 : 1);
      state.world.combat.enemyMaxShields = state.world.combat.enemyShields;
      state.world.combat.hitsTaken = 0;
      state.world.combat.enemyMuted = false;
    }
  }

  // v2.4 Breakable Eco-Shield Damage Model (replaces flat 5-hit clamp!)
  function applyEnemyDamage(c, rawDmg, opts) {
    const options = opts || {};
    c.hitsTaken = (c.hitsTaken || 0) + 1;
    let dmg = Math.max(1, Math.round(rawDmg));
    let brokeShield = false;

    if ((c.enemyShields || 0) > 0) {
      if (options.breaksShield) {
        c.enemyShields = Math.max(0, c.enemyShields - 1);
        brokeShield = true;
        dmg = Math.round(dmg * 1.45);
      } else {
        // Guarded by Eco-Shield until cracked by weakness tool, Eco-Skill, or Parry
        dmg = Math.max(1, Math.round(dmg * 0.6));
      }
    }
    c.enemyHp = Math.max(0, c.enemyHp - dmg);
    c.enemyHitUntil = performance.now() + 420;
    return { dmg, brokeShield };
  }

  function applyLandmarkPassive(state, SM) {
    const lb = getLandmarkBonus(state);
    if (!lb) return;
    if (lb.type === "shield") {
      state.world.hud.shieldUnlocked = true;
      state.world.hud.shield += lb.val;
    } else if (lb.type === "heal" && state.world.hud.hpUnlocked) {
      state.world.hud.hp = Math.min(state.world.hud.maxHp, state.world.hud.hp + lb.val);
    } else if (lb.type === "harmony") {
      state.world.hud.rageUnlocked = true;
      state.world.hud.rage = Math.min(100, (state.world.hud.rage || 0) + lb.val);
    } else if (lb.type === "gold") {
      state.world.hud.goldUnlocked = true;
      state.world.hud.gold += lb.val;
    }
  }

  function handleRealKO(state, SM, eCfg) {
    state.world.combat.koCount = (state.world.combat.koCount || 0) + 1;
    state.world.combat.status = null;
    state.world.hud.hp = Math.max(25, Math.round((state.world.hud.maxHp || 100) * 0.6));
    state.world.hud.shield = Math.max(state.world.hud.shield || 0, 20);
    if (state.world.dayUnlocked && state.world.day < (state.world.maxDays || 60)) {
      const prevBlock = Math.floor((Math.max(1, state.world.day) - 1) / 4);
      state.world.day += 1;
      const newBlock = Math.floor((state.world.day - 1) / 4);
      if (newBlock !== prevBlock && Catalog.PENANG_JOURNEY_ORDER) {
        const nextBiome = Catalog.PENANG_JOURNEY_ORDER[newBlock % Catalog.PENANG_JOURNEY_ORDER.length];
        if (nextBiome) { state.world.biome = nextBiome; state.vars.biome = nextBiome; }
      }
    }
    SM.triggerCallout("vfx_lotus", 1400);
    SM.spawnFloatingText("🍵 TZU CHI TEA REST (+60% HP)", "#34d399", 360, 340);
    SM.setSpeech("I reached 0 HP! Resting with warm herbal tea at Tzu Chi Tea Stand to regroup (+1 Day).", 6500);
    SM.addLog("KO-REST", `Hero Kai fell to 0 HP against ${eCfg.label} and rested at the Tzu Chi Tea Stand (+60% HP, +20 Shield, +1 Day).`, "day");
    SFX.play("magic");
  }

  function runBattleTurn(SM, forceCrit) {
    const state = SM.getState();
    ensureEnemy(state);
    const c = state.world.combat;
    const eCfg = Catalog.ENEMIES[c.enemyKey] || Catalog.ENEMIES.plastic_blob;
    const wCfg = state.world.armory.weapon ? Catalog.WEAPONS[state.world.armory.weapon] : null;
    const lb = getLandmarkBonus(state);

    state.world.companions.turnCounter = (state.world.companions.turnCounter || 0) + 1;
    c.battleTriggered = true;

    const totalAtk = getTotalAtk(state);
    const critBonus = (lb && lb.tag && lb.tag.includes("Turtle")) ? 10 : 0;
    const isCrit = Boolean(forceCrit) || Math.random() * 100 < (c.critRate + critBonus);
    const isWeakness = Boolean(eCfg.weakness && state.world.armory.weapon === eCfg.weakness);
    let rawDmg = isCrit ? Math.round(totalAtk * 1.9) : totalAtk;
    if (isWeakness) rawDmg = Math.round(rawDmg * 1.25);

    const hitRes = applyEnemyDamage(c, rawDmg, { breaksShield: isWeakness || isCrit });
    const dmg = hitRes.dmg;

    state.world.hud.rageUnlocked = true;
    state.world.hud.rage = Math.min(100, (state.world.hud.rage || 0) + 25);
    applyLandmarkPassive(state, SM);
    boostEcoHealth(state, 12);

    const actionAnim = (wCfg && wCfg.action) || (wCfg && wCfg.sheet === "kai_hammer" ? "hammer" : "sword");
    SM.triggerHeroAction(actionAnim, 900);
    SM.triggerCallout(isCrit || hitRes.brokeShield ? "vfx_crit" : (wCfg ? wCfg.callout : "vfx_pow"), 900);
    const tagTxt = hitRes.brokeShield ? `SHIELD CRACK! -${dmg}` : (isCrit ? `CRIT! -${dmg}` : `-${dmg}`);
    SM.spawnFloatingText(tagTxt, hitRes.brokeShield ? "#38bdf8" : (isCrit ? "#facc15" : "#fb7185"), 870, 395);
    SFX.play(isCrit || hitRes.brokeShield ? "crit" : "hit");

    let summary = `${state.world.heroName} cleanses ${eCfg.label} for ${dmg} DMG${isCrit ? " (CRIT!)" : ""}${hitRes.brokeShield ? " [Eco-Shield Cracked!]" : ""}!`;

    if (c.enemyHp <= 0) {
      state.world.hud.goldUnlocked = true;
      state.world.hud.gold += 30;
      boostEcoHealth(state, 28);
      SM.triggerCallout("vfx_boom", 1000);
      SM.spawnFloatingText("+30 GOLD · ECO-VICTORY!", "#facc15", 860, 355);
      const label = (eCfg && eCfg.label) || "Pollution Monster";
    SM.addLog("VICTORY", `Purified ${label} in ${c.hitsTaken} hits! Penang Eco-Health rose to ${state.world.ecoHealth}% (+30 Gold).`, "stat");
      summary += ` ${eCfg.label} purified (+30 Gold)!`;
    } else {
      const now = performance.now();
      c.enemyAttackUntil = now + 850;
      c.heroHitUntil = now + 750;
      c.parryWindowUntil = now + 2200;
      const incoming = c.enemyMuted ? Math.round(eCfg.atk * 0.4) : eCfg.atk;
      if (!state.world.hud.hpUnlocked) {
        state.world.hud.hpUnlocked = true;
        if (state.world.hud.hp <= 0) { state.world.hud.hp = 100; state.world.hud.maxHp = 100; }
      }
      let rem = incoming;
      if (state.world.hud.shield > 0) {
        const absorbed = Math.min(state.world.hud.shield, rem);
        state.world.hud.shield -= absorbed;
        rem -= absorbed;
      }
      // REAL KO (no Math.max(10, ...) immortality!)
      state.world.hud.hp = Math.max(0, state.world.hud.hp - rem);
      if (state.world.hud.hp <= 0) {
        handleRealKO(state, SM, eCfg);
        summary += " Hero Kai reached 0 HP and rested at Tzu Chi Tea Stand!";
      } else {
        SM.spawnFloatingText(`⚡ RETALIATE -${incoming}`, "#fb7185", 380, 385);
        SM.addLog("BATTLE", `${summary} ${eCfg.label} retaliates for ${incoming}${c.enemyMuted ? " (Muted!)" : ""}!`, "day");
        summary += ` ${eCfg.label} retaliates for -${incoming}!`;
      }
    }

    SM.notify();
    return summary;
  }

  function checkEnemyVictory(state, SM, eCfg) {
    const c = state.world.combat;
    if (c.enemyHp > 0) return false;
    state.world.hud.goldUnlocked = true;
    state.world.hud.gold += 30;
    boostEcoHealth(state, 28);
    SM.triggerCallout("vfx_boom", 1000);
    SM.spawnFloatingText("+30 GOLD · ECO-VICTORY!", "#facc15", 860, 355);
    const label = (eCfg && eCfg.label) || "Pollution Monster";
    SM.addLog("VICTORY", `Purified ${label} in ${c.hitsTaken} hits! Penang Eco-Health rose to ${state.world.ecoHealth}% (+30 Gold).`, "stat");
    return true;
  }

  function triggerParryCounter(SM) {
    const state = SM.getState();
    ensureEnemy(state);
    const c = state.world.combat;
    const now = performance.now();
    const isPerfect = now < (c.parryWindowUntil || 0);
    c.parryEnabled = true;
    c.parrySucceeded = true;
    c.parryWindowUntil = 0;

    const mult = isPerfect ? 1.85 : 1.25;
    const rawDmg = Math.round(getTotalAtk(state) * mult);
    const hitRes = applyEnemyDamage(c, rawDmg, { breaksShield: true });
    if (isPerfect) {
      state.world.hud.shieldUnlocked = true;
      state.world.hud.shield += 15;
      if (window.CapyStudio.RendererZ8) window.CapyStudio.RendererZ8.triggerConfetti(26);
    }
    boostEcoHealth(state, isPerfect ? 16 : 10);
    SM.triggerHeroAction("parry", 1100);
    SM.triggerCallout("vfx_crit", 950);
    SM.spawnFloatingText(isPerfect ? `PERFECT PARRY! -${hitRes.dmg}` : `PARRY -${hitRes.dmg}`, "#facc15", 860, 390);
    SFX.play("parry");
    SM.addLog("PARRY :", isPerfect ? `PERFECT Golden Colon Parry! Cracked Eco-Shield, +15 Shield & countered for ${hitRes.dmg} DMG!` : `Wash & Shield Parry countered for ${hitRes.dmg} DMG!`, "stat");
    checkEnemyVictory(state, SM, Catalog.ENEMIES[c.enemyKey] || Catalog.ENEMIES.plastic_blob);
    SM.notify();
    return isPerfect ? `PERFECT Parry! +15 Shield & ${hitRes.dmg} DMG counter!` : `Wash & Shield Parry countered for ${hitRes.dmg} DMG!`;
  }

  function applyStatus(SM, statusKey) {
    const state = SM.getState();
    const cfg = Catalog.STATUSES[statusKey];
    if (!cfg) return null;
    state.world.combat.status = statusKey;
    state.world.combat.statusTested = true;
    state.world.combat.cleanseFxUntil = 0;
    SM.spawnFloatingText(`${cfg.icon} ${cfg.label}`, cfg.color, 360, 365);
    SM.addLog("STATUS", `Hero Kai afflicted with ${cfg.label}: ${cfg.desc}`, "day");
    SFX.play("error");
    SM.notify();
    return `Status applied: ${cfg.label} (${cfg.desc})`;
  }

  function cleanseStatus(SM) {
    const state = SM.getState();
    const prev = state.world.combat.status;
    state.world.combat.status = null;
    state.world.combat.cleansed = true;
    state.world.combat.cleanseFxUntil = performance.now() + 2600;
    state.world.hud.shieldUnlocked = true;
    state.world.hud.shield += 25;
    boostEcoHealth(state, 15);
    SM.triggerCallout("vfx_lotus", 1300);
    SM.spawnFloatingText("🪷 CLEANSED +25 SHIELD", "#f472b6", 360, 370);
    SFX.play("magic");
    SM.addLog("LOTUS", `Compassionate Lotus Sanctuary cleansed ${prev || "all debuffs"} & granted +25 Shield!`, "stat");
    SM.notify();
    return "Lotus Sanctuary cleansed all debuffs and granted +25 Shield!";
  }

  function castMagic(SM, schoolKey) {
    const state = SM.getState();
    const mCfg = Catalog.MAGIC_SCHOOLS[schoolKey];
    if (!mCfg) return { ok: false, error: `Unknown magic school "${schoolKey}".` };

    if (state.world.combat.status === "silence" && schoolKey !== "lotus") {
      return { ok: false, error: 'Hero Kai is Silenced! Cast cleanse() or eat orange_tea first to unlock magic!' };
    }

    ensureEnemy(state);
    const lb = getLandmarkBonus(state);
    const magicMult = (lb && lb.type === "magicPct") ? lb.val : 1.0;
    const rawDmg = Math.round(getTotalAtk(state) * mCfg.dmgMult * magicMult);
    const hitRes = applyEnemyDamage(state.world.combat, rawDmg, { breaksShield: true });
    const dmg = hitRes.dmg;
    state.world.magic.equippedSchool = schoolKey;
    state.world.magic.spellCastCount += 1;
    state.world.magic.auraUntil = performance.now() + 2200;
    boostEcoHealth(state, mCfg.ultimate ? 30 : 14);

    if (mCfg.ultimate) {
      state.world.magic.ultimateCast = true;
      state.world.hud.rage = 0;
      SM.triggerHeroAction("magic_ouroboros", 1600);
      SM.triggerCallout("vfx_boom", 1400);
      if (window.CapyStudio.RendererZ8) window.CapyStudio.RendererZ8.triggerConfetti(55);
      SFX.play("ultimate");
    } else if (mCfg.mutes) {
      state.world.combat.enemyMuted = true;
      state.world.magic.commentMuteUsed = true;
      SM.triggerHeroAction("magic_mute", 1400);
      SM.triggerCallout("vfx_pow", 1100);
      SFX.play("magic");
    } else if (schoolKey === "fire" || schoolKey === "lightning") {
      SM.triggerHeroAction("magic_fire", 1400);
      SM.triggerCallout("vfx_sunbeam", 1200);
      SFX.play("magic");
    } else if (schoolKey === "lotus") {
      cleanseStatus(SM);
      state.world.hud.hp = Math.min(state.world.hud.maxHp, state.world.hud.hp + (mCfg.heal || 25));
      SM.triggerHeroAction("magic_starlight", 1300);
      checkEnemyVictory(state, SM, Catalog.ENEMIES[state.world.combat.enemyKey] || Catalog.ENEMIES.plastic_blob);
      SM.notify();
      return { ok: true, message: `Cast ${mCfg.label}! Healed +25 HP & dealt ${dmg} purifying DMG!` };
    } else {
      SM.triggerHeroAction("magic_starlight", 1400);
      SM.triggerCallout(mCfg.vfx || "vfx_sunbeam", 1200);
      SFX.play("magic");
    }

    SM.spawnFloatingText(`${mCfg.label} -${dmg}!`, mCfg.color, 860, 385);
    SM.addLog("MAGIC", `Cast ${mCfg.label} for ${dmg} DMG${hitRes.brokeShield ? " (Cracked Eco-Shield!)" : ""}!`, "story");
    checkEnemyVictory(state, SM, Catalog.ENEMIES[state.world.combat.enemyKey] || Catalog.ENEMIES.plastic_blob);
    SM.notify();
    return { ok: true, message: `Cast ${mCfg.label} for ${dmg} DMG!` };
  }

  function triggerCompanionTagIn(SM, which) {
    const state = SM.getState();
    const comp = state.world.companions;
    const who = which || (comp.stringUnlocked ? "string" : "baby_mantis");
    if (who === "string" && !comp.stringUnlocked) {
      return 'Unlock String first with pet_name = "String"!';
    }
    if (who === "baby_mantis" && !comp.mantisUnlocked) {
      return 'Unlock Baby Mantis first with guardian = "baby_mantis"!';
    }
    ensureEnemy(state);
    const cfg = Catalog.COMPANIONS[who];
    const turn = comp.turnCounter || 0;
    const prevTagTurn = (comp.lastTagInTurn !== undefined && comp.lastTagInTurn !== null) ? comp.lastTagInTurn : -99;
    const isTwinCombo = Boolean(comp.lastTagIn && comp.lastTagIn !== who && (turn - prevTagTurn) <= 2 && comp.lastTwinTurn !== turn);

    let rawDmg = cfg.atkBonus + Math.round(getTotalAtk(state) * 0.55);
    if (isTwinCombo) rawDmg = Math.round(rawDmg * 1.3);
    const hitRes = applyEnemyDamage(state.world.combat, rawDmg, { breaksShield: isTwinCombo });
    const dmg = hitRes.dmg;

    // Distinct companion perks
    let perkTxt = "";
    if (who === "string") {
      state.world.hud.shieldUnlocked = true;
      state.world.hud.shield += 15;
      state.world.hud.goldUnlocked = true;
      state.world.hud.gold += 10;
      perkTxt = " +15 Shield & +10G";
    } else {
      state.world.hud.hpUnlocked = true;
      state.world.hud.hp = Math.min(state.world.hud.maxHp || 100, (state.world.hud.hp || 80) + 15);
      perkTxt = " +15 HP Sprout";
    }
    if (isTwinCombo) {
      comp.lastTwinTurn = turn;
      state.world.hud.rageUnlocked = true;
      state.world.hud.rage = Math.min(100, (state.world.hud.rage || 0) + 15);
      if (window.CapyStudio.RendererZ8) window.CapyStudio.RendererZ8.triggerConfetti(35);
      perkTxt += " · TWIN ECO-ASSIST!";
    }

    comp.tagInCount += 1;
    comp.petFlashWho = who;
    comp.petFlashUntil = performance.now() + 900;
    comp.lastTagIn = who;
    comp.lastTagInTurn = turn;
    boostEcoHealth(state, isTwinCombo ? 18 : 10);

    SM.triggerCallout("vfx_pow", 750);
    SM.spawnFloatingText(`${cfg.name} -${dmg}${isTwinCombo ? " TWIN!" : ""}`, cfg.color, 860, 360);
    SFX.play("tagin");
    SM.addLog("TAG-IN", `${cfg.name} (${cfg.role}) dealt ${dmg} DMG!${perkTxt}`, "stat");
    checkEnemyVictory(state, SM, Catalog.ENEMIES[state.world.combat.enemyKey] || Catalog.ENEMIES.plastic_blob);
    SM.notify();
    return `${cfg.name} Tag-In dealt ${dmg} DMG!${perkTxt}`;
  }

  // v2.4 Python Tactics Auto-Battler Turn
  function runAutoTacticsTurn(SM) {
    const state = SM.getState();
    const hud = state.world.hud;
    const c = state.world.combat;
    if (c.status) {
      return `🤖 Tactics [if status: cleanse()] → ${cleanseStatus(SM)}`;
    }
    if (hud.hpUnlocked && hud.hp < Math.round((hud.maxHp || 100) * 0.4)) {
      hud.hp = Math.min(hud.maxHp, hud.hp + 35);
      SM.triggerHeroAction("eat", 900);
      SM.spawnFloatingText("🥟 AUTO-BAO +35 HP", "#34d399", 360, 370);
      SM.addLog("TACTICS", 'Auto-Tactics ran `if hp < 40%: eat("bao")` (+35 HP)!', "stat");
      SFX.play("stat");
      SM.notify();
      return '🤖 Tactics [if hp < 40%: eat("bao")] → Restored +35 HP!';
    }
    if ((hud.rage || 0) >= 100) {
      const res = castMagic(SM, "ouroboros");
      return `🤖 Tactics [if harmony == 100: cast("ouroboros")] → ${res.message}`;
    }
    if (performance.now() < (c.parryWindowUntil || 0)) {
      return `🤖 Tactics [if parry_window: parry()] → ${triggerParryCounter(SM)}`;
    }
    if ((c.enemyShields || 0) > 0 && state.world.magic.equippedSchool) {
      const res = castMagic(SM, state.world.magic.equippedSchool);
      return `🤖 Tactics [if enemy_shield > 0: cast()] → ${res.message}`;
    }
    return `🤖 Tactics [else: battle()] → ${runBattleTurn(SM, false)}`;
  }

  return {
    getLandmarkBonus,
    getTotalAtk,
    runBattleTurn,
    triggerParryCounter,
    applyStatus,
    cleanseStatus,
    castMagic,
    triggerCompanionTagIn,
    runAutoTacticsTurn
  };
})();
