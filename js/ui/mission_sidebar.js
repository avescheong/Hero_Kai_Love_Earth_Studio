// 35% Mission Card Sidebar (v2.0 Deluxe — Dynamic Phase Tabs, Horizontal 5-Dot Stepper & Creator Rank XP Ring)
window.CapyStudio = window.CapyStudio || {};

window.CapyStudio.MissionSidebar = (function () {
  const Reg = window.CapyStudio.ModuleRegistry;
  const SM = window.CapyStudio.StateManager;
  const SFX = window.CapyStudio.SFX;

  function getCreatorRank(doneCount) {
    if (doneCount >= 60) return "👑 Pythonia Game Master";
    if (doneCount >= 40) return "⚡ Spell Architect";
    if (doneCount >= 20) return "🔮 Rune Weaver";
    if (doneCount >= 5) return "🌿 Village Coder";
    return "🌱 Apprentice Scribe";
  }

  function maybeClearStaleEditor(prevStepId, nextStepId) {
    if (prevStepId === nextStepId) return;
    const editor = document.getElementById("code-editor");
    if (!editor) return;
    const cur = editor.value.trim();
    if (!cur) return;
    const prevStep = Reg.getStepById(prevStepId);
    const isPrevPreset = prevStep && (
      cur === String(prevStep.starter || "").trim()
      || (Array.isArray(prevStep.chips) && prevStep.chips.some((c) => cur === String(c).trim()))
    );
    if (isPrevPreset) {
      editor.value = "";
      if (window.CapyStudio.DockUI && window.CapyStudio.DockUI.updateLineGutter) {
        window.CapyStudio.DockUI.updateLineGutter(editor);
      }
    }
  }

  function render(state, onSelectStep) {
    const allPhases = Reg.getAllPhases();
    const phase = Reg.getPhase(state.activePhase) || allPhases[0];
    const activeStep = Reg.getStepById(state.activeStepId) || phase.steps[0];

    // Dynamic Phase Tabs
    const tabsContainer = document.getElementById("phase-tabs");
    tabsContainer.innerHTML = "";
    allPhases.forEach((pObj) => {
      const pDone = pObj.steps.every((s) => state.completedSteps[s.id]);
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "phase-tab" + (pObj.id === state.activePhase ? " active" : "") + (pDone ? " phase-done" : "");
      btn.dataset.phase = String(pObj.id);
      const shortLabel = pObj.shortTitle || pObj.title.split(" ")[0];
      btn.innerHTML = `P${pObj.id}<small>${shortLabel}</small>`;
      btn.addEventListener("click", () => {
        const prevStepId = state.activeStepId;
        state.activePhase = pObj.id;
        state.activeStepId = (pObj.steps.find((s) => !state.completedSteps[s.id]) || pObj.steps[0]).id;
        maybeClearStaleEditor(prevStepId, state.activeStepId);
        SFX.play("chip");
        SM.notify();
        if (onSelectStep) onSelectStep(Reg.getStepById(state.activeStepId));
      });
      tabsContainer.appendChild(btn);
    });

    // Horizontal 5-Dot Stepper (Fix #6: Always visible without scrolling)
    const dotsEl = document.getElementById("step-dots");
    if (dotsEl) {
      dotsEl.innerHTML = "";
      phase.steps.forEach((step) => {
        const isDone = Boolean(state.completedSteps[step.id]);
        const b = document.createElement("button");
        b.type = "button";
        b.className = "step-dot-btn" + (step.id === state.activeStepId ? " active" : "") + (isDone ? " done" : "");
        b.textContent = isDone ? `✓ ${step.id}` : step.id;
        b.title = step.title;
        b.addEventListener("click", () => {
          const prevStepId = state.activeStepId;
          state.activeStepId = step.id;
          maybeClearStaleEditor(prevStepId, step.id);
          SFX.play("chip");
          SM.notify();
          if (onSelectStep) onSelectStep(step);
        });
        dotsEl.appendChild(b);
      });
    }

    document.getElementById("mission-step-id").textContent = `Step ${activeStep.id}`;
    document.getElementById("mission-spell").textContent = activeStep.spell;
    const inlineNext = document.getElementById("btn-inline-next");
    if (inlineNext) {
      const allS = Reg.getAllSteps();
      const idxS = allS.findIndex((s) => s.id === activeStep.id);
      inlineNext.classList.toggle("hidden", !(state.completedSteps[activeStep.id] && idxS >= 0 && idxS < allS.length - 1));
    }
    document.getElementById("mission-title").textContent = activeStep.title;
    document.getElementById("mission-story").textContent = activeStep.story;
    document.getElementById("mission-syntax").textContent = activeStep.syntax;
    document.getElementById("phase-title-label").textContent = `Phase ${phase.id}: ${phase.title}`;

    document.querySelectorAll(".tier-btn").forEach((btn) => {
      btn.classList.toggle("active", btn.dataset.tier === state.activeTier);
    });
    document.getElementById("mission-tier-hint").textContent =
      activeStep.hints[state.activeTier] || activeStep.hints.apprentice;

    // Checklist
    const listEl = document.getElementById("step-checklist");
    listEl.innerHTML = "";
    let phaseDone = 0;
    phase.steps.forEach((step) => {
      const isDone = Boolean(state.completedSteps[step.id]);
      if (isDone) phaseDone++;
      const li = document.createElement("li");
      li.className = "step-item" + (step.id === state.activeStepId ? " active" : "") + (isDone ? " done" : "");
      li.innerHTML = `<span class="step-check">${isDone ? "✓" : step.id}</span><span>${step.title}</span>`;
      li.addEventListener("click", () => {
        const prevStepId = state.activeStepId;
        state.activeStepId = step.id;
        maybeClearStaleEditor(prevStepId, step.id);
        SM.notify();
        if (onSelectStep) onSelectStep(step);
      });
      listEl.appendChild(li);
    });

    document.getElementById("phase-completion-label").textContent = `${phaseDone} / ${phase.steps.length}`;

    // Innovation #4: Creator Rank & Circular Mastery XP Ring
    const allSteps = Reg.getAllSteps();
    const totalDone = allSteps.filter((s) => state.completedSteps[s.id]).length;
    document.getElementById("progress-text").textContent = `${totalDone} / ${allSteps.length} Steps`;
    const rankEl = document.getElementById("creator-rank");
    if (rankEl) rankEl.textContent = getCreatorRank(totalDone);
    const ringEl = document.getElementById("xp-ring-fill");
    if (ringEl) {
      const circ = 100.53;
      const pct = allSteps.length > 0 ? totalDone / allSteps.length : 0;
      ringEl.style.strokeDashoffset = (circ * (1 - pct)).toFixed(2);
    }
  }

  return { render };
})();
