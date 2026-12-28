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
    <button type="button" data-go="1" aria-label="${L("Next page", "Página siguiente")}">›</button>
    <button type="button" class="toc" aria-label="${L("Menu", "Menú")}"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 7h16M4 12h16M4 17h16"/></svg></button>
    <button type="button" class="fs" aria-label="${L("Full screen", "Pantalla completa")}"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 9V4h5M15 4h5v5M20 15v5h-5M9 20H4v-5"/></svg></button>`;
  document.body.append(nav);
  const select = nav.querySelector("select");
  const output = nav.querySelector("output");

  const short = [
    [0, L("Cover", "Portada")], [2, L("Bus terminal, Otavalo", "Terminal de Otavalo")], [8, "Casa Imbaya"], [11, "Residencia Zamdel"], [13, L("Contact", "Contacto")],
  ];
  const sections = params.has("short") ? short : [
    [0, L("Cover", "Portada")],
    [1, L("At a glance", "Resumen en 30 segundos")],
    [2, L("About me", "Sobre mí")],
    [3, L("Contents", "Contenido")],
    [4, L("Experience", "Experiencia")],
    ...DATA.projects.map((p, i) => [pages.findIndex(el => el.id === p.id), `${i + 1}. ${p.title}`]),
    [pages.length - 2, L("How I work", "Cómo trabajo")],
    [pages.length - 1, L("Contact", "Contacto")],
  ];
  sections.forEach(([at, label]) => select.add(new Option(label, at)));

  const eager = i => pages[i]?.querySelectorAll("img").forEach(img => { img.loading = "eager"; });

  /* Lanza la entrada de la hoja que acaba de quedar abierta. */
  function play() { pages[index].classList.add("play"); }

  function update() {
    pages.forEach((page, i) => {
      page.classList.toggle("current", i === index);
      if (i !== index) page.classList.remove("play", "revealed", "instant");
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

  let finishTurn = null; // cierra de golpe el giro en curso

  /* Arma la hoja que gira hacia `to` y devuelve cómo moverla y cómo soltarla. */
  function leafTo(to) {
    const back = index;
    const from = pages[back];
    const next = pages[to];
    const forward = to > back;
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
    index = to;
    update();
    next.append(stage);

    const angle = p => `rotateY(${(forward ? -180 : 180) * p}deg)`;
    let at = 0;
    function settle(commit, duration = 620) {
      const turn = leaf.animate([{ transform: angle(at) }, { transform: angle(commit ? 1 : 0) }],
        { duration, easing: at ? "cubic-bezier(.22,.8,.3,1)" : "cubic-bezier(.45,.05,.25,1)", fill: "forwards" });
      let finished = false;
      const done = () => {
        if (finished) return;
        finished = true;
        finishTurn = null;
        stage.remove();
        turning = false;
        if (!commit) { index = back; from.classList.add("instant"); update(); }
        play();
      };
      finishTurn = done;
      turn.finished.then(done, done);
      setTimeout(done, duration + 250); // respaldo: en segundo plano la animación puede quedar detenida
    }
    return { drag(p) { at = p; leaf.style.transform = angle(p); }, settle };
  }

  function go(to) {
    to = Math.min(pages.length - 1, Math.max(0, to));
    finishTurn?.();
    if (turning || to === index) return;
    if (still.matches) { index = to; update(); return play(); }
    leafTo(to).settle(true);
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

  nav.addEventListener("click", e => {
    const button = e.target.closest("button");
    if (button?.dataset.go) step(Number(button.dataset.go));
    else if (button?.classList.contains("toc")) openMenu();
    else if (button?.classList.contains("fs")) fullscreen();
  });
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
  /* La hoja sigue al dedo; al soltar decide según la distancia y el impulso. */
  let swipe = null;
  book.addEventListener("pointerdown", e => {
    if (!on || e.pointerType === "mouse" || !e.isPrimary || (window.visualViewport?.scale || 1) > 1.05) return;
    swipe = { id: e.pointerId, x: e.clientX, y: e.clientY, last: e.clientX, when: e.timeStamp, speed: 0, p: 0 };
  });
  book.addEventListener("pointermove", e => {
    if (!swipe || e.pointerId !== swipe.id) return;
    const dx = e.clientX - swipe.x;
    if (!swipe.dir) {
      if (Math.abs(dx) < 10 || Math.abs(dx) < Math.abs(e.clientY - swipe.y)) return;
      finishTurn?.();
      swipe.dir = dx < 0 ? 1 : -1;
      swipe.x = e.clientX;
      const page = pages[index];
      const panel = page.querySelector(".open-col") && (swipe.dir > 0) !== page.classList.contains("revealed");
      if (!panel && !still.matches && pages[index + swipe.dir]) swipe.leaf = leafTo(index + swipe.dir);
      try { book.setPointerCapture(e.pointerId); } catch {}
    }
    swipe.speed = (e.clientX - swipe.last) / Math.max(1, e.timeStamp - swipe.when);
    swipe.last = e.clientX;
    swipe.when = e.timeStamp;
    swipe.p = Math.min(1, Math.max(0, -swipe.dir * (e.clientX - swipe.x) / (book.clientWidth * .8)));
    swipe.leaf?.drag(swipe.p);
  });
  function release(e) {
    if (!swipe || e.pointerId !== swipe.id) return;
    const { dir, leaf, p, speed, when, x, last } = swipe;
    swipe = null;
    if (!dir) return;
    const flick = e.timeStamp - when < 90 ? -dir * speed : 0; // px/ms en el sentido del giro
    const commit = e.type === "pointerup" && (flick > .35 || (flick > -.35 && p > .35));
    if (leaf) leaf.settle(commit, Math.max(180, 520 * (commit ? 1 - p : p)));
    else if (e.type === "pointerup" && -dir * (last - x) > 30) step(dir);
  }
  book.addEventListener("pointerup", release);
  book.addEventListener("pointercancel", release);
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

  /* Pantalla completa. El iPhone no la permite en páginas: ahí se explica cómo lograrla. */
  const root = document.documentElement;
  const enter = root.requestFullscreen || root.webkitRequestFullscreen;
  const filled = () => document.fullscreenElement || document.webkitFullscreenElement;
  const installed = navigator.standalone || matchMedia("(display-mode: standalone), (display-mode: fullscreen)").matches;
  const sideways = matchMedia("(orientation: landscape) and (max-height: 500px) and (pointer: coarse)");
  const tip = document.createElement("p");
  tip.className = "tip";
  tip.setAttribute("role", "status");
  document.body.append(tip);
  let tipTimer;
  function say(text) {
    tip.textContent = text;
    tip.classList.add("show");
    clearTimeout(tipTimer);
    tipTimer = setTimeout(() => tip.classList.remove("show"), 4500);
  }
  async function fullscreen() {
    if (filled()) return (document.exitFullscreen || document.webkitExitFullscreen).call(document);
    if (!enter) return say(L("On iPhone: turn it sideways. To hide Safari too, tap Share, then “Add to Home Screen”.", "En iPhone: gíralo. Para quitar también Safari, toca Compartir y «Añadir a pantalla de inicio»."));
    try {
      await enter.call(root, { navigationUI: "hide" });
      if (IS_PHONE) await screen.orientation?.lock?.("landscape");
    } catch {} // tabletas y computadoras no permiten fijar la orientación
  }
  const immerse = () => {
    root.classList.toggle("immersive", on && !!(filled() || sideways.matches));
    nav.querySelector(".fs").hidden = !!installed;
    setTimeout(fitText, 250);
  };
  ["fullscreenchange", "webkitfullscreenchange"].forEach(type => document.addEventListener(type, immerse));
  sideways.addEventListener("change", immerse);
  upright.addEventListener("change", immerse);
  toggle.addEventListener("click", immerse);
  addEventListener("keydown", e => {
    if (e.key.toLowerCase() === "f" && !e.ctrlKey && !e.metaKey && !e.altKey && !e.target.closest?.("[contenteditable], select, input, dialog")) fullscreen();
  });
  if (IS_PHONE && !installed) {
    const wide = document.createElement("button");
    wide.type = "button";
    wide.className = "wide";
    wide.textContent = L("Full screen", "Pantalla completa");
    wide.addEventListener("click", fullscreen);
    toggle.before(wide);
  }

  /* Menú NOVA STUDIO: escondido hasta que se pide; salta a cualquier sección, proyecto u hoja. */
  const menu = document.createElement("dialog");
  menu.className = "menu";
  menu.setAttribute("aria-label", "NOVA STUDIO");
  document.body.append(menu);

  /* Hoja que se está mirando, también en la columna del celular. */
  const here = () => {
    if (on) return index;
    const at = pages.findIndex(page => page.getBoundingClientRect().bottom > innerHeight / 2);
    return Math.max(0, at);
  };
  function jump(to) {
    menu.close();
    if (on) return go(to);
    index = to;
    const show = () => pages[to].scrollIntoView({ behavior: "instant" });
    show();
    setTimeout(show, 180); // las hojas aún sin dibujar cambian de alto al llegar
  }
  function el(tag, cls, text) {
    const node = document.createElement(tag);
    if (cls) node.className = cls;
    if (text) node.textContent = text;
    return node;
  }
  function link(to, text, cls, now) {
    const button = el("button", cls, text);
    button.type = "button";
    if (now) button.setAttribute("aria-current", "page");
    button.addEventListener("click", () => jump(to));
    return button;
  }
  function openMenu() {
    finishTurn?.();
    const at = here();
    const starts = sections.map(([i]) => i).sort((a, b) => a - b);
    const end = i => starts.find(s => s > i) ?? pages.length;
    const current = [...starts].reverse().find(i => i <= at);
    const projects = DATA.projects.map(p => pages.findIndex(page => page.id === p.id));
    const chips = list => {
      const row = el("div", "menu-row");
      list.forEach(([i, label]) => row.append(link(i, label, "chip", i === current)));
      return row;
    };
    const head = el("header");
    const close = el("button", "menu-close", "×");
    close.type = "button";
    close.setAttribute("aria-label", L("Close", "Cerrar"));
    close.addEventListener("click", () => menu.close());
    head.append(el("strong", "", "NOVA STUDIO"), close);
    const body = el("div", "menu-body");
    body.append(chips(sections.filter(([i]) => i < projects[0])), el("h2", "", L("Projects", "Proyectos")));
    DATA.projects.forEach((p, n) => {
      const first = projects[n];
      const item = el("div", "menu-project");
      const top = link(first, "", "menu-title", at === first);
      const img = el("img");
      img.alt = "";
      img.loading = "lazy";
      img.src = pages[first].querySelector("img")?.src || "";
      top.append(img, el("span", "", p.title));
      const more = el("button", "menu-more", "⌄");
      more.type = "button";
      more.setAttribute("aria-label", `${L("Pages of", "Hojas de")} ${p.title}`);
      const list = el("div", "menu-pages");
      for (let i = first; i < end(first); i++) {
        const title = pages[i].querySelector(".sheet h2")?.textContent.replace(/\s+/g, " ").trim();
        list.append(link(i, i === first ? L("Overview", "Presentación") : title || `${L("Page", "Hoja")} ${i + 1}`, "", i === at));
      }
      const open = value => { list.hidden = !value; more.setAttribute("aria-expanded", value); };
      open(current === first);
      more.addEventListener("click", () => open(list.hidden));
      item.append(top, more, list);
      body.append(item);
    });
    body.append(el("h2", "", L("More", "Más")), chips(sections.filter(([i]) => i > projects.at(-1))));
    const files = el("div", "menu-row");
    [["media/CV-Jose-Miguel-Reina.pdf", L("ATS Resume", "CV ATS")], ["media/CV-Jose-Miguel-Reina-Visual.pdf", L("Visual Resume", "CV visual")], ["pdf/Jose-Miguel-Reina-Portfolio-Short.pdf", L("Recruiter PDF", "PDF para reclutador")]].forEach(([href, text]) => {
      const a = el("a", "chip", text);
      a.href = href;
      a.target = "_blank";
      a.rel = "noopener";
      files.append(a);
    });
    body.append(files);
    menu.replaceChildren(head, body);
    menu.showModal();
    close.focus();
    body.querySelector('.menu-pages [aria-current]')?.scrollIntoView({ block: "center" });
  }
  menu.addEventListener("click", e => { if (e.target === menu) menu.close(); }); // tocar fuera cierra

  const brand = el("button", "brand");
  brand.type = "button";
  brand.setAttribute("aria-haspopup", "dialog");
  brand.innerHTML = `<span aria-hidden="true">☰</span> NOVA<i> STUDIO</i>`;
  brand.addEventListener("click", openMenu);
  document.querySelector(".bar strong").replaceChildren(brand);
  document.querySelector(".bar [data-menu]")?.addEventListener("click", openMenu);

  setView(on);
  immerse();
  setTimeout(play, 100);
})();

/* En el teléfono, idioma y versión escritorio quedan fuera de la barra, arriba de la portada. */
if (IS_PHONE) {
  const more = document.createElement("div");
  more.className = "more";
  more.append(...[document.querySelector(".bar .wide"), document.querySelector(".bar .device"), document.getElementById("lang")].filter(Boolean));
  book.before(more);
}
