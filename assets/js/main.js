const navToggle = document.querySelector("[data-menu-toggle]");
const navLinks = document.querySelector("[data-nav-links]");
const directionToggle = document.querySelector("[data-direction-toggle]");
const printButton = document.querySelector("[data-print-button]");

if (navToggle && navLinks) {
  navToggle.addEventListener("click", () => {
    const isOpen = navLinks.classList.toggle("is-open");
    navToggle.setAttribute("aria-expanded", String(isOpen));
  });

  navLinks.addEventListener("click", (event) => {
    if (event.target instanceof HTMLAnchorElement) {
      navLinks.classList.remove("is-open");
      navToggle.setAttribute("aria-expanded", "false");
    }
  });
}

if (directionToggle) {
  directionToggle.addEventListener("click", () => {
    const nextDirection = document.documentElement.dir === "rtl" ? "ltr" : "rtl";
    document.documentElement.dir = nextDirection;
    directionToggle.setAttribute("aria-label", nextDirection === "rtl" ? "Switch to LTR" : "Switch to RTL");
  });
}

if (printButton) {
  printButton.addEventListener("click", () => window.print());
}

document.querySelectorAll("[data-year]").forEach((node) => {
  node.textContent = String(new Date().getFullYear());
});
