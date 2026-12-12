(() => {
  const header = document.querySelector("[data-header]");
  const hero = document.querySelector("[data-hero]");

  if (header) {
    // Solid background as soon as content starts sliding under the header.
    const updateSolid = () => header.classList.toggle("is-solid", window.scrollY > 4);
    updateSolid();
    window.addEventListener("scroll", updateSolid, { passive: true });
  }

  if (header && hero && "IntersectionObserver" in window) {
    // Header brand appears once the hero logo is out of view.
    new IntersectionObserver(
      ([entry]) => header.classList.toggle("is-scrolled", !entry.isIntersecting),
      { rootMargin: "-64px 0px 0px 0px", threshold: 0 }
    ).observe(hero.querySelector(".hero__logo") || hero);
  }

  const links = [...document.querySelectorAll(".site-nav a[href^='#']")];
  const sections = links
    .map((link) => document.querySelector(link.getAttribute("href")))
    .filter(Boolean);

  if (sections.length && "IntersectionObserver" in window) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          links.forEach((link) => {
            if (link.getAttribute("href") === `#${entry.target.id}`) link.setAttribute("aria-current", "true");
            else link.removeAttribute("aria-current");
          });
        });
      },
      { rootMargin: "-45% 0px -50% 0px" }
    );
    sections.forEach((section) => observer.observe(section));
  }

  const year = document.querySelector("[data-year]");
  if (year) year.textContent = new Date().getFullYear();
})();
