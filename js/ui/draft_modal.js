// Interactive Modals (v2.2): 3-Card Clockwise Flip Draft (LOV_VFX_09_SKILL_CARD_ECO_DRAFT_FLIP) & 100% Vegetarian Campfire Menu
window.CapyStudio = window.CapyStudio || {};

window.CapyStudio.DraftModal = (function () {
  const Assets = window.CapyStudio.AssetManager;
  const Catalog = window.CapyStudio.Catalog;
  const SM = window.CapyStudio.StateManager;
  const SFX = window.CapyStudio.SFX;
  let flipAnimId = null;
  let activeFlipFn = null;

  function stopFlipAnim() {
    activeFlipFn = null;
    if (flipAnimId) {
      cancelAnimationFrame(flipAnimId);
      flipAnimId = null;
    }
  }

  function close() {
    stopFlipAnim();
    document.getElementById("interactive-modal").classList.add("hidden");
  }

  function openSkillDraft(poolKeys) {
    stopFlipAnim();
    const modal = document.getElementById("interactive-modal");
    const title = document.getElementById("im-title");
    const desc = document.getElementById("im-desc");
    const body = document.getElementById("im-body");
    const footer = document.getElementById("im-footer");
    if (footer) footer.classList.add("hidden");

    title.textContent = "🃏 3-Card Eco-Skill Draft (Dealing...)";
    desc.textContent = "Watch the Eco-Skill cards spin clockwise and flip open, then pick 1 power-up!";
    body.innerHTML = "";

    const valid = poolKeys.filter((k) => Catalog.SKILLS_DB[k]);
    const fallback = Object.keys(Catalog.SKILLS_DB);
    const chosen = [];
    (valid.length >= 3 ? valid : valid.concat(fallback)).forEach((k) => {
      if (chosen.length < 3 && !chosen.includes(k)) chosen.push(k);
    });

    const cardSlots = chosen.map((key, idx) => {
      const sk = Catalog.SKILLS_DB[key];
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = `draft-card ${sk.rarity.toLowerCase()} flipping`;
      btn.disabled = true;

      const cvs = document.createElement("canvas");
      cvs.width = 160;
      cvs.height = 160;
      cvs.style.width = "124px";
      cvs.style.height = "124px";
      cvs.style.display = "block";
      cvs.style.margin = "8px auto";

      const label = document.createElement("div");
      label.style.fontSize = "12px";
      label.style.fontWeight = "800";
      label.style.color = "#fde68a";
      label.textContent = `Turning Card ${idx + 1}...`;

      btn.appendChild(cvs);
      btn.appendChild(label);
      body.appendChild(btn);

      return { key, sk, btn, cvs, revealed: false, revealAt: 950 + idx * 200 };
    });

    modal.classList.remove("hidden");
    SFX.play("compile");

    const startTime = performance.now();
    const flipImg = Assets.get("vfx_card_flip");

    function animateFlip(now) {
      const elapsed = now - startTime;
      let allDone = true;

      cardSlots.forEach((slot) => {
        if (slot.revealed) return;
        if (elapsed >= slot.revealAt) {
          slot.revealed = true;
          slot.btn.disabled = false;
          slot.btn.classList.remove("flipping");
          slot.btn.innerHTML = `<span class="card-rarity">${slot.sk.rarity}</span><span class="card-icon">${slot.sk.icon}</span><h4>${slot.sk.label}</h4><p>${slot.sk.desc}</p>`;
          slot.btn.addEventListener("click", () => {
            const st = SM.getState();
            st.world.draft.draftedSkills.push(slot.key);
            if (slot.sk.shieldBonus) { st.world.hud.shieldUnlocked = true; st.world.hud.shield += slot.sk.shieldBonus; }
            SM.triggerHeroAction("levelup", 1100);
            SM.spawnFloatingText(`${slot.sk.icon} ${slot.sk.label}!`, "#fbbf24", 420, 380);
            SM.addLog("DRAFT", `Drafted [${slot.sk.rarity}] ${slot.sk.label}!`, "stat");
            SFX.play("stepComplete");
            close(); SM.notify();
            if (window.CapyStudio.onExternalProgress) window.CapyStudio.onExternalProgress();
          });
          SFX.play("chip");
          return;
        }

        allDone = false;
        const cctx = slot.cvs.getContext("2d");
        cctx.clearRect(0, 0, 160, 160);
        const frameIdx = Math.min(15, Math.floor((elapsed / slot.revealAt) * 16));
        if (flipImg && flipImg.complete && flipImg.naturalWidth > 0) {
          const cw = flipImg.naturalWidth / 4;
          const ch = flipImg.naturalHeight / 4;
          const col = frameIdx % 4;
          const row = Math.floor(frameIdx / 4);
          cctx.drawImage(flipImg, col * cw, row * ch, cw, ch, 0, 0, 160, 160);
        } else {
          // Clean vector fallback if image still decoding
          cctx.save();
          cctx.translate(80, 80);
          cctx.rotate((elapsed * 0.01));
          cctx.fillStyle = "#10b981";
          cctx.fillRect(-35, -48, 70, 96);
          cctx.restore();
        }
      });

      if (allDone) {
        title.textContent = "🃏 3-Card Eco-Skill Draft — Choose 1!";
        flipAnimId = null;
        activeFlipFn = null;
      } else {
        if (!document.hidden) flipAnimId = requestAnimationFrame(animateFlip);
      }
    }

    activeFlipFn = animateFlip;
    if (!document.hidden) flipAnimId = requestAnimationFrame(animateFlip);
  }

  function openCampfire(dishKeys) {
    stopFlipAnim();
    const modal = document.getElementById("interactive-modal");
    const title = document.getElementById("im-title");
    const desc = document.getElementById("im-desc");
    const body = document.getElementById("im-body");
    const footer = document.getElementById("im-footer");
    if (footer) footer.classList.add("hidden");

    title.textContent = "🍱 Cozy 100% Plant-Based Eco-Kitchen";
    desc.textContent = "Pick a plant-based meal to restore Hero Kai's strength!";
    body.innerHTML = "";

    dishKeys.forEach((rawKey) => {
      const dish = Catalog.VEG_FOODS[rawKey.toLowerCase()];
      if (!dish) return;
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "draft-card epic";
      btn.innerHTML = `<span class="card-rarity">100% Plant-Based</span><span class="card-icon">${dish.icon || "🥟"}</span><h4>${dish.label}</h4><p>${dish.desc}</p>`;
      btn.addEventListener("click", () => {
        const st = SM.getState();
        st.world.hud.hpUnlocked = true;
        st.world.hud.hp = Math.min(st.world.hud.maxHp, (st.world.hud.hp || 65) + dish.hp);
        if (dish.rage) { st.world.hud.rageUnlocked = true; st.world.hud.rage = Math.min(100, st.world.hud.rage + dish.rage); }
        if (dish.cleanse) st.world.combat.status = null;
        st.world.road.campfireChoiceMade = true;
        SM.triggerHeroAction("eat", 1400);
        SM.spawnFloatingText(`+${dish.hp} HP ${dish.icon || "🥟"}`, "#34d399", 360, 400);
        SM.addLog("KITCHEN", `Enjoyed ${dish.label}: ${dish.desc}`, "stat");
        SFX.play("stat");
        close(); SM.notify();
        if (window.CapyStudio.onExternalProgress) window.CapyStudio.onExternalProgress();
      });
      body.appendChild(btn);
    });

    modal.classList.remove("hidden");
  }

  document.addEventListener('visibilitychange', () => {
    if (document.hidden && flipAnimId) {
      cancelAnimationFrame(flipAnimId);
      flipAnimId = null;
    } else if (!document.hidden && activeFlipFn && !flipAnimId) {
      flipAnimId = requestAnimationFrame(activeFlipFn);
    }
  });

  return { openSkillDraft, openCampfire, close };
})();
