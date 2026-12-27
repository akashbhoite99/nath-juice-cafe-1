/* Header: frosted bar after a little scrolling, and the phone menu. */
(function () {
  const header = document.querySelector("[data-njc-header]");
  const toggle = document.querySelector("[data-njc-toggle]");
  const nav = document.getElementById("mobile-nav");
  if (!header || !toggle || !nav) return;

  let open = false;
  const update = () => {
    const solid = open || window.scrollY > 24;
    for (const c of ["bg-cream/90", "shadow-soft", "backdrop-blur-md"]) header.classList.toggle(c, solid);
    header.classList.toggle("bg-transparent", !solid);
  };
  const setOpen = (value) => {
    open = value;
    nav.hidden = !open;
    toggle.setAttribute("aria-expanded", String(open));
    toggle.setAttribute("aria-label", open ? "Close menu" : "Open menu");
    update();
  };

  toggle.addEventListener("click", () => setOpen(!open));
  nav.addEventListener("click", (e) => e.target.closest("a") && setOpen(false));
  window.addEventListener("keydown", (e) => e.key === "Escape" && open && setOpen(false));
  window.addEventListener("scroll", update, { passive: true });
  update();
})();

/* EnterOdd badge: plays its entrance once, when first seen; visible without scripts */
(function () {
  const credit = document.querySelector("[data-credit]");
  if (!credit) return;
  credit.classList.add("is-waiting");
  const seen = new IntersectionObserver((e) => {
    if (!e[0].isIntersecting) return;
    credit.classList.replace("is-waiting", "is-shown");
    seen.disconnect();
  }, { threshold: 0.4 });
  seen.observe(credit);
  credit.addEventListener("pointermove", (e) => {
    const r = credit.getBoundingClientRect();
    credit.style.setProperty("--mx", e.clientX - r.left + "px");
    credit.style.setProperty("--my", e.clientY - r.top + "px");
  });
})();
