/* ===============================================================
   SCRIPT.JS
   Core site behavior: preloader, mobile hamburger menu,
   contact form handling, dynamic footer year.
   =============================================================== */

(function () {
  "use strict";

  /* -------------------- Preloader -------------------- */
  const loader = document.getElementById("loader");

  window.addEventListener("load", () => {
    // Small delay so the loading bar animation is visible even on fast connections
    setTimeout(() => {
      loader.classList.add("loaded");
    }, 500);
  });

  /* -------------------- Mobile Hamburger Menu -------------------- */
  const hamburger = document.getElementById("hamburger");
  const navLinksList = document.getElementById("navLinks");

  hamburger.addEventListener("click", () => {
    const isOpen = navLinksList.classList.toggle("open");
    hamburger.classList.toggle("open");
    hamburger.setAttribute("aria-expanded", isOpen ? "true" : "false");
    document.body.style.overflow = isOpen ? "hidden" : "";
  });

  // Close mobile menu whenever a nav link is tapped
  document.querySelectorAll(".nav-link").forEach((link) => {
    link.addEventListener("click", () => {
      navLinksList.classList.remove("open");
      hamburger.classList.remove("open");
      hamburger.setAttribute("aria-expanded", "false");
      document.body.style.overflow = "";
    });
  });

  /* -------------------- Contact Form (front-end only) -------------------- */
  const contactForm = document.getElementById("contactForm");
  const formStatus = document.getElementById("formStatus");

  if (contactForm) {
    contactForm.addEventListener("submit", (e) => {
      e.preventDefault();

      const name = document.getElementById("name").value.trim();

      // No backend is wired up — this simply confirms receipt in the UI.
      // Swap this block out for a real fetch()/EmailJS/Formspree call when ready.
      formStatus.textContent = `Thanks, ${name || "there"}! Your message has been noted. I'll get back to you soon.`;
      formStatus.style.color = "#34d399";

      contactForm.reset();

      setTimeout(() => {
        formStatus.textContent = "";
      }, 6000);
    });
  }

  /* -------------------- Footer Year -------------------- */
  const yearEl = document.getElementById("year");
  if (yearEl) {
    yearEl.textContent = new Date().getFullYear();
  }
})();
