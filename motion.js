"use strict";
/* Microgestos y movimiento. Usa book y still de app.js. */
(() => {
  /* Los textos aparecen completos: sin letras ni palabras que se escriben. */

  book.querySelectorAll(".tags, .inside, .meta, .facts").forEach(group => {
    [...group.children].forEach((el, i) => el.style.setProperty("--n", i));
  });

  /* La foto se inclina hacia el cursor y la portada lo sigue con una luz. */
  let tilted = null;
  const release = () => {
    tilted?.style.removeProperty("transform");
    tilted = null;
  };
  book.addEventListener("pointermove", e => {
    if (still.matches || e.pointerType !== "mouse") return;
    const hero = e.target.closest(".hero");
    if (hero) {
      const r = hero.getBoundingClientRect();
      hero.style.setProperty("--mx", `${e.clientX - r.left}px`);
      hero.style.setProperty("--my", `${e.clientY - r.top}px`);
    }
    const slot = e.target.closest(".slot.full");
    if (slot !== tilted) release();
    if (!slot || slot.offsetWidth > slot.closest(".sheet").offsetWidth * .8) return;
    const r = slot.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width - .5;
    const y = (e.clientY - r.top) / r.height - .5;
    slot.style.transform = `perspective(900px) rotateX(${-y * 3}deg) rotateY(${x * 3}deg) scale(1.01)`;
    tilted = slot;
  });
  book.addEventListener("pointerleave", release);
})();
