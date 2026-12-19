// 16-FPS Sakuga Non-Linear Frame Clock & 4x4 Sprite Sheet Drawer (with horizontal flipX support!)
window.CapyStudio = window.CapyStudio || {};

window.CapyStudio.SakugaEngine = (function () {
  const FRAME_DURATIONS_MS = [
    55, 55, 55, 55,
    42, 60, 60, 42,
    65, 65, 65, 65,
    75, 75, 75, 75
  ];

  const TOTAL_CYCLE_MS = FRAME_DURATIONS_MS.reduce((a, b) => a + b, 0);

  function getFrameIndex(elapsedMs, speedMultiplier) {
    const scaled = (elapsedMs * (speedMultiplier || 1.0)) % TOTAL_CYCLE_MS;
    let acc = 0;
    for (let i = 0; i < 16; i++) {
      acc += FRAME_DURATIONS_MS[i];
      if (scaled < acc) return i;
    }
    return 0;
  }

  // Draw a 4x4 sprite sheet using bottom-center pivot (0.5, 1.0), optionally horizontally flipped (flipX = true)
  function drawSheet4x4(ctx, img, frameIdx, pivotX, pivotY, drawWidth, drawHeight, flipX) {
    if (!img || !img.complete || img.naturalWidth === 0) return false;
    const cellW = img.naturalWidth / 4;
    const cellH = img.naturalHeight / 4;
    const col = frameIdx % 4;
    const row = Math.floor(frameIdx / 4);
    const dx = Math.round(pivotX - drawWidth * 0.5);
    const dy = Math.round(pivotY - drawHeight);
    if (flipX) {
      ctx.save();
      ctx.translate(Math.round(pivotX), 0);
      ctx.scale(-1, 1);
      ctx.drawImage(
        img,
        col * cellW,
        row * cellH,
        cellW,
        cellH,
        Math.round(-drawWidth * 0.5),
        dy,
        drawWidth,
        drawHeight
      );
      ctx.restore();
    } else {
      ctx.drawImage(
        img,
        col * cellW,
        row * cellH,
        cellW,
        cellH,
        dx,
        dy,
        drawWidth,
        drawHeight
      );
    }
    return true;
  }

  return {
    FRAME_DURATIONS_MS,
    TOTAL_CYCLE_MS,
    getFrameIndex,
    drawSheet4x4
  };
})();
