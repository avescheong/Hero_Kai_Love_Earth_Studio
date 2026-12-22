// 8-Layer Z-Sandwich Canvas Renderer (v2.2 — Penang 60-Day Journey Ribbon, Live Armory Dock, Flipped Enemies, Retaliation, Status VFX, Mounts & Gacha Overlays)
window.CapyStudio = window.CapyStudio || {};

window.CapyStudio.RendererZ8 = (function () {
  function isReducedMotion() {
    return typeof window !== 'undefined' && window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  }

  const Assets = window.CapyStudio.AssetManager;
  const Catalog = window.CapyStudio.Catalog;
  const Sakuga = window.CapyStudio.SakugaEngine;

  let particles = [];
  let lastWeatherType = "none";
  const PROP_HITBOX = { x: 540, y: 525, r: 78 };
  const PICKUP_HITBOX = { x: 725, y: 565, r: 64 };

  const voidStars = Array.from({ length: 55 }, () => ({
    x: Math.random() * 1280,
    y: Math.random() * 720,
    r: 1 + Math.random() * 2.2,
    phase: Math.random() * Math.PI * 2
  }));

  let shakeUntil = 0;
  let shakeMag = 0;
  let confetti = [];
  let beams = [];

  function triggerShake(magnitude, durationMs) {
    shakeMag = Math.max(shakeMag, magnitude || 8);
    shakeUntil = Math.max(shakeUntil, performance.now() + (durationMs || 320));
  }

  function triggerConfetti(count) {
    const colors = ["#38bdf8", "#fbbf24", "#34d399", "#f472b6", "#a78bfa", "#fb7185"];
    const n = count || 65;
    for (let i = 0; i < n; i++) {
      confetti.push({
        x: 640 + (Math.random() * 280 - 140),
        y: 260 + (Math.random() * 80 - 40),
        vx: (Math.random() - 0.5) * 14,
        vy: -5 - Math.random() * 9,
        w: 6 + Math.random() * 6,
        h: 4 + Math.random() * 4,
        rot: Math.random() * Math.PI * 2,
        vrot: (Math.random() - 0.5) * 0.25,
        color: colors[i % colors.length],
        bornAt: performance.now(),
        life: 1800 + Math.random() * 900
      });
    }
  }

  function triggerCodeBeam(targetX, targetY, color, label) {
    beams.push({
      tx: targetX || 640,
      ty: targetY || 420,
      color: color || "#38bdf8",
      label: label || "CODE -> STAGE",
      bornAt: performance.now(),
      duration: 750
    });
  }

  function syncParticles(weatherKey) {
    if (weatherKey === lastWeatherType) return;
    lastWeatherType = weatherKey;
    const cfg = Catalog.WEATHERS[weatherKey] || Catalog.WEATHERS.none;
    particles = [];
    for (let i = 0; i < cfg.count; i++) {
      particles.push({
        x: Math.random() * 1280, y: Math.random() * 720, r: 2.5 + Math.random() * 4,
        vx: weatherKey === "embers" ? (Math.random() * 0.6 - 0.3) : (0.4 + Math.random() * 0.9),
        vy: weatherKey === "embers" ? -(0.8 + Math.random() * 1.4) : (0.3 + Math.random() * 0.8),
        phase: Math.random() * Math.PI * 2
      });
    }
  }

  function drawRoundedRect(ctx, x, y, w, h, r) {
    r = Math.max(0, Math.min(r || 0, w / 2, h / 2));
    ctx.beginPath();
    ctx.moveTo(x + r, y); ctx.lineTo(x + w - r, y); ctx.quadraticCurveTo(x + w, y, x + w, y + r);
    ctx.lineTo(x + w, y + h - r); ctx.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
    ctx.lineTo(x + r, y + h); ctx.quadraticCurveTo(x, y + h, x, y + h - r);
    ctx.lineTo(x, y + r); ctx.quadraticCurveTo(x, y, x + r, y);
    ctx.closePath();
  }

  function drawEmptyVoidScene(ctx, state, now) {
    if (state.world.gridOn || state.world.biome || state.world.heroSpawned) return;
    ctx.save();
    voidStars.forEach((st) => {
      const a = 0.25 + 0.65 * (0.5 + 0.5 * Math.sin(now * 0.0025 + st.phase));
      ctx.fillStyle = `rgba(186, 230, 253, ${a.toFixed(2)})`;
      ctx.beginPath();
      ctx.arc(st.x, st.y, st.r, 0, Math.PI * 2);
      ctx.fill();
    });

    const calm = isReducedMotion();
    const pulse = calm ? 0.5 : (0.5 + 0.5 * Math.sin(now * 0.003));
    const neb = ctx.createRadialGradient(640, 330, 30, 640, 330, 420);
    neb.addColorStop(0, "rgba(16, 185, 129, 0.14)");
    neb.addColorStop(0.55, "rgba(56, 189, 248, 0.07)");
    neb.addColorStop(1, "rgba(8, 13, 26, 0)");
    ctx.fillStyle = neb;
    ctx.fillRect(0, 0, 1280, 720);

    [140, 225, 315].forEach((rad, idx) => {
      ctx.strokeStyle = idx === 0
        ? `rgba(52, 211, 153, ${(0.14 + pulse * 0.12).toFixed(2)})`
        : `rgba(56, 189, 248, ${(0.08 + pulse * 0.08).toFixed(2)})`;
      ctx.lineWidth = idx === 0 ? 1.8 : 1.1;
      ctx.beginPath();
      ctx.arc(640, 330, rad + pulse * 5, 0, Math.PI * 2);
      ctx.stroke();
    });

    const cardGrad = ctx.createLinearGradient(295, 220, 295, 405);
    cardGrad.addColorStop(0, "rgba(15, 25, 48, 0.90)");
    cardGrad.addColorStop(1, "rgba(9, 15, 30, 0.92)");
    ctx.fillStyle = cardGrad;
    ctx.strokeStyle = "rgba(52, 211, 153, 0.52)";
    ctx.lineWidth = 1.6;
    ctx.shadowColor = "rgba(0, 0, 0, 0.55)";
    ctx.shadowBlur = 28;
    drawRoundedRect(ctx, 295, 225, 690, 175, 20);
    ctx.fill();
    ctx.shadowBlur = 0;
    ctx.stroke();

    ctx.fillStyle = "#6ee7b7";
    ctx.font = "800 12.5px JetBrains Mono, monospace";
    ctx.textAlign = "center";
    ctx.fillText("HERO KAI · LOVE & EARTH STUDIO v2.8 · 15 PENANG BIOMES", 640, 260);

    ctx.fillStyle = "#f8fafc";
    ctx.font = "900 32px Inter, system-ui, sans-serif";
    ctx.fillText("Your Penang Eco-World Awaits", 640, 304);

    ctx.fillStyle = "#cbd5e1";
    ctx.font = "500 17px Inter, system-ui, sans-serif";
    ctx.fillText("Code 15 Seamless Penang Landmarks (4 Days Each) → Day-60 Eco-Boss!", 640, 342);

    ctx.fillStyle = "#fde68a";
    ctx.font = "700 14px JetBrains Mono, monospace";
    ctx.fillText('Step 1.1: stage_grid("on")', 640, 376);
    ctx.restore();
  }

  function drawZ0Biome(ctx, state, now) {
    const w = state.world;
    if (!w.biome) return;
    const bCfg = Catalog.BIOMES[w.biome];
    const img = bCfg ? Assets.get(bCfg.assetKey) : null;
    const is21x9 = Boolean(bCfg && bCfg.seamless21x9) || Boolean(img && img.naturalHeight > 0 && (img.naturalWidth / img.naturalHeight) > 2.0);
    const tileW = is21x9 ? 1680 : 1280;
    const mountBoost = w.companions.mount ? 1.35 : 1.0;
    const scrollStep = (now < w.marchUntil) ? 4.5 * mountBoost : (w.ambientScroll ? 1.65 * mountBoost : 0);
    if (scrollStep > 0) {
      w.marchOffset = (w.marchOffset + scrollStep * state.speed) % tileW;
    } else if (w.marchOffset >= tileW) {
      w.marchOffset = w.marchOffset % tileW;
    }
    if (img && img.complete && img.naturalWidth > 0) {
      const ox = Math.floor(w.marchOffset);
      ctx.drawImage(img, -ox, 0, tileW, 720);
      if (tileW - ox < 1280) {
        ctx.drawImage(img, tileW - ox, 0, tileW, 720);
      }
    }
    if (w.sky && Catalog.SKIES[w.sky]) {
      ctx.fillStyle = Catalog.SKIES[w.sky].tint;
      ctx.fillRect(0, 0, 1280, 720);
    }
    // Cinema top atmospheric vignette scrim for razor-sharp HUD legibility over bright clouds
    const topScrim = ctx.createLinearGradient(0, 0, 0, 122);
    topScrim.addColorStop(0, "rgba(5, 10, 22, 0.48)");
    topScrim.addColorStop(0.65, "rgba(5, 10, 22, 0.16)");
    topScrim.addColorStop(1, "rgba(5, 10, 22, 0)");
    ctx.fillStyle = topScrim;
    ctx.fillRect(0, 0, 1280, 122);
    if (bCfg) {
      ctx.save();
      const labelText = bCfg.penang
        ? `🗺️ ${bCfg.chapter} · ${bCfg.title}${w.ambientScroll ? " ♾️" : ""}`
        : `Ch.${bCfg.chapter} · ${bCfg.title}`;
      ctx.font = "700 14.5px Inter, system-ui, sans-serif";
      const tw = Math.min(430, Math.max(260, ctx.measureText(labelText).width + 32));
      ctx.fillStyle = "rgba(11, 16, 32, 0.82)";
      ctx.strokeStyle = bCfg.penang ? "rgba(52, 211, 153, 0.65)" : "rgba(251, 191, 36, 0.5)";
      ctx.lineWidth = 1.5;
      drawRoundedRect(ctx, 1260 - tw, 18, tw, 36, 10);
      ctx.fill(); ctx.stroke();
      ctx.fillStyle = bCfg.penang ? "#6ee7b7" : "#fde68a";
      ctx.textAlign = "right";
      ctx.fillText(labelText, 1244, 41);
      ctx.restore();
    }
  }

  function drawZ1Grid(ctx, state) {
    if (!state.world.gridOn && !state.zInspector) return;
    ctx.save();
    const cols = 16, rows = 6, cellW = 1280 / cols, cellH = 720 / rows, letters = "ABCDEFGHIJKLMNOP";
    ctx.strokeStyle = state.world.biome ? "rgba(56, 189, 248, 0.22)" : "rgba(56, 189, 248, 0.42)";
    ctx.lineWidth = 1;
    for (let c = 0; c <= cols; c++) { ctx.beginPath(); ctx.moveTo(c * cellW, 0); ctx.lineTo(c * cellW, 720); ctx.stroke(); }
    for (let r = 0; r <= rows; r++) { ctx.beginPath(); ctx.moveTo(0, r * cellH); ctx.lineTo(1280, r * cellH); ctx.stroke(); }
    ctx.font = "700 12px JetBrains Mono, monospace";
    ctx.fillStyle = state.world.biome ? "rgba(186, 230, 253, 0.55)" : "rgba(56, 189, 248, 0.78)";
    ctx.textAlign = "left";
    for (let c = 0; c < cols; c++) ctx.fillText(letters[c], c * cellW + 6, 18);
    for (let r = 0; r < rows; r++) ctx.fillText(`R${r + 1}`, 6, r * cellH + 34);
    ctx.fillStyle = "rgba(52, 211, 153, 0.08)";
    ctx.fillRect(0, 4 * cellH, 1280, cellH);
    ctx.restore();
  }

  function drawZ2WeatherAndProps(ctx, state, now) {
    const wKey = state.world.weather || "none";
    syncParticles(wKey);
    if (wKey !== "none") {
      const cfg = Catalog.WEATHERS[wKey];
      ctx.save();
      const calm = isReducedMotion();
      particles.forEach((p) => {
        if (!calm) {
          p.x += p.vx * state.speed + Math.sin(now * 0.002 + p.phase) * 0.4;
          p.y += p.vy * state.speed;
        }
        if (p.x > 1290) p.x = -10; if (p.x < -10) p.x = 1290;
        if (p.y > 730) p.y = -10; if (p.y < -10) p.y = 730;
        const alpha = wKey === "fireflies" ? (0.42 + 0.45 * Math.sin(now * 0.006 + p.phase)) : 0.72;
        const glowR = p.r * 2.4;
        const g = ctx.createRadialGradient(p.x, p.y, 0.4, p.x, p.y, glowR);
        g.addColorStop(0, cfg.color);
        g.addColorStop(1, "rgba(255,255,255,0)");
        ctx.globalAlpha = alpha;
        ctx.fillStyle = g;
        ctx.beginPath();
        ctx.arc(p.x, p.y, glowR, 0, Math.PI * 2);
        ctx.fill();
      });
      ctx.restore();
    }

    // v2.4 Eco-Restoration Haze: clears smoothly as ecoHealth rises from 35% to 100%!
    if (state.world.biome && state.world.combat.enemyKey && state.world.combat.enemyHp > 0) {
      const ecoH = typeof state.world.ecoHealth === "number" ? state.world.ecoHealth : 35;
      const hazeAlpha = Math.max(0, (100 - ecoH) / 100) * 0.24;
      if (hazeAlpha > 0.01) {
        ctx.save();
        ctx.fillStyle = `rgba(30, 41, 59, ${hazeAlpha.toFixed(3)})`;
        ctx.fillRect(0, 0, 1280, 720);
        ctx.restore();
      }
    }

    const frameIdx = isReducedMotion() ? 0 : Sakuga.getFrameIndex(now, state.speed);
    if (state.world.road.prop && state.world.road.propActive !== false) {
      ctx.save(); ctx.fillStyle = "rgba(0, 0, 0, 0.34)"; ctx.beginPath(); ctx.ellipse(PROP_HITBOX.x, 580, 62, 14, 0, 0, Math.PI * 2); ctx.fill(); ctx.restore();
      const pCfg = Catalog.PROPS[state.world.road.prop] || Catalog.PROPS.recycling_station;
      Sakuga.drawSheet4x4(ctx, Assets.get(pCfg.sheet || "prop_campfire"), frameIdx, PROP_HITBOX.x, 585, 168, 168);
      ctx.save();
      const propLabel = `${pCfg.icon} ${pCfg.label} · Click!`;
      ctx.font = "700 11px Inter, system-ui, sans-serif";
      const pw = Math.max(180, Math.min(280, ctx.measureText(propLabel).width + 24));
      ctx.fillStyle = "rgba(11, 16, 32, 0.86)";
      ctx.strokeStyle = "rgba(251, 191, 36, 0.55)";
      ctx.lineWidth = 1.2;
      drawRoundedRect(ctx, PROP_HITBOX.x - pw / 2, 588, pw, 24, 999);
      ctx.fill(); ctx.stroke();
      ctx.fillStyle = "#fde68a"; ctx.textAlign = "center";
      ctx.fillText(propLabel, PROP_HITBOX.x, 604);
      ctx.restore();
    }

    if (state.world.road.pickup && !state.world.road.pickupCollected) {
      const pkCfg = Catalog.PICKUPS[state.world.road.pickup] || Catalog.PICKUPS.veggie_bento;
      const bob = Math.sin(now * 0.006) * 5;
      Sakuga.drawSheet4x4(ctx, Assets.get(pkCfg.sheet || "pickup_crate"), frameIdx, PICKUP_HITBOX.x, PICKUP_HITBOX.y + 42 + bob, 112, 112);
      ctx.save();
      ctx.fillStyle = "rgba(9, 14, 28, 0.86)";
      ctx.strokeStyle = "rgba(251, 191, 36, 0.72)";
      ctx.lineWidth = 1.2;
      drawRoundedRect(ctx, PICKUP_HITBOX.x - 52, PICKUP_HITBOX.y - 68 + bob, 104, 20, 999);
      ctx.fill(); ctx.stroke();
      ctx.fillStyle = "#fde68a"; ctx.font = "800 11px Inter, system-ui, sans-serif"; ctx.textAlign = "center";
      ctx.fillText(`${pkCfg.icon} CLICK ME!`, PICKUP_HITBOX.x, PICKUP_HITBOX.y - 54 + bob);
      ctx.restore();
    }
  }

  function drawZ3Characters(ctx, state, now) {
    const w = state.world;
    const frameIdx = Sakuga.getFrameIndex(now, state.speed);
    const pivotX = 360, pivotY = 610;

    if (w.companions.stringUnlocked) {
      const flash = now < w.companions.petFlashUntil && w.companions.petFlashWho === "string" ? 65 : 0;
      ctx.save(); ctx.fillStyle = "rgba(0, 0, 0, 0.35)"; ctx.beginPath(); ctx.ellipse(215 + flash, 606, 42, 11, 0, 0, Math.PI * 2); ctx.fill(); ctx.restore();
      Sakuga.drawSheet4x4(ctx, Assets.get("pet_string"), frameIdx, 215 + flash, 612, 124, 124);
      ctx.save();
      ctx.fillStyle = "rgba(9, 14, 28, 0.84)"; ctx.strokeStyle = "rgba(216, 155, 76, 0.65)"; ctx.lineWidth = 1.2;
      drawRoundedRect(ctx, 215 + flash - 40, 614, 80, 20, 999); ctx.fill(); ctx.stroke();
      ctx.fillStyle = "#f3c685"; ctx.font = "800 11px Inter, system-ui, sans-serif"; ctx.textAlign = "center";
      ctx.fillText("🐾 String", 215 + flash, 628); ctx.restore();
    }

    if (w.companions.mantisUnlocked) {
      const hover = isReducedMotion() ? 0 : Math.sin(now * 0.006) * 8;
      const flash = now < w.companions.petFlashUntil && w.companions.petFlashWho === "baby_mantis" ? 75 : 0;
      ctx.save(); ctx.fillStyle = "rgba(0, 0, 0, 0.24)"; ctx.beginPath(); ctx.ellipse(245 + flash, 598, 28, 8, 0, 0, Math.PI * 2); ctx.fill(); ctx.restore();
      Sakuga.drawSheet4x4(ctx, Assets.get("pet_mantis"), frameIdx, 245 + flash, 515 + hover, 112, 112);
      ctx.save();
      ctx.fillStyle = "rgba(9, 14, 28, 0.84)"; ctx.strokeStyle = "rgba(46, 204, 113, 0.65)"; ctx.lineWidth = 1.2;
      drawRoundedRect(ctx, 245 + flash - 52, 513 + hover, 104, 19, 999); ctx.fill(); ctx.stroke();
      ctx.fillStyle = "#6ee7b7"; ctx.font = "800 10.5px Inter, system-ui, sans-serif"; ctx.textAlign = "center";
      ctx.fillText("🦗 Baby Mantis", 245 + flash, 526 + hover); ctx.restore();
    }

    if (w.heroSpawned) {
      if (w.heroAction !== "idle" && now > w.heroActionUntil) w.heroAction = "idle";
      let sheetKey = "kai_idle";
      if (w.heroAction === "walk") sheetKey = "kai_walk";
      else if (w.heroAction === "debug") sheetKey = "kai_debug";
      else if (w.heroAction === "levelup") sheetKey = "kai_levelup";
      else if (w.heroAction === "catch_bag") sheetKey = "kai_catch_bag";
      else if (w.heroAction === "sword") sheetKey = "kai_sword";
      else if (w.heroAction === "gloves") sheetKey = "kai_gloves";
      else if (w.heroAction === "ribbon") sheetKey = "kai_ribbon";
      else if (w.heroAction === "hammer") sheetKey = "kai_hammer";
      else if (w.heroAction === "parry") sheetKey = "kai_parry";
      else if (w.heroAction === "eat") sheetKey = "kai_eat_bao";
      else if (w.heroAction === "magic_fire") sheetKey = "kai_mag_fire";
      else if (w.heroAction === "magic_starlight") sheetKey = "kai_mag_starlight";
      else if (w.heroAction === "magic_mute") sheetKey = "kai_mag_hash_mute";
      else if (w.heroAction === "magic_ouroboros") sheetKey = "kai_mag_ouroboros";

      // Z=4 Back-Aura for Equipped Armor & Elemental Magic Attunement
      if (w.armory.armor && Catalog.ARMORS[w.armory.armor]) {
        const aCfg = Catalog.ARMORS[w.armory.armor];
        const pulse = 0.5 + 0.5 * Math.sin(now * 0.008);
        ctx.save();
        const grad = ctx.createRadialGradient(pivotX, pivotY - 105, 18, pivotX, pivotY - 105, 115 + pulse * 10);
        grad.addColorStop(0, aCfg.aura + "55");
        grad.addColorStop(1, "rgba(0,0,0,0)");
        ctx.fillStyle = grad;
        ctx.beginPath(); ctx.arc(pivotX, pivotY - 105, 120 + pulse * 10, 0, Math.PI * 2); ctx.fill();
        ctx.restore();
      }
      if (w.magic.equippedSchool && now < w.magic.auraUntil && Catalog.MAGIC_SCHOOLS[w.magic.equippedSchool]) {
        const mCfg = Catalog.MAGIC_SCHOOLS[w.magic.equippedSchool];
        const pulse = 0.5 + 0.5 * Math.sin(now * 0.014);
        ctx.save();
        ctx.strokeStyle = mCfg.color;
        ctx.lineWidth = 4;
        ctx.globalAlpha = 0.78;
        ctx.shadowColor = mCfg.color;
        ctx.shadowBlur = 18;
        ctx.beginPath();
        ctx.arc(pivotX, pivotY - 110, 102 + pulse * 14, 0, Math.PI * 2);
        ctx.stroke();
        ctx.restore();
      }

      // Ground shadow
      ctx.save(); ctx.fillStyle = "rgba(0, 0, 0, 0.42)"; ctx.beginPath(); ctx.ellipse(pivotX, pivotY - 8, w.companions.mount ? 96 : 72, 18, 0, 0, Math.PI * 2); ctx.fill(); ctx.restore();

      // Hero Kai & Mount Rendering (Fix #10.5: ALWAYS visible mount!)
      const mountKey = w.companions.mount;
      const mountCfg = mountKey ? Catalog.MOUNTS[mountKey] : null;
      const hitJitter = now < w.combat.heroHitUntil ? (Math.sin(now * 0.09) * 8) : 0;

      if (mountCfg) {
        const gallopBob = Math.abs(Math.sin(now * 0.012)) * 9;
        if (mountCfg.riderIncluded && w.heroAction === "idle") {
          // Real Hero Kai riding Capybara gallop 16-FPS sheet!
          Sakuga.drawSheet4x4(ctx, Assets.get(mountCfg.sheet), frameIdx, pivotX + hitJitter, pivotY - gallopBob, 256, 256);
        } else {
          // Draw mount companion carrying Hero Kai cleanly!
          Sakuga.drawSheet4x4(ctx, Assets.get(mountCfg.sheet), frameIdx, pivotX + hitJitter, pivotY - gallopBob + 6, 175, 175);
          Sakuga.drawSheet4x4(ctx, Assets.get(sheetKey) || Assets.get("kai_idle"), frameIdx, pivotX + hitJitter, pivotY - 62 - gallopBob, 204, 204);
        }
        // Mount badge pill beneath mount
        ctx.save();
        ctx.fillStyle = "rgba(11, 16, 32, 0.88)";
        ctx.strokeStyle = "#34d399";
        ctx.lineWidth = 1.5;
        drawRoundedRect(ctx, pivotX - 108, pivotY + 4, 216, 24, 8);
        ctx.fill(); ctx.stroke();
        ctx.fillStyle = "#6ee7b7"; ctx.font = "800 11.5px Inter, system-ui, sans-serif"; ctx.textAlign = "center";
        ctx.fillText(`${mountCfg.icon} MOUNT: ${mountCfg.label}`, pivotX, pivotY + 20);
        ctx.restore();
      } else {
        Sakuga.drawSheet4x4(ctx, Assets.get(sheetKey) || Assets.get("kai_idle"), frameIdx, pivotX + hitJitter, pivotY, 226, 226);
      }

      // Red hit flash on Hero Kai when enemy retaliates!
      if (now < w.combat.heroHitUntil) {
        ctx.save();
        ctx.fillStyle = "rgba(239, 68, 68, 0.35)";
        ctx.beginPath(); ctx.arc(pivotX, pivotY - 110, 88, 0, Math.PI * 2); ctx.fill();
        ctx.restore();
      }

      // Z=4 Visible Luminous Shield Energy Arc in front of Hero Kai (Fix #4.3!)
      if (w.armory.shieldGear && Catalog.SHIELDS[w.armory.shieldGear]) {
        const shCfg = Catalog.SHIELDS[w.armory.shieldGear];
        const shPulse = 0.55 + 0.35 * Math.sin(now * 0.008);
        ctx.save();
        ctx.strokeStyle = shCfg.color || "#38bdf8";
        ctx.lineWidth = 5;
        ctx.globalAlpha = shPulse;
        ctx.shadowColor = shCfg.color || "#38bdf8";
        ctx.shadowBlur = 14;
        ctx.beginPath();
        ctx.arc(pivotX + 18, pivotY - 108, 108, -Math.PI * 0.36, Math.PI * 0.36);
        ctx.stroke();
        ctx.restore();
      }

      // Z=4 Armor Ring & Tier Label
      if (w.armory.armor && Catalog.ARMORS[w.armory.armor]) {
        const aCfg = Catalog.ARMORS[w.armory.armor];
        ctx.save();
        ctx.strokeStyle = aCfg.aura; ctx.globalAlpha = 0.85; ctx.lineWidth = 3.5;
        ctx.beginPath(); ctx.ellipse(pivotX, pivotY - 12, 86, 23, 0, 0, Math.PI * 2); ctx.stroke();
        ctx.restore();
      }

      // Z=5 Real Designed 16-FPS Status Affliction Sprite Sheet (Fix #7.3!)
      if (w.combat.status && Catalog.STATUSES[w.combat.status]) {
        const sCfg = Catalog.STATUSES[w.combat.status];
        const statusImg = Assets.get(sCfg.vfxSheet);
        if (statusImg) {
          Sakuga.drawSheet4x4(ctx, statusImg, frameIdx, pivotX, pivotY - 155, 138, 138);
        }
        ctx.save();
        ctx.fillStyle = "rgba(11, 16, 32, 0.88)";
        ctx.strokeStyle = sCfg.color;
        ctx.lineWidth = 1.5;
        drawRoundedRect(ctx, pivotX - 96, pivotY - 278, 192, 24, 8);
        ctx.fill(); ctx.stroke();
        ctx.fillStyle = sCfg.color; ctx.font = "800 12px JetBrains Mono, monospace"; ctx.textAlign = "center";
        ctx.fillText(`${sCfg.icon} [${sCfg.label}]`, pivotX, pivotY - 262);
        ctx.restore();
      } else if (now < w.combat.cleanseFxUntil) {
        Sakuga.drawSheet4x4(ctx, Assets.get("status_cleanse"), frameIdx, pivotX, pivotY - 120, 150, 150);
      }

      if (now < w.combat.parryWindowUntil) {
        const remRatio = Math.max(0, Math.min(1, (w.combat.parryWindowUntil - now) / 2200));
        const ringR = 72 + remRatio * 56;
        ctx.save();
        ctx.strokeStyle = "#facc15"; ctx.lineWidth = 4.5;
        ctx.shadowColor = "#facc15"; ctx.shadowBlur = 14;
        ctx.beginPath(); ctx.arc(pivotX, pivotY - 110, ringR, 0, Math.PI * 2); ctx.stroke();
        ctx.shadowBlur = 0;
        ctx.fillStyle = "rgba(11, 16, 32, 0.85)"; drawRoundedRect(ctx, pivotX - 112, pivotY - 238, 224, 26, 999); ctx.fill();
        ctx.fillStyle = "#facc15"; ctx.font = "900 13px JetBrains Mono, monospace"; ctx.textAlign = "center";
        ctx.fillText("⚡ PRESS [SPACE] TO PARRY!", pivotX, pivotY - 220);
        ctx.restore();
      }
    }

    // ENEMY RENDERING — Fix #5.6 (FLIP LEFT facing Hero Kai!) + Fix #6.4 (Animated Enemy Retaliation Lunge & Beam!)
    const baseEx = 890, ey = 612;
    const isRetaliating = now < w.combat.enemyAttackUntil;
    const retProg = isRetaliating ? Math.sin(((w.combat.enemyAttackUntil - now) / 850) * Math.PI) : 0;
    const ex = baseEx - Math.round(retProg * 145);

    if (w.boss.purified) {
      Sakuga.drawSheet4x4(ctx, Assets.get("boss_purify_cocoon"), frameIdx, baseEx, ey, 230, 230);
      ctx.save(); ctx.fillStyle = "#f472b6"; ctx.font = "800 14px Inter, system-ui, sans-serif"; ctx.textAlign = "center";
      ctx.fillText("🪷 PURIFIED TO LUSH ECO-PARK!", baseEx, ey - 236); ctx.restore();
    } else if (w.combat.enemyKey && w.combat.enemyHp > 0) {
      const eCfg = Catalog.ENEMIES[w.combat.enemyKey] || Catalog.ENEMIES.plastic_blob;
      const isBoss = Boolean(eCfg.isBoss);
      const eImg = Assets.get(eCfg.sheet || (isBoss ? "boss_bug_king" : "enemy_minions"));
      const sz = isBoss ? 270 : 216;
      const hitShake = now < w.combat.enemyHitUntil ? (Math.sin(now * 0.1) * 7) : 0;

      ctx.save(); ctx.fillStyle = "rgba(0, 0, 0, 0.4)"; ctx.beginPath(); ctx.ellipse(ex, ey - 8, isBoss ? 92 : 68, 18, 0, 0, Math.PI * 2); ctx.fill(); ctx.restore();
      // ALWAYS flipX = true so every enemy faces LEFT directly toward Hero Kai!
      Sakuga.drawSheet4x4(ctx, eImg, frameIdx, ex + hitShake, ey, sz, sz, true);

      // Animated Enemy Retaliation Strike Beam toward Hero Kai!
      if (isRetaliating) {
        ctx.save();
        ctx.strokeStyle = "#fb7185";
        ctx.lineWidth = 7 * retProg + 2;
        ctx.shadowColor = "#ef4444";
        ctx.shadowBlur = 18;
        ctx.beginPath();
        ctx.moveTo(ex - 70, ey - 105);
        ctx.quadraticCurveTo((ex + 360) * 0.5, ey - 175, 395, 505);
        ctx.stroke();
        ctx.restore();
      }

      const pct = Math.max(0, w.combat.enemyHp / Math.max(1, w.combat.enemyMaxHp));
      const barY = ey - (isBoss ? 286 : 240);
      ctx.save();
      ctx.fillStyle = "rgba(11, 16, 32, 0.90)"; drawRoundedRect(ctx, ex - 122, barY, 244, 30, 8); ctx.fill();
      ctx.fillStyle = "#7f1d1d"; drawRoundedRect(ctx, ex - 118, barY + 4, 236, 22, 6); ctx.fill();
      ctx.fillStyle = isBoss ? "#dc2626" : "#ef4444"; drawRoundedRect(ctx, ex - 118, barY + 4, Math.max(8, 236 * pct), 22, 6); ctx.fill();
      const shCount = w.combat.enemyShields || 0;
      const shTxt = shCount > 0 ? " " + "🛡️".repeat(shCount) : " 💥";
      ctx.fillStyle = "#fff"; ctx.font = "800 12px Inter, system-ui, sans-serif"; ctx.textAlign = "center";
      ctx.fillText(`${eCfg.label} · ${w.combat.enemyHp}/${w.combat.enemyMaxHp}${shTxt}`, ex, barY + 19);

      if (isBoss) {
        const pips = "🔶".repeat(w.boss.staggerPips) + "▫️".repeat(Math.max(0, 3 - w.boss.staggerPips));
        ctx.fillStyle = "#fbbf24"; ctx.font = "800 14px Inter, system-ui, sans-serif";
        ctx.fillText(`STAGGER: ${pips}`, ex, barY - 10);
      }
      if (w.combat.enemyMuted) {
        ctx.fillStyle = "#94a3b8"; ctx.font = "800 13px JetBrains Mono, monospace";
        ctx.fillText("[# MUTED -60% DMG]", ex, barY - 30);
      }
      ctx.restore();
    }
  }

  function drawCodeBeamsAndConfetti(ctx, now) {
    for (let i = beams.length - 1; i >= 0; i--) {
      const b = beams[i];
      const age = now - b.bornAt;
      if (age >= b.duration) { beams.splice(i, 1); continue; }
      const t = age / b.duration;
      ctx.save();
      ctx.globalAlpha = 1 - t;
      ctx.strokeStyle = b.color;
      ctx.lineWidth = 4 * (1 - t) + 1.5;
      ctx.shadowColor = b.color;
      ctx.shadowBlur = 16;
      ctx.beginPath();
      ctx.moveTo(1160, 710);
      ctx.quadraticCurveTo(920, 560, b.tx, b.ty);
      ctx.stroke();
      ctx.beginPath();
      ctx.arc(b.tx, b.ty, 18 + t * 55, 0, Math.PI * 2);
      ctx.stroke();
      ctx.restore();
    }

    for (let i = confetti.length - 1; i >= 0; i--) {
      const c = confetti[i];
      const age = now - c.bornAt;
      if (age >= c.life) { confetti.splice(i, 1); continue; }
      c.x += c.vx; c.y += c.vy; c.vy += 0.34; c.rot += c.vrot;
      ctx.save();
      ctx.globalAlpha = 1 - age / c.life;
      ctx.translate(c.x, c.y); ctx.rotate(c.rot);
      ctx.fillStyle = c.color;
      ctx.fillRect(-c.w / 2, -c.h / 2, c.w, c.h);
      ctx.restore();
    }
  }

  // BOLD INNOVATION #1: Penang 15-Stop 60-Day Journey Progress Ribbon (4 Days per Biome!)
  function drawPenangJourneyRibbon(ctx, state, now) {
    const w = state.world;
    if (!w.dayUnlocked && !w.biome) return;
    const order = Catalog.PENANG_JOURNEY_ORDER || [];
    if (order.length === 0) return;

    const currentDay = Math.max(1, w.day || 1);
    const activeStop = Math.min(order.length - 1, Math.floor((currentDay - 1) / 4));
    const daysToNext = 4 - ((currentDay - 1) % 4);
    const rx = 438, ry = 60, rw = 398, rh = 34;

    ctx.save();
    ctx.fillStyle = "rgba(11, 16, 32, 0.84)";
    ctx.strokeStyle = "rgba(52, 211, 153, 0.55)";
    ctx.lineWidth = 1.5;
    drawRoundedRect(ctx, rx, ry, rw, rh, 10);
    ctx.fill(); ctx.stroke();

    const ecoH = typeof w.ecoHealth === "number" ? w.ecoHealth : 35;
    const lb = (w.biome && Catalog.LANDMARK_BONUSES && Catalog.LANDMARK_BONUSES[w.biome]) ? Catalog.LANDMARK_BONUSES[w.biome] : null;
    ctx.fillStyle = "#6ee7b7";
    ctx.font = "800 10.5px JetBrains Mono, monospace";
    ctx.textAlign = "left";
    ctx.fillText(`🗺️ PG ${activeStop + 1}/15 · 🌿 ${ecoH}%${lb ? " · " + lb.tag : ""}`, rx + 10, ry + 14);

    ctx.fillStyle = "#fde68a";
    ctx.textAlign = "right";
    ctx.fillText(currentDay >= 60 ? "DAY 60 FINALE!" : `Next biome in ${daysToNext}d`, rx + rw - 10, ry + 14);

    // 15 Landmark Dots
    const startX = rx + 16, endX = rx + rw - 16, dotY = ry + 25;
    const stepX = (endX - startX) / (order.length - 1);
    ctx.strokeStyle = "rgba(148, 163, 184, 0.35)";
    ctx.lineWidth = 2;
    ctx.beginPath(); ctx.moveTo(startX, dotY); ctx.lineTo(endX, dotY); ctx.stroke();

    for (let i = 0; i < order.length; i++) {
      const dx = startX + i * stepX;
      const isCurrent = i === activeStop;
      const isPast = i < activeStop;
      ctx.beginPath();
      ctx.arc(dx, dotY, isCurrent ? 4.8 + Math.sin(now * 0.01) * 1.1 : 3.2, 0, Math.PI * 2);
      ctx.fillStyle = isCurrent ? "#fbbf24" : (isPast ? "#34d399" : "#334155");
      ctx.fill();
    }
    ctx.restore();
  }

  // v2.4 Compact Cinema Eco-Armory Strip (preserves open Penang biome artwork!)
  function drawArmoryLoadoutDock(ctx, state, now) {
    const a = state.world.armory;
    if (!a.weapon && !a.armor && !a.shieldGear && !a.loadoutTuple) return;

    const dx = 18, dy = 156, dw = 398, dh = 28;
    const isFlashing = now < a.flashUntil;
    const wCfg = a.weapon ? Catalog.WEAPONS[a.weapon] : null;
    const arCfg = a.armor ? Catalog.ARMORS[a.armor] : null;
    const shCfg = a.shieldGear ? Catalog.SHIELDS[a.shieldGear] : null;

    ctx.save();
    ctx.fillStyle = "rgba(11, 16, 32, 0.78)";
    ctx.strokeStyle = isFlashing ? "#fbbf24" : "rgba(56, 189, 248, 0.45)";
    ctx.lineWidth = isFlashing ? 2.2 : 1.2;
    drawRoundedRect(ctx, dx, dy, dw, dh, 999);
    ctx.fill(); ctx.stroke();

    const parts = [];
    if (wCfg) parts.push(`${wCfg.icon} +${wCfg.atkBonus}`);
    if (arCfg) parts.push(`${arCfg.icon} T${arCfg.tier}`);
    if (shCfg) parts.push(`${shCfg.icon} +${shCfg.shieldBonus}`);
    if (a.loadoutTuple) parts.push("🔒 Tuple");
    let textX = dx + 12;
    const armorImg = arCfg && arCfg.sheet ? Assets.get(arCfg.sheet) : null;
    if (armorImg && armorImg.naturalWidth) {
      const cellW = armorImg.naturalWidth / 4;
      const cellH = armorImg.naturalHeight / 4;
      const row = Math.max(0, Math.min(3, (arCfg.tier || 1) - 1));
      ctx.drawImage(armorImg, 0, row * cellH, cellW, cellH, dx + 8, dy + 3, 22, 22);
      textX = dx + 34;
    }
    ctx.fillStyle = "#e0f2fe";
    ctx.font = "700 11px JetBrains Mono, monospace";
    ctx.textAlign = "left";
    ctx.fillText(`${armorImg ? "" : "🎒 "}${parts.join("  ·  ")}`, textX, dy + 18);
    ctx.restore();
  }

  // Center-Stage Gacha / Synergy Animation Overlays (Fixes #9.3, #9.4, #9.5!)
  function drawStageFxOverlay(ctx, state, now) {
    const fx = state.world.fxOverlay;
    if (!fx || now >= fx.until) return;
    const frameIdx = Sakuga.getFrameIndex(now - fx.bornAt, state.speed * 1.15);
    const cx = 640, cy = 365;

    ctx.save();
    ctx.fillStyle = "rgba(8, 12, 26, 0.72)";
    drawRoundedRect(ctx, cx - 220, cy - 170, 440, 315, 22);
    ctx.fill();
    ctx.strokeStyle = fx.type === "synergy" ? "#34d399" : "#fbbf24";
    ctx.lineWidth = 3;
    ctx.shadowColor = fx.type === "synergy" ? "#34d399" : "#fbbf24";
    ctx.shadowBlur = 22;
    ctx.stroke();
    ctx.shadowBlur = 0;

    if (fx.type === "synergy") {
      Sakuga.drawSheet4x4(ctx, Assets.get("vfx_sprout"), frameIdx, cx - 64, cy + 75, 190, 190);
      Sakuga.drawSheet4x4(ctx, Assets.get("vfx_heart"), frameIdx, cx + 64, cy + 75, 190, 190);
    } else if (fx.sheetKey) {
      Sakuga.drawSheet4x4(ctx, Assets.get(fx.sheetKey), frameIdx, cx, cy + 90, 235, 235);
    }

    ctx.fillStyle = "#fef08a";
    ctx.font = "900 18px Inter, system-ui, sans-serif";
    ctx.textAlign = "center";
    ctx.fillText(fx.label, cx, cy + 124);
    ctx.restore();
  }

  function drawZ7HudAndCallouts(ctx, state, now) {
    const w = state.world;
    const hud = w.hud;

    if (w.combat.calloutKey && now < w.combat.calloutUntil) {
      const cf = Sakuga.getFrameIndex(now, state.speed * 1.4);
      const cx = (w.combat.calloutKey === "vfx_lotus" || w.combat.calloutKey === "vfx_sunbeam") ? 420 : 780;
      Sakuga.drawSheet4x4(ctx, Assets.get(w.combat.calloutKey), cf, cx, 520, 260, 260);
    }

    // Reactive Kai-Cam Portrait (swaps to real Status Emotes when afflicted or just cleansed!)
    if (w.heroSpawned) {
      let camKey = "kaicam_portrait";
      if (w.combat.status && Catalog.STATUSES[w.combat.status] && Catalog.STATUSES[w.combat.status].kaiCamSheet) {
        camKey = Catalog.STATUSES[w.combat.status].kaiCamSheet;
      } else if (now < w.combat.cleanseFxUntil) {
        camKey = "kaicam_cure";
      }
      const camFrame = Math.floor((now * 0.004 * state.speed) % 16);
      Sakuga.drawSheet4x4(ctx, Assets.get(camKey) || Assets.get("kaicam_portrait"), camFrame, 76, 128, 112, 112);
      ctx.save();
      ctx.fillStyle = "rgba(11, 16, 32, 0.84)"; drawRoundedRect(ctx, 20, 126, 112, 24, 8); ctx.fill();
      ctx.fillStyle = "#fef3c7"; ctx.font = "700 12px Inter, system-ui, sans-serif"; ctx.textAlign = "center";
      ctx.fillText(w.heroName, 76, 142); ctx.restore();
    }

    const barX = 148;
    let barY = 22;
    if (hud.hpUnlocked) { drawVitalBar(ctx, barX, barY, 270, 24, hud.hp, hud.maxHp, "#10b981", "#064e3b", `❤️ HP ${hud.hp} / ${hud.maxHp}`); barY += 32; }
    if (hud.shieldUnlocked) { drawVitalBar(ctx, barX, barY, 240, 22, hud.shield, Math.max(100, hud.shield), "#38bdf8", "#0c4a6e", `🛡️ SHIELD ${hud.shield}`); barY += 29; }
    if (hud.rageUnlocked) {
      const rc = hud.rage >= 100 ? "#facc15" : "#f97316";
      drawVitalBar(ctx, barX, barY, 240, 22, hud.rage, 100, rc, "#431407", hud.rage >= 100 ? "✨ HARMONY 100% (MAX!)" : `✨ HARMONY ${hud.rage}%`);
    }

    let pillX = 440;
    if (hud.atkUnlocked) {
      const totalAtk = window.CapyStudio.CombatChain ? window.CapyStudio.CombatChain.getTotalAtk(state) : hud.atk;
      drawStatPill(ctx, pillX, 22, `🌿 ECO-ATK ${totalAtk} · L${hud.level}`, "#fbbf24");
      pillX += 186;
    }
    if (hud.goldUnlocked) drawStatPill(ctx, pillX, 22, `🪙 ${hud.gold} GOLD`, "#facc15");

    // Bold Innovations: Penang Journey Ribbon + Live Armory Loadout Dock
    drawPenangJourneyRibbon(ctx, state, now);
    drawArmoryLoadoutDock(ctx, state, now);

    if (w.publish.gameTitle || w.publish.author) {
      ctx.save();
      ctx.fillStyle = "rgba(11, 16, 32, 0.84)"; ctx.strokeStyle = "#fbbf24"; ctx.lineWidth = 1.5;
      drawRoundedRect(ctx, 848, 62, 412, 34, 10); ctx.fill(); ctx.stroke();
      ctx.fillStyle = "#fef08a"; ctx.font = "800 13px Inter, system-ui, sans-serif"; ctx.textAlign = "right";
      ctx.fillText(`🎮 ${w.publish.gameTitle || "Hero Kai: Love & Earth"} · by ${w.publish.author || "Coder"}`, 1246, 84);
      ctx.restore();
    }

    if (w.draft.draftedSkills.length > 0) {
      ctx.save();
      ctx.fillStyle = "rgba(11, 16, 32, 0.80)"; drawRoundedRect(ctx, 438, 100, 398, 26, 8); ctx.fill();
      ctx.fillStyle = "#bae6fd"; ctx.font = "700 11.5px Inter, system-ui, sans-serif"; ctx.textAlign = "left";
      const listTxt = w.draft.draftedSkills.slice(-4).map((k) => (Catalog.SKILLS_DB[k] ? Catalog.SKILLS_DB[k].icon + " " + k : k)).join("  ");
      ctx.fillText(`Skills: ${listTxt}`, 448, 117); ctx.restore();
    }

    if (Object.keys(state.completedSteps).length >= 60) {
      ctx.save();
      ctx.fillStyle = "rgba(16, 185, 129, 0.92)"; drawRoundedRect(ctx, 430, 132, 420, 34, 999); ctx.fill();
      ctx.fillStyle = "#052e16"; ctx.font = "900 15px Inter, system-ui, sans-serif"; ctx.textAlign = "center";
      ctx.fillText("🎓 60 / 60 MASTER CODER — GAME PUBLISHED!", 640, 154); ctx.restore();
    }

    // Centerpiece Stage Overlays (Synergy, Spin Wheel, Mythic Chest)
    drawStageFxOverlay(ctx, state, now);

    if (w.heroSpawned && state.speech.text && now < state.speech.expiresAt) {
      const rem = Math.max(0, (state.speech.expiresAt - now) / window.CapyStudio.StateManager.SPEECH_DURATION_MS);
      const parryActive = now < w.combat.parryWindowUntil;
      drawSpeechBubble(ctx, parryActive ? 410 : 360, parryActive ? 344 : 366, state.speech.text, rem);
    }

    // Cinema staggered floating combat callouts — prevents unreadable vertical pile-up
    const laneSlots = [];
    for (let i = state.floatingTexts.length - 1; i >= 0; i--) {
      const ft = state.floatingTexts[i];
      const age = now - ft.bornAt;
      if (age >= ft.duration) { state.floatingTexts.splice(i, 1); continue; }
      const t = age / ft.duration;
      let drawY = ft.y - t * 62;
      for (let s = 0; s < laneSlots.length; s++) {
        if (Math.abs(laneSlots[s].x - ft.x) < 150 && Math.abs(laneSlots[s].y - drawY) < 28) {
          drawY = laneSlots[s].y - 30;
        }
      }
      laneSlots.push({ x: ft.x, y: drawY });
      ctx.save();
      ctx.globalAlpha = Math.min(1, (1 - t) * 1.25);
      ctx.font = "800 20px Inter, system-ui, sans-serif";
      ctx.textAlign = "center";
      ctx.lineJoin = "round";
      ctx.lineWidth = 5;
      ctx.strokeStyle = "rgba(6, 10, 22, 0.92)";
      ctx.strokeText(ft.text, ft.x, drawY);
      ctx.fillStyle = ft.color;
      ctx.fillText(ft.text, ft.x, drawY);
      ctx.restore();
    }
  }

  function drawVitalBar(ctx, x, y, w, h, val, maxVal, fillColor, bgColor, label) {
    const pct = Math.max(0, Math.min(1, maxVal > 0 ? val / maxVal : 0));
    ctx.save();
    ctx.fillStyle = "rgba(11, 16, 32, 0.85)"; ctx.strokeStyle = "rgba(255, 255, 255, 0.25)"; ctx.lineWidth = 1.5;
    drawRoundedRect(ctx, x, y, w, h, 8); ctx.fill(); ctx.stroke();
    ctx.fillStyle = bgColor; drawRoundedRect(ctx, x + 2, y + 2, w - 4, h - 4, 6); ctx.fill();
    if (pct > 0) {
      const fillW = Math.max(10, (w - 4) * pct);
      ctx.fillStyle = fillColor;
      drawRoundedRect(ctx, x + 2, y + 2, fillW, h - 4, 6);
      ctx.fill();
      ctx.fillStyle = "rgba(255, 255, 255, 0.18)";
      drawRoundedRect(ctx, x + 2, y + 2, fillW, Math.max(4, (h - 4) * 0.42), 5);
      ctx.fill();
    }
    ctx.fillStyle = "#ffffff"; ctx.font = "800 13px Inter, system-ui, sans-serif"; ctx.textAlign = "left";
    ctx.fillText(label, x + 10, y + h - 7); ctx.restore();
  }

  function drawStatPill(ctx, x, y, text, borderColor) {
    ctx.save(); ctx.fillStyle = "rgba(11, 16, 32, 0.85)"; ctx.strokeStyle = borderColor; ctx.lineWidth = 1.5;
    drawRoundedRect(ctx, x, y, 178, 32, 10); ctx.fill(); ctx.stroke();
    ctx.fillStyle = "#fef9c3"; ctx.font = "800 13.5px Inter, system-ui, sans-serif"; ctx.textAlign = "center";
    ctx.fillText(text, x + 89, y + 21); ctx.restore();
  }

  function drawSpeechBubble(ctx, anchorX, anchorY, text, remainingRatio) {
    ctx.save(); ctx.font = "700 16px Inter, system-ui, sans-serif";
    const maxW = 420, words = text.split(/\s+/), lines = [];
    let current = "";
    words.forEach((word) => {
      const test = current ? current + " " + word : word;
      if (ctx.measureText(test).width > maxW - 32 && current) { lines.push(current); current = word; } else current = test;
    });
    if (current) lines.push(current);
    const boxW = Math.min(maxW, Math.max(210, ...lines.map((l) => ctx.measureText(l).width + 36)));
    const boxH = lines.length * 22 + 30;
    const bx = Math.max(20, Math.min(1260 - boxW, anchorX - boxW * 0.35));
    const by = Math.max(120, anchorY - boxH);
    ctx.shadowColor = "rgba(0, 0, 0, 0.42)"; ctx.shadowBlur = 18; ctx.shadowOffsetY = 6;
    ctx.fillStyle = "rgba(255, 251, 235, 0.97)"; ctx.strokeStyle = "rgba(245, 158, 11, 0.85)"; ctx.lineWidth = 2;
    drawRoundedRect(ctx, bx, by, boxW, boxH, 14); ctx.fill();
    ctx.shadowBlur = 0; ctx.shadowOffsetY = 0; ctx.stroke();
    ctx.fillStyle = "#1e293b"; ctx.textAlign = "left";
    lines.forEach((ln, idx) => ctx.fillText(ln, bx + 16, by + 24 + idx * 22));
    ctx.fillStyle = "rgba(245, 158, 11, 0.25)"; ctx.fillRect(bx + 14, by + boxH - 8, boxW - 28, 4);
    ctx.fillStyle = "#f59e0b"; ctx.fillRect(bx + 14, by + boxH - 8, (boxW - 28) * remainingRatio, 4);
    ctx.restore();
  }

  function render(ctx, state, now) {
    ctx.save();
    if (now < shakeUntil) {
      const dx = (Math.random() - 0.5) * shakeMag * 2;
      const dy = (Math.random() - 0.5) * shakeMag * 2;
      ctx.translate(dx, dy);
    }
    ctx.fillStyle = "#080d1a";
    ctx.fillRect(0, 0, 1280, 720);

    drawEmptyVoidScene(ctx, state, now);
    drawZ0Biome(ctx, state, now);
    drawZ1Grid(ctx, state);
    drawZ2WeatherAndProps(ctx, state, now);
    drawZ3Characters(ctx, state, now);
    drawZ7HudAndCallouts(ctx, state, now);
    drawCodeBeamsAndConfetti(ctx, now);
    ctx.restore();
  }

  return {
    PROP_HITBOX,
    PICKUP_HITBOX,
    triggerShake,
    triggerConfetti,
    triggerCodeBeam,
    render
  };
})();
