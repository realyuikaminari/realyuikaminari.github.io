(() => {
  const nav = document.querySelector(".nav-links");
  const toggle = document.querySelector(".nav-toggle");
  const year = document.querySelector("#year");

  if (year) year.textContent = String(new Date().getFullYear());

  const setNav = (open) => {
    if (!nav || !toggle) return;
    nav.classList.toggle("is-open", open);
    toggle.setAttribute("aria-expanded", open ? "true" : "false");
    document.body.classList.toggle("nav-open", open);
  };

  toggle?.addEventListener("click", () => {
    setNav(!nav.classList.contains("is-open"));
  });

  nav?.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => setNav(false));
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") setNav(false);
  });

  // Elevate the header once you leave the hero.
  const header = document.querySelector(".site-header");
  if (header && "IntersectionObserver" in window) {
    const sentinel = document.querySelector(".hero");
    if (sentinel) {
      const io = new IntersectionObserver(
        ([entry]) => header.classList.toggle("is-stuck", !entry.isIntersecting),
        { threshold: 0.08 }
      );
      io.observe(sentinel);
    }
  } else {
    header?.classList.add("is-stuck");
  }

})();
