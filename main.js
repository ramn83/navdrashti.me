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

const revealElements = document.querySelectorAll(".reveal");

if (revealElements.length) {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
      }
    });
  }, {
    threshold: 0.12
  });

  revealElements.forEach((el) => observer.observe(el));
}