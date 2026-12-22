"use strict";
/* Modo libro: cada hoja es un doble página y gira sobre el lomo. Usa book, L y still de app.js. */
(() => {
  const pages = [...book.querySelectorAll(".page")];
  const params = new URLSearchParams(location.search);
  const desktopOnPhone = document.documentElement.classList.contains("desk");
  const upright = matchMedia("screen and (max-width: 700px) and (orientation: portrait)");
  /* Teléfono de lado: revista. Teléfono en vertical: columna, salvo que se elija la de escritorio. */
  const wanted = () => desktopOnPhone || (!upright.matches && !params.has("scroll") && (IS_PHONE || localStorage.getItem("nova:view") !== "scroll"));
  let on = wanted();
  let index = 0;
  let turning = false;

  const nav = document.createElement("nav");
  nav.className = "pager";
  nav.setAttribute("aria-label", L("Book navigation", "Navegación del libro"));
  nav.innerHTML = `<button type="button" data-go="-1" aria-label="${L("Previous page", "Página anterior")}">‹</button>
    <select aria-label="${L("Go to section", "Ir a la sección")}"></select>
    <output></output>
    <button type="button" data-go="1" aria-label="${L("Next page", "Página siguiente")}">›</button>`;
  document.body.append(nav);
  const select = nav.querySelector("select");
  const output = nav.querySelector("output");

  const sections = [
    [0, L("Cover", "Portada")],
    [1, L("At a glance", "Resumen en 30 segundos")],
    [2, L("About me", "Sobre mí")],
    [3, L("Contents", "Contenido")],
    [4, L("Experience", "Experiencia")],
    ...DATA.projects.map((p, i) => [pages.findIndex(el => el.id === p.id), `${i + 1}. ${p.title}`]),
    [pages.length - (PUBLIC ? 2 : 3), L("How I work", "Cómo trabajo")],
    ...(PUBLIC ? [] : [[pages.length - 2, L("New project", "Nuevo proyecto")]]),
    [pages.length - 1, L("Contact", "Contacto")],
  ];
  sections.forEach(([at, label]) => select.add(new Option(label, at)));

  const eager = i => pages[i]?.querySelectorAll("img").forEach(img => { img.loading = "eager"; });

  /* Lanza la entrada de la hoja que acaba de quedar abierta. */
  function play() { pages[index].classList.add("play"); }

  function update() {
    pages.forEach((page, i) => {
      page.classList.toggle("current", i === index);
      if (i !== index) page.classList.remove("play", "revealed");
    });
    pages[index].classList.add("in");
    [index - 1, index, index + 1].forEach(eager);
    select.value = [...sections].reverse().find(([at]) => at <= index)[0];
    output.textContent = `${index + 1} / ${pages.length}`;
    nav.querySelector('[data-go="-1"]').disabled = index === 0;
    nav.querySelector('[data-go="1"]').disabled = index === pages.length - 1;
    progress.style.transform = `scaleX(${index / (pages.length - 1)})`;
  }

  /* Copia visual de media hoja, sin identificadores ni controles. */
  function half(page, side) {
    const box = document.createElement("div");
    box.className = `half half-${side}`;
    const copy = document.createElement("div");
    copy.className = page.classList.contains("revealed") ? "page in revealed" : "page in";
    const sheet = page.querySelector(".sheet").cloneNode(true);
    /* El video se copia como el fotograma que se está viendo, para que no salte al girar. */
    const videos = page.querySelectorAll(".sheet video");
    sheet.querySelectorAll("video").forEach((v, i) => {
      const live = videos[i];
      if (!live.videoWidth) return v.remove();
      const shot = document.createElement("canvas");
      shot.width = live.videoWidth;
      shot.height = live.videoHeight;
      shot.getContext("2d").drawImage(live, 0, 0);
      shot.className = "shot";
      v.replaceWith(shot);
    });
    sheet.querySelectorAll(".tools").forEach(el => el.remove());
    sheet.querySelectorAll("*").forEach(el => ["data-id", "data-t", "data-thumb", "data-mirror", "contenteditable", "tabindex", "href", "id"].forEach(a => el.removeAttribute(a)));
    sheet.querySelectorAll("img").forEach(img => { img.loading = "eager"; });
    copy.append(sheet);
    box.append(copy);
    return box;
  }

  /* Con el bloque escondido el video se ve entero, desde el principio. */
  function reveal(page, open) {
    page.classList.toggle("revealed", open);
    const video = page.querySelector(".sheet video");
    if (!video) return;
    let bar = page.querySelector(".film");
    if (!bar) {
      bar = document.createElement("div");
      bar.className = "film";
      bar.innerHTML = "<i></i>";
      video.addEventListener("timeupdate", () => { bar.firstChild.style.scale = `${video.currentTime / video.duration || 0} 1`; });
      page.querySelector(".sheet").append(bar);
    }
    video.loop = !open;
    if (open) video.currentTime = 0;
    video.play().catch(() => {});
  }

  /* Paso a paso: en la portada de un proyecto, primero se esconde el bloque azul. */
  function step(dir) {
    const page = pages[index];
    if (!turning && page.querySelector(".open-col") && (dir > 0) !== page.classList.contains("revealed")) {
      reveal(page, dir > 0);
      return;
    }
    go(index + dir);
  }

  function go(to) {
    to = Math.min(pages.length - 1, Math.max(0, to));
    if (turning || to === index) return;
    const from = pages[index];
    const next = pages[to];
    const forward = to > index;
    index = to;
    if (still.matches) { update(); return play(); }

    turning = true;
    eager(to);
    next.classList.add("in");
    const stage = document.createElement("div");
    stage.className = "flip";
    stage.inert = true;
    /* La mitad que no se mueve conserva la hoja anterior hasta que la hoja cae encima. */
    const fixed = half(from, forward ? "left" : "right");
    const leaf = document.createElement("div");
    leaf.className = `leaf ${forward ? "forward" : "back"}`;
    const front = half(from, forward ? "right" : "left");
    const rear = half(next, forward ? "left" : "right");
    front.classList.add("face");
    rear.classList.add("face", "rear");
    leaf.append(front, rear);
    stage.append(fixed, leaf);
    update();
    next.append(stage);

    const turn = leaf.animate(
      [{ transform: "rotateY(0deg)" }, { transform: `rotateY(${forward ? -180 : 180}deg)` }],
      { duration: 850, easing: "cubic-bezier(.45,.05,.25,1)", fill: "forwards" });
    let finished = false;
    const done = () => { if (finished) return; finished = true; stage.remove(); turning = false; play(); };
    turn.finished.then(done, done);
    setTimeout(done, 1100); // respaldo: en segundo plano la animación puede quedar detenida
  }

  function setView(value) {
    on = value;
    document.body.classList.toggle("book", on);
    toggle.textContent = on ? L("Scroll view", "Ver en lista") : L("Book view", "Ver como libro");
    if (on) update();
  }
  const toggle = document.createElement("button");
  toggle.type = "button";
  toggle.className = "ghost";
  document.querySelector(".bar #lang").before(toggle);
  toggle.addEventListener("click", () => {
    setView(!on);
    localStorage.setItem("nova:view", on ? "book" : "scroll");
  });

  /* En un teléfono, el botón cambia entre la versión celular y la de escritorio. */
  const desk = document.documentElement.classList.contains("desk");
  if (IS_PHONE || PHONE_VIEW || desk) {
    const swap = document.createElement("button");
    swap.type = "button";
    swap.className = "device";
    swap.textContent = desk ? L("Phone version", "Versión celular") : L("Desktop version", "Versión escritorio");
    swap.addEventListener("click", () => {
      localStorage.setItem("nova:desktop", desk ? "0" : "1");
      localStorage.setItem("nova:view", "book");
      location.reload();
    });
    toggle.before(swap);
    toggle.hidden = true;
    const orient = () => { swap.hidden = !desk && !upright.matches; };
    orient();
    upright.addEventListener("change", orient);
  }
  upright.addEventListener("change", () => {
    if (params.has("scroll")) return;
    setView(wanted());
    if (on) play();
    else { pages.forEach(page => page.classList.add("in")); const at = index; setTimeout(() => pages[at].scrollIntoView({ behavior: "instant" }), 120); }
    setTimeout(() => { fitText(); resumeVideos(); }, 300); // la letra se recalcula para el nuevo formato
  });

  /* En la columna del celular se recuerda la hoja a la vista, para abrirla al girar. */
  addEventListener("scroll", () => {
    if (on || !upright.matches) return;
    const seen = pages.findIndex(page => page.getBoundingClientRect().bottom > innerHeight / 2);
    if (seen >= 0) index = seen;
  }, { passive: true });

  nav.addEventListener("click", e => { if (e.target.dataset.go) step(Number(e.target.dataset.go)); });
  select.addEventListener("change", () => go(Number(select.value)));
  book.addEventListener("click", e => {
    const jump = e.target.closest("[data-jump]");
    if (!jump) return;
    const to = index + Number(jump.dataset.jump);
    if (on) go(to);
    else pages[pages.indexOf(jump.closest(".page")) + Number(jump.dataset.jump)].scrollIntoView({ block: "center" });
  });
  book.addEventListener("click", e => {
    const link = on && e.target.closest('a[href^="#"]');
    if (!link) return;
    e.preventDefault();
    go(pages.findIndex(el => el.id === link.getAttribute("href").slice(1)));
  });
  addEventListener("keydown", e => {
    if (!on || e.target.closest?.("[contenteditable], select, input, dialog")) return;
    if (e.key === "ArrowRight" || e.key === "PageDown") step(1);
    else if (e.key === "ArrowLeft" || e.key === "PageUp") step(-1);
    else return;
    e.preventDefault();
  });
  let start = null;
  book.addEventListener("touchstart", e => { start = e.touches[0]; }, { passive: true });
  book.addEventListener("touchend", e => {
    const end = e.changedTouches[0];
    const d = end.clientX - start.clientX;
    if (on && Math.abs(d) > 50) step(d < 0 ? 1 : -1);
  }, { passive: true });
  addEventListener("scroll", () => { if (on) progress.style.transform = `scaleX(${index / (pages.length - 1)})`; }, { passive: true });
  addEventListener("beforeprint", () => book.querySelectorAll("img").forEach(img => { img.loading = "eager"; }));

  /* La rueda o el trackpad pasan la hoja cuando no queda nada que desplazar. */
  let wheel = 0;
  let quietUntil = 0;
  addEventListener("wheel", e => {
    if (!on || e.ctrlKey || e.target.closest?.("dialog, select")) return;
    const room = e.deltaY > 0 ? document.documentElement.scrollHeight - innerHeight - scrollY : scrollY;
    if (room > 4) return;
    e.preventDefault();
    const now = performance.now();
    if (now < quietUntil) { quietUntil = Math.max(quietUntil, now + 160); return; } // inercia del trackpad
    wheel += e.deltaY || e.deltaX;
    if (Math.abs(wheel) < 40) return;
    step(Math.sign(wheel));
    wheel = 0;
    quietUntil = now + 900;
  }, { passive: false });

  setView(on);
  setTimeout(play, 100);
})();

/* En el teléfono, idioma y versión escritorio quedan fuera de la barra, arriba de la portada. */
if (IS_PHONE) {
  const more = document.createElement("div");
  more.className = "more";
  more.append(...[document.querySelector(".bar .device"), document.getElementById("lang")].filter(Boolean));
  book.before(more);
}
