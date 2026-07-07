(function () {
  const canvas = document.getElementById("stars");
  const ctx = canvas.getContext("2d");

  let width = 0;
  let height = 0;
  let dpr = 1;
  let stars = [];
  let pointer = { x: -1000, y: -1000, active: false };
  let lastMove = 0;

  const STAR_COUNT = 220;
  const HOVER_RADIUS = 120;

  function rand(min, max) {
    return min + Math.random() * (max - min);
  }

  function createStars() {
    stars = Array.from({ length: STAR_COUNT }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      r: rand(0.6, 2.4),
      baseAlpha: rand(0.25, 0.85),
      baseBlur: rand(3, 8),
      phase: rand(0, Math.PI * 2),
      twinkle: rand(0.4, 1.2),
    }));
  }

  function resize() {
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    width = window.innerWidth;
    height = window.innerHeight;
    canvas.width = Math.floor(width * dpr);
    canvas.height = Math.floor(height * dpr);
    canvas.style.width = width + "px";
    canvas.style.height = height + "px";
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    createStars();
  }

  function drawBackground(time) {
    const pulse = 0.85 + 0.15 * Math.sin(time * 0.0008);
    const grad = ctx.createRadialGradient(
      width * 0.5,
      height * 0.45,
      0,
      width * 0.5,
      height * 0.5,
      Math.max(width, height) * 0.75
    );
    grad.addColorStop(0, `rgba(${Math.floor(28 * pulse)}, ${Math.floor(18 * pulse)}, ${Math.floor(62 * pulse)}, 1)`);
    grad.addColorStop(0.45, `rgba(${Math.floor(12 * pulse)}, ${Math.floor(8 * pulse)}, ${Math.floor(34 * pulse)}, 1)`);
    grad.addColorStop(1, `rgba(2, 2, 8, 1)`);
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, width, height);
  }

  function drawStar(star, time) {
    let blur = star.baseBlur;
    let alpha = star.baseAlpha;

    if (pointer.active) {
      const dx = pointer.x - star.x;
      const dy = pointer.y - star.y;
      const dist = Math.hypot(dx, dy);
      if (dist < HOVER_RADIUS) {
        const t = 1 - dist / HOVER_RADIUS;
        blur = star.baseBlur * (1 - t * 0.92);
        alpha = Math.min(1, star.baseAlpha + t * 0.55);
      }
    }

    const twinkle = 0.75 + 0.25 * Math.sin(time * 0.001 * star.twinkle + star.phase);
    alpha *= twinkle;

    ctx.save();
    ctx.shadowBlur = blur;
    ctx.shadowColor = `rgba(220, 230, 255, ${alpha})`;
    ctx.fillStyle = `rgba(255, 255, 255, ${alpha})`;
    ctx.beginPath();
    ctx.arc(star.x, star.y, star.r, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }

  function frame(time) {
    drawBackground(time);
    for (const star of stars) {
      drawStar(star, time);
    }
    requestAnimationFrame(frame);
  }

  function setPointer(x, y) {
    pointer.x = x;
    pointer.y = y;
    pointer.active = true;
    lastMove = performance.now();
  }

  window.addEventListener("resize", resize);
  window.addEventListener("mousemove", (e) => setPointer(e.clientX, e.clientY));
  window.addEventListener("touchmove", (e) => {
    if (e.touches[0]) {
      setPointer(e.touches[0].clientX, e.touches[0].clientY);
    }
  }, { passive: true });
  window.addEventListener("mouseleave", () => {
    pointer.active = false;
  });

  setInterval(() => {
    if (pointer.active && performance.now() - lastMove > 2500) {
      pointer.active = false;
    }
  }, 500);

  resize();
  requestAnimationFrame(frame);
})();
