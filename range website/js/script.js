document.addEventListener("DOMContentLoaded", function () {

  // BUTTON
  const btn = document.getElementById("btn");
  if (btn) {
    btn.addEventListener("click", () => {
      alert("We will contact you soon!");
    });
  }

  const taglineText = "Tamasoma Jyotirgamaya";
  let index = 0;

  function typeTagline() {
    const el = document.getElementById("tagline");
    if (!el) return;

    if (index < taglineText.length) {
      el.innerHTML += taglineText.charAt(index);
      index++;
      setTimeout(typeTagline, 80);
    }
  }

  setTimeout(typeTagline, 1400); // delay after title

  // HAMBURGER MENU
  const toggle = document.getElementById("menu-toggle");
  const nav = document.getElementById("nav-links");

  if (toggle && nav) {
    toggle.addEventListener("click", () => {
      nav.classList.toggle("active");
    });
  }

  // SCROLL ANIMATION
  const elements = document.querySelectorAll(".fade-in");

  window.addEventListener("scroll", () => {
    elements.forEach(el => {
      const top = el.getBoundingClientRect().top;
      if (top < window.innerHeight - 50) {
        el.classList.add("show");
      }
    });
  });

  // TYPING EFFECT
  const text = ["Bright Future.", "Top Results.", "Success Guaranteed."];
  let i = 0;
  let j = 0;
  let current = "";
  let isDeleting = false;

  function type() {
    const typingEl = document.getElementById("typing");
    if (!typingEl) return;

    current = text[i];

    if (!isDeleting) {
      typingEl.innerHTML = current.substring(0, j++);
    } else {
      typingEl.innerHTML = current.substring(0, j--);
    }

    if (j === current.length + 1) {
      isDeleting = true;
      setTimeout(type, 1000);
      return;
    }

    if (j === 0) {
      isDeleting = false;
      i = (i + 1) % text.length;
    }

    setTimeout(type, isDeleting ? 40 : 80);
  }

  type();

});


// SPLASH SCREEN (keep separate)
window.addEventListener("load", () => {
  setTimeout(() => {
    const loader = document.getElementById("loader");

    // subtle zoom out
    loader.style.transform = "scale(1.05)";
    loader.style.opacity = "0";

    setTimeout(() => {
      loader.style.display = "none";
    }, 1200);

  }, 4200); // longer timing for full sequence
});







// ================= POPUP SYSTEM =================

window.addEventListener("load", () => {

  setTimeout(() => {
    const modal = document.querySelector(".modal");

    if (modal) {
      modal.classList.add("show");
    }

  }, 7500); // after splash

});


// CLOSE BUTTON + OUTSIDE CLICK
document.addEventListener("DOMContentLoaded", () => {

  const modal = document.querySelector(".modal");
  const closeBtn = document.querySelector(".close");

  if (closeBtn && modal) {
    closeBtn.addEventListener("click", (e) => {
      e.stopPropagation();
      modal.classList.remove("show");
    });
  }

  window.addEventListener("click", (e) => {
    if (e.target === modal) {
      modal.classList.remove("show");
    }
  });

});