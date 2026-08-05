/* ===============================================================
   TYPING.JS
   Handles the terminal-style typing/erasing animation in the hero
   section, cycling through a list of roles/phrases.
   =============================================================== */

(function () {
  "use strict";

  const phrases = [
    "BIT 8th Semester Student",
    "Web Development Intern",
    "PHP & MySQL Developer",
    "Building the BIT Notes Portal"
  ];

  const typingEl = document.getElementById("typing-text");
  if (!typingEl) return;

  let phraseIndex = 0;
  let charIndex = 0;
  let isDeleting = false;

  // Timing (ms)
  const TYPE_SPEED = 70;
  const DELETE_SPEED = 40;
  const PAUSE_AFTER_TYPE = 1600;
  const PAUSE_AFTER_DELETE = 400;

  function tick() {
    const currentPhrase = phrases[phraseIndex];

    if (!isDeleting) {
      // Typing forward
      charIndex++;
      typingEl.textContent = currentPhrase.substring(0, charIndex);

      if (charIndex === currentPhrase.length) {
        isDeleting = true;
        setTimeout(tick, PAUSE_AFTER_TYPE);
        return;
      }
      setTimeout(tick, TYPE_SPEED);
    } else {
      // Deleting backward
      charIndex--;
      typingEl.textContent = currentPhrase.substring(0, charIndex);

      if (charIndex === 0) {
        isDeleting = false;
        phraseIndex = (phraseIndex + 1) % phrases.length;
        setTimeout(tick, PAUSE_AFTER_DELETE);
        return;
      }
      setTimeout(tick, DELETE_SPEED);
    }
  }

  // Kick off the animation once the DOM is ready
  document.addEventListener("DOMContentLoaded", () => {
    setTimeout(tick, 600);
  });
})();
