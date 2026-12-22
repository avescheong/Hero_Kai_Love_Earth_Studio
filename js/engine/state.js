// Additive Empty-Void WorldState (v2.2 Penang15 QA) + 3-Slot Save/Load + JSON/PY Export
window.CapyStudio = window.CapyStudio || {};

window.CapyStudio.StateManager = (function () {
  const SLOT_PREFIX = "love_earth_studio_slot_";
  const SPEECH_DURATION_MS = 10000;

  function createEmptyVoidState() {
    return {
      version: "2.8.0-PENANG15-BILINGUAL",
      lang: "en",
      mode: "develop",
      speed: 1.0,
      zInspector: false,
      activePhase: 1,
      activeStepId: "1.1",
      activeTier: "apprentice",
      completedSteps: {},

      world: {
        gridOn: false,
        gridActivated: false,
        biome: null,
        sky: null,
        weather: "none",
        logUnlocked: false,
        heroSpawned: false,
        heroName: "Hero Kai",
        heroAction: "idle",
        heroActionUntil: 0,
        dayUnlocked: false,
        day: 0,
        maxDays: 60,
        nextDayUnlocked: false,
        marchOffset: 0,
        marchUntil: 0,
        ambientScroll: false,
        speedCoded: false,
        ecoHealth: 35,

        hud: {
          hpUnlocked: false, hp: 0, maxHp: 100,
          shieldUnlocked: false, shield: 0,
          rageUnlocked: false, rage: 0,
          atkUnlocked: false, atk: 0, level: 1,
          goldUnlocked: false, gold: 0,
          formulaTested: false
        },

        armory: { weapon: null, armor: null, shieldGear: null, loadoutTuple: null, flashUntil: 0 },
        road: { prop: null, propActive: false, pickup: null, pickupCollected: false, campfireChoiceMade: false,
          resolvedLandmarks: {}, shrineVisited: false, ecoCleanDone: false },

        combat: {
          enemyKey: null, enemyHp: 0, enemyMaxHp: 0, enemyShields: 0, enemyMaxShields: 0, enemyMuted: false, hitsTaken: 0, koCount: 0,
          enemyAttackUntil: 0, enemyHitUntil: 0, heroHitUntil: 0,
          critRate: 15, critCoded: false, battleTriggered: false,
          parryEnabled: false, parryWindowUntil: 0, parrySucceeded: false,
          status: null, statusTested: false, cleansed: false, cleanseFxUntil: 0,
          calloutKey: null, calloutUntil: 0
        },

        magic: { equippedSchool: null, spellCastCount: 0, ultimateCast: false, commentMuteUsed: false, auraUntil: 0 },
        draft: { skillPool: [], draftedSkills: [], synergies: [], wheelSpun: false, chestOpened: false },
        companions: { stringUnlocked: false, mantisUnlocked: false, tagInCount: 0, forLoopUsed: false, mount: null, petFlashUntil: 0, petFlashWho: null, lastTagIn: null, lastTagInTurn: -99, turnCounter: 0 },
        fxOverlay: null,

        boss: {
          scheduledDay: null,
          scheduledKey: null,
          active: false,
          staggerPips: 3,
          maxStaggerPips: 3,
          whileLoopUsed: false,
          purifyFnDefined: false,
          purifyFnBody: null,
          purified: false
        },

        publish: {
          gameTitle: "",
          author: "",
          difficulty: "normal",
          difficultyCoded: false,
          passportViewed: false,
          playtestChecked: false,
          published: false
        }
      },

      vars: {},
      scriptHistory: [],
      logs: [],
      speech: { text: "", expiresAt: 0 },
      floatingTexts: []
    };
  }

  let state = createEmptyVoidState();
  const listeners = [];

  function subscribe(fn) { listeners.push(fn); }
  function notify() { listeners.forEach((fn) => fn(state)); }
  function getState() { return state; }
  function resetToEmptyVoid() { state = createEmptyVoidState(); notify(); }

  function setSpeech(text, durationMs) {
    state.speech = { text: String(text || ""), expiresAt: performance.now() + (durationMs || SPEECH_DURATION_MS) };
    notify();
  }

  function addLog(tag, message, kind) {
    state.world.logUnlocked = true;
    state.logs.unshift({ tag: tag || "STORY", message: String(message), kind: kind || "story", day: state.world.day > 0 ? state.world.day : null });
    if (state.logs.length > 90) state.logs.length = 90;
    notify();
  }

  function spawnFloatingText(text, color, xPos, yPos) {
    const now = performance.now();
    const baseX = xPos || 360;
    const lane = baseX < 500 ? "hero" : (baseX > 740 ? "enemy" : "banner");
    const activeInLane = state.floatingTexts.filter((ft) => ft.lane === lane && (now - ft.bornAt) < 900).length;
    const staggeredY = Math.max(155, (yPos || 430) - activeInLane * 28);
    state.floatingTexts.push({
      text: String(text),
      color: color || "#34d399",
      lane,
      x: baseX + (activeInLane % 2 === 0 ? -6 : 6),
      y: staggeredY,
      bornAt: now,
      duration: 1450
    });
    if (state.floatingTexts.length > 5) {
      state.floatingTexts.splice(0, state.floatingTexts.length - 5);
    }
  }

  function triggerHeroAction(action, durationMs) {
    state.world.heroAction = action;
    state.world.heroActionUntil = performance.now() + (durationMs || 1200);
    if (action === "walk") state.world.marchUntil = performance.now() + (durationMs || 1400);
  }

  function triggerCallout(calloutKey, durationMs) {
    state.world.combat.calloutKey = calloutKey;
    state.world.combat.calloutUntil = performance.now() + (durationMs || 1000);
  }

  function triggerFxOverlay(type, label, sheetKey, durationMs) {
    state.world.fxOverlay = {
      type,
      label: label || "",
      sheetKey: sheetKey || null,
      bornAt: performance.now(),
      until: performance.now() + (durationMs || 2400)
    };
  }

  function recordScriptLine(line) {
    const clean = line.trim();
    if (!clean) return;
    if (state.scriptHistory[state.scriptHistory.length - 1] !== clean) state.scriptHistory.push(clean);
  }

  function serializeForSave() {
    return JSON.stringify({
      savedAt: new Date().toISOString(),
      version: state.version,
      mode: state.mode,
      speed: state.speed,
      activePhase: state.activePhase,
      activeStepId: state.activeStepId,
      activeTier: state.activeTier,
      completedSteps: state.completedSteps,
      world: state.world,
      vars: state.vars,
      scriptHistory: state.scriptHistory,
      logs: state.logs.slice(0, 40)
    }, null, 2);
  }

  function loadFromSerialized(rawJson) {
    const parsed = JSON.parse(rawJson);
    const fresh = createEmptyVoidState();
    state = {
      ...fresh,
      ...parsed,
      world: {
        ...fresh.world,
        ...(parsed.world || {}),
        hud: { ...fresh.world.hud, ...((parsed.world && parsed.world.hud) || {}) },
        armory: { ...fresh.world.armory, ...((parsed.world && parsed.world.armory) || {}) },
        road: { ...fresh.world.road, ...((parsed.world && parsed.world.road) || {}) },
        combat: { ...fresh.world.combat, ...((parsed.world && parsed.world.combat) || {}) },
        magic: { ...fresh.world.magic, ...((parsed.world && parsed.world.magic) || {}) },
        draft: { ...fresh.world.draft, ...((parsed.world && parsed.world.draft) || {}) },
        companions: { ...fresh.world.companions, ...((parsed.world && parsed.world.companions) || {}) },
        boss: { ...fresh.world.boss, ...((parsed.world && parsed.world.boss) || {}) },
        publish: { ...fresh.world.publish, ...((parsed.world && parsed.world.publish) || {}) }
      }
    };
    notify();
    return true;
  }

  function saveSlot(slotNum) {
    localStorage.setItem(SLOT_PREFIX + slotNum, serializeForSave());
  }

  function loadSlot(slotNum) {
    const raw = localStorage.getItem(SLOT_PREFIX + slotNum);
    if (!raw) return false;
    return loadFromSerialized(raw);
  }

  function getSlotMeta(slotNum) {
    const raw = localStorage.getItem(SLOT_PREFIX + slotNum);
    if (!raw) return null;
    try {
      const p = JSON.parse(raw);
      return { savedAt: p.savedAt, completedCount: Object.keys(p.completedSteps || {}).length, biome: p.world && p.world.biome };
    } catch (e) { return null; }
  }

  function buildPythonExport() {
    const header = [
      "# ==================================================================",
      "# Hero Kai: Love & Earth Studio (v2.8 Penang 15-Biome Edition)",
      `# Exported: ${new Date().toISOString()}`,
      `# Progress: ${Object.keys(state.completedSteps).length} / 60 Steps`,
      "# ==================================================================",
      ""
    ];
    return header.concat(state.scriptHistory).join("\n") + "\n";
  }

  return {
    SPEECH_DURATION_MS,
    subscribe,
    notify,
    getState,
    resetToEmptyVoid,
    setSpeech,
    addLog,
    spawnFloatingText,
    triggerHeroAction,
    triggerCallout,
    triggerFxOverlay,
    recordScriptLine,
    serializeForSave,
    loadFromSerialized,
    saveSlot,
    loadSlot,
    getSlotMeta,
    buildPythonExport
  };
})();
