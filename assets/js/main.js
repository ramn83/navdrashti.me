/* ===== Form handlers ===== */
const contactForm = document.querySelector(".contact-form");
const newsletterForm = document.querySelector(".newsletter-form");

if (contactForm) {
  contactForm.addEventListener("submit", (e) => {
    e.preventDefault();
    alert("आपका संदेश प्राप्त हुआ। धन्यवाद।");
    contactForm.reset();
  });
}

if (newsletterForm) {
  newsletterForm.addEventListener("submit", (e) => {
    e.preventDefault();
    alert("NavDrashti की समाचार-पत्रिका से जुड़ने हेतु धन्यवाद।");
    newsletterForm.reset();
  });
}

const searchForms = document.querySelectorAll(".search-bar");
searchForms.forEach((form) => {
  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const input = form.querySelector("input");
    const query = input.value.trim();
    if (query) {
      alert(`आपने खोजा: ${query}`);
    } else {
      alert("कृपया खोजने के लिए कुछ लिखें।");
    }
  });
});

/* ===== 3D Reveal on scroll ===== */
const revealElements = document.querySelectorAll(".reveal");

if (revealElements.length) {
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
        }
      });
    },
    { threshold: 0.1 }
  );
  revealElements.forEach((el) => observer.observe(el));
}

/* ===== 3D Card Tilt ===== */
(function initCardTilt() {
  const MAX_TILT = 12; // degrees
  const RETURN_MS = 400;

  const cards = document.querySelectorAll(
    ".article-card, .feature-card, .info-card, .hero-card, .about-card, .newsletter-card"
  );

  cards.forEach((card) => {
    card.style.willChange = "transform";
    card.style.transformStyle = "preserve-3d";

    card.addEventListener("mousemove", (e) => {
      const rect = card.getBoundingClientRect();
      const x = (e.clientX - rect.left) / rect.width - 0.5;
      const y = (e.clientY - rect.top) / rect.height - 0.5;
      const rotY = x * MAX_TILT;
      const rotX = y * -MAX_TILT;

      card.style.transition = "transform .1s ease, box-shadow .1s ease";
      card.style.transform = `perspective(900px) rotateY(${rotY}deg) rotateX(${rotX}deg) translateZ(10px)`;
      card.style.boxShadow = `
        ${-x * 22}px ${y * 22}px 55px rgba(0,0,0,0.4),
        0 0 40px rgba(124,58,237,${0.15 + Math.abs(x) * 0.25})
      `;
    });

    card.addEventListener("mouseleave", () => {
      card.style.transition = `transform ${RETURN_MS}ms cubic-bezier(.16,1,.3,1), box-shadow ${RETURN_MS}ms ease`;
      card.style.transform = "perspective(900px) rotateY(0deg) rotateX(0deg) translateZ(0)";
      card.style.boxShadow = "";
    });
  });
})();
