// ======================================================
// Premium interactions: sticky nav active state,
// mobile menu, smooth section reveal, gentle parallax.
// ======================================================

(function () {
  // Mobile menu toggle
  const menuBtn = document.querySelector("[data-menu-btn]");
  const navLinks = document.querySelector("[data-nav-links]");
  if (menuBtn && navLinks) {
    menuBtn.addEventListener("click", () => {
      navLinks.classList.toggle("open");
      menuBtn.setAttribute("aria-expanded", navLinks.classList.contains("open") ? "true" : "false");
    });

    // Close menu on link click (mobile)
    navLinks.querySelectorAll("a").forEach(a => {
      a.addEventListener("click", () => navLinks.classList.remove("open"));
    });
  }

  // Active link highlighting based on current path
  const path = (location.pathname.split("/").pop() || "index.html").toLowerCase();
  document.querySelectorAll(".nav-links a").forEach(a => {
    const href = (a.getAttribute("href") || "").toLowerCase();
    if (href === path) a.classList.add("active");
    if (path === "" && href === "index.html") a.classList.add("active");
  });

  // Scroll reveal
  const items = document.querySelectorAll(".reveal");
  const io = new IntersectionObserver((entries) => {
    entries.forEach(e => {
      if (e.isIntersecting) e.target.classList.add("in");
    });
  }, { threshold: 0.12 });

  items.forEach(el => io.observe(el));

  // Gentle parallax on hero background (subtle, premium)
  const heroBg = document.querySelector(".hero-bg");
  if (heroBg) {
    let ticking = false;
    window.addEventListener("scroll", () => {
      if (!ticking) {
        window.requestAnimationFrame(() => {
          const y = window.scrollY || 0;
          heroBg.style.transform = `translate3d(0, ${Math.min(0, -y * 0.03)}px, 0)`;
          ticking = false;
        });
        ticking = true;
      }
    });
  }

  // Contact form AJAX (Formspree) – only if present
  const form = document.querySelector("[data-form]");
  const statusEl = document.querySelector("[data-status]");
  if (form && statusEl) {
    form.addEventListener("submit", async (e) => {
      e.preventDefault();
      statusEl.textContent = "Sending…";

      try {
        const res = await fetch(form.action, {
          method: "POST",
          body: new FormData(form),
          headers: { "Accept": "application/json" }
        });

        if (res.ok) {
          form.reset();
          statusEl.textContent = "✅ Submitted. We’ll respond shortly.";
        } else {
          statusEl.textContent = "❌ Submission failed. Please try again.";
        }
      } catch (err) {
        statusEl.textContent = "❌ Network error. Please try again.";
      }
    });
  }
})();