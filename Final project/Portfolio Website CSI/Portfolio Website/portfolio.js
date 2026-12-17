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

const header = document.querySelector("header");
function updateBar() {
  header.classList.toggle("solid", scrollY > 20);
}
window.addEventListener("scroll", updateBar, { passive: true });
updateBar();

// Draw the two halves once. The portrait sits between the far and near arcs.
function paintArc(canvas, front) {
  canvas.width = 1800;
  canvas.height = 660;
  const ctx = canvas.getContext("2d");
  const metal = ctx.createLinearGradient(40, 0, 1760, 0);
  const reflections = [
    "#ffdf89",
    "#ff8238",
    "#ffbd70",
    "#fffbd8",
    "#ffa541",
    "#aa320b",
    "#fa8520",
    "#ffbc62",
    "#fff7b7",
    "#ff8833",
    "#ffcf8b",
    "#fffad2",
    "#ff7b30",
  ];
  reflections.forEach((c, i) => metal.addColorStop(i / (reflections.length - 1), c));
  const start = front ? 0 : Math.PI;
  function arc(offset, width, colour) {
    ctx.beginPath();
    ctx.ellipse(900, 330, 833 + offset, 244 + offset, 0, start, start + Math.PI);
    ctx.lineWidth = width;
    ctx.strokeStyle = colour;
    ctx.stroke();
  }
  arc(0, 67, "#ff9e53");
  arc(0, 60, metal);
  arc(-9, 29, "#7921089c");
  arc(-17, 9, "#5d130876");
  arc(-25, 4, "#ffdf94");
  arc(-4, 8, "#ff9d4099");
  arc(6, 3, "#ffea9c");
  arc(19, 9, "#fff1b39c");
  arc(27, 3, "#fff9e3");
  arc(32, 2, "#ffce84");
  for (const t of front ? [0.31, 0.76] : [0.19, 0.64]) {
    const a = start + t * Math.PI;
    const x = 900 + 850 * Math.cos(a),
      y = 330 + 261 * Math.sin(a);
    const glint = ctx.createRadialGradient(x, y, 0, x, y, 75);
    glint.addColorStop(0, "#fff");
    glint.addColorStop(0.23, "#fff9dae0");
    glint.addColorStop(1, "#ffaa3a00");
    ctx.fillStyle = glint;
    ctx.fillRect(x - 75, y - 75, 150, 150);
  }
}
paintArc(document.querySelector(".back"), false);
paintArc(document.querySelector(".front"), true);

const control = document.querySelector(".motion");
const reduced = matchMedia("(prefers-reduced-motion: reduce)");
function setPaused(paused) {
  document.body.classList.toggle("paused", paused);
  control.setAttribute("aria-label", paused ? "Play animation" : "Pause animation");
  control.querySelector("path").setAttribute("d", paused ? "M6 4L19 12 6 20Z" : "M8 5v14M16 5v14");
}
control.onclick = () => setPaused(!document.body.classList.contains("paused"));
reduced.onchange = () => setPaused(reduced.matches);
setPaused(reduced.matches);
