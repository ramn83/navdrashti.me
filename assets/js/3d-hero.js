/**
 * 3d-hero.js — Interactive 3D scene on the homepage hero.
 * Responds to mouse move (tilt) and scroll (rotation).
 */
(function () {
  "use strict";

  const scene = document.getElementById("scene");
  if (!scene) return;

  let targetRX = 0,
    targetRY = 0,
    currentRX = 0,
    currentRY = 0;
  let hovering = false;

  /* Mouse-driven tilt */
  scene.addEventListener("mousemove", (e) => {
    const rect = scene.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    targetRX = y * -20;
    targetRY = x * 20;
    hovering = true;
  });

  scene.addEventListener("mouseleave", () => {
    hovering = false;
    targetRX = 0;
    targetRY = 0;
  });

  /* Scroll-driven rotation (applied when not hovering) */
  let scrollRX = 0,
    scrollRY = 0;
  window.addEventListener("scroll", () => {
    if (!hovering) {
      const y = window.scrollY;
      scrollRX = y * 0.02;
      scrollRY = y * 0.03;
      targetRX = scrollRX;
      targetRY = scrollRY;
    }
  });

  /* Smooth lerp loop */
  function lerp(a, b, t) {
    return a + (b - a) * t;
  }

  function tick() {
    currentRX = lerp(currentRX, targetRX, 0.08);
    currentRY = lerp(currentRY, targetRY, 0.08);
    scene.style.transform = `rotateX(${currentRX}deg) rotateY(${currentRY}deg)`;
    requestAnimationFrame(tick);
  }

  tick();
})();
