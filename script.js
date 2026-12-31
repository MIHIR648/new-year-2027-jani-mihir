/* ==========================================================================
   HAPPY NEW YEAR 2027 — JANI MIHIR
   Interactive Engine: Sky Canvas, Fireworks, Lanterns, Countdown,
   Web Audio Chimes, Personalization Studio & High-Res PNG Card Generator
   ========================================================================== */

(() => {
  "use strict";

  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const hasHover = window.matchMedia("(hover: hover)").matches;

  /* ------------------------------------------------------------------------
     DOM References
     ------------------------------------------------------------------------ */
  const canvas = document.getElementById("sky-canvas");
  const ctx = canvas.getContext("2d", { alpha: true });

  const header = document.getElementById("site-header");
  const statusText = document.getElementById("status-text");
  const soundBtn = document.getElementById("sound-btn");
  const igniteBtn = document.getElementById("ignite-btn");
  const finaleBtn = document.getElementById("finale-btn");

  const heroGreeting = document.getElementById("hero-greeting");
  const heroFrom = document.getElementById("hero-from");
  const letterSalutation = document.getElementById("letter-salutation");
  const letterSignoffLead = document.getElementById("letter-signoff-lead");
  const signatureWrap = document.getElementById("signature-wrap");
  const letterSignatureText = document.getElementById("letter-signature-text");
  const customNoteCallout = document.getElementById("custom-note-callout");
  const customNoteCalloutText = document.getElementById("custom-note-callout-text");
  const customNoteCalloutFrom = document.getElementById("custom-note-callout-from");
  const countdownWrapper = document.getElementById("countdown-wrapper");
  const celebrationBanner = document.getElementById("celebration-banner");

  const cdDays = document.getElementById("cd-days");
  const cdHours = document.getElementById("cd-hours");
  const cdMinutes = document.getElementById("cd-minutes");
  const cdSeconds = document.getElementById("cd-seconds");

  const lanternForm = document.getElementById("lantern-form");
  const wishInput = document.getElementById("wish-input");
  const lanternCountEl = document.getElementById("lantern-count");
  const lanternCounterTextEl = document.getElementById("lantern-counter-text");

  const senderInput = document.getElementById("sender-input");
  const recipientInput = document.getElementById("recipient-input");
  const customNoteInput = document.getElementById("custom-note-input");
  const previewTo = document.getElementById("preview-to");
  const previewNote = document.getElementById("preview-note");
  const previewSender = document.getElementById("preview-sender");

  const copyLinkBtn = document.getElementById("copy-link-btn");
  const copyLinkLabel = document.getElementById("copy-link-label");
  const downloadCardBtn = document.getElementById("download-card-btn");
  const downloadCardLabel = document.getElementById("download-card-label");
  const whatsappBtn = document.getElementById("whatsapp-btn");
  const nativeShareBtn = document.getElementById("native-share-btn");

  const toastEl = document.getElementById("toast");
  const toastTextEl = document.getElementById("toast-text");

  const DEFAULT_NOTE =
    "May 2027 bring you serene joy, radiant health, and bold dreams fulfilled.";

  /* ------------------------------------------------------------------------
     Toast Helper
     ------------------------------------------------------------------------ */
  let toastTimer = null;
  function showToast(message, duration = 3200) {
    toastTextEl.textContent = message;
    toastEl.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toastEl.classList.remove("show");
    }, duration);
  }

  /* ------------------------------------------------------------------------
     Optional Web Audio Harmonic Chime Synthesizer
     ------------------------------------------------------------------------ */
  let soundEnabled = false;
  let audioCtx = null;

  function ensureAudio() {
    if (!audioCtx) {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (AC) audioCtx = new AC();
    }
    if (audioCtx && audioCtx.state === "suspended") {
      audioCtx.resume().catch(() => {});
    }
  }

  function playSparkChime(pitchShift = 0) {
    if (!soundEnabled || !audioCtx) return;
    const now = audioCtx.currentTime;
    const notes = [523.25, 659.25, 783.99, 1046.5, 1318.5];
    const freq = notes[Math.floor(Math.random() * notes.length)] * Math.pow(2, pitchShift / 12);

    const osc = audioCtx.createOscillator();
    const osc2 = audioCtx.createOscillator();
    const gain = audioCtx.createGain();

    osc.type = "sine";
    osc2.type = "triangle";
    osc.frequency.setValueAtTime(freq, now);
    osc2.frequency.setValueAtTime(freq * 2, now);

    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.exponentialRampToValueAtTime(0.045, now + 0.02);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + 1.15);

    osc.connect(gain);
    osc2.connect(gain);
    gain.connect(audioCtx.destination);

    osc.start(now);
    osc2.start(now);
    osc.stop(now + 1.2);
    osc2.stop(now + 1.2);
  }

  function playCelebrationChord() {
    if (!soundEnabled) return;
    ensureAudio();
    if (!audioCtx) return;
    const now = audioCtx.currentTime;
    const chord = [261.63, 329.63, 392.0, 523.25, 659.25, 783.99];
    chord.forEach((freq, i) => {
      const osc = audioCtx.createOscillator();
      const gain = audioCtx.createGain();
      osc.type = "sine";
      osc.frequency.setValueAtTime(freq, now + i * 0.07);
      gain.gain.setValueAtTime(0.0001, now + i * 0.07);
      gain.gain.exponentialRampToValueAtTime(0.032, now + i * 0.07 + 0.04);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + i * 0.07 + 1.9);
      osc.connect(gain);
      gain.connect(audioCtx.destination);
      osc.start(now + i * 0.07);
      osc.stop(now + i * 0.07 + 2.0);
    });
  }

  soundBtn.addEventListener("click", () => {
    soundEnabled = !soundEnabled;
    soundBtn.classList.toggle("is-active", soundEnabled);
    soundBtn.setAttribute("aria-pressed", String(soundEnabled));
    if (soundEnabled) {
      ensureAudio();
      playCelebrationChord();
      showToast("Celebration chimes enabled");
    } else {
      showToast("Sound muted");
    }
  });

  /* ------------------------------------------------------------------------
     Luxury Sky Canvas: Golden Dust, Fireworks & Floating Lanterns
     ------------------------------------------------------------------------ */
  let width = 0;
  let height = 0;
  let dpr = 1;
  const pointer = { x: 0.5, y: 0.5 };

  const dust = [];
  const rockets = [];
  const particles = [];
  const shockwaves = [];
  const lanterns = [];

  const GOLD_PALETTES = [
    ["#FFF8DF", "#F2D991", "#E5C77A", "#C49A3E"],
    ["#FFFDF5", "#FFE8A8", "#E3BA5D", "#A87C28"],
    ["#FFF3E2", "#F2CFA0", "#D7B28E", "#A67C58"],
    ["#FFFFFF", "#FFF1C4", "#E6C775", "#D1A954"]
  ];

  function resizeCanvas() {
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    width = window.innerWidth;
    height = window.innerHeight;
    canvas.width = Math.floor(width * dpr);
    canvas.height = Math.floor(height * dpr);
    canvas.style.width = `${width}px`;
    canvas.style.height = `${height}px`;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }

  function initDust() {
    dust.length = 0;
    const count = Math.min(95, Math.max(38, Math.floor((width * height) / 17000)));
    for (let i = 0; i < count; i++) {
      dust.push({
        x: Math.random() * width,
        y: Math.random() * height,
        r: Math.random() * 1.8 + 0.45,
        vy: -(Math.random() * 0.24 + 0.06),
        vx: (Math.random() - 0.5) * 0.14,
        alpha: Math.random() * 0.55 + 0.18,
        phase: Math.random() * Math.PI * 2,
        twinkle: Math.random() * 0.025 + 0.008,
        depth: Math.random() * 0.7 + 0.3
      });
    }
  }

  function createBurst(x, y, palette = null, scale = 1) {
    const colors = palette || GOLD_PALETTES[Math.floor(Math.random() * GOLD_PALETTES.length)];
    const count = Math.floor((reducedMotion ? 24 : 68) * scale);

    shockwaves.push({
      x,
      y,
      r: 4,
      maxR: 92 * scale,
      alpha: 0.42,
      color: colors[1]
    });

    for (let i = 0; i < count; i++) {
      const angle = (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.22;
      const speed = (Math.random() * 3.8 + 1.15) * scale;
      particles.push({
        x,
        y,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed - 0.35,
        life: 1,
        decay: Math.random() * 0.011 + 0.009,
        size: Math.random() * 2.2 + 0.9,
        color: colors[Math.floor(Math.random() * colors.length)],
        drag: 0.978,
        gravity: 0.048,
        twinkle: Math.random() > 0.42,
        trail: []
      });
    }

    // Subtle glittering core
    for (let i = 0; i < Math.floor(14 * scale); i++) {
      const angle = Math.random() * Math.PI * 2;
      const speed = Math.random() * 1.45 * scale;
      particles.push({
        x,
        y,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed,
        life: 1,
        decay: Math.random() * 0.02 + 0.016,
        size: Math.random() * 1.5 + 0.6,
        color: "#FFFFFF",
        drag: 0.95,
        gravity: 0.02,
        twinkle: true,
        trail: []
      });
    }

    playSparkChime(scale > 1.05 ? 2 : 0);
  }

  function launchRocket(targetX, targetY, palette = null, scale = 1) {
    const startX = targetX + (Math.random() - 0.5) * Math.min(120, width * 0.16);
    const startY = height + 16;
    const clampedTargetY = Math.max(height * 0.12, Math.min(targetY, height * 0.68));
    rockets.push({
      x: startX,
      y: startY,
      targetX,
      targetY: clampedTargetY,
      speed: 0.068 + Math.random() * 0.025,
      palette,
      scale,
      trail: []
    });
  }

  function launchFireworkSalvo(rounds = 5) {
    for (let i = 0; i < rounds; i++) {
      setTimeout(() => {
        const tx = width * (0.16 + Math.random() * 0.68);
        const ty = height * (0.14 + Math.random() * 0.36);
        const scale = i === rounds - 1 ? 1.28 : 0.92 + Math.random() * 0.25;
        launchRocket(tx, ty, null, scale);
      }, i * 260);
    }
    if (soundEnabled) playCelebrationChord();
  }

  function spawnLantern(label = "", initial = false) {
    let x;
    if (initial) {
      // Keep ambient initial lantern gracefully along the side margin clear of hero text
      const onLeft = Math.random() < 0.5;
      x = width < 680
        ? width * (onLeft ? 0.1 : 0.9)
        : width * (onLeft ? 0.08 + Math.random() * 0.12 : 0.8 + Math.random() * 0.12);
    } else {
      x = width * (0.28 + Math.random() * 0.44);
    }
    const y = initial ? height * (0.24 + Math.random() * 0.44) : height + 40;
    lanterns.push({
      x,
      y,
      baseX: x,
      swayAmp: width < 680 ? 8 + Math.random() * 10 : 12 + Math.random() * 18,
      swaySpeed: 0.008 + Math.random() * 0.008,
      phase: Math.random() * Math.PI * 2,
      vy: -(0.52 + Math.random() * 0.42),
      size: width < 680 ? 11 + Math.random() * 5 : 13 + Math.random() * 9,
      label: label.slice(0, 28),
      alpha: initial ? (width < 680 ? 0.45 : 0.65) : 0.92,
      isAmbient: initial,
      flicker: Math.random() * Math.PI * 2
    });
  }

  function updateLanternCounter() {
    lanternCountEl.textContent = String(totalLanterns);
    if (lanternCounterTextEl) {
      lanternCounterTextEl.textContent =
        totalLanterns === 1
          ? "golden lantern glowing in this sky"
          : "golden lanterns glowing in this sky";
    }
  }

  let totalLanterns = 1;

  function renderSky() {
    ctx.clearRect(0, 0, width, height);

    // 1. Drifting golden dust motes
    const px = (pointer.x - 0.5) * 18;
    const py = (pointer.y - 0.5) * 12;

    for (let i = 0; i < dust.length; i++) {
      const p = dust[i];
      p.y += p.vy;
      p.x += p.vx;
      p.phase += p.twinkle;

      if (p.y < -12) {
        p.y = height + 12;
        p.x = Math.random() * width;
      }
      if (p.x < -12) p.x = width + 12;
      if (p.x > width + 12) p.x = -12;

      const drawX = p.x + px * p.depth;
      const drawY = p.y + py * p.depth;
      const a = p.alpha * (0.55 + Math.sin(p.phase) * 0.45);

      ctx.beginPath();
      ctx.arc(drawX, drawY, p.r, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(245, 222, 152, ${a.toFixed(3)})`;
      ctx.fill();
    }

    // 2. Floating golden sky lanterns
    for (let i = lanterns.length - 1; i >= 0; i--) {
      const l = lanterns[i];
      l.y += l.vy;
      l.phase += l.swaySpeed;
      l.flicker += 0.08;
      l.x = l.baseX + Math.sin(l.phase) * l.swayAmp;

      if (l.y < -90) {
        // Re-drift softly once far above
        if (lanterns.length <= 10) {
          l.y = height + 50;
          l.baseX = width * (0.14 + Math.random() * 0.72);
          l.alpha = 0.65;
        } else {
          lanterns.splice(i, 1);
          continue;
        }
      }

      const glowR = l.size * (3.2 + Math.sin(l.flicker) * 0.25);
      const grad = ctx.createRadialGradient(l.x, l.y, 1, l.x, l.y, glowR);
      grad.addColorStop(0, `rgba(255, 240, 186, ${(0.52 * l.alpha).toFixed(3)})`);
      grad.addColorStop(0.35, `rgba(229, 178, 82, ${(0.22 * l.alpha).toFixed(3)})`);
      grad.addColorStop(1, "rgba(229, 178, 82, 0)");

      ctx.beginPath();
      ctx.arc(l.x, l.y, glowR, 0, Math.PI * 2);
      ctx.fillStyle = grad;
      ctx.fill();

      // Lantern silhouette body
      const w = l.size * 0.92;
      const h = l.size * 1.24;
      ctx.save();
      ctx.translate(l.x, l.y);
      ctx.rotate(Math.sin(l.phase) * 0.06);

      const bodyGrad = ctx.createLinearGradient(0, -h / 2, 0, h / 2);
      bodyGrad.addColorStop(0, `rgba(255, 243, 200, ${(0.88 * l.alpha).toFixed(3)})`);
      bodyGrad.addColorStop(0.6, `rgba(229, 184, 92, ${(0.82 * l.alpha).toFixed(3)})`);
      bodyGrad.addColorStop(1, `rgba(176, 118, 42, ${(0.65 * l.alpha).toFixed(3)})`);

      ctx.beginPath();
      ctx.moveTo(-w * 0.34, -h * 0.48);
      ctx.quadraticCurveTo(-w * 0.62, -h * 0.08, -w * 0.32, h * 0.48);
      ctx.lineTo(w * 0.32, h * 0.48);
      ctx.quadraticCurveTo(w * 0.62, -h * 0.08, w * 0.34, -h * 0.48);
      ctx.closePath();
      ctx.fillStyle = bodyGrad;
      ctx.fill();

      // Subtle wish ribbon label (skip ambient initial label on narrow mobile screens to keep text crisp)
      const showLabel = l.label && (width >= 680 || !l.isAmbient);
      if (showLabel && l.y > height * 0.08 && l.y < height * 0.92) {
        ctx.font = 'italic 12px "Cormorant Garamond", Georgia, serif';
        ctx.textAlign = "center";
        ctx.fillStyle = `rgba(255, 243, 207, ${(0.62 * l.alpha).toFixed(3)})`;
        ctx.fillText(l.label, 0, h * 0.48 + 18);
      }

      ctx.restore();
    }

    // 3. Shockwave rings
    for (let i = shockwaves.length - 1; i >= 0; i--) {
      const s = shockwaves[i];
      s.r += (s.maxR - s.r) * 0.12 + 0.8;
      s.alpha -= 0.018;
      if (s.alpha <= 0) {
        shockwaves.splice(i, 1);
        continue;
      }
      ctx.beginPath();
      ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
      ctx.strokeStyle = `rgba(242, 217, 145, ${s.alpha.toFixed(3)})`;
      ctx.lineWidth = 1;
      ctx.stroke();
    }

    // 4. Rising firework rockets
    for (let i = rockets.length - 1; i >= 0; i--) {
      const r = rockets[i];
      r.trail.push({ x: r.x, y: r.y });
      if (r.trail.length > 9) r.trail.shift();

      const dx = r.targetX - r.x;
      const dy = r.targetY - r.y;
      r.x += dx * r.speed;
      r.y += dy * r.speed - 2.6;

      // Trail
      if (r.trail.length > 1) {
        ctx.beginPath();
        ctx.moveTo(r.trail[0].x, r.trail[0].y);
        for (let t = 1; t < r.trail.length; t++) {
          ctx.lineTo(r.trail[t].x, r.trail[t].y);
        }
        ctx.strokeStyle = "rgba(255, 232, 168, 0.5)";
        ctx.lineWidth = 1.6;
        ctx.stroke();
      }

      ctx.beginPath();
      ctx.arc(r.x, r.y, 2.3, 0, Math.PI * 2);
      ctx.fillStyle = "#FFF8DF";
      ctx.fill();

      if (Math.hypot(dx, dy) < 28 || r.y <= r.targetY) {
        createBurst(r.x, r.y, r.palette, r.scale);
        rockets.splice(i, 1);
      }
    }

    // 5. Burst particles
    ctx.globalCompositeOperation = "lighter";
    for (let i = particles.length - 1; i >= 0; i--) {
      const p = particles[i];
      p.trail.push({ x: p.x, y: p.y });
      if (p.trail.length > 5) p.trail.shift();

      p.vx *= p.drag;
      p.vy *= p.drag;
      p.vy += p.gravity;
      p.x += p.vx;
      p.y += p.vy;
      p.life -= p.decay;

      if (p.life <= 0) {
        particles.splice(i, 1);
        continue;
      }

      const flicker = p.twinkle ? 0.65 + Math.random() * 0.35 : 1;
      const alpha = Math.max(0, p.life * flicker);

      if (p.trail.length > 1) {
        ctx.beginPath();
        ctx.moveTo(p.trail[0].x, p.trail[0].y);
        ctx.lineTo(p.x, p.y);
        ctx.strokeStyle = p.color;
        ctx.globalAlpha = alpha * 0.38;
        ctx.lineWidth = p.size * 0.85;
        ctx.stroke();
      }

      ctx.beginPath();
      ctx.arc(p.x, p.y, p.size * Math.max(0.35, p.life), 0, Math.PI * 2);
      ctx.fillStyle = p.color;
      ctx.globalAlpha = alpha;
      ctx.fill();
    }
    ctx.globalAlpha = 1;
    ctx.globalCompositeOperation = "source-over";

    requestAnimationFrame(renderSky);
  }

  resizeCanvas();
  initDust();
  spawnLantern("Light & Grace", true);
  requestAnimationFrame(renderSky);

  window.addEventListener("resize", () => {
    resizeCanvas();
    initDust();
  });

  // Gentle opening burst shortly after load
  if (!reducedMotion) {
    setTimeout(() => {
      createBurst(width * 0.28, height * 0.26, null, 0.88);
    }, 600);
    setTimeout(() => {
      createBurst(width * 0.72, height * 0.24, null, 0.94);
    }, 1050);
  }

  // Click/tap anywhere on non-interactive canvas sky to burst golden fireworks
  document.addEventListener("pointerdown", (e) => {
    if (e.target.closest("button, a, input, textarea, label, form, .pillar-card, .preview-card")) {
      return;
    }
    createBurst(e.clientX, e.clientY, null, 0.92);
  });

  // Gentle parallax tracking
  if (hasHover) {
    window.addEventListener(
      "pointermove",
      (e) => {
        pointer.x = e.clientX / Math.max(1, width);
        pointer.y = e.clientY / Math.max(1, height);
      },
      { passive: true }
    );
  }

  // Ambient distant sparkle every few seconds
  let ambientTimer = null;
  function startAmbientShow(intervalMs = 5200) {
    clearInterval(ambientTimer);
    if (reducedMotion) return;
    ambientTimer = setInterval(() => {
      if (document.hidden || rockets.length > 5) return;
      const tx = width * (0.14 + Math.random() * 0.72);
      const ty = height * (0.14 + Math.random() * 0.34);
      launchRocket(tx, ty, null, 0.78 + Math.random() * 0.28);
    }, intervalMs);
  }
  startAmbientShow(5200);

  /* ------------------------------------------------------------------------
     Header Scroll State
     ------------------------------------------------------------------------ */
  function updateHeader() {
    header.classList.toggle("scrolled", window.scrollY > 36);
  }
  window.addEventListener("scroll", updateHeader, { passive: true });
  updateHeader();

  /* ------------------------------------------------------------------------
     Scroll Reveal Observer
     ------------------------------------------------------------------------ */
  const revealItems = document.querySelectorAll(".reveal");
  const heroReveals = document.querySelectorAll(".hero .reveal");
  // Trigger hero entrance immediately without waiting for observer tick
  requestAnimationFrame(() => {
    heroReveals.forEach((el) => el.classList.add("in-view"));
  });

  if ("IntersectionObserver" in window && !reducedMotion) {
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("in-view");
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -30px 0px" }
    );
    revealItems.forEach((el) => {
      if (!el.closest(".hero")) io.observe(el);
    });
  } else {
    revealItems.forEach((el) => el.classList.add("in-view"));
  }

  /* ------------------------------------------------------------------------
     Live Countdown to New Year 2027
     ------------------------------------------------------------------------ */
  const targetMidnight = new Date(2027, 0, 1, 0, 0, 0).getTime();
  let celebrationTriggered = false;
  const prevDigits = { d: "", h: "", m: "", s: "" };

  function setDigit(el, value, key) {
    const str = String(value).padStart(2, "0");
    if (prevDigits[key] !== str) {
      el.textContent = str;
      if (prevDigits[key] !== "") {
        el.classList.remove("tick");
        void el.offsetWidth;
        el.classList.add("tick");
      }
      prevDigits[key] = str;
    }
  }

  function enterCelebrationMode(justArrived = false) {
    countdownWrapper.hidden = true;
    celebrationBanner.hidden = false;
    statusText.textContent = "Happy 2027";
    if (!celebrationTriggered) {
      celebrationTriggered = true;
      startAmbientShow(3200);
      if (justArrived) {
        launchFireworkSalvo(7);
        showToast("Happy New Year 2027! Welcome to a brilliant new chapter.", 5000);
      }
    }
  }

  function updateCountdown() {
    const now = Date.now();
    const diff = targetMidnight - now;

    if (diff <= 0) {
      enterCelebrationMode(diff > -5000);
      return;
    }

    const totalSec = Math.floor(diff / 1000);
    const days = Math.floor(totalSec / 86400);
    const hours = Math.floor((totalSec % 86400) / 3600);
    const minutes = Math.floor((totalSec % 3600) / 60);
    const seconds = totalSec % 60;

    setDigit(cdDays, days, "d");
    setDigit(cdHours, hours, "h");
    setDigit(cdMinutes, minutes, "m");
    setDigit(cdSeconds, seconds, "s");
  }

  updateCountdown();
  setInterval(updateCountdown, 1000);

  /* ------------------------------------------------------------------------
     Luxury Magnetic Buttons & Click Ripples
     ------------------------------------------------------------------------ */
  if (hasHover && !reducedMotion) {
    document.querySelectorAll(".magnetic-btn").forEach((btn) => {
      const strength = parseFloat(btn.dataset.strength || "0.14");
      btn.addEventListener("pointermove", (e) => {
        const rect = btn.getBoundingClientRect();
        const rawX = (e.clientX - (rect.left + rect.width / 2)) * strength;
        const rawY = (e.clientY - (rect.top + rect.height / 2)) * strength;
        const x = Math.max(-7, Math.min(7, rawX));
        const y = Math.max(-5, Math.min(5, rawY));
        btn.style.setProperty("--mx", `${x.toFixed(1)}px`);
        btn.style.setProperty("--my", `${y.toFixed(1)}px`);
      });
      btn.addEventListener("pointerleave", () => {
        btn.style.setProperty("--mx", "0px");
        btn.style.setProperty("--my", "0px");
      });
    });
  }

  document.addEventListener("click", (e) => {
    const btn = e.target.closest(".btn, .header-cta");
    if (!btn) return;
    const rect = btn.getBoundingClientRect();
    const size = Math.max(rect.width, rect.height) * 0.65;
    const ripple = document.createElement("span");
    ripple.className = "btn-ripple";
    ripple.style.width = `${size}px`;
    ripple.style.height = `${size}px`;
    ripple.style.left = `${e.clientX - rect.left - size / 2}px`;
    ripple.style.top = `${e.clientY - rect.top - size / 2}px`;
    btn.appendChild(ripple);
    setTimeout(() => ripple.remove(), 680);
  });

  /* ------------------------------------------------------------------------
     3D Tilt & Cursor Spotlight Cards
     ------------------------------------------------------------------------ */
  if (hasHover && !reducedMotion) {
    document.querySelectorAll(".tilt-card").forEach((card) => {
      card.addEventListener("pointermove", (e) => {
        const rect = card.getBoundingClientRect();
        const px = (e.clientX - rect.left) / rect.width;
        const py = (e.clientY - rect.top) / rect.height;
        const ry = (px - 0.5) * 9;
        const rx = (0.5 - py) * 8;
        card.style.setProperty("--rx", `${rx.toFixed(2)}deg`);
        card.style.setProperty("--ry", `${ry.toFixed(2)}deg`);
        card.style.setProperty("--spot-x", `${(px * 100).toFixed(1)}%`);
        card.style.setProperty("--spot-y", `${(py * 100).toFixed(1)}%`);
      });
      card.addEventListener("pointerleave", () => {
        card.style.setProperty("--rx", "0deg");
        card.style.setProperty("--ry", "0deg");
      });
    });
  }

  /* ------------------------------------------------------------------------
     Primary Celebration Triggers & Pillar Blessings
     ------------------------------------------------------------------------ */
  igniteBtn.addEventListener("click", () => {
    launchFireworkSalvo(6);
    showToast("Cheers to a dazzling 2027! ✨");
  });

  finaleBtn.addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
    setTimeout(() => {
      launchFireworkSalvo(8);
    }, 320);
  });

  document.querySelectorAll(".pillar-card").forEach((card) => {
    card.addEventListener("click", () => {
      const rect = card.getBoundingClientRect();
      const tint = card.dataset.color || "#E5C77A";
      const blessing = card.dataset.blessing || "Wishing you brilliance in 2027.";
      createBurst(rect.left + rect.width / 2, Math.max(120, rect.top - 24), [
        "#FFFFFF",
        tint,
        "#E5C77A",
        "#B8933F"
      ], 0.95);
      showToast(blessing, 3800);
    });
  });

  /* ------------------------------------------------------------------------
     Wish Lantern Ritual
     ------------------------------------------------------------------------ */
  document.querySelectorAll(".chip-btn").forEach((chip) => {
    chip.addEventListener("click", () => {
      wishInput.value = chip.dataset.wish || "";
      wishInput.focus();
    });
  });

  lanternForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const wish = wishInput.value.trim();
    if (!wish) return;
    spawnLantern(wish, false);
    totalLanterns += 1;
    updateLanternCounter();
    wishInput.value = "";
    createBurst(width * 0.5, height * 0.34, null, 0.72);
    playSparkChime(4);
    showToast("Your wish lantern is rising into the 2027 sky.");
  });

  /* ------------------------------------------------------------------------
     Personalize & Share Studio (URL Sync + Copy + WhatsApp + PNG Download)
     ------------------------------------------------------------------------ */
  // Pre-warm fonts on load so PNG card downloads stay instant & reliable
  if (document.fonts && document.fonts.load) {
    Promise.allSettled([
      document.fonts.load('700 120px "Cinzel"'),
      document.fonts.load('500 36px "Cinzel"'),
      document.fonts.load('italic 52px "Cormorant Garamond"'),
      document.fonts.load('400 40px "Cormorant Garamond"'),
      document.fonts.load('500 22px "Plus Jakarta Sans"')
    ]).catch(() => {});
  }

  function readUrlParams() {
    const params = new URLSearchParams(window.location.search);
    const from = (params.get("from") || "").trim().slice(0, 40);
    const to = (params.get("to") || "").trim().slice(0, 40);
    const msg = (params.get("msg") || "").trim().slice(0, 180);
    return { from, to, msg };
  }

  function applyPersonalization(from, to, msg) {
    const cleanFrom = (from || "").trim();
    const cleanTo = (to || "").trim();
    const cleanMsg = (msg || "").trim();
    const isPersonalizedMessage = Boolean(cleanFrom || cleanMsg);

    if (cleanTo) {
      heroGreeting.textContent = `Dear ${cleanTo},`;
      letterSalutation.textContent = `Dear ${cleanTo},`;
      previewTo.textContent = `Dear ${cleanTo},`;
      document.title = cleanFrom
        ? `Happy New Year 2027, ${cleanTo} — From ${cleanFrom}`
        : `Happy New Year 2027, ${cleanTo}`;
    } else {
      heroGreeting.textContent = "With Warmest Wishes";
      letterSalutation.textContent = "Dear Friend,";
      previewTo.textContent = "Dear Friend,";
      document.title = cleanFrom
        ? `Happy New Year 2027 — From ${cleanFrom}`
        : "Happy New Year 2027 — Jani Mihir";
    }

    // Hero "from" line & Letter signature switch to the sender's name whenever a personalized message/sender is used
    if (heroFrom) {
      heroFrom.textContent = "";
      if (cleanFrom) {
        heroFrom.appendChild(document.createTextNode("Sent with warmth by "));
        const strong = document.createElement("strong");
        strong.textContent = cleanFrom;
        heroFrom.appendChild(strong);
      } else if (cleanMsg) {
        heroFrom.textContent = "With warmest wishes for 2027";
      } else {
        heroFrom.appendChild(document.createTextNode("Crafted with warmth by "));
        const strong = document.createElement("strong");
        strong.textContent = "Jani Mihir";
        heroFrom.appendChild(strong);
      }
    }

    if (letterSignatureText) {
      if (cleanFrom) {
        letterSignatureText.textContent = cleanFrom;
        // Scale down gracefully for longer sender names so it never clips inside viewBox="0 0 360 88"
        const fs = cleanFrom.length > 18 ? 36 : cleanFrom.length > 13 ? 44 : 58;
        letterSignatureText.style.fontSize = `${fs}px`;
        if (signatureWrap) signatureWrap.setAttribute("aria-label", `${cleanFrom} signature`);
        if (letterSignoffLead) letterSignoffLead.textContent = "With warmest regards,";
      } else if (isPersonalizedMessage) {
        letterSignatureText.textContent = "Warmest Wishes";
        letterSignatureText.style.fontSize = "44px";
        if (signatureWrap) signatureWrap.setAttribute("aria-label", "Warmest wishes signature");
        if (letterSignoffLead) letterSignoffLead.textContent = "Sending you light,";
      } else {
        letterSignatureText.textContent = "Jani Mihir";
        letterSignatureText.style.fontSize = "58px";
        if (signatureWrap) signatureWrap.setAttribute("aria-label", "Jani Mihir signature");
        if (letterSignoffLead) letterSignoffLead.textContent = "With warmest regards,";
      }
    }

    // Sender name ONLY applies to the personalized message section / card / share
    if (previewSender) {
      if (cleanFrom) {
        previewSender.textContent = cleanFrom;
        previewSender.classList.remove("is-placeholder");
      } else {
        previewSender.textContent = "Your Name";
        previewSender.classList.add("is-placeholder");
      }
    }

    previewNote.textContent = cleanMsg || DEFAULT_NOTE;
    if (customNoteCallout && customNoteCalloutText) {
      if (cleanMsg) {
        customNoteCalloutText.textContent = cleanMsg;
        if (customNoteCalloutFrom) {
          if (cleanFrom) {
            customNoteCalloutFrom.textContent = `— From ${cleanFrom}`;
            customNoteCalloutFrom.hidden = false;
          } else {
            customNoteCalloutFrom.textContent = "";
            customNoteCalloutFrom.hidden = true;
          }
        }
        customNoteCallout.hidden = false;
      } else {
        customNoteCalloutText.textContent = "";
        if (customNoteCalloutFrom) {
          customNoteCalloutFrom.textContent = "";
          customNoteCalloutFrom.hidden = true;
        }
        customNoteCallout.hidden = true;
      }
    }
  }

  function buildShareUrl() {
    const url = new URL(window.location.href);
    url.search = "";
    url.hash = "";
    const from = senderInput.value.trim();
    const to = recipientInput.value.trim();
    const msg = customNoteInput.value.trim();
    if (from) url.searchParams.set("from", from);
    if (to) url.searchParams.set("to", to);
    if (msg) url.searchParams.set("msg", msg);
    return url.toString();
  }

  function buildShareMessage() {
    const from = senderInput.value.trim();
    const to = recipientInput.value.trim();
    const note = customNoteInput.value.trim() || DEFAULT_NOTE;
    const url = buildShareUrl();
    const opening = to ? `Dear ${to}, Happy New Year 2027! ✨` : "Happy New Year 2027! ✨";
    const signOff = from ? `\n\n— With warmth, ${from}` : "";
    return `${opening}\n\n${note}${signOff}\n${url}`;
  }

  // Initialize from URL query parameters
  const initialParams = readUrlParams();
  if (initialParams.from) senderInput.value = initialParams.from;
  if (initialParams.to) recipientInput.value = initialParams.to;
  if (initialParams.msg) customNoteInput.value = initialParams.msg;
  applyPersonalization(initialParams.from, initialParams.to, initialParams.msg);

  function syncStudio() {
    applyPersonalization(senderInput.value, recipientInput.value, customNoteInput.value);
  }

  senderInput.addEventListener("input", syncStudio);
  recipientInput.addEventListener("input", syncStudio);
  customNoteInput.addEventListener("input", syncStudio);

  // Copy link button
  copyLinkBtn.addEventListener("click", async () => {
    const shareUrl = buildShareUrl();
    let copied = false;
    try {
      await navigator.clipboard.writeText(shareUrl);
      copied = true;
    } catch {
      const temp = document.createElement("textarea");
      temp.value = shareUrl;
      temp.style.position = "fixed";
      temp.style.opacity = "0";
      document.body.appendChild(temp);
      temp.select();
      try {
        copied = document.execCommand("copy");
      } catch {
        copied = false;
      }
      temp.remove();
    }

    if (copied) {
      const original = copyLinkLabel.textContent;
      copyLinkLabel.textContent = "Link Copied!";
      showToast("Personal New Year link copied to clipboard.");
      setTimeout(() => {
        copyLinkLabel.textContent = original;
      }, 2200);
    } else {
      showToast("Could not copy automatically. Copy the URL from your address bar.");
    }
  });

  // WhatsApp share
  whatsappBtn.addEventListener("click", () => {
    const text = encodeURIComponent(buildShareMessage());
    window.open(`https://wa.me/?text=${text}`, "_blank", "noopener,noreferrer");
  });

  // Native share on supported mobile browsers
  if (navigator.share) {
    nativeShareBtn.hidden = false;
    nativeShareBtn.addEventListener("click", async () => {
      try {
        await navigator.share({
          title: "Happy New Year 2027 — From Jani Mihir",
          text: buildShareMessage(),
          url: buildShareUrl()
        });
      } catch {
        // User cancelled native share sheet
      }
    });
  }

  /* ------------------------------------------------------------------------
     Client-Side High-Resolution Greeting Card PNG Generator (1080 x 1350)
     ------------------------------------------------------------------------ */
  function wrapCanvasText(c, text, x, y, maxWidth, lineHeight) {
    const words = text.split(/\s+/);
    let line = "";
    const lines = [];
    for (let i = 0; i < words.length; i++) {
      const testLine = line ? `${line} ${words[i]}` : words[i];
      if (c.measureText(testLine).width > maxWidth && line) {
        lines.push(line);
        line = words[i];
      } else {
        line = testLine;
      }
    }
    if (line) lines.push(line);

    const startY = y - ((lines.length - 1) * lineHeight) / 2;
    lines.forEach((ln, idx) => {
      c.fillText(ln, x, startY + idx * lineHeight);
    });
  }

  let isDownloading = false;

  function triggerBlobDownload(blob, filename) {
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = filename;
    link.rel = "noopener";
    link.style.position = "fixed";
    link.style.left = "-9999px";
    link.style.top = "-9999px";
    document.body.appendChild(link);
    link.click();
    setTimeout(() => {
      link.remove();
      URL.revokeObjectURL(url);
    }, 10000);
  }

  function triggerDataUrlDownload(dataUrl, filename) {
    const link = document.createElement("a");
    link.href = dataUrl;
    link.download = filename;
    link.rel = "noopener";
    link.style.position = "fixed";
    link.style.left = "-9999px";
    link.style.top = "-9999px";
    document.body.appendChild(link);
    link.click();
    setTimeout(() => link.remove(), 2000);
  }

  function canvasToBlobPromise(targetCanvas) {
    return new Promise((resolve) => {
      if (!targetCanvas.toBlob) {
        resolve(null);
        return;
      }
      try {
        targetCanvas.toBlob((blob) => resolve(blob), "image/png", 1.0);
      } catch {
        resolve(null);
      }
    });
  }

  function slugifyPart(str, fallback) {
    const clean = (str || "")
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-|-$/g, "");
    return clean || fallback;
  }

  function waitFontsBounded(ms = 300) {
    if (!document.fonts || !document.fonts.ready) return Promise.resolve();
    return Promise.race([
      document.fonts.ready.catch(() => {}),
      new Promise((resolve) => setTimeout(resolve, ms))
    ]);
  }

  function seededRandom(seed) {
    let s = seed % 2147483647;
    if (s <= 0) s += 2147483646;
    return () => {
      s = (s * 16807) % 2147483647;
      return (s - 1) / 2147483646;
    };
  }

  async function downloadGreetingCard() {
    if (isDownloading) return;
    isDownloading = true;
    downloadCardBtn.disabled = true;
    const originalLabel = downloadCardLabel ? downloadCardLabel.textContent : "Download Card (PNG)";
    if (downloadCardLabel) downloadCardLabel.textContent = "Preparing Card...";

    try {
      // Wait briefly for fonts without blocking/expiring browser download gesture
      await waitFontsBounded(300);

      const W = 1080;
      const H = 1350;
      const off = document.createElement("canvas");
      off.width = W;
      off.height = H;
      const c = off.getContext("2d");
      if (!c) throw new Error("Canvas unavailable");

      // Background obsidian velvet gradient
      const bg = c.createLinearGradient(0, 0, W, H);
      bg.addColorStop(0, "#100e16");
      bg.addColorStop(0.5, "#050507");
      bg.addColorStop(1, "#0d0b11");
      c.fillStyle = bg;
      c.fillRect(0, 0, W, H);

      // Warm champagne top glow
      const glowTop = c.createRadialGradient(W / 2, H * 0.25, 20, W / 2, H * 0.25, 560);
      glowTop.addColorStop(0, "rgba(229, 199, 122, 0.22)");
      glowTop.addColorStop(0.55, "rgba(184, 147, 63, 0.06)");
      glowTop.addColorStop(1, "rgba(0, 0, 0, 0)");
      c.fillStyle = glowTop;
      c.fillRect(0, 0, W, H);

      // Deterministic subtle golden starfield dust (kept outside text safe area)
      const rand = seededRandom(2027);
      for (let i = 0; i < 120; i++) {
        const sx = rand() * W;
        const sy = rand() * H;
        if (sx > 210 && sx < 870 && sy > 240 && sy < 1230) continue;
        const sr = rand() * 2.2 + 0.6;
        c.beginPath();
        c.arc(sx, sy, sr, 0, Math.PI * 2);
        c.fillStyle = `rgba(242, 217, 145, ${(rand() * 0.45 + 0.14).toFixed(2)})`;
        c.fill();
      }

      // Double luxury hairline frame
      c.strokeStyle = "rgba(229, 199, 122, 0.48)";
      c.lineWidth = 2;
      c.strokeRect(48, 48, W - 96, H - 96);
      c.strokeStyle = "rgba(229, 199, 122, 0.18)";
      c.lineWidth = 1;
      c.strokeRect(66, 66, W - 132, H - 132);

      // Corner diamonds
      const corners = [
        [48, 48], [W - 48, 48], [48, H - 48], [W - 48, H - 48]
      ];
      c.fillStyle = "#E5C77A";
      corners.forEach(([cx, cy]) => {
        c.save();
        c.translate(cx, cy);
        c.rotate(Math.PI / 4);
        c.fillRect(-5, -5, 10, 10);
        c.restore();
      });

      // Top Edition label with crisp vector 4-point gold stars
      function drawStar(cx, cy, outerR, innerR, color) {
        c.save();
        c.fillStyle = color;
        c.beginPath();
        for (let i = 0; i < 8; i++) {
          const r = i % 2 === 0 ? outerR : innerR;
          const a = (Math.PI * i) / 4 - Math.PI / 2;
          const px = cx + Math.cos(a) * r;
          const py = cy + Math.sin(a) * r;
          if (i === 0) c.moveTo(px, py);
          else c.lineTo(px, py);
        }
        c.closePath();
        c.fill();
        c.restore();
      }

      c.textAlign = "center";
      c.textBaseline = "middle";
      c.fillStyle = "#E5C77A";
      c.font = '500 22px "Plus Jakarta Sans", sans-serif';
      c.fillText("M M X X V I I  ·  E D I T I O N", W / 2, 175);
      drawStar(W / 2 - 210, 175, 9, 3.2, "#E5C77A");
      drawStar(W / 2 + 210, 175, 9, 3.2, "#E5C77A");

      // Recipient & sender (ONLY sender's own name — never hardcoded Jani Mihir)
      const from = senderInput.value.trim();
      const to = recipientInput.value.trim();
      const note = customNoteInput.value.trim() || DEFAULT_NOTE;
      c.fillStyle = "#FFF3CF";
      c.font = 'italic 52px "Cormorant Garamond", Georgia, serif';
      c.fillText(to ? `Dear ${to},` : "With Warmest Wishes,", W / 2, 340);

      // Kicker
      c.fillStyle = "#F7F4EC";
      c.font = '500 36px "Cinzel", Georgia, serif';
      c.fillText("H A P P Y   N E W   Y E A R", W / 2, 465);

      // Sculptural 2027 gradient
      const yrGrad = c.createLinearGradient(W * 0.25, 520, W * 0.75, 760);
      yrGrad.addColorStop(0, "#FFF6D8");
      yrGrad.addColorStop(0.5, "#E5C77A");
      yrGrad.addColorStop(1, "#B8933F");
      c.shadowColor = "rgba(229, 199, 122, 0.35)";
      c.shadowBlur = 45;
      c.fillStyle = yrGrad;
      c.font = '700 220px "Cinzel", Georgia, serif';
      c.fillText("2027", W / 2, 620);
      c.shadowBlur = 0;

      // Divider line
      const divGrad = c.createLinearGradient(W / 2 - 180, 0, W / 2 + 180, 0);
      divGrad.addColorStop(0, "rgba(229, 199, 122, 0)");
      divGrad.addColorStop(0.5, "rgba(229, 199, 122, 0.85)");
      divGrad.addColorStop(1, "rgba(229, 199, 122, 0)");
      c.strokeStyle = divGrad;
      c.lineWidth = 1.5;
      c.beginPath();
      c.moveTo(W / 2 - 180, 770);
      c.lineTo(W / 2 + 180, 770);
      c.stroke();

      // Personal note wrapped
      c.fillStyle = "#D8D2C5";
      c.font = '400 40px "Cormorant Garamond", Georgia, serif';
      wrapCanvasText(c, note, W / 2, 910, 740, 56);

      // Footer signature (only rendered when sender enters their name; clean emblem if blank)
      if (from) {
        c.strokeStyle = divGrad;
        c.beginPath();
        c.moveTo(W / 2 - 90, 1095);
        c.lineTo(W / 2 + 90, 1095);
        c.stroke();

        c.fillStyle = "#9A958B";
        c.font = '400 18px "Plus Jakarta Sans", sans-serif';
        c.fillText("W I T H   W A R M T H   F R O M", W / 2, 1142);

        const spacedFrom = from.toUpperCase().split("").join(" ");
        c.fillStyle = "#F2D991";
        c.font = from.length > 22
          ? '600 28px "Cinzel", Georgia, serif'
          : '600 38px "Cinzel", Georgia, serif';
        c.fillText(spacedFrom, W / 2, 1196, 860);
      } else {
        c.strokeStyle = divGrad;
        c.beginPath();
        c.moveTo(W / 2 - 90, 1135);
        c.lineTo(W / 2 + 90, 1135);
        c.stroke();
        drawStar(W / 2, 1135, 9, 3, "#E5C77A");
        c.fillStyle = "#9A958B";
        c.font = '400 18px "Plus Jakarta Sans", sans-serif';
        c.fillText("W I T H   W A R M E S T   W I S H E S", W / 2, 1185);
      }

      // Reliable filename & Blob-first download with attached <a> element
      const safeTo = slugifyPart(to, "greeting");
      const safeFrom = from ? `-from-${slugifyPart(from, "")}` : "";
      const filename = `happy-new-year-2027-${safeTo}${safeFrom}.png`;

      const blob = await canvasToBlobPromise(off);
      if (blob) {
        triggerBlobDownload(blob, filename);
      } else {
        triggerDataUrlDownload(off.toDataURL("image/png"), filename);
      }

      createBurst(width * 0.5, height * 0.25, null, 0.85);
      showToast("Greeting card PNG downloaded!");
    } catch {
      showToast("Download failed. Please try again in Chrome or Safari.");
    } finally {
      setTimeout(() => {
        isDownloading = false;
        downloadCardBtn.disabled = false;
        if (downloadCardLabel) downloadCardLabel.textContent = originalLabel;
      }, 650);
    }
  }

  downloadCardBtn.addEventListener("click", downloadGreetingCard);
})();
