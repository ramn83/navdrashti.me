const scene = document.getElementById("scene");

if (scene) {
  window.addEventListener("scroll", () => {
    const y = window.scrollY;
    scene.style.transform = `rotateX(${y * 0.02}deg) rotateY(${y * 0.03}deg)`;
  });

  scene.addEventListener("mousemove", (e) => {
    const rect = scene.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    scene.style.transform = `rotateY(${x * 18}deg) rotateX(${y * -18}deg)`;
  });

  scene.addEventListener("mouseleave", () => {
    scene.style.transform = "rotateX(0deg) rotateY(0deg)";
  });
}