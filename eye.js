// eye.js — Procedural ASCII "eye" background on #eye-canvas + reactive anomaly modes.
// Defensive: works even if optional boot elements are absent.
(function () {
  "use strict";

  const MODES = {
    normal:  { iris: 0.44, pupil: 0.18, lid: 1.0,  jitter: 0,  rgb: "51, 255, 102",  highlight: "225, 255, 235" },
    anomaly: { iris: 0.40, pupil: 0.08, lid: 0.62, jitter: 9,  rgb: "90, 210, 255",  highlight: "210, 245, 255" },
    danger:  { iris: 0.42, pupil: 0.06, lid: 0.54, jitter: 16, rgb: "255, 80, 80",   highlight: "255, 210, 210" }
  };

  let alertMode = "normal";
  let glitchUntil = 0;
  let glitchTimer = null;

  function setAlertMode(mode) {
    alertMode = Object.prototype.hasOwnProperty.call(MODES, mode) ? mode : "normal";
    return alertMode;
  }

  function glitch(ms) {
    const dur = Math.max(80, Number(ms) || 340);
    glitchUntil = performance.now() + dur;
    document.body.classList.add("terminal-glitch");
    if (glitchTimer) clearTimeout(glitchTimer);
    glitchTimer = setTimeout(function () {
      document.body.classList.remove("terminal-glitch");
    }, dur);
  }

  // Публичный хук для терминала и архива
  window.DC_EYE = Object.freeze({
    setAlertMode: setAlertMode,
    glitch: glitch,
    getAlertMode: function () { return alertMode; }
  });

  function initAsciiEye() {
    const canvas = document.getElementById("eye-canvas");
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let width = 0;
    let height = 0;

    function resize() {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    }
    window.addEventListener("resize", resize);
    resize();

    const ramp = " .'`^\",:;Il!i><~+_-?][}{1)(|\\/tfjrxnuvczXYUJCLQ0OZmwqpdbkhao*#MW&8%B@$";
    const glitchChars = "#%&@?!*$";

    let targetX = 0;
    let targetY = 0;
    let lookX = 0;
    let lookY = 0;

    window.addEventListener("mousemove", (e) => {
      targetX = ((e.clientX / width) - 0.5) * 2;
      targetY = ((e.clientY / height) - 0.5) * 2;
    });

    window.addEventListener(
      "touchmove",
      (e) => {
        if (e.touches && e.touches.length > 0) {
          targetX = ((e.touches[0].clientX / width) - 0.5) * 2;
          targetY = ((e.touches[0].clientY / height) - 0.5) * 2;
        }
      },
      { passive: true }
    );

    let time = 0;

    function render() {
      ctx.clearRect(0, 0, width, height);
      const now = performance.now();
      const cfg = MODES[alertMode] || MODES.normal;
      const inGlitch = now < glitchUntil;
      const agitated = alertMode !== "normal" || inGlitch;

      time += agitated ? 0.055 : 0.03;

      const microX = Math.sin(time * 0.7) * (agitated ? 0.09 : 0.04);
      const microY = Math.cos(time * 0.5) * (agitated ? 0.07 : 0.03);
      lookX += (targetX * 0.42 + microX - lookX) * (agitated ? 0.14 : 0.08);
      lookY += (targetY * 0.28 + microY - lookY) * (agitated ? 0.14 : 0.08);

      const blinkCycle = time % (agitated ? 8 : 16);
      let blinkAmount = 0;
      if (blinkCycle > (agitated ? 7.4 : 15.3)) {
        blinkAmount = Math.sin(((blinkCycle - (agitated ? 7.4 : 15.3)) / (agitated ? 0.6 : 0.7)) * Math.PI);
      }

      const cellW = 7.5;
      const cellH = 12.5;
      const cols = 96;
      const rows = 44;

      const totalW = cols * cellW;
      const totalH = rows * cellH;
      const startX = (width - totalW) / 2;
      const startY = height * 0.28 - totalH / 2;

      ctx.font = 'bold 12px "Share Tech Mono", monospace';
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";

      const jitterAmp = cfg.jitter + (inGlitch ? 18 : 0);

      for (let r = 0; r < rows; r++) {
        const ny = (r / (rows - 1)) * 2 - 1;
        const rowOffset = agitated && Math.sin(r * 12.9898 + time * 6.3) > 0.68
          ? (Math.random() - 0.5) * jitterAmp
          : 0;
        const dropRow = agitated && inGlitch && Math.random() < 0.08;
        if (dropRow) continue;

        for (let c = 0; c < cols; c++) {
          const nx = (c / (cols - 1)) * 2 - 1;
          const skewY = ny - nx * 0.06;
          const absX = Math.abs(nx);

          if (absX > 0.96) continue;

          const openFactor = Math.max(0.02, 1 - blinkAmount * 0.96);
          const lidShiftY = lookY * 0.18;

          const upperLidY =
            -Math.pow(1 - Math.pow(absX / 0.94, 1.65), 0.75) * 0.56 * cfg.lid * openFactor +
            lidShiftY * 0.6;
          const lowerLidY =
            Math.pow(1 - Math.pow(absX / 0.94, 1.85), 0.85) * 0.48 * cfg.lid * openFactor +
            lidShiftY * 0.4;
          const creaseY = upperLidY - 0.16 * (1 - absX * 0.5);

          let brightness = 0;
          let isHighlight = false;

          if (skewY > upperLidY && skewY < lowerLidY) {
            const sphereDist = Math.sqrt(nx * nx * 0.85 + skewY * skewY * 1.4);
            let scleraLight = Math.max(0.15, 0.88 - sphereDist * 0.65);

            const distFromUpperLid = skewY - upperLidY;
            if (distFromUpperLid < 0.16) {
              scleraLight *= 0.35 + (distFromUpperLid / 0.16) * 0.65;
            }

            const dx = (nx - lookX) * 1.45;
            const dy = (skewY - lookY) * 1.15;
            const distIris = Math.sqrt(dx * dx + dy * dy);
            const angleIris = Math.atan2(dy, dx);

            const irisRadius = cfg.iris;
            const pupilRadius = cfg.pupil;

            if (distIris < irisRadius) {
              if (distIris < pupilRadius) {
                brightness = 0.06;
              } else {
                const rays =
                  Math.sin(angleIris * (agitated ? 40 : 28)) * 0.14 +
                  Math.cos(angleIris * 13 + distIris * 10 + (agitated ? time * 4 : 0)) * 0.1;
                const limbus = Math.pow(distIris / irisRadius, 3) * 0.35;
                brightness = Math.max(0.18, (0.58 + rays - limbus) * scleraLight * 1.25);
              }

              const glint1 = Math.hypot(dx + 0.13, dy + 0.14);
              const glint2 = Math.hypot(dx - 0.16, dy - 0.12);
              if (glint1 < 0.075) {
                brightness = 1.0;
                isHighlight = true;
              } else if (glint2 < 0.04) {
                brightness = 0.85;
                isHighlight = true;
              }
            } else {
              brightness = scleraLight;
            }
          } else {
            const distToUpper = Math.abs(skewY - upperLidY);
            const distToLower = Math.abs(skewY - lowerLidY);
            const distToCrease = Math.abs(skewY - creaseY);

            if (skewY <= upperLidY && distToUpper < 0.07) {
              brightness = 0.85 * (1 - absX * 0.4);
            } else if (skewY < upperLidY && distToCrease < 0.06) {
              brightness = 0.22;
            } else if (skewY < creaseY && distToCrease < 0.18) {
              brightness = (0.55 - distToCrease * 2.2) * (1 - absX * 0.6);
            } else if (skewY >= lowerLidY && distToLower < 0.22) {
              brightness = (0.68 - distToLower * 2.8) * (1 - absX * 0.5);
            }
          }

          if (brightness <= 0.05) continue;

          let charIdx = Math.min(ramp.length - 1, Math.floor(brightness * (ramp.length - 1)));
          let ch = ramp[charIdx];
          if (ch === " ") continue;

          if (agitated && Math.random() < (inGlitch ? 0.12 : 0.02)) {
            ch = glitchChars[Math.floor(Math.random() * glitchChars.length)];
          }

          const px = startX + c * cellW + rowOffset;
          const py = startY + r * cellH;

          if (isHighlight) {
            ctx.fillStyle = "rgba(" + cfg.highlight + ", 1)";
          } else {
            const alpha = Math.min(1, 0.25 + brightness * 0.85);
            ctx.fillStyle = "rgba(" + cfg.rgb + ", " + alpha + ")";
          }

          ctx.fillText(ch, px, py);
        }
      }

      requestAnimationFrame(render);
    }

    render();
  }

  // Optional legacy boot sequence: only runs if those elements exist.
  function initLegacyBoot() {
    const output = document.getElementById("console-output");
    const bootScreen = document.getElementById("boot-screen");
    const mainScreen = document.getElementById("main-screen");
    const eyeContainer = document.getElementById("eye-canvas-container");
    const onlineTracker = document.getElementById("online-tracker");
    if (!output || !bootScreen || !mainScreen) return;

    const bootLines = [
      "BIOS DATE 12/31/2026 23:59:59 VER 14.8.8",
      "CPU: DELTA-CORP QUANTUM CORE @ 4.20 THz",
      "CHECKING MEMORY... 65536 MB OK",
      "CALIBRATING BIOMETRIC OPTIC SENSOR... [OK]",
      "CONNECTING TO NODE: DELTA CORP ISB // ЦК...",
      "ENCRYPTED EVENT DIRECTIVE DETECTED...",
      "WARNING: VHS SIGNAL INTERFERENCE DETECTED",
      "SYNCHRONIZING LOCAL TIME CLOCK..."
    ];

    let lineIndex = 0;
    function typeNextLine() {
      if (lineIndex < bootLines.length) {
        const p = document.createElement("div");
        p.textContent = "> " + bootLines[lineIndex];
        output.appendChild(p);
        lineIndex++;
        setTimeout(typeNextLine, 350 + Math.random() * 220);
      } else {
        setTimeout(() => {
          bootScreen.classList.add("fade-out");
          if (eyeContainer) eyeContainer.classList.add("visible");
          if (onlineTracker) onlineTracker.classList.add("visible");
          setTimeout(() => {
            mainScreen.classList.add("visible");
          }, 800);
        }, 600);
      }
    }
    setTimeout(typeNextLine, 300);
  }

  document.addEventListener("DOMContentLoaded", () => {
    initAsciiEye();
    initLegacyBoot();
  });
})();
