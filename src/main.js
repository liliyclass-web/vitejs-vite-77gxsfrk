// ==========================
// MOBILE MENU
// ==========================

const menuBtn = document.querySelector(".menu-btn");
const navLinks = document.querySelector(".nav-links");

if (menuBtn && navLinks) {
  menuBtn.addEventListener("click", () => {
    navLinks.classList.toggle("active");
  });
}

// ==========================
// BACK TO TOP BUTTON
// ==========================

const topBtn = document.getElementById("topBtn");

window.addEventListener("scroll", () => {
  if (!topBtn) return;

  if (window.scrollY > 400) {
    topBtn.style.display = "flex";
  } else {
    topBtn.style.display = "none";
  }
});

if (topBtn) {
  topBtn.addEventListener("click", () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  });
}

// ==========================
// COUNTER ANIMATION
// ==========================

const counters = document.querySelectorAll(".counter");

const counterObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (!entry.isIntersecting) return;

    const counter = entry.target;
    const target = +counter.dataset.target;

    let current = 0;
    const increment = Math.max(1, target / 80);

    const updateCounter = () => {
      current += increment;

      if (current < target) {
        counter.textContent = Math.floor(current);
        requestAnimationFrame(updateCounter);
      } else {
        counter.textContent = target + "+";
      }
    };

    updateCounter();

    counterObserver.unobserve(counter);
  });
});

counters.forEach((counter) => {
  counterObserver.observe(counter);
});

// ==========================
// SCROLL REVEAL
// ==========================

const revealElements = document.querySelectorAll(
  ".about-card, .service-card, .portfolio-card, .feature-box, .price-card, .testimonial-card"
);

const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("show");
      }
    });
  },
  {
    threshold: 0.15,
  }
);

revealElements.forEach((element) => {
  element.classList.add("hidden");
  revealObserver.observe(element);
});

// ==========================
// NAVBAR SHADOW
// ==========================

const header = document.querySelector("header");

window.addEventListener("scroll", () => {
  if (!header) return;

  if (window.scrollY > 50) {
    header.style.boxShadow = "0 15px 35px rgba(0,0,0,.35)";
  } else {
    header.style.boxShadow = "none";
  }
});

// ==========================
// CONTACT FORM
// ==========================

const form = document.querySelector(".contact-form");

if (form) {
  form.addEventListener("submit", (e) => {
    e.preventDefault();

    alert("Thank you! Your message has been sent.");

    form.reset();
  });
}