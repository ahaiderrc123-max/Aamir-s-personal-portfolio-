const header = document.querySelector(".site-header");

if (header) {
  let lastScrollY = window.scrollY;

  window.addEventListener("scroll", () => {
    const currentScrollY = window.scrollY;
    header.classList.toggle("is-compact", currentScrollY > 24);
    lastScrollY = currentScrollY;
  }, { passive: true });
}
