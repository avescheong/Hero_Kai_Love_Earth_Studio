// Bottom Row UI: Adventure Log, Live Memory Vault (Innovation #2), Smart Chips & Line Gutter (Fix #2)
window.CapyStudio = window.CapyStudio || {};

window.CapyStudio.DockUI = (function () {
  const Reg = window.CapyStudio.ModuleRegistry;
  const SFX = window.CapyStudio.SFX;

  function updateLineGutter(editor) {
    const gutter = document.getElementById("line-gutter");
    if (!gutter || !editor) return;
    const lines = Math.max(1, editor.value.split("\n").length);
    const nums = [];
    for (let i = 1; i <= lines; i++) nums.push(i);
    gutter.textContent = nums.join("\n");
  }

  // Fix #2: Smart Choice Chip replacement (replaces matching variable assignment or function call instead of stacking duplicates)
  function applySmartChip(editor, chipText) {
    const curLines = editor.value ? editor.value.split("\n") : [];
    const varMatch = chipText.match(/^([a-zA-Z_][a-zA-Z0-9_]*)\s*=/);
    if (varMatch) {
      const key = varMatch[1];
      const idx = curLines.findIndex((ln) => new RegExp(`^\\s*${key}\\s*=`).test(ln));
      if (idx >= 0) {
        curLines[idx] = chipText;
        editor.value = curLines.join("\n");
        updateLineGutter(editor);
        return;
      }
    }
    const fnMatch = chipText.match(/^([a-zA-Z_][a-zA-Z0-9_.]*)\s*\(/);
    if (fnMatch) {
      const fnName = fnMatch[1].replace(/\./g, "\\.");
      const idx = curLines.findIndex((ln) => new RegExp(`^\\s*${fnName}\\s*\\(`).test(ln));
      if (idx >= 0) {
        curLines[idx] = chipText;
        editor.value = curLines.join("\n");
        updateLineGutter(editor);
        return;
      }
    }
    const clean = editor.value.trim();
    if (clean === chipText) return;
    editor.value = clean ? `${clean}\n${chipText}` : chipText;
    updateLineGutter(editor);
  }

  // Innovation #2: Live Python Memory Vault Renderer
  function renderMemoryVault(state) {
    const grid = document.getElementById("vault-grid");
    const empty = document.getElementById("vault-empty");
    const badge = document.getElementById("vault-count");
    if (!grid || !empty) return;

    const entries = Object.entries(state.vars || {});
    if (badge) badge.textContent = String(entries.length);

    if (entries.length === 0) {
      empty.classList.remove("hidden");
      grid.classList.add("hidden");
      return;
    }

    empty.classList.add("hidden");
    grid.classList.remove("hidden");
    grid.innerHTML = "";

    entries.forEach(([key, val]) => {
      let pyType = "str";
      let displayVal = JSON.stringify(val);
      if (key.startsWith("fn_")) {
        pyType = "fn";
        displayVal = `def ${key.slice(3)}()`;
      } else if (Array.isArray(val)) {
        pyType = "list";
        displayVal = `[${val.join(", ")}]`;
      } else if (typeof val === "number") {
        pyType = Number.isInteger(val) ? "int" : "float";
        displayVal = String(val);
      }

      const card = document.createElement("div");
      card.className = "vault-card";
      const top = document.createElement("div");
      top.className = "vault-card-top";
      const nameSpan = document.createElement("span");
      nameSpan.className = "vault-var-name";
      nameSpan.textContent = key.startsWith("fn_") ? key.slice(3) + "()" : key;
      const typeSpan = document.createElement("span");
      typeSpan.className = `vault-type-pill type-${pyType}`;
      typeSpan.textContent = pyType;
      top.appendChild(nameSpan);
      top.appendChild(typeSpan);
      const valDiv = document.createElement("div");
      valDiv.className = "vault-val";
      valDiv.setAttribute("title", displayVal);
      valDiv.textContent = displayVal;
      card.appendChild(top);
      card.appendChild(valDiv);
      grid.appendChild(card);
    });
  }

  function renderLog(state) {
    const veil = document.getElementById("log-locked-veil");
    const list = document.getElementById("adventure-log");
    const dayLabel = document.getElementById("log-day-label");
    const dayFill = document.getElementById("day-bar-fill");
    const stageDayBadge = document.getElementById("stage-day-badge");

    if (state.world.dayUnlocked) {
      const pct = Math.min(100, Math.round((state.world.day / state.world.maxDays) * 100));
      dayLabel.textContent = `Day ${state.world.day} / ${state.world.maxDays}`;
      dayFill.style.width = pct + "%";
      stageDayBadge.textContent = `Day ${state.world.day} / ${state.world.maxDays}`;
    } else {
      dayLabel.textContent = "Locked";
      dayFill.style.width = "0%";
    }

    // Hide Empty Void Quickstart CTA once student starts building
    const qs = document.getElementById("btn-void-quickstart");
    if (qs) qs.classList.toggle("hidden", Boolean(state.world.gridOn || state.world.biome || state.world.heroSpawned));

    // Progressive Stage Quick-Action Buttons
    document.getElementById("btn-stage-next-day").classList.toggle("hidden", !state.world.nextDayUnlocked);
    document.getElementById("btn-stage-battle").classList.toggle("hidden", !state.world.combat.enemyKey);
    const parryBtn = document.getElementById("btn-stage-parry");
    parryBtn.classList.toggle("hidden", !state.world.combat.parryEnabled);
    parryBtn.classList.toggle("hot", performance.now() < state.world.combat.parryWindowUntil);
    document.getElementById("btn-stage-magic").classList.toggle("hidden", !state.world.magic.equippedSchool);
    document.getElementById("btn-stage-draft").classList.toggle("hidden", state.world.draft.skillPool.length < 3);
    document.getElementById("btn-stage-pet-q").classList.toggle("hidden", !state.world.companions.stringUnlocked);
    document.getElementById("btn-stage-pet-e").classList.toggle("hidden", !state.world.companions.mantisUnlocked);

    renderMemoryVault(state);

    if (!state.world.logUnlocked) {
      veil.classList.remove("hidden");
      list.classList.add("hidden");
      return;
    }

    veil.classList.add("hidden");
    list.classList.remove("hidden");
    list.innerHTML = "";

    state.logs.forEach((entry) => {
      const li = document.createElement("li");
      li.className = `log-entry ${entry.kind || "story"}`;
      const tagSpan = document.createElement("span");
      tagSpan.className = "log-tag";
      tagSpan.textContent = `[${entry.tag}]`;
      li.appendChild(tagSpan);
      li.appendChild(document.createTextNode(entry.message));
      list.appendChild(li);
    });
  }

  function renderChips(state) {
    const step = Reg.getStepById(state.activeStepId);
    const container = document.getElementById("chips-container");
    const editor = document.getElementById("code-editor");
    container.innerHTML = "";
    if (!step || !step.chips) return;

    step.chips.forEach((chipText) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "choice-chip";
      btn.textContent = chipText;
      btn.addEventListener("click", () => {
        SFX.play("chip");
        applySmartChip(editor, chipText);
        editor.focus();
      });
      container.appendChild(btn);
    });

    const nextBtn = document.getElementById("btn-next-step");
    const allSteps = Reg.getAllSteps();
    const idx = allSteps.findIndex((s) => s.id === state.activeStepId);
    const hasNext = idx >= 0 && idx < allSteps.length - 1;
    nextBtn.classList.toggle("hidden", !(state.completedSteps[state.activeStepId] && hasNext));
  }

  function setFeedback(kind, message) {
    const banner = document.getElementById("feedback-banner");
    const textEl = document.getElementById("feedback-text");
    const iconEl = banner.querySelector(".fb-icon");
    banner.className = `feedback-banner ${kind}`;
    iconEl.textContent = kind === "success" ? "🌟" : kind === "detective" ? "🔎" : "✨";
    textEl.textContent = message;
  }

  return { renderLog, renderChips, setFeedback, updateLineGutter };
})();
