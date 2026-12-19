# Agent Router: Hero_Kai_Love_Earth_Studio

## 1. Project Identity
- **Project:** Hero Kai: Love & Earth Studio (v2.4 · 15 Seamless Penang Biomes)
- **Workspace Location:** `Hero_Kai_Love_Earth_Studio` (`14pQw2XNDeg57_FMbXibxQUauYpT4tNN2`)
- **Read-Only Upstream Vault:** `Hero_Kai_Core_Assets` (`1vLC13sHopidqHhvoQZFQxuNWXLDC8gjg`) — NEVER mutate or delete upstream files.
- **Target Stack:** Vanilla HTML5 / Canvas 2D / Zero-CDN MWG v1.0.4 CSS / Modular JS (`window.CapyStudio`)
- **Created:** 2026-12-18

## 2. Boot Protocol (Run First Every Session)
1. Read `agent.md`, `MEMORY.md`, and `handover.md` before taking action.
2. Resume from the Exact Resume Pointer in `MEMORY.md`. Do not redo `[x]` checkpoints.
3. Update `MEMORY.md` in place after every completed step, test pass, or resolved error.

## 3. Build Guardrails & Continuity Invariants
- **Zone 1 Read-Only Core Lock:** Never silently rewrite `agent.md` during active execution; propose a concise 1-line diff for human approval, and delete 1 obsolete line for every new line added.
- **Single-Handover Rule:** Maintain strictly ONE `handover.md`. Always update it in place. Never create `handover_v2.md`, dated copies, or duplicate status files.
- **Live Memory Cap:** Keep `MEMORY.md` overwritten in place and under 150 lines. Always log failed attempts under Dead Ends / Do-Not-Repeat.
- **Game & Content Guardrails:** 100% Empty Void Start; Zero Ember Rule (companions strictly String `#D89B4C` & Baby Mantis `#2ECC71`); 100% Vegetarian/Plant-Based Economy; Real KO (no `Math.max(10, ...)` HP immortality); MWG v1.0.4 (`0 Errors, 0 Warnings`, `CalmRunningAnims = 0`, `0px` mobile overflow).
- **Verify Before Handover:** Run `node scripts/verify_studio.js`, `web_qa_gate.py`, and `visual_qa_capture.py` before packaging or uploading.
- **3 Next Steps Rule:** End every completed task (both in `handover.md` and in chat) with exactly 3 concrete, actionable next steps.
