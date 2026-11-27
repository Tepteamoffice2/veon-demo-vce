// Small UI behaviour: menu panel below 1200px and the FutureLink note on tap / Enter / Space.
// The page works without this script: anchors are also in the footer, FutureLink notes show on hover and keyboard focus.

const menuBtn = document.querySelector<HTMLButtonElement>(".site-header__menu");
const nav = document.getElementById("site-nav");

function setMenu(open: boolean): void {
  if (!menuBtn || !nav) return;
  menuBtn.setAttribute("aria-expanded", String(open));
  menuBtn.setAttribute("aria-label", open ? "Закрити меню" : "Меню");
  nav.classList.toggle("is-open", open);
}

menuBtn?.addEventListener("click", () => setMenu(menuBtn.getAttribute("aria-expanded") !== "true"));
nav?.addEventListener("click", (e) => {
  if ((e.target as HTMLElement).closest("a")) setMenu(false);
});
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape" && menuBtn?.getAttribute("aria-expanded") === "true") {
    setMenu(false);
    menuBtn.focus();
  }
});
window.matchMedia("(min-width: 1200px)").addEventListener("change", (e) => {
  if (e.matches) setMenu(false);
});

// FutureLink: show the note for a moment on tap or keyboard activation.
const timers = new WeakMap<HTMLElement, number>();
function showNote(el: HTMLElement): void {
  document.querySelectorAll<HTMLElement>(".future-link.is-open").forEach((o) => o !== el && o.classList.remove("is-open"));
  el.classList.add("is-open");
  window.clearTimeout(timers.get(el));
  timers.set(el, window.setTimeout(() => el.classList.remove("is-open"), 2600));
}
document.addEventListener("click", (e) => {
  const fl = e.target instanceof Element ? e.target.closest<HTMLElement>(".future-link") : null;
  if (fl) showNote(fl);
});
document.addEventListener("keydown", (e) => {
  const fl = e.target instanceof Element ? e.target.closest<HTMLElement>(".future-link") : null;
  if (fl && (e.key === "Enter" || e.key === " ")) {
    e.preventDefault();
    showNote(fl);
  }
});
