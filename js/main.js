// Main Bootstrapper (v2.0 Deluxe — Playtest Theater, X-Ray Beams, Confetti, Streak, Instant Demos & Popover)
(function () {
  const Assets = window.CapyStudio.AssetManager;
  const Catalog = window.CapyStudio.Catalog;
  const SM = window.CapyStudio.StateManager;
  const Parser = window.CapyStudio.Parser;
  const Combat = window.CapyStudio.CombatChain;
  const Reg = window.CapyStudio.ModuleRegistry;
  const Renderer = window.CapyStudio.RendererZ8;
  const Sidebar = window.CapyStudio.MissionSidebar;
  const Dock = window.CapyStudio.DockUI;
  const DraftModal = window.CapyStudio.DraftModal;
  const Exporter = window.CapyStudio.ExportBuilder;
  const SFX = window.CapyStudio.SFX;

  let codingStreak = 0;
  let lastSubmittedCode = "";
  let toastTimer = null;

  // Instant Showcase Demo Scripts (Fix #8)
  const DEMO_COMBAT_SCRIPT = [
    'stage_grid("off")', 'set_biome("penang_first_bridge")', 'scroll_biome("on")', 'sky = "day"', 'weather = "dandelion"',
    'print("Showcase Demo: Penang 1st Bridge Seamless 21:9 Eco Adventure")',
    'hero = "kai"', 'kai.say("Welcome! Try clicking Battle Turn, Parry, or the glowing Crate!")',
    'day = 18', 'max_days = 60', 'next_day()', 'speed = 1.0',
    'hp = 120', 'shield = 45', 'rage = 75', 'level = 5', 'atk = 15 + level * 4', 'gold = 120',
    'weapon = "watering_can"', 'armor = "volunteer_vest"', 'shield_gear = "solar_aegis"', 'loadout = (weapon, armor)', 'print(loadout)',
    'prop = "recycling_station"', 'pickup = "veggie_bento"', 'choose("bao")', 'visit_shrine()',
    'enemy = "ewaste_golem"', 'enemy_hp = 320', 'crit_rate = 40', 'battle()', 'parry = "on"',
    'magic = "starlight"', 'skills = ["dagger", "lightning", "lotus"]', 'pet_name = "String"'
  ].join("\n");

  const DEMO_BOSS_SCRIPT = DEMO_COMBAT_SCRIPT + "\n" + [
    'guardian = "baby_mantis"', 'mount = "golden_capy"', 'rage = 100',
    'schedule_boss(60, "bug_king")', 'day = 60', 'spawn_boss("bug_king")',
    'game_title = "Hero Kai: Citadel Showdown"', 'author = "Demo Showcase"',
    'kai.say("Day 60 Boss Ready! Run while stagger > 0: break_stagger() or click Battle!")'
  ].join("\n");

  let lastFocusedBeforeModal = null;

  let activeLandmarkCtx = null;

  function renderLandmarkCardContent() {
    if (!activeLandmarkCtx) return;
    const st = SM.getState();
    const isZh = st.lang === "zh";
    const { bk, claimKey, bCfg, lb, ev, zhEv } = activeLandmarkCtx;
    const titleStr = isZh && zhEv ? zhEv.title : bCfg.title;
    const promptStr = isZh && zhEv ? zhEv.prompt : ev.prompt;
    const labelA = isZh && zhEv ? zhEv.aLabel : ev.a.label;
    const labelB = isZh && zhEv ? zhEv.bLabel : ev.b.label;
    const logA = isZh && zhEv ? zhEv.aLog : ev.a.log;
    const logB = isZh && zhEv ? zhEv.bLog : ev.b.log;

    document.getElementById("lcc-badge").textContent = `🗺️ ${titleStr}${lb ? " · " + lb.tag : ""}`;
    document.getElementById("lcc-prompt").textContent = promptStr;
    const langBtn = document.getElementById("lcc-lang-btn");
    if (langBtn) langBtn.textContent = isZh ? "🌐 EN" : "🌐 中文";
    const btnA = document.getElementById("lcc-opt-a");
    const btnB = document.getElementById("lcc-opt-b");
    btnA.textContent = labelA;
    btnB.textContent = labelB;
    btnA.onclick = () => resolveLandmarkChoice(Object.assign({}, ev.a, { log: logA, chosenLabel: labelA }), claimKey, bk);
    btnB.onclick = () => resolveLandmarkChoice(Object.assign({}, ev.b, { log: logB, chosenLabel: labelB }), claimKey, bk);
  }

  function toggleEventLanguage() {
    const st = SM.getState();
    st.lang = st.lang === "zh" ? "en" : "zh";
    const toolsLangBtn = document.getElementById("btn-lang-toggle");
    if (toolsLangBtn) {
      toolsLangBtn.textContent = st.lang === "zh" ? "🌐 Event Language: 繁體中文 / EN" : "🌐 Event Language: EN / 繁體中文";
    }
    const card = document.getElementById("landmark-choice-card");
    if (card && !card.classList.contains("hidden")) {
      renderLandmarkCardContent();
    }
    SM.notify();
  }

  function openLandmarkEvent() {
    const st = SM.getState();
    if (!st.world.biome) {
      Dock.setFeedback("hint", 'Paint a Penang biome first (e.g. biome = "penang_first_bridge") to unlock Landmark Kindness Events!');
      return;
    }
    const bk = st.world.biome;
    const claimKey = `${st.world.day || 0}:${bk}`;
    st.world.road.landmarkEventsClaimed = st.world.road.landmarkEventsClaimed || {};
    const bCfg = Catalog.BIOMES[bk] || { title: "Penang Eco-Landmark" };
    if (st.world.road.landmarkEventsClaimed[claimKey]) {
      Dock.setFeedback("hint", st.lang === "zh"
        ? `今天已完成「${(Catalog.LANDMARK_EVENTS_ZH && Catalog.LANDMARK_EVENTS_ZH[bk] ? Catalog.LANDMARK_EVENTS_ZH[bk].title : bCfg.title)}」善行任務！前進下一天或探索新地標吧。`
        : `You already completed today's kindness event at ${bCfg.title}! Advance a day or visit a new landmark.`);
      return;
    }
    const lb = Catalog.LANDMARK_BONUSES && Catalog.LANDMARK_BONUSES[bk];
    const ev = (Catalog.LANDMARK_EVENTS && Catalog.LANDMARK_EVENTS[bk]) || Catalog.LANDMARK_EVENTS.default;
    const zhEv = (Catalog.LANDMARK_EVENTS_ZH && Catalog.LANDMARK_EVENTS_ZH[bk]) || (Catalog.LANDMARK_EVENTS_ZH && Catalog.LANDMARK_EVENTS_ZH.default);
    const card = document.getElementById("landmark-choice-card");
    if (!card || !ev) return;
    lastFocusedBeforeModal = document.activeElement;
    activeLandmarkCtx = { bk, claimKey, bCfg, lb, ev, zhEv };
    renderLandmarkCardContent();
    card.classList.remove("hidden");
    document.getElementById("lcc-opt-a").focus();
  }

  function resolveLandmarkChoice(opt, claimKey, biomeKey) {
    const st = SM.getState();
    const bk = biomeKey || st.world.biome;
    if (claimKey) {
      st.world.road.landmarkEventsClaimed = st.world.road.landmarkEventsClaimed || {};
      st.world.road.landmarkEventsClaimed[claimKey] = true;
    }
    if (bk) {
      st.world.road.resolvedLandmarks = st.world.road.resolvedLandmarks || {};
      st.world.road.resolvedLandmarks[bk] = {
        choice: opt.chosenLabel || opt.label || "Kindness Act",
        day: st.world.day || 1,
        at: new Date().toISOString()
      };
    }
    if (opt.shield) { st.world.hud.shieldUnlocked = true; st.world.hud.shield += opt.shield; }
    if (opt.hp) { st.world.hud.hpUnlocked = true; st.world.hud.hp = Math.min(st.world.hud.maxHp || 100, (st.world.hud.hp || 75) + opt.hp); }
    const harmonyGain = opt.harmony || opt.rage || 0;
    if (harmonyGain) { st.world.hud.rageUnlocked = true; st.world.hud.rage = Math.min(100, (st.world.hud.rage || 0) + harmonyGain); }
    if (opt.gold) { st.world.hud.goldUnlocked = true; st.world.hud.gold += opt.gold; }
    if (opt.eco) { st.world.ecoHealth = Math.min(100, (st.world.ecoHealth || 35) + opt.eco); }
    document.getElementById("landmark-choice-card").classList.add("hidden");
    activeLandmarkCtx = null;
    if (lastFocusedBeforeModal && typeof lastFocusedBeforeModal.focus === "function") {
      try { lastFocusedBeforeModal.focus(); } catch (_) {}
      lastFocusedBeforeModal = null;
    }
    SM.triggerHeroAction("levelup", 1100);
    SM.spawnFloatingText(st.lang === "zh" ? "🌿 檳城善行印章 +1!" : "🌿 PENANG ECO-CHOICE!", "#34d399", 640, 290);
    SM.addLog("PENANG", opt.log, "stat");
    Renderer.triggerConfetti(35);
    SFX.play("stepComplete");
    SM.notify();
    Dock.setFeedback("success", opt.log);
  }

  function showStepToast(label) {
    const toast = document.getElementById("step-toast");
    const msg = document.getElementById("step-toast-msg");
    if (!toast || !msg) return;
    msg.textContent = `🌟 ${label} Complete!`;
    toast.classList.remove("hidden");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toast.classList.add("hidden"), 6500);
  }

  function updateStreakUI() {
    const pill = document.getElementById("streak-pill");
    if (!pill) return;
    pill.classList.toggle("hidden", codingStreak < 2);
    pill.textContent = `🔥 ${codingStreak} Streak`;
  }

  // Innovation #1: Determine X-Ray Beam target coordinates based on student's Python code
  function fireCodeBeamForText(codeText) {
    const t = codeText.toLowerCase();
    if (/hp|shield|rage|atk|gold/.test(t)) Renderer.triggerCodeBeam(280, 56, "#34d399", "HUD");
    else if (/enemy|boss|battle|attack|parry|stagger|cast|purify/.test(t)) {
      Renderer.triggerCodeBeam(880, 480, "#fb7185", "COMBAT");
      Renderer.triggerShake(7, 260);
    } else if (/pet_name|guardian|pet_tag_in/.test(t)) Renderer.triggerCodeBeam(230, 560, "#fbbf24", "COMPANION");
    else if (/prop|pickup|campfire|shrine/.test(t)) Renderer.triggerCodeBeam(590, 550, "#f59e0b", "PROP");
    else if (/hero|kai|weapon|armor|mount|status/.test(t)) Renderer.triggerCodeBeam(360, 490, "#38bdf8", "HERO");
    else Renderer.triggerCodeBeam(640, 320, "#a78bfa", "WORLD");
  }

  function evaluateAllStepCompletions() {
    const state = SM.getState();
    const allSteps = Reg.getAllSteps();
    const newlyCompleted = [];
    allSteps.forEach((step) => {
      if (!state.completedSteps[step.id] && step.validate(state)) {
        state.completedSteps[step.id] = true;
        newlyCompleted.push(step);
      }
    });
    if (newlyCompleted.length > 0) {
      codingStreak += newlyCompleted.length;
      updateStreakUI();
      const last = newlyCompleted[newlyCompleted.length - 1];
      const totalDone = Object.keys(state.completedSteps).length;
      showStepToast(`Step ${last.id}`);
      if (totalDone % 5 === 0) {
        SFX.play("phaseUp");
        Renderer.triggerConfetti(75);
        Renderer.triggerShake(6, 250);
        if (state.world.heroSpawned) {
          SM.triggerHeroAction("levelup", 1700);
          SM.setSpeech(`Phase ${last.phaseId} Complete! You mastered ${totalDone} / ${allSteps.length} Python steps!`, SM.SPEECH_DURATION_MS);
        }
      } else SFX.play("stepComplete");
    }
    return newlyCompleted;
  }

  window.CapyStudio.onExternalProgress = function () { evaluateAllStepCompletions(); SM.notify(); };

  function advanceToNextStep() {
    const state = SM.getState();
    const allSteps = Reg.getAllSteps();
    const idx = allSteps.findIndex((s) => s.id === state.activeStepId);
    if (idx >= 0 && idx < allSteps.length - 1) {
      const next = allSteps[idx + 1];
      state.activePhase = next.phaseId;
      state.activeStepId = next.id;
      const editor = document.getElementById("code-editor");
      editor.value = "";
      Dock.updateLineGutter(editor);
      document.getElementById("step-toast").classList.add("hidden");
      SM.notify();
    }
  }

  function syncUI(state) {
    Sidebar.render(state, () => Dock.renderChips(SM.getState()));
    Dock.renderLog(state);
    Dock.renderChips(state);

    const shell = document.getElementById("studio-app");
    const isPlay = state.mode === "playtest";
    shell.classList.toggle("playtest-theater", isPlay);
    document.getElementById("btn-exit-playtest").classList.toggle("hidden", !isPlay);
    document.getElementById("btn-mode-dev").classList.toggle("active", !isPlay);
    document.getElementById("btn-mode-play").classList.toggle("active", isPlay);
    document.getElementById("z-legend").classList.toggle("hidden", !state.zInspector);
    const pgSel = document.getElementById("penang-biome-select");
    if (pgSel && state.world.biome && Catalog.BIOMES[state.world.biome] && Catalog.BIOMES[state.world.biome].penang) {
      pgSel.value = state.world.biome;
    }
    const scrBtn = document.getElementById("btn-scroll-toggle");
    if (scrBtn) scrBtn.textContent = state.world.ambientScroll ? "♾️ Infinite Scroll: ON" : "♾️ Infinite Scroll: OFF";

    document.querySelectorAll(".speed-btn").forEach((b) => b.classList.toggle("active", Number(b.dataset.speed) === state.speed));
    const battleBtn = document.getElementById("btn-stage-battle");
    if (battleBtn && state.world.combat.enemyKey) {
      const alive = state.world.combat.enemyHp > 0 && !state.world.boss.purified;
      battleBtn.textContent = alive ? "🌿 Eco-Cleanse" : "⚔️ Next Encounter";
    }
    const tacBtn = document.getElementById("btn-stage-tactics");
    if (tacBtn) tacBtn.classList.toggle("hidden", !(state.world.combat.enemyKey && state.world.combat.enemyHp > 0 && !state.world.boss.purified));
    const evBtn = document.getElementById("btn-stage-event");
    if (evBtn) evBtn.classList.toggle("hidden", !state.world.biome);
  }

  function renderSaveSlots() {
    const container = document.getElementById("save-slots-list");
    const totalSteps = Reg.getAllSteps().length;
    container.innerHTML = "";
    [1, 2, 3].forEach((slot) => {
      const meta = SM.getSlotMeta(slot);
      const row = document.createElement("div");
      row.className = "save-slot-row";
      const info = meta ? `${meta.completedCount} / ${totalSteps} Steps · ${meta.biome || "Empty Void"} · ${new Date(meta.savedAt).toLocaleString()}` : "Empty Slot";
      const slotInfo = document.createElement("div");
      slotInfo.className = "slot-info";
      const strong = document.createElement("strong");
      strong.textContent = `Save Slot ${slot}`;
      const small = document.createElement("small");
      small.textContent = info;
      slotInfo.appendChild(strong);
      slotInfo.appendChild(small);
      const actions = document.createElement("div");
      actions.className = "slot-actions";
      const btnSave = document.createElement("button");
      btnSave.className = "tool-btn accent";
      btnSave.type = "button";
      btnSave.dataset.save = String(slot);
      btnSave.textContent = "Save";
      const btnLoad = document.createElement("button");
      btnLoad.className = "tool-btn";
      btnLoad.type = "button";
      btnLoad.dataset.load = String(slot);
      btnLoad.textContent = "Load";
      if (!meta) btnLoad.disabled = true;
      actions.appendChild(btnSave);
      actions.appendChild(btnLoad);
      row.appendChild(slotInfo);
      row.appendChild(actions);
      container.appendChild(row);
    });
    container.querySelectorAll("[data-save]").forEach((btn) => {
      btn.addEventListener("click", () => { const s = Number(btn.dataset.save); SM.saveSlot(s); SFX.play("compile"); renderSaveSlots(); Dock.setFeedback("success", `Saved to Slot ${s}!`); });
    });
    container.querySelectorAll("[data-load]").forEach((btn) => {
      btn.addEventListener("click", () => { const s = Number(btn.dataset.load); if (SM.loadSlot(s)) { SFX.play("stepComplete"); document.getElementById("save-modal").classList.add("hidden"); Dock.setFeedback("success", `Loaded Slot ${s}!`); } });
    });
  }

  function downloadTextFile(filename, content, mime) {
    const blob = new Blob([content], { type: mime || "text/plain;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a"); a.href = url; a.download = filename;
    document.body.appendChild(a); a.click(); a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  }

  function wireControls(canvas) {
    const editor = document.getElementById("code-editor");
    const popover = document.getElementById("tools-popover");

    editor.addEventListener("input", () => Dock.updateLineGutter(editor));

    function handleRun() {
      const code = editor.value;
      const res = Parser.runCode(code, SM);
      if (!res.ok) {
        codingStreak = 0;
        updateStreakUI();
        Dock.setFeedback("detective", res.error);
        return;
      }
      lastSubmittedCode = code;
      fireCodeBeamForText(code);
      const newly = evaluateAllStepCompletions();
      SM.notify();
      Dock.setFeedback("success", newly.length > 0 ? `${res.message} — Completed ${newly.map((s) => "Step " + s.id).join(", ")}!` : res.message);
    }

    document.getElementById("btn-run-code").addEventListener("click", handleRun);
    editor.addEventListener("keydown", (e) => {
      if (e.isComposing) return;
      if ((e.ctrlKey || e.metaKey) && e.key === "Enter") { e.preventDefault(); handleRun(); }
      if (e.altKey && e.key === "ArrowRight") { e.preventDefault(); advanceToNextStep(); }
    });

    // Empty-Void 1-Click Quickstart CTA (Fix #3)
    document.getElementById("btn-void-quickstart").addEventListener("click", () => {
      editor.value = 'stage_grid("on")';
      Dock.updateLineGutter(editor);
      handleRun();
    });

    // Target Syntax "Load" button & Example / Undo / Clear / Next Step
    document.getElementById("btn-try-syntax").addEventListener("click", () => {
      const step = Reg.getStepById(SM.getState().activeStepId);
      if (step) { editor.value = step.starter; Dock.updateLineGutter(editor); editor.focus(); SFX.play("chip"); }
    });
    const quickRunBtn = document.getElementById("btn-quick-run-syntax");
    if (quickRunBtn) {
      quickRunBtn.addEventListener("click", () => {
        const step = Reg.getStepById(SM.getState().activeStepId);
        if (step) { editor.value = step.starter; Dock.updateLineGutter(editor); handleRun(); }
      });
    }
    const inlineNextBtn = document.getElementById("btn-inline-next");
    if (inlineNextBtn) inlineNextBtn.addEventListener("click", advanceToNextStep);
    document.getElementById("btn-insert-starter").addEventListener("click", () => {
      const step = Reg.getStepById(SM.getState().activeStepId);
      if (step) { editor.value = step.starter; Dock.updateLineGutter(editor); editor.focus(); SFX.play("chip"); }
    });
    document.getElementById("btn-undo-code").addEventListener("click", () => {
      if (lastSubmittedCode) { editor.value = lastSubmittedCode; Dock.updateLineGutter(editor); editor.focus(); }
    });
    document.getElementById("btn-clear-editor").addEventListener("click", () => { editor.value = ""; Dock.updateLineGutter(editor); editor.focus(); });
    document.getElementById("btn-next-step").addEventListener("click", advanceToNextStep);
    document.getElementById("btn-toast-next").addEventListener("click", advanceToNextStep);

    // Log vs. Memory Vault Tabs (Innovation #2)
    const tabStory = document.getElementById("tab-log-story");
    const tabVault = document.getElementById("tab-log-vault");
    tabStory.addEventListener("click", () => {
      tabStory.classList.add("active"); tabVault.classList.remove("active");
      document.getElementById("log-story-view").classList.remove("hidden");
      document.getElementById("log-vault-view").classList.add("hidden");
    });
    tabVault.addEventListener("click", () => {
      tabVault.classList.add("active"); tabStory.classList.remove("active");
      document.getElementById("log-vault-view").classList.remove("hidden");
      document.getElementById("log-story-view").classList.add("hidden");
    });

    // Tools Popover (Fix #1)
    const toolsBtn = document.getElementById("btn-tools-menu");
    function setPopoverOpen(open) {
      popover.classList.toggle("hidden", !open);
      if (toolsBtn) toolsBtn.setAttribute("aria-expanded", open ? "true" : "false");
    }
    toolsBtn.addEventListener("click", (e) => {
      e.stopPropagation();
      setPopoverOpen(popover.classList.contains("hidden"));
    });
    document.addEventListener("click", (e) => {
      if (!popover.contains(e.target) && e.target.id !== "btn-tools-menu") setPopoverOpen(false);
    });

    // Instant Showcase Demos (Fix #8)
    function loadDemo(scriptStr, targetPhase, label) {
      SM.resetToEmptyVoid();
      Parser.runCode(scriptStr, SM);
      const st = SM.getState();
      Reg.getAllSteps().forEach((s) => { if (s.validate(st)) st.completedSteps[s.id] = true; });
      st.activePhase = targetPhase;
      const pObj = Reg.getPhase(targetPhase);
      if (pObj) st.activeStepId = (pObj.steps.find((s) => !st.completedSteps[s.id]) || pObj.steps[0]).id;
      popover.classList.add("hidden");
      Renderer.triggerConfetti(50);
      SM.notify();
      Dock.setFeedback("success", `Loaded ${label}! Switch to Playtest Theater or keep coding!`);
    }
    document.getElementById("btn-demo-combat").addEventListener("click", () => loadDemo(DEMO_COMBAT_SCRIPT, 6, "Mid-Game Eco Demo"));
    document.getElementById("btn-demo-boss").addEventListener("click", () => loadDemo(DEMO_BOSS_SCRIPT, 11, "Day-60 Landfill Titan Demo"));

    // Line-number gutter scroll sync
    editor.addEventListener("scroll", () => {
      const gutter = document.getElementById("line-gutter");
      if (gutter) gutter.scrollTop = editor.scrollTop;
    });

    // Backdrop click-to-close on modals
    ["save-modal", "interactive-modal"].forEach((mid) => {
      const m = document.getElementById(mid);
      if (m) m.addEventListener("click", (e) => {
        if (e.target === m) {
          m.classList.add("hidden");
          if (lastFocusedBeforeModal && typeof lastFocusedBeforeModal.focus === "function") {
            try { lastFocusedBeforeModal.focus(); } catch (_) {}
            lastFocusedBeforeModal = null;
          }
        }
      });
    });

    // Global Escape dismissal + Playtest Hotkeys [Q]/[E]/[Space] (guarded when modals are open)
    window.addEventListener("keydown", (e) => {
      const saveM = document.getElementById("save-modal");
      const interM = document.getElementById("interactive-modal");
      const toolsP = document.getElementById("tools-popover");
      const lcc = document.getElementById("landmark-choice-card");
      if (e.key === "Escape") {
        if (interM && !interM.classList.contains("hidden")) { interM.classList.add("hidden"); e.preventDefault(); }
        else if (saveM && !saveM.classList.contains("hidden")) { saveM.classList.add("hidden"); e.preventDefault(); }
        else if (toolsP && !toolsP.classList.contains("hidden")) {
          toolsP.classList.add("hidden");
          const tb = document.getElementById("btn-tools-menu");
          if (tb) { tb.setAttribute("aria-expanded", "false"); tb.focus(); }
          e.preventDefault();
          return;
        } else if (lcc && !lcc.classList.contains("hidden")) { lcc.classList.add("hidden"); e.preventDefault(); }
        if (lastFocusedBeforeModal && typeof lastFocusedBeforeModal.focus === "function") {
          try { lastFocusedBeforeModal.focus(); } catch (_) {}
          lastFocusedBeforeModal = null;
        }
        return;
      }
      if ((saveM && !saveM.classList.contains("hidden")) || (interM && !interM.classList.contains("hidden")) || (lcc && !lcc.classList.contains("hidden"))) return;
      const activeTag = document.activeElement ? document.activeElement.tagName : "";
      if (["INPUT", "TEXTAREA", "SELECT", "BUTTON"].includes(activeTag)) return;
      const key = e.key.toLowerCase();
      if (key === "q" && SM.getState().world.companions.stringUnlocked) {
        const msg = Combat.triggerCompanionTagIn(SM, "string"); Renderer.triggerShake(5, 180); evaluateAllStepCompletions(); SM.notify(); Dock.setFeedback("success", msg);
      } else if (key === "e" && SM.getState().world.companions.mantisUnlocked) {
        const msg = Combat.triggerCompanionTagIn(SM, "baby_mantis"); Renderer.triggerShake(5, 180); evaluateAllStepCompletions(); SM.notify(); Dock.setFeedback("success", msg);
      } else if (e.code === "Space" && SM.getState().world.combat.enemyKey) {
        e.preventDefault();
        const msg = Combat.triggerParryCounter(SM); Renderer.triggerShake(9, 240); evaluateAllStepCompletions(); SM.notify(); Dock.setFeedback("success", msg);
      }
    });

    // Canvas Pickup & Roadside Prop Hit-Testing + Pointer Cursor Affordance
    function getCanvasLogicalPos(e) {
      const rect = canvas.getBoundingClientRect();
      return {
        lx: ((e.clientX - rect.left) / rect.width) * 1280,
        ly: ((e.clientY - rect.top) / rect.height) * 720
      };
    }

    canvas.addEventListener("mousemove", (e) => {
      const st = SM.getState();
      const { lx, ly } = getCanvasLogicalPos(e);
      const onPickup = Boolean(st.world.road.pickup && !st.world.road.pickupCollected)
        && Math.hypot(lx - Renderer.PICKUP_HITBOX.x, ly - Renderer.PICKUP_HITBOX.y) <= Renderer.PICKUP_HITBOX.r + 36;
      const onProp = Boolean(st.world.road.prop && st.world.road.propActive !== false)
        && Math.hypot(lx - Renderer.PROP_HITBOX.x, ly - Renderer.PROP_HITBOX.y) <= Renderer.PROP_HITBOX.r + 26;
      canvas.style.cursor = (onPickup || onProp) ? "pointer" : "default";
    });

    canvas.addEventListener("click", (e) => {
      const st = SM.getState();
      const { lx, ly } = getCanvasLogicalPos(e);

      // 1. Check active Pickup first
      if (st.world.road.pickup && !st.world.road.pickupCollected) {
        const hb = Renderer.PICKUP_HITBOX;
        if (Math.hypot(lx - hb.x, ly - hb.y) <= hb.r + 36) {
          const pk = Catalog.PICKUPS[st.world.road.pickup];
          st.world.road.pickupCollected = true;
          if (pk.gold) { st.world.hud.goldUnlocked = true; st.world.hud.gold += pk.gold; }
          if (pk.hp) { st.world.hud.hpUnlocked = true; st.world.hud.hp = Math.min(st.world.hud.maxHp, (st.world.hud.hp || 70) + pk.hp); }
          SM.spawnFloatingText(`${pk.icon} +${pk.gold}G`, "#facc15", hb.x, hb.y - 20);
          SM.addLog("PICKUP", `Collected ${pk.label}!`, "stat");
          canvas.style.cursor = "default";
          SFX.play("stat"); evaluateAllStepCompletions(); SM.notify();
          Dock.setFeedback("success", `Collected ${pk.label} on the road!`);
          return;
        }
      }

      // 2. Check active Roadside Prop (click to activate reward & dismiss cleanly)
      if (st.world.road.prop && st.world.road.propActive !== false) {
        const phb = Renderer.PROP_HITBOX;
        if (Math.hypot(lx - phb.x, ly - phb.y) <= phb.r + 26) {
          const pCfg = Catalog.PROPS[st.world.road.prop] || Catalog.PROPS.recycling_station;
          const rw = pCfg.reward || { gold: 15, text: `${pCfg.icon} Used ${pCfg.label}!` };
          st.world.road.propActive = false;
          if (rw.gold) { st.world.hud.goldUnlocked = true; st.world.hud.gold += rw.gold; }
          if (rw.hp) { st.world.hud.hpUnlocked = true; st.world.hud.hp = Math.min(st.world.hud.maxHp || 100, (st.world.hud.hp || 70) + rw.hp); }
          if (rw.shield) { st.world.hud.shieldUnlocked = true; st.world.hud.shield += rw.shield; }
          if (rw.rage) { st.world.hud.rageUnlocked = true; st.world.hud.rage = Math.min(100, (st.world.hud.rage || 0) + rw.rage); }
          if (rw.eco) { st.world.ecoHealth = Math.min(100, (st.world.ecoHealth || 35) + rw.eco); }
          if (rw.cleanse) { st.world.combat.status = null; st.world.combat.cleansed = true; st.world.combat.cleanseFxUntil = performance.now() + 2000; }
          SM.triggerHeroAction("levelup", 1000);
          SM.spawnFloatingText(rw.text, "#34d399", phb.x, phb.y - 24);
          SM.addLog("PROP", `${rw.text} (${pCfg.label} cleared from road)`, "stat");
          Renderer.triggerConfetti(30);
          canvas.style.cursor = "default";
          SFX.play("stat"); evaluateAllStepCompletions(); SM.notify();
          Dock.setFeedback("success", `${rw.text}`);
        }
      }
    });

    document.querySelectorAll(".tier-btn").forEach((btn) => btn.addEventListener("click", () => { SM.getState().activeTier = btn.dataset.tier; SFX.play("chip"); SM.notify(); }));
    document.getElementById("btn-mode-dev").addEventListener("click", () => { SM.getState().mode = "develop"; SM.notify(); });
    document.getElementById("btn-mode-play").addEventListener("click", () => { SM.getState().mode = "playtest"; SM.notify(); });
    document.getElementById("btn-exit-playtest").addEventListener("click", () => { SM.getState().mode = "develop"; SM.notify(); });
    document.querySelectorAll(".speed-btn").forEach((btn) => btn.addEventListener("click", () => { SM.getState().speed = Number(btn.dataset.speed); SM.notify(); }));
    document.getElementById("btn-z-inspector").addEventListener("click", () => { const s = SM.getState(); s.zInspector = !s.zInspector; SM.notify(); });
    const pgSelect = document.getElementById("penang-biome-select");
    if (pgSelect) {
      pgSelect.addEventListener("change", () => {
        const bk = pgSelect.value;
        if (!bk || !Catalog.BIOMES[bk]) return;
        const st = SM.getState();
        st.world.biome = bk;
        st.vars.biome = bk;
        st.world.ambientScroll = true;
        st.world.weather = Catalog.BIOMES[bk].defaultWeather || "dandelion";
        SFX.play("stepComplete");
        evaluateAllStepCompletions();
        SM.notify();
        setPopoverOpen(false);
        Dock.setFeedback("success", `Loaded seamless 21:9 Penang biome: ${Catalog.BIOMES[bk].title} (Infinite Scroll ON)!`);
        openLandmarkEvent();
      });
    }
    const scrollBtn = document.getElementById("btn-scroll-toggle");
    if (scrollBtn) {
      scrollBtn.addEventListener("click", () => {
        const st = SM.getState();
        st.world.ambientScroll = !st.world.ambientScroll;
        SFX.play("chip");
        SM.notify();
        Dock.setFeedback("success", `Infinite 21:9 biome scroll turned ${st.world.ambientScroll ? "ON" : "OFF"}!`);
      });
    }

    document.getElementById("btn-sfx-mute").addEventListener("click", (e) => { e.currentTarget.textContent = SFX.toggleMute() ? "🔇 Web Audio SFX: OFF" : "🔊 Web Audio SFX: ON"; });

    document.getElementById("btn-passport").addEventListener("click", () => { Exporter.openPassportModal(SM.getState()); Dock.setFeedback("success", "Opened Mastery Passport!"); });
    document.getElementById("btn-publish-game").addEventListener("click", () => { Exporter.publishStandaloneGame(SM.getState()); Renderer.triggerConfetti(90); evaluateAllStepCompletions(); SM.notify(); Dock.setFeedback("success", "Published standalone HTML game!"); });

    document.getElementById("btn-stage-next-day").addEventListener("click", () => { const prevBiome = SM.getState().world.biome; const msg = Parser.advanceDay(SM.getState(), SM); evaluateAllStepCompletions(); SM.notify(); Dock.setFeedback("success", msg); if (SM.getState().world.biome && SM.getState().world.biome !== prevBiome) openLandmarkEvent(); });
    const stageEvBtn = document.getElementById("btn-stage-event");
    if (stageEvBtn) stageEvBtn.addEventListener("click", openLandmarkEvent);
    const lccLangBtn = document.getElementById("lcc-lang-btn");
    if (lccLangBtn) lccLangBtn.addEventListener("click", toggleEventLanguage);
    const toolsLangBtn = document.getElementById("btn-lang-toggle");
    if (toolsLangBtn) toolsLangBtn.addEventListener("click", toggleEventLanguage);
    const lccClose = document.getElementById("lcc-close");
    if (lccClose) lccClose.addEventListener("click", () => document.getElementById("landmark-choice-card").classList.add("hidden"));
    document.getElementById("btn-stage-battle").addEventListener("click", () => { const msg = Combat.runBattleTurn(SM, false); Renderer.triggerShake(7, 220); evaluateAllStepCompletions(); SM.notify(); Dock.setFeedback("success", msg); });
    const tacticsBtn = document.getElementById("btn-stage-tactics");
    if (tacticsBtn) {
      tacticsBtn.addEventListener("click", () => {
        const msg = Combat.runAutoTacticsTurn(SM); Renderer.triggerShake(6, 200); evaluateAllStepCompletions(); SM.notify(); Dock.setFeedback("success", msg);
      });
    }
    document.getElementById("btn-stage-parry").addEventListener("click", () => { const msg = Combat.triggerParryCounter(SM); Renderer.triggerShake(10, 280); evaluateAllStepCompletions(); SM.notify(); Dock.setFeedback("success", msg); });
    document.getElementById("btn-stage-magic").addEventListener("click", () => {
      const res = Combat.castMagic(SM, SM.getState().world.magic.equippedSchool || "starlight");
      Renderer.triggerShake(8, 260); evaluateAllStepCompletions(); SM.notify(); Dock.setFeedback(res.ok ? "success" : "detective", res.ok ? res.message : res.error);
    });
    document.getElementById("btn-stage-draft").addEventListener("click", () => DraftModal.openSkillDraft(SM.getState().world.draft.skillPool));
    document.getElementById("btn-stage-pet-q").addEventListener("click", () => { const msg = Combat.triggerCompanionTagIn(SM, "string"); Renderer.triggerShake(5, 180); evaluateAllStepCompletions(); SM.notify(); Dock.setFeedback("success", msg); });
    document.getElementById("btn-stage-pet-e").addEventListener("click", () => { const msg = Combat.triggerCompanionTagIn(SM, "baby_mantis"); Renderer.triggerShake(5, 180); evaluateAllStepCompletions(); SM.notify(); Dock.setFeedback("success", msg); });

    const saveModal = document.getElementById("save-modal");
    document.getElementById("btn-save-modal").addEventListener("click", () => { renderSaveSlots(); saveModal.classList.remove("hidden"); });
    document.getElementById("btn-close-modal").addEventListener("click", () => saveModal.classList.add("hidden"));
    document.getElementById("btn-close-im").addEventListener("click", () => DraftModal.close());
    document.getElementById("btn-export-json").addEventListener("click", () => downloadTextFile("love_earth_studio_save.json", SM.serializeForSave(), "application/json"));
    document.getElementById("input-import-json").addEventListener("change", (e) => {
      const file = e.target.files && e.target.files[0]; if (!file) return;
      const reader = new FileReader();
      reader.onload = () => { try { SM.loadFromSerialized(String(reader.result)); saveModal.classList.add("hidden"); Dock.setFeedback("success", `Imported ${file.name}!`); } catch (err) { Dock.setFeedback("detective", "Could not read that JSON save file."); } };
      reader.readAsText(file);
    });
    document.getElementById("btn-export-py").addEventListener("click", () => { popover.classList.add("hidden"); downloadTextFile("my_love_earth_game.py", SM.buildPythonExport(), "text/x-python"); Dock.setFeedback("success", "Exported my_love_earth_game.py!"); });
    document.getElementById("btn-reset-void").addEventListener("click", () => { popover.classList.add("hidden"); codingStreak = 0; updateStreakUI(); SM.resetToEmptyVoid(); editor.value = ""; Dock.updateLineGutter(editor); Dock.setFeedback("neutral", "Reset to 100% Empty Void!"); });
  }

  function init() {
    const canvas = document.getElementById("stage-canvas");
    const ctx = canvas.getContext("2d");
    SM.subscribe(syncUI);
    wireControls(canvas);
    syncUI(SM.getState());
    setTimeout(() => Assets.preloadAll(() => {}), 80);
    let rafId = null;
    function loop(now) {
      if (document.hidden) { rafId = null; return; }
      const stNow = SM.getState();
      Renderer.render(ctx, stNow, now);
      const parryBtnLive = document.getElementById("btn-stage-parry");
      if (parryBtnLive && !parryBtnLive.classList.contains("hidden")) {
        parryBtnLive.classList.toggle("hot", now < (stNow.world.combat.parryWindowUntil || 0));
      }
      rafId = requestAnimationFrame(loop);
    }
    if (document.fonts && document.fonts.ready) {
      document.fonts.ready.then(() => {
        try { Renderer.render(ctx, SM.getState(), performance.now()); } catch (_) {}
      });
    }
    document.addEventListener("visibilitychange", () => {
      if (!document.hidden && !rafId) rafId = requestAnimationFrame(loop);
    });
    rafId = requestAnimationFrame(loop);
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init);
  else init();
})();
