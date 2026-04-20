/**
 * bg3d.js — Full-page 3D starfield with connected particles.
 * Pure canvas, no external dependencies.
 */
(function () {
  "use strict";

  const canvas = document.createElement("canvas");
  canvas.id = "bg3d";
  Object.assign(canvas.style, {
    position: "fixed",
    inset: "0",
    top: "0",
    left: "0",
    width: "100%",
    height: "100%",
    zIndex: "0",
    pointerEvents: "none",
    opacity: "0.55",
  });
  document.body.prepend(canvas);

  const ctx = canvas.getContext("2d");
  let W, H;

  /* ---- configuration ---- */
  const CONFIG = {
    count: 110,           // number of particles
    fov: 500,             // field-of-view depth
    maxLinkDist: 110,     // max screen-distance for connecting lines
    mouseParallax: 0.025, // mouse parallax strength
  };

  function resize() {
    W = canvas.width = window.innerWidth;
    H = canvas.height = window.innerHeight;
  }
  resize();
  window.addEventListener("resize", resize);

  /* ---- particles ---- */
  const COUNT = CONFIG.count;
  const FOV = CONFIG.fov;
  const MAX_LINK_DIST = CONFIG.maxLinkDist;

  const particles = Array.from({ length: COUNT }, () => ({
    x: (Math.random() - 0.5) * W * 1.6,
    y: (Math.random() - 0.5) * H * 1.6,
    z: Math.random() * 900 + 50,
    vz: -(Math.random() * 0.45 + 0.15), // fly toward viewer
    r: Math.random() * 1.6 + 0.4,
    hue: Math.random() > 0.55 ? 265 : 192, // purple or cyan
  }));

  let mx = 0,
    my = 0;
  window.addEventListener("mousemove", (e) => {
    mx = e.clientX - W / 2;
    my = e.clientY - H / 2;
  });

  function project(p) {
    const scale = FOV / (FOV + p.z);
    const sx = p.x * scale + W / 2 + mx * CONFIG.mouseParallax * scale;
    const sy = p.y * scale + H / 2 + my * CONFIG.mouseParallax * scale;
    return { sx, sy, scale };
  }

  function draw() {
    ctx.clearRect(0, 0, W, H);

    const projected = particles.map((p) => project(p));

    /* connections */
    for (let i = 0; i < COUNT; i++) {
      const a = projected[i];
      for (let j = i + 1; j < COUNT; j++) {
        const b = projected[j];
        const d = Math.hypot(a.sx - b.sx, a.sy - b.sy);
        if (d < MAX_LINK_DIST) {
          const alpha = (1 - d / MAX_LINK_DIST) * 0.18 * a.scale;
          ctx.beginPath();
          ctx.moveTo(a.sx, a.sy);
          ctx.lineTo(b.sx, b.sy);
          ctx.strokeStyle = `rgba(124,58,237,${alpha})`;
          ctx.lineWidth = 0.7;
          ctx.stroke();
        }
      }
    }

    /* dots */
    for (let i = 0; i < COUNT; i++) {
      const p = particles[i];
      const { sx, sy, scale } = projected[i];
      const alpha = Math.min(scale * 0.9, 0.85);
      const r = p.r * scale * 2.2;

      ctx.beginPath();
      ctx.arc(sx, sy, r, 0, Math.PI * 2);
      ctx.fillStyle =
        p.hue === 265
          ? `rgba(124,58,237,${alpha})`
          : `rgba(6,182,212,${alpha})`;
      ctx.fill();

      /* tiny glow */
      if (scale > 0.6) {
        ctx.beginPath();
        ctx.arc(sx, sy, r * 2.5, 0, Math.PI * 2);
        ctx.fillStyle =
          p.hue === 265
            ? `rgba(124,58,237,${alpha * 0.12})`
            : `rgba(6,182,212,${alpha * 0.12})`;
        ctx.fill();
      }

      /* move */
      p.z += p.vz;
      if (p.z < 0) {
        /* reset to far end */
        p.z = 900;
        p.x = (Math.random() - 0.5) * W * 1.6;
        p.y = (Math.random() - 0.5) * H * 1.6;
      }
    }

    requestAnimationFrame(draw);
  }

  draw();
})();
