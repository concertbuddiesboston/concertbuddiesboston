// A little play: the pointer becomes a conductor's baton, and each click sends up a music note.
// Set FUN_POINTER to false to turn it all off. Notes are skipped for people who ask for less motion.
const FUN_POINTER = true;
const NOTES = ["♪", "♫", "♩", "♬"];

if (FUN_POINTER) {
  // The baton: a thin white stick with a dark cork handle, tip at the top left (the click point).
  const baton = `<svg xmlns='http://www.w3.org/2000/svg' width='32' height='32' viewBox='0 0 32 32'>
    <line x1='2' y1='2' x2='22' y2='22' stroke='#222' stroke-width='3.2' stroke-linecap='round'/>
    <line x1='2' y1='2' x2='22' y2='22' stroke='#fffdf6' stroke-width='1.6' stroke-linecap='round'/>
    <ellipse cx='25' cy='25' rx='4.2' ry='5.6' transform='rotate(-45 25 25)' fill='#7a4a24' stroke='#222' stroke-width='1'/></svg>`;
  const url = `url("data:image/svg+xml,${encodeURIComponent(baton)}") 2 2`;
  const style = document.createElement("style");
  style.textContent = `
    html, button, a, summary, select, label, .pin, .hood, [role=button] { cursor: ${url}, pointer; }
    input[type=search], input[type=text] { cursor: text; }
    .note-pop { position: fixed; z-index: 50; pointer-events: none; font-size: 1.3rem; color: var(--red);
      animation: note-up .8s ease-out forwards; }
    .note-pop:nth-child(even) { color: var(--brass); }
    @keyframes note-up { from { opacity: 1; transform: translate(-50%, -50%) scale(.8); }
      to { opacity: 0; transform: translate(-30%, -260%) rotate(18deg) scale(1.15); } }`;
  document.head.append(style);

  addEventListener("pointerdown", ev => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches || ev.button !== 0) return;
    const n = document.createElement("span");
    n.className = "note-pop";
    n.textContent = NOTES[Math.floor(Math.random() * NOTES.length)];
    n.setAttribute("aria-hidden", "true");
    Object.assign(n.style, { left: ev.clientX + "px", top: ev.clientY + "px" });
    document.body.append(n);
    n.addEventListener("animationend", () => n.remove());
  });
}
// Count clicks on links to other sites (ticket and event pages)
document.addEventListener("click", e => {
  const a = e.target.closest("a[href^='http']");
  if (a && window.goatcounter && goatcounter.count)
    goatcounter.count({
      path: "out: " + a.hostname + a.pathname,
      title: a.textContent.trim().slice(0, 80),
      event: true
    });
});
