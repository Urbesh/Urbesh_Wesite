const menu = document.querySelector(".menu");
const nav = document.querySelector("nav");
function toggleMenu(open) {
  menu.setAttribute("aria-expanded", String(open));
  nav.classList.toggle("open", open);
  if (open) nav.querySelector("a").focus();
}
menu.onclick = () => toggleMenu(!nav.classList.contains("open"));
document.addEventListener("click", (event) => {
  if (!menu.contains(event.target)) toggleMenu(false);
});
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && nav.classList.contains("open")) {
    toggleMenu(false);
    menu.focus();
  }
});

const sections = [...document.querySelectorAll("main section")];
function highlightSection() {
  const current = sections.filter((section) => section.getBoundingClientRect().top <= 120).pop();
  for (const link of nav.querySelectorAll("a")) {
    if (current && link.hash === "#" + current.id) link.setAttribute("aria-current", "location");
    else link.removeAttribute("aria-current");
  }
}
window.addEventListener("scroll", highlightSection, { passive: true });
highlightSection();

const dialog = document.querySelector("dialog");
for (const preview of document.querySelectorAll(".preview")) {
  const title = preview.querySelector("h3").textContent.trim();
  preview.setAttribute("aria-label", "Preview " + title);
  preview.addEventListener("click", (event) => {
    if (event.ctrlKey || event.metaKey || event.shiftKey || !dialog.showModal) return;
    event.preventDefault();
    dialog.querySelector("h3").textContent = title;
    dialog.querySelector("img").src = preview.href;
    dialog.querySelector("img").alt = preview.querySelector("img").alt;
    dialog.querySelector("p").textContent = preview.nextElementSibling.textContent;
    dialog.showModal();
  });
}
dialog.onclick = (event) => {
  if (event.target === dialog) dialog.close();
};
