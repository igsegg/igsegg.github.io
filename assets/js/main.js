// Menú móvil y submenús desplegables (JS puro)
(() => {
  const toggle = document.querySelector(".nav-toggle");
  const nav = document.getElementById("site-nav");
  const subs = document.querySelectorAll(".has-sub");

  const closeSubs = (except) =>
    subs.forEach((li) => {
      if (li !== except) {
        li.classList.remove("open");
        li.querySelector(".sub-toggle").setAttribute("aria-expanded", "false");
      }
    });

  toggle.addEventListener("click", () => {
    const open = nav.classList.toggle("open");
    toggle.setAttribute("aria-expanded", open);
  });

  subs.forEach((li) => {
    const btn = li.querySelector(".sub-toggle");
    btn.addEventListener("click", (e) => {
      e.stopPropagation();
      closeSubs(li);
      const open = li.classList.toggle("open");
      btn.setAttribute("aria-expanded", open);
    });
  });

  // Cerrar al hacer clic fuera, al elegir un enlace o con Escape
  document.addEventListener("click", () => closeSubs());
  nav.addEventListener("click", (e) => {
    if (e.target.closest("a")) {
      nav.classList.remove("open");
      toggle.setAttribute("aria-expanded", "false");
    }
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      closeSubs();
      nav.classList.remove("open");
      toggle.setAttribute("aria-expanded", "false");
    }
  });
})();
