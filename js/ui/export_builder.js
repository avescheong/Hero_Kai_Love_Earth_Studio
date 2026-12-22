// 12-Chapter Mastery Passport & Standalone Playable Student Game (.html) Exporter
window.CapyStudio = window.CapyStudio || {};

window.CapyStudio.ExportBuilder = (function () {
  const Catalog = window.CapyStudio.Catalog;
  const SM = window.CapyStudio.StateManager;
  const SFX = window.CapyStudio.SFX;

  function buildMasteryPassport(state) {
    const Reg = window.CapyStudio.ModuleRegistry;
    const allSteps = Reg ? Reg.getAllSteps() : [];
    const completedTotal = allSteps.filter((s) => state.completedSteps[s.id]).length;

    const chapters = Catalog.MASTERY_CONCEPTS.map((mc) => {
      const p = Reg ? Reg.getPhase(mc.phase) : null;
      const done = p ? p.steps.filter((s) => state.completedSteps[s.id]).length : 0;
      const total = p ? p.steps.length : 5;
      return {
        phase: mc.phase,
        spell: mc.spell,
        concept: mc.concept,
        stepsCompleted: done,
        stepsTotal: total,
        mastered: done === total
      };
    });

    return {
      schema: "kai-love-earth-mastery-passport-v2",
      exportedAt: new Date().toISOString(),
      studioVersion: state.version,
      gameTitle: state.world.publish.gameTitle || "Hero Kai: Love & Earth Penang Quest",
      author: state.world.publish.author || "Pythonia Student",
      difficulty: state.world.publish.difficulty || "normal",
      progress: { completedSteps: completedTotal, totalSteps: allSteps.length || 60 },
      loadout: {
        biome: state.world.biome || "penang_first_bridge",
        weapon: state.world.armory.weapon || "bamboo_tongs",
        armor: state.world.armory.armor || "volunteer_vest",
        magic: state.world.magic.equippedSchool || "starlight",
        draftedSkills: state.world.draft.draftedSkills,
        companions: {
          string: state.world.companions.stringUnlocked,
          babyMantis: state.world.companions.mantisUnlocked,
          mount: state.world.companions.mount
        },
        bossPurified: state.world.boss.purified
      },
      kindnessStamps: {
        collected: Object.keys((state.world.road && state.world.road.resolvedLandmarks) || {}).length,
        total: 15,
        landmarks: (state.world.road && state.world.road.resolvedLandmarks) || {}
      },
      chapters
    };
  }

  function downloadFile(filename, content, mime) {
    if (typeof document === "undefined" || typeof Blob === "undefined") return;
    const blob = new Blob([content], { type: mime || "text/plain;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  }

  function openPassportModal(state) {
    state.world.publish.passportViewed = true;
    const passport = buildMasteryPassport(state);
    const modal = document.getElementById("interactive-modal");
    const title = document.getElementById("im-title");
    const desc = document.getElementById("im-desc");
    const body = document.getElementById("im-body");
    const footer = document.getElementById("im-footer");

    title.textContent = `🎓 12-Chapter Mastery Passport — ${passport.author}`;
    desc.textContent = `Game: "${passport.gameTitle}" · Progress: ${passport.progress.completedSteps} / ${passport.progress.totalSteps} Steps · Export JSON for teacher grading or Kai Wikipedia sync.`;
    body.innerHTML = "";

    passport.chapters.forEach((ch) => {
      const card = document.createElement("div");
      card.className = "draft-card" + (ch.mastered ? " legendary" : "");
      card.style.cursor = "default";
      const sp = document.createElement("span");
      sp.className = "card-rarity";
      sp.textContent = `Phase ${ch.phase} · ${ch.spell}`;
      const h4 = document.createElement("h4");
      h4.textContent = `${ch.mastered ? "✅" : "⏳"} ${ch.concept}`;
      const p = document.createElement("p");
      p.textContent = `${ch.stepsCompleted} / ${ch.stepsTotal} Steps Mastered`;
      card.appendChild(sp);
      card.appendChild(h4);
      card.appendChild(p);
      body.appendChild(card);
    });

    // v2.8 Penang 15-Landmark Kindness Stamp Tracker
    const resolvedMap = (state.world.road && state.world.road.resolvedLandmarks) || {};
    const penangKeys = (Catalog.PENANG_BIOME_ORDER || Object.keys(Catalog.BIOMES).filter((k) => String(Catalog.BIOMES[k].chapter || "").startsWith("PG"))).slice(0, 15);
    const collectedCount = penangKeys.filter((k) => Boolean(resolvedMap[k])).length;

    const stampSec = document.createElement("div");
    stampSec.className = "passport-stamps-section";
    const stampHead = document.createElement("div");
    stampHead.className = "passport-stamps-head";
    const shTitle = document.createElement("span");
    shTitle.textContent = state.lang === "zh" ? "🗺️ 檳城十五大地標善行護照印章" : "🗺️ Penang 15-Landmark Kindness Stamps";
    const shCount = document.createElement("span");
    shCount.textContent = `${collectedCount} / ${penangKeys.length} Collected`;
    stampHead.appendChild(shTitle);
    stampHead.appendChild(shCount);
    stampSec.appendChild(stampHead);

    const stampGrid = document.createElement("div");
    stampGrid.className = "passport-stamps-grid";
    penangKeys.forEach((bk) => {
      const bCfg = Catalog.BIOMES[bk] || { title: bk, chapter: "PG" };
      const zhEv = Catalog.LANDMARK_EVENTS_ZH && Catalog.LANDMARK_EVENTS_ZH[bk];
      const rec = resolvedMap[bk];
      const pill = document.createElement("div");
      pill.className = "stamp-pill" + (rec ? " collected" : "");
      const stg = document.createElement("strong");
      stg.textContent = `${rec ? "🏅" : "⬜"} ${bCfg.chapter || ""} ${state.lang === "zh" && zhEv ? zhEv.title : bCfg.title}`;
      const sub = document.createElement("span");
      sub.textContent = rec ? `Day ${rec.day} · Verified` : (state.lang === "zh" ? "尚未打卡" : "Unvisited");
      pill.appendChild(stg);
      pill.appendChild(sub);
      stampGrid.appendChild(pill);
    });
    stampSec.appendChild(stampGrid);
    body.appendChild(stampSec);

    footer.classList.remove("hidden");
    footer.innerHTML = `
      <button id="btn-copy-passport" class="tool-btn" type="button">📋 Copy Mastery JSON</button>
      <button id="btn-dl-passport" class="tool-btn accent" type="button">⬇️ Download Passport .json</button>
    `;

    document.getElementById("btn-copy-passport").addEventListener("click", (e) => {
      const btn = e.currentTarget;
      const json = JSON.stringify(passport, null, 2);
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(json).catch(() => {});
      }
      if (btn) {
        btn.textContent = "✅ Copied Mastery JSON!";
        setTimeout(() => { btn.textContent = "📋 Copy Mastery JSON"; }, 1800);
      }
      SFX.play("compile");
    });

    document.getElementById("btn-dl-passport").addEventListener("click", () => {
      downloadFile("love_earth_mastery_passport.json", JSON.stringify(passport, null, 2), "application/json");
      SFX.play("stepComplete");
    });

    modal.classList.remove("hidden");
    SM.notify();
    if (window.CapyStudio.onExternalProgress) window.CapyStudio.onExternalProgress();
  }

  // Build a 100% self-contained, offline-playable student game HTML
  function escHtml(s) {
    return String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&#39;");
  }

  function buildStandaloneStudentHTML(state) {
    const rawTitle = state.world.publish.gameTitle || "Hero Kai: Love & Earth Penang Quest";
    const rawAuthor = state.world.publish.author || "Young Pythonia Coder";
    const title = escHtml(rawTitle);
    const author = escHtml(rawAuthor);
    const cfg = {
      title: rawTitle,
      author: rawAuthor,
      biome: state.world.biome || "penang_first_bridge",
      maxDays: state.world.maxDays || 60,
      hp: Math.max(100, state.world.hud.maxHp || 100),
      atk: Math.max(18, window.CapyStudio.CombatChain ? window.CapyStudio.CombatChain.getTotalAtk(state) : (state.world.hud.atk || 18)),
      shield: state.world.hud.shield || 30,
      weapon: state.world.armory.weapon || "bamboo_tongs",
      armor: state.world.armory.armor || "leaf_apron",
      magic: state.world.magic.equippedSchool || "starlight",
      hasString: Boolean(state.world.companions.stringUnlocked),
      hasMantis: Boolean(state.world.companions.mantisUnlocked),
      difficulty: state.world.publish.difficulty || "normal",
      skills: state.world.draft.draftedSkills || []
    };

    return `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8" />
<meta name="viewport" content="width=device-width, initial-scale=1.0" />
<title>${title} — by ${author}</title>
<style>
  *, *::before, *::after { box-sizing:border-box; }
  body { margin:0; font-family:Inter,system-ui,sans-serif; background:#0b1020; color:#f1f5f9; display:grid; place-items:center; min-height:100dvh; padding:16px; }
  .game { width:min(760px,100%); background:#11182c; border:2px solid #38bdf8; border-radius:16px; padding:18px; display:flex; flex-direction:column; gap:12px; box-shadow:0 20px 50px rgba(0,0,0,0.55); }
  .head { display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:8px; }
  .head h1 { margin:0; font-size:20px; color:#fde68a; }
  .badge { background:#1e293b; border:1px solid #38bdf8; color:#bae6fd; padding:4px 10px; border-radius:999px; font-size:12px; font-weight:700; }
  .bars { display:grid; grid-template-columns:repeat(auto-fit,minmax(140px,1fr)); gap:8px; }
  .stat { background:#0b1020; border:1px solid rgba(148,163,184,0.25); border-radius:10px; padding:8px 10px; font-size:13px; font-weight:700; }
  .log { height:220px; overflow-y:auto; background:#070b16; border:1px solid rgba(148,163,184,0.25); border-radius:10px; padding:10px; display:flex; flex-direction:column; gap:6px; font-size:13px; }
  .entry { padding:6px 9px; border-radius:8px; background:#162038; border-left:3px solid #38bdf8; }
  .actions { display:flex; gap:8px; flex-wrap:wrap; }
  button { border:none; border-radius:10px; padding:10px 14px; font-weight:800; cursor:pointer; color:#fff; background:#0ea5e9; }
  button.next { background:linear-gradient(135deg,#f59e0b,#ea580c); }
  button.magic { background:linear-gradient(135deg,#8b5cf6,#6d28d9); }
  button.veg { background:linear-gradient(135deg,#10b981,#047857); }
  button:hover { filter:brightness(1.1); }
</style>
</head>
<body>
<div class="game">
  <div class="head">
    <h1>🌿 ${title}</h1>
    <span class="badge">Created by ${author} · ${cfg.difficulty.toUpperCase()}</span>
  </div>
  <div class="bars">
    <div class="stat" id="s-day">☀️ Day 1 / ${cfg.maxDays}</div>
    <div class="stat" id="s-hp">❤️ HP ${cfg.hp} / ${cfg.hp}</div>
    <div class="stat" id="s-atk">⚔️ ATK ${cfg.atk} · 🛡️ ${cfg.shield}</div>
    <div class="stat" id="s-rage">🔥 Rage 0% · 🪙 50G</div>
  </div>
  <div class="log" id="log"></div>
  <div class="actions">
    <button class="next" id="btn-day">☀️ Next Day</button>
    <button id="btn-parry">⚡ Golden Colon Parry</button>
    <button class="magic" id="btn-magic">✨ Cast ${cfg.magic}</button>
    <button class="veg" id="btn-bao">🥟 Eat Veggie Bao (+35 HP)</button>
    ${cfg.hasString ? '<button id="btn-string">🐾 Tag-In String</button>' : ''}
    ${cfg.hasMantis ? '<button id="btn-mantis">🦗 Tag-In Baby Mantis</button>' : ''}
  </div>
</div>
<script>
const CFG = ${JSON.stringify(cfg).replace(/</g, "\\u003c").replace(/>/g, "\\u003e")};
let day = 1, hp = CFG.hp, shield = CFG.shield, rage = 0, gold = 50, bossHp = 650, bossDefeated = false, koCount = 0;
const logEl = document.getElementById("log");
function add(msg){ const d=document.createElement("div"); d.className="entry"; d.textContent=msg; logEl.prepend(d); }
function sync(){
  document.getElementById("s-day").textContent = "☀️ Day " + day + " / " + CFG.maxDays;
  document.getElementById("s-hp").textContent = "❤️ HP " + hp + " / " + CFG.hp;
  document.getElementById("s-atk").textContent = "⚔️ ATK " + CFG.atk + " · 🛡️ " + shield;
  document.getElementById("s-rage").textContent = "🔥 Rage " + rage + "% · 🪙 " + gold + "G";
}
add("Welcome to " + CFG.title + " by " + CFG.author + "! Biome: " + CFG.biome + " | Weapon: " + CFG.weapon);
document.getElementById("btn-day").onclick = () => {
  if (bossDefeated) { add("🎉 You already purified the Hexapod Bug King! Refresh to play again."); return; }
  day = Math.min(CFG.maxDays, day + 1);
  rage = Math.min(100, rage + 20);
  if (day === CFG.maxDays) { add("⚠️ DAY " + day + ": The 6-limbed Hexapod Bug King appears (" + bossHp + " HP)! Cast magic & tag-ins to purify him!"); }
  else if (day % 5 === 0) { gold += 25; add("🎁 Day " + day + ": Found a roadside chest (+25 Gold)!"); }
  else {
    const dmg = Math.max(5, 14 - Math.floor(shield/10));
    hp = Math.max(0, hp - dmg);
    if (hp <= 0) {
      koCount += 1;
      hp = Math.max(40, Math.round(CFG.hp * 0.5));
      shield = Math.max(shield, 20);
      add("🍵 Day " + day + " REAL KO #" + koCount + "! Hero Kai reached 0 HP and rested at the Tzu Chi Tea Stand (restored to " + hp + " HP, +20 Shield).");
    } else {
      add("⚔️ Day " + day + ": Skirmish! Hero Kai strikes for " + CFG.atk + " DMG and takes " + dmg + " DMG.");
    }
  }
  sync();
};
document.getElementById("btn-parry").onclick = () => {
  const c = Math.round(CFG.atk * 1.8);
  if (day === CFG.maxDays && !bossDefeated) bossHp = Math.max(0, bossHp - c);
  add("⚡ Golden Colon Parry! Blocked 100% DMG and countered for " + c + " DMG!");
  if (bossHp <= 0 && !bossDefeated) { bossDefeated = true; add("🪷 LOTUS PURIFICATION! Hexapod Bug King transformed into Baby Mantis — YOU WIN!"); }
  sync();
};
document.getElementById("btn-magic").onclick = () => {
  const mult = rage >= 100 ? 3.2 : 1.8;
  const dmg = Math.round(CFG.atk * mult);
  const label = rage >= 100 ? "GRAND OUROBOROS SEAL" : CFG.magic.toUpperCase();
  if (rage >= 100) rage = 0;
  if (day === CFG.maxDays && !bossDefeated) bossHp = Math.max(0, bossHp - dmg);
  add("✨ Cast " + label + " for " + dmg + " DMG!" + (day === CFG.maxDays ? " (Boss HP: " + bossHp + ")" : ""));
  if (bossHp <= 0 && !bossDefeated) { bossDefeated = true; add("🪷 LOTUS PURIFICATION! You beat " + CFG.title + "!"); }
  sync();
};
document.getElementById("btn-bao").onclick = () => { hp = Math.min(CFG.hp, hp + 35); add("🥟 Enjoyed 100% Vegetarian Steamed Bao (+35 HP)!"); sync(); };
const bs = document.getElementById("btn-string"); if (bs) bs.onclick = () => { const d = CFG.atk + 14; if (day === CFG.maxDays && !bossDefeated) bossHp = Math.max(0, bossHp - d); add("🐾 String Eco-Fetch dealt " + d + " DMG!"); if (bossHp <= 0 && !bossDefeated) { bossDefeated = true; add("🪷 LOTUS PURIFICATION! You beat " + CFG.title + "!"); } sync(); };
const bm = document.getElementById("btn-mantis"); if (bm) bm.onclick = () => { const d = CFG.atk + 16; if (day === CFG.maxDays && !bossDefeated) bossHp = Math.max(0, bossHp - d); add("🦗 Baby Mantis Sprout Slash dealt " + d + " DMG!"); if (bossHp <= 0 && !bossDefeated) { bossDefeated = true; add("🪷 LOTUS PURIFICATION! You beat " + CFG.title + "!"); } sync(); };
sync();
<\/script>
</body>
</html>`;
  }

  function publishStandaloneGame(state) {
    state.world.publish.published = true;
    const html = buildStandaloneStudentHTML(state);
    const slug = (state.world.publish.gameTitle || "my_love_earth_game").toLowerCase().replace(/[^a-z0-9]+/g, "_").replace(/^_|_$/g, "");
    downloadFile((slug || "my_love_earth_game") + ".html", html, "text/html");
    SM.triggerHeroAction("levelup", 1800);
    SM.addLog("PUBLISH", `Published standalone offline game "${state.world.publish.gameTitle || "Hero Kai: Love & Earth"}" (.html)!`, "stat");
    SFX.play("phaseUp");
    SM.notify();
    return html;
  }

  return { buildMasteryPassport, openPassportModal, buildStandaloneStudentHTML, publishStandaloneGame };
})();
