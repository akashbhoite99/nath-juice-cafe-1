/* Header: frosted bar below the hero, the highlighted menu link, and the phone menu. */
(function () {
  const header = document.querySelector("[data-njc-header]");
  const toggle = document.querySelector("[data-njc-toggle]");
  const nav = document.getElementById("mobile-nav");
  if (!header || !toggle || !nav) return;

  const hero = document.querySelector('[data-hero="track"]');

  /* the link whose section is on screen gets aria-current (styled in header.php) */
  const spots = [];
  for (const link of document.querySelectorAll("[data-njc-nav] > ul > li > a")) {
    const section = hero && document.getElementById(link.hash.slice(1));
    if (section) spots.push({ link, section });
  }
  const mark = () => {
    const line = window.innerHeight * 0.4;
    const atEnd = window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 4;
    let current = spots[0]?.section;
    for (const { section } of spots) if (atEnd || section.getBoundingClientRect().top <= line) current = section;
    for (const { link, section } of spots) section === current ? link.setAttribute("aria-current", "true") : link.removeAttribute("aria-current");
  };

  let open = false;
  const update = () => {
    const solid = hero ? hero.getBoundingClientRect().bottom < 90 : window.scrollY > 24;
    for (const c of ["bg-cream/90", "shadow-soft", "backdrop-blur-md"]) header.classList.toggle(c, solid);
    header.classList.toggle("bg-transparent", !solid);
    mark();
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
  // the drop-down closes after a choice
  header.addEventListener("click", (e) => e.target.closest("a")?.blur());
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

/* Franchise form: the answers become a WhatsApp message; the visitor presses send there */
(function () {
  const form = document.querySelector("[data-njc-enquiry]");
  if (!form) return;
  const fields = [...form.querySelectorAll("[data-label]")];
  const check = (f) => {
    const value = f.value.trim();
    const digits = value.replace(/\D/g, "").length;
    let problem = "";
    if (f.required && !value) problem = "Please fill in this field.";
    else if (f.type === "tel" && (/[^\d\s+()-]/.test(value) || digits < 10 || digits > 15)) problem = "Please enter a phone number with at least 10 digits.";
    f.setCustomValidity(problem);
  };
  fields.forEach((f) => {
    check(f);
    f.addEventListener("input", () => check(f));
  });
  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const lines = fields.filter((f) => f.value.trim()).map((f) => `${f.dataset.label}: ${f.value.trim()}`);
    const url = `${form.action}?text=${encodeURIComponent([`*${form.elements.text.value}*`, ...lines].join("\n"))}`;
    form.querySelector("[data-njc-again]").href = url;
    form.querySelector("[data-njc-sent]").hidden = false;
    window.open(url, "_blank", "noopener");
  });
  // the floating order button would cover the form's own send button on phones
  const float = document.querySelector("[data-njc-float]");
  if (float) new IntersectionObserver((e) => float.classList.toggle("invisible", e.at(-1).isIntersecting)).observe(form);
})();
