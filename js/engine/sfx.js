// Zero-Dependency Web Audio API Retro SFX Synthesizer (Sprints 1–3)
window.CapyStudio = window.CapyStudio || {};

window.CapyStudio.SFX = (function () {
  let ctx = null;
  let muted = false;

  function ensureCtx() {
    if (muted) return null;
    if (!ctx) {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (AudioCtx) {
        try { ctx = new AudioCtx(); } catch (_) { return null; }
      }
    }
    if (ctx && ctx.state === "suspended") ctx.resume().catch(() => {});
    return ctx;
  }

  function tone(freq, duration, type, volume, delay) {
    const audio = ensureCtx();
    if (!audio) return;
    const now = audio.currentTime + (delay || 0);
    const osc = audio.createOscillator();
    const gain = audio.createGain();
    osc.type = type || "triangle";
    osc.frequency.setValueAtTime(freq, now);
    gain.gain.setValueAtTime(volume || 0.08, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + duration);
    osc.connect(gain);
    gain.connect(audio.destination);
    osc.onended = () => { try { osc.disconnect(); gain.disconnect(); } catch (_) {} };
    osc.start(now);
    osc.stop(now + duration);
  }

  function play(name) {
    if (muted) return;
    switch (name) {
      case "chip": tone(660, 0.06, "sine", 0.05, 0); break;
      case "compile":
        tone(523.25, 0.08, "triangle", 0.08, 0);
        tone(659.25, 0.1, "triangle", 0.08, 0.07);
        break;
      case "stepComplete":
        tone(523.25, 0.08, "triangle", 0.09, 0);
        tone(659.25, 0.08, "triangle", 0.09, 0.07);
        tone(783.99, 0.14, "triangle", 0.09, 0.14);
        break;
      case "phaseUp":
        tone(523.25, 0.09, "square", 0.06, 0);
        tone(659.25, 0.09, "square", 0.06, 0.09);
        tone(783.99, 0.09, "square", 0.06, 0.18);
        tone(1046.5, 0.24, "triangle", 0.1, 0.27);
        break;
      case "nextDay":
        tone(440, 0.07, "triangle", 0.06, 0);
        tone(587.33, 0.1, "triangle", 0.07, 0.07);
        break;
      case "stat":
        tone(587.33, 0.07, "sine", 0.07, 0);
        tone(880, 0.12, "sine", 0.07, 0.06);
        break;
      case "hit":
        tone(190, 0.08, "sawtooth", 0.08, 0);
        tone(130, 0.1, "square", 0.06, 0.05);
        break;
      case "crit":
        tone(330, 0.06, "square", 0.08, 0);
        tone(660, 0.08, "square", 0.08, 0.05);
        tone(990, 0.14, "triangle", 0.1, 0.11);
        break;
      case "parry":
        tone(880, 0.07, "triangle", 0.1, 0);
        tone(1318.5, 0.16, "sine", 0.1, 0.06);
        break;
      case "magic":
        tone(523, 0.08, "sine", 0.08, 0);
        tone(784, 0.1, "sine", 0.08, 0.06);
        tone(1046, 0.16, "triangle", 0.09, 0.13);
        break;
      case "ultimate":
        tone(261.6, 0.1, "sawtooth", 0.08, 0);
        tone(523.2, 0.12, "square", 0.08, 0.09);
        tone(784, 0.14, "triangle", 0.1, 0.18);
        tone(1046.5, 0.3, "triangle", 0.11, 0.28);
        break;
      case "tagin":
        tone(587, 0.07, "triangle", 0.08, 0);
        tone(880, 0.12, "triangle", 0.08, 0.06);
        break;
      case "error":
        tone(220, 0.12, "sawtooth", 0.05, 0);
        tone(185, 0.16, "sawtooth", 0.05, 0.11);
        break;
      default:
        tone(440, 0.08, "sine", 0.05, 0);
    }
  }

  function toggleMute() {
    muted = !muted;
    return muted;
  }

  return { play, toggleMute, isMuted: () => muted };
})();
