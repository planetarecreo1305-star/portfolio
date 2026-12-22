"use strict";

/* ---------- Idioma: inglés por defecto ---------- */
const LANG = new URLSearchParams(location.search).get("lang") || localStorage.getItem("nova:lang") || "en";
const L = (en, es) => (LANG === "es" ? es : en);
document.documentElement.lang = LANG;

/* ---------- Plantillas (el contenido viene de data.js) ---------- */
const DATA = { ...window.NOVA, ...window.NOVA[LANG] };
const DEFAULTS = {};
const SHORT = ["casa-imbaya", "marea-verde", "residencia-zamdel"]; // PDF para reclutador: 14 páginas
/* En celular: fotos de 900 px y diseño en columna. */
const PHONE_VIEW = !document.documentElement.classList.contains("desk") && matchMedia("screen and (max-width: 700px) and (orientation: portrait)").matches;
const IS_PHONE = navigator.maxTouchPoints > 0 && Math.min(screen.width, screen.height) <= 700;
const PARAMS = new URLSearchParams(location.search);
const PUBLIC = PARAMS.has("public") || !["localhost", "127.0.0.1", ""].includes(location.hostname);
const ORDER = ["casa-imbaya", "marea-verde", "residencia-zamdel", "prizma-tower"];
const rank = p => (ORDER.indexOf(p.id) + 1) || ORDER.length + 1;
DATA.projects = [...DATA.projects].sort((x, y) => rank(x) - rank(y));
const EMAIL = "icebergtech130@gmail.com", PHONE = "+593 96 789 0911";
const esc = v => String(v).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/"/g, "&quot;");
const box = (l, t, w, h) => `left:${l}%;top:${t}%;width:${w}%;height:${h}%`;
const slot = (id, l, t, w, h, def) => {
  if (def) DEFAULTS[id] = def;
  return `<figure class="slot" data-id="${id}" style="${box(l, t, w, h)}"></figure>`;
};
const text = (key, value, tag = "div", cls = "") =>
  `<${tag} class="${cls}" data-t="${key}" contenteditable="plaintext-only" spellcheck="false">${esc(value)}</${tag}>`;
const at = (l, t, w, inner, cls = "") => `<div class="abs ${cls}" style="left:${l}%;top:${t}%;width:${w}%">${inner}</div>`;
const EMPTY = `<span class="empty"><span class="plus"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 4v16M4 12h16" stroke="currentColor" stroke-width="2.5" stroke-linecap="round"/></svg></span>${L("Drop your photo here", "Arrastra tu foto aquí")}</span>`;
const wineBlock = w => `<div class="abs accent band" style="${box(0, 0, w, 100)}"></div>`;
const heading = (small, big) => at(6, 7, 80, `<div class="eyebrow">${small}</div><h2>${big}</h2>`);

/* Portada igual a la de la web: azul con cuadrícula. */
const cover = () =>
  `<div class="hero">` +
  text("v4-studio", "NOVA STUDIO", "h1", "hero-title") +
  text("v4-word", L("ARCHITECTURE", "ARQUITECTURA"), "div", "hero-outline") +
  text("v6-name", "José Miguel Reina", "div", "hero-hand") +
  text("v6-spec", L("Architectural Visualization Specialist · 3D Artist · Architectural Designer", "Especialista en visualización arquitectónica · Artista 3D · Diseñador arquitectónico"), "div", "hero-sub hero-spec") +
  text("v6-based", L("Based in Ecuador (UTC−5), available for remote contracts.", "Con base en Ecuador (UTC−5), disponible para contratos remotos."), "div", "hero-sub") +
  `</div>` +
  slot("v2-cover", 0, 46, 100, 54, DATA.cover);

/* Resumen para quien solo tiene 30 segundos. */
/* Perfil contado por José Miguel: las cifras son las suyas. */
const about = () =>
  `<div class="abs accent band" style="${box(50, 0, 50, 100)}"></div>` +
  `<div class="abs rise fit" style="left:5%;top:9%;width:40%;height:82%">` + (
    `<div class="eyebrow">${L("About me", "Sobre mí")}</div>` +
    text("v5-about-h", L("Architectural designer, from first sketch to finished building", "Diseñador arquitectónico, del primer trazo a la obra terminada"), "h2", "story-title") +
    text("v5-about-1", L("I design, document, visualize and build. On most of my built work I also lead construction, so one person safeguards the design intent from first sketch to final detail.",
      "Diseño, proyecto, renderizo y construyo. En la mayoría de mis obras también dirijo la construcción, así la idea la cuida la misma persona desde el primer boceto hasta el último detalle en el sitio."), "p", "story-text") +
    text("v5-about-2", L("Architecture is my passion. I keep sharpening my technical skills and use AI daily to adapt to the way architecture is now practiced.",
      "La arquitectura me apasiona. Sigo aprendiendo tecnología y uso la inteligencia artificial a diario, como una ventaja para adaptarme a la nueva forma de hacer arquitectura."), "p", "story-text")) + `</div>` +
  at(56, 16, 38,
    `<div class="stat"><b>40+</b><span>${L("projects", "proyectos")}</span></div>` +
    `<div class="stat"><b>15</b><span>${L("built", "ejecutados")}</span></div>` +
    `<ul class="stat-list">${[L("Design", "Diseño"), L("Architectural documentation", "Proyecto arquitectónico"), L("3D modeling and rendering", "Modelado 3D y renders"), L("Construction administration", "Dirección y ejecución de obra"), L("AI-assisted workflow", "Flujo de trabajo con IA")].map(x => `<li>${x}</li>`).join("")}</ul>`, "rise stats");

const glance = () =>
  at(38, 8, 58, `<div class="eyebrow">${L("For hiring teams", "Para reclutadores")}</div><h2>${L("At a glance", "Resumen en 30 segundos")}</h2>`) +
  slot("v2-profile", 0, 0, 34, 100, DATA.profile) +
  at(38, 25, 58, text("v5-pitch", L("Visualization specialist and architectural designer, from concept to construction: drawings, SketchUp models, photorealistic renderings, walkthroughs and site supervision for remote clients.",
    "Especialista en visualización y diseñador arquitectónico, del concepto a la obra: planos, modelos SketchUp, renders, recorridos y dirección en sitio para clientes remotos."), "div", "pitch")) +
  `<dl class="facts">${[
    [L("Availability", "Disponibilidad"), L("Remote · 25–30 h/week", "Remoto · 25–30 h/semana")],
    [L("Time zone", "Zona horaria"), L("UTC−5, aligned with U.S. Eastern Standard Time", "UTC−5, igual que el este de EE. UU. (horario estándar)")],
    [L("Languages", "Idiomas"), L("Spanish (native) · English (upper intermediate)", "Español (nativo) · Inglés (intermedio-alto)")],
    [L("Software", "Software"), "SketchUp · AutoCAD · Lumion · Enscape · V-Ray · Photoshop"],
    [L("Education", "Título"), L("Architecture, Universidad Central del Ecuador, 2021", "Arquitectura, Universidad Central del Ecuador, 2021")],
    [L("Contact", "Contacto"), `${EMAIL} · ${PHONE}`],
  ].map(([k, v]) => `<div><dt>${k}</dt><dd>${v}</dd></div>`).join("")}</dl>`;

const experience = () =>
  heading(L("Background", "Trayectoria"), L("Experience", "Experiencia")) +
  `<ol class="jobs">${[
    [L("Jan 2023 – Jun 2024", "ene 2023 – jun 2024"), L("Site Superintendent & Construction Inspector", "Residente y fiscalizador de obra"), "Bastidas Arquitectos S.A.S.",
      L("Supervised residential and commercial construction, coordinating quality control with architects and engineers from structure through finishes.", "Supervisión de obras residenciales y comerciales y control de calidad con arquitectos e ingenieros, desde la estructura hasta los acabados.")],
    [L("Nov 2023 – Feb 2024", "nov 2023 – feb 2024"), L("Public Works Inspector", "Fiscalizador de obras"), "GAD Municipal de Chone",
      L("Inspected municipal projects, verified quantities for progress payments, tracked schedules and prepared design proposals.", "Fiscalización de proyectos municipales, verificación de cantidades para planillas, seguimiento de avance y propuestas arquitectónicas.")],
    [L("Jun 2021 – Mar 2022", "jun 2021 – mar 2022"), L("Renovation Design & Site Supervision", "Diseño y supervisión de remodelación"), "Garcés & Garcés Constructora",
      L("Developed the interior concept for the Kilago Jewelry renovation and coordinated construction.", "Concepto interior para la remodelación de la joyería Kilago y coordinación de la obra.")],
    ["", L("Design & Construction Coordination", "Diseño y supervisión de obra"), "Studio Ayllu Design",
      L("Coordinated residential design, drawing production, permitting and cost estimating.", "Coordinación de diseño residencial, planos, trámites de permisos y presupuestos.")],
  ].map(([when, role, where, what]) => `<li><span>${when}</span><div><h3>${role}</h3><b>${where}</b><p>${what}</p></div></li>`).join("")}</ol>`;

/* Índice en columnas: una mitad del libro por cada grupo de proyectos. */
const contents = ranges => {
  const column = (p, i) => `<a class="col${SHORT.includes(p.id) ? " core" : ""}" href="#${p.id}">
    <span class="col-num">${String(i + 1).padStart(2, "0")}</span><i data-thumb="${p.id}-hero"></i>
    <span class="col-head"><b>${esc(p.title)}</b><em>${ranges[i]}</em></span>
    <small>${esc(p.kind)} · ${esc(p.year)}</small><small class="col-role">${p.id === "casa-imbaya" ? L("Design · Renders · Site supervision", "Diseño · Renders · Dirección de obra") : L("Design · Documentation · Renders", "Diseño · Proyecto · Renders")}</small></a>`;
  const half = Math.ceil(DATA.projects.length / 2);
  const cols = DATA.projects.map(column);
  return at(3, 6, 40, `<h2 class="content-title">${L("Contents", "Contenido")}</h2>`) +
    `<div class="spine"></div><div class="cols left">${cols.slice(0, half).join("")}</div><div class="cols right-page">${cols.slice(half).join("")}</div>`;
};

/* Qué contiene cada caso, contado a partir de los archivos reales. */
const inside = p => [
  [p.photos.length, L("images", "imágenes")],
  [p.sheets.length, p.sheets.length === 1 ? L("drawing / board", "plano / lámina") : L("drawings and boards", "planos y láminas")],
  [p.works.length, L("construction photos", "fotos de obra")],
].filter(([n]) => n).map(([n, label]) => `<span><b>${n}</b> ${label}</span>`).join("") + (p.hero.video ? `<span><b>▶</b> video</span>` : "");

const opening = (p, i) =>
  wineBlock(30) +
  `<div class="abs light rise fit open-col" style="left:2.5%;top:6%;width:25.5%;height:${"74"}%">` + (text(`${p.id}-title`, p.title, "h2") + (p.subtitle ? text(`${p.id}-sub`, p.subtitle, "div", "script2") : "") +
    "<br>" + text(`${p.id}-desc`, p.desc, "div", "small") + "<br><dl class=\"meta\">" +
    p.meta.map(([k, v]) => `<div><dt>${esc(k)}</dt><dd>${esc(v)}</dd></div>`).join("") + "</dl>") + `</div>` +
  at(2.5, 80.5, 25, `<div class="num">${i + 1}</div>`) +
  slot(`${p.id}-hero`, 30, 0, 70, 100, p.hero) +
  `<div class="abs glass counts">${inside(p)}</div>` +
  `<div class="abs tags over">${p.tags.map(t => `<span>${esc(t)}</span>`).join("")}</div>`;

/* Reparte las fotos en páginas de 3 sin mezclar horizontales y verticales. */
function paginate(photos) {
  const groups = { wide: [], tall: [] };
  const order = [];
  photos.forEach(photo => {
    const kind = photo.r >= 1.15 ? "wide" : "tall";
    const last = groups[kind][groups[kind].length - 1];
    if (last && last.length < 3) return last.push(photo);
    const group = [photo];
    group.kind = kind;
    groups[kind].push(group);
    order.push(group);
  });
  return order;
}

const LAYOUTS = {
  wide: { 1: [[5, 14, 90, 76]], 2: [[5, 22, 44, 54], [51, 22, 44, 54]], 3: [[5, 14, 56, 74], [63, 14, 32, 34.5], [63, 53.5, 32, 34.5]] },
  tall: { 1: [[33, 12, 34, 77]], 2: [[18, 12, 30, 77], [52, 12, 30, 77]], 3: [[5, 12, 28.6, 77], [35.7, 12, 28.6, 77], [66.4, 12, 28.6, 77]] },
};

function gallery(p, photos, prefix, label) {
  let n = 0;
  return paginate(photos).map((group, page) =>
    at(5, 4.5, 70, text(`${p.id}-${prefix}h${page}`, label, "div", "script")) +
    at(60, 6, 35, `<div class="small kicker">${esc(p.title)}</div>`) +
    group.map((photo, i) => {
      const [l, t, w, h] = LAYOUTS[group.kind][group.length][i];
      const id = `${p.id}-${prefix}${n++}`;
      return slot(id, l, t, w, h, { src: photo.src }) +
        (photo.cap ? at(l, t + h + .6, w, text(`${id}-c`, photo.cap, "div", "cap")) : "");
    }).join(""));
}

const sheet = p => (s, i) => {
  const info = window.PLANS[s.src.split("/").pop().replace(/\.\w+$/, "")];
  /* El dibujo toma el ancho que pide su proporción; el texto, todo lo demás. */
  const w = Math.round(s.r < 1.2 ? Math.min(56, Math.max(31, s.r * 56.25)) : 60);
  const h = Math.min(100, w / s.r / .5625);
  const drawH = h > 90 ? 100 : Math.round(Math.min(h + 3, 76));
  const items = `<ul class="rooms">${info.items.map((x, n) => `<li style="--n:${n}">${esc(pick(x))}</li>`).join("")}</ul>`;
  return slot(`${p.id}-s${i}`, 0, 0, w, drawH, { src: s.src, contain: true }) +
    (drawH < 100 ? `<div class="abs rooms-band" style="left:0;top:${drawH}%;width:${w}%;height:${100 - drawH}%">${items}</div>` : "") +
    `<div class="abs sheet-side fit" style="left:${w}%;top:0;width:${100 - w}%;height:100%">` +
    `<div class="eyebrow">${esc(p.title)} · ${esc(s.title.split(" — ")[0])}</div>` +
    text(`${p.id}-s${i}h`, pick(info.t), "h2", "sheet-title") +
    info.p.map((par, n) => text(`${p.id}-s${i}p${n}`, pick(par), "p", "sheet-text")).join("") +
    (drawH < 100 ? "" : items) + `</div>`;
};

/* Cajas de la mitad de imágenes, según cuántas son y su orientación: [izq, arriba, ancho, alto] en %. */
const PLATES = {
  /* [izq, arriba, ancho, alto] dentro de la zona de imágenes, en %. */
  one: { area: 60, boxes: [[0, 0, 100, 100]] },
  wide2: { area: 50, boxes: [[0, 0, 100, 49.7], [0, 50.3, 100, 49.7]] },
  wide3: { area: 54, boxes: [[0, 0, 100, 61.7], [0, 62.3, 49.7, 37.7], [50.3, 62.3, 49.7, 37.7]] },
  tall2: { area: 58, boxes: [[0, 0, 49.7, 100], [50.3, 0, 49.7, 100]] },
};
/* Iconos de ubicación, año y área: se dibujan al entrar la página. */
const ICONS = [
  "M12 21s-7-6.2-7-11a7 7 0 0 1 14 0c0 4.8-7 11-7 11z M12 12.5a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5z",
  "M4 6h16v14H4z M4 10h16 M8 3v5 M16 3v5",
  "M4 4h16v16H4z M4 9h5V4 M20 15h-5v5",
].map(d => `<svg viewBox="0 0 24 24" aria-hidden="true"><path pathLength="1" d="${d}"/></svg>`);
const pick = (pair) => pair[LANG === "es" ? 1 : 0];

/* Doble página de revista: el relato a un lado y sus imágenes al otro, alternando. */
const story = (p, block, n, total) => {
  const flip = n % 2 === 1;
  const images = block.imgs.map(key => key === "end"
    ? { key, def: p.closing, r: 1.78, cap: "" }
    : (photo => ({ key, def: { src: photo.src }, r: photo.r, cap: photo.cap }))((key[0] === "w" ? p.works : p.photos)[Number(key.slice(1))]));
  const plate = PLATES[images.length === 1 ? "one" : images[0].r < 1.15 ? "tall2" : `wide${images.length}`];
  const textW = 100 - plate.area;
  const facts = p.meta.slice(-3);
  return `<div class="abs story-col fit" style="left:${flip ? plate.area : 0}%;top:0;width:${textW}%;height:100%">` +
      `<div class="chapters">${Array.from({ length: total }, (_, k) => `<button type="button" class="${k < n ? "done" : k === n ? "now" : ""}" data-jump="${k - n}" aria-label="${L("Chapter", "Capítulo")} ${k + 1}"></button>`).join("")}</div>` +
      `<div class="eyebrow">${esc(p.title)} · ${String(n + 1).padStart(2, "0")}</div>` +
      text(`${p.id}-st${n}h`, pick(block.h), "h2", "story-title") +
      block.p.map((par, i) => text(`${p.id}-st${n}p${i}`, pick(par), "p", "story-text")).join("") +
      `<div class="story-foot">` +
      `<dl class="story-facts">${facts.map(([k, v], f) => `<div>${ICONS[f]}<dt>${esc(k)}</dt><dd>${esc(v)}</dd></div>`).join("")}</dl>` +
      `</div></div>` +
    images.map((img, i) => {
      const [l, t, w, hh] = plate.boxes[i];
      const left = (flip ? 0 : textW) + l * plate.area / 100;
      const width = w * plate.area / 100;
      return slot(`${p.id}-${img.key}`, left, t, width, hh, img.def) +
        (img.cap ? `<button type="button" class="pin" style="left:${left + 1}%;bottom:${100 - t - hh + 1.6}%;max-width:${width - 2}%;--n:${i}"><i></i><span>${esc(img.cap)}</span></button>` : "");
    }).join("");
};

/* "core" marca las páginas del PDF corto para reclutadores. */
const project = (p, i) => {
  const core = SHORT.includes(p.id);
  const extra = window.STORY[p.id];
  const role = p.id === "casa-imbaya"
    ? L("Design, documentation, rendering and site supervision", "Diseño, proyecto, renders y dirección de obra")
    : L("Design, documentation and rendering", "Diseño, proyecto y renders");
  const info = { ...p, meta: p.meta.map((row, n) => (n === 0 ? [row[0], role] : row)) };
  // Prizma: sin área ni planta baja hasta verificar esa lámina (calles que no son de Papallacta)
  if (p.id === "prizma-tower") info.meta = info.meta.filter(([, v]) => v !== "190 m²");
  if (extra.desc) info.desc = pick(extra.desc);
  if (!p.hero.video && p.closing?.video) info.hero = p.closing;
  const sheets = p.sheets.filter(s => !/esquema-volumetrico|planta-baja/.test(s.src));
  return [
    { id: p.id, html: opening(info, i), core },
    ...(p.id === "casa-imbaya" ? [{ html: compare(info), core }] : []),
    ...extra.blocks.map((block, n) => ({ html: story(info, block, n, extra.blocks.length), core: core && (n < (p.id === "casa-imbaya" ? 2 : 1) || ["w2", "w9"].includes(block.imgs[0])) })),
    ...sheets.map(sheet(p)).map((html, n) => ({ html, core: false })),
  ];
};

/* La prueba más fuerte: lo dibujado, lo visualizado y lo construido, lado a lado. */
const compare = p => heading(`${esc(p.title)} · ${L("Design to construction", "Del diseño a la obra")}`, L("Drawn, visualized, built", "Dibujado, visualizado, construido")) +
  `<div class="abs compare">${[
    ["media/img/imbaya/fachada-frontal.jpg", L("1 · Front elevation", "1 · Elevación frontal"), L("Proportions, levels and openings", "Proporciones, niveles y vanos"), "contain"],
    ["media/img/casa-imbaya-hero.jpg", L("2 · Design visualization", "2 · Visualización del diseño"), L("Materials and light before construction", "Materiales y luz antes de la obra"), ""],
    ["media/img/imbaya/obra-10-balcon-social.jpg", L("3 · Built work", "3 · Obra construida"), L("Site photograph of the completed house", "Fotografía de la casa terminada"), ""],
  ].map(([src, t, note, fit]) => `<figure><img src="${src}" alt="${t}" class="${fit}"><figcaption><b>${t}</b><span>${note}</span></figcaption></figure>`).join("")}</div>`;

const process_ = () =>
  heading(L("My process", "Cómo trabajo"), L("From concept to completion", "De la idea a la obra")) +
  at(64, 9.5, 31, `<p class="process-lead">${L("From the first idea to the built space.", "De la primera idea a la materialización del espacio.")}</p>`, "rise") +
  `<ol class="steps process">${DATA.steps.map((s, i) => `<li><img src="media/img/process/${i + 1}.jpg" alt="" loading="lazy"><div><span>${esc(s.n)}</span><h3>${esc(s.title)}</h3><p class="small">${esc(s.text)}</p></div></li>`).join("")}</ol>`;

/* Proyecto en blanco para fotos nuevas: no sale en el PDF si queda vacío. */
const blank = () =>
  at(5, 5, 70, text("v2-new", L("New project", "Nuevo proyecto"), "h2")) +
  slot("new-a", 5, 17, 56, 74) + slot("new-b", 63, 17, 32, 35.5) + slot("new-c", 63, 55.5, 32, 35.5);

const closing = () => {
  const facts = [
    [L("Name", "Nombre"), "José Miguel Reina Delgado"],
    [L("Profile", "Perfil"), L("Architectural Visualization Specialist · 3D Artist · Architectural Designer", "Especialista en visualización arquitectónica · Artista 3D · Diseñador arquitectónico")],
    [L("Education", "Título"), L("Architecture, Universidad Central del Ecuador, 2021", "Arquitectura, Universidad Central del Ecuador, 2021")],
    [L("Experience", "Trayectoria"), L("40+ projects · 15 built", "40+ proyectos · 15 ejecutados")],
    [L("Software", "Software"), "SketchUp · AutoCAD · Lumion · Enscape · V-Ray · Photoshop"],
    [L("Languages", "Idiomas"), L("Spanish (native) · English (upper intermediate)", "Español (nativo) · Inglés (intermedio-alto)")],
  ];
  const links = [
    [L("Email", "Correo"), EMAIL, `mailto:${EMAIL}`],
    ["WhatsApp", PHONE, `https://wa.me/${PHONE.replace(/\D/g, "")}`],
    [L("Phone", "Teléfono"), PHONE, `tel:${PHONE.replace(/\s/g, "")}`],
    [L("Location", "Ubicación"), "Quito, Ecuador · UTC−5", "https://www.google.com/maps/search/?api=1&query=Quito%2C+Ecuador"],
    [L("Résumé", "Hoja de vida"), L("View my CV online", "Ver mi CV en línea"), "media/CV-Jose-Miguel-Reina.pdf"],
    [L("Résumé", "Hoja de vida"), L("Download CV (PDF)", "Descargar CV (PDF)"), "media/CV-Jose-Miguel-Reina.pdf", "download"],
  ];
  return slot("v7-face", 0, 0, 36, 100, DATA.profile) +
    `<div class="abs card" style="left:36%;top:0;width:64%;height:100%">` +
    `<div class="eyebrow">${L("Available for remote work", "Disponible para trabajo remoto")}</div>` +
    text("v7-thanks", L("Thank you. It will always be a pleasure to work together.", "Gracias. Siempre será un gusto trabajar juntos."), "h2", "card-title") +
    `<dl class="card-facts">${facts.map(([k, v]) => `<div><dt>${k}</dt><dd>${v}</dd></div>`).join("")}</dl>` +
    `<div class="card-links">${links.map(([k, v, href, mode]) => `<a href="${href}" ${mode || 'target="_blank" rel="noopener"'}><b>${k}</b><span>${v}</span></a>`).join("")}</div>` +
    `</div>`;
};

const PAGES = [
  { html: cover(), core: true }, { html: glance(), core: true }, { html: about() }, { html: "", core: true }, { html: experience(), core: true },
  ...DATA.projects.flatMap(project),
  { html: process_(), tail: true }, ...(PUBLIC ? [] : [{ html: blank(), cls: "blank" }]), { html: closing(), core: true },
];

const starts = DATA.projects.map(p => PAGES.findIndex(page => page.id === p.id) + 1);
const lastProjectPage = PAGES.findIndex(page => page.tail);
PAGES[3].html = contents(starts.map((from, i) => `${from}–${i + 1 < starts.length ? starts[i + 1] - 1 : lastProjectPage}`));

const book = document.getElementById("book");
book.innerHTML = PAGES.map(({ html, id, cls }, i) =>
  `<section class="page ${cls || ""}${PAGES[i].core ? " core" : ""}"${id ? ` id="${id}"` : ""}><div class="sheet">${html}${i > 1 && i < PAGES.length - 1 ? `<span class="folio">${i + 1}</span>` : ""}</div></section>`
).join("");

/* ---------- Textos ---------- */
const statusEl = document.getElementById("status");
const say = msg => { statusEl.textContent = msg; };

function mirror(key) {
  const source = book.querySelector(`[data-t="${key}"]`);
  book.querySelectorAll(`[data-mirror="${key}"]`).forEach(el => { el.textContent = source.textContent; });
}

book.querySelectorAll("[data-t]").forEach(el => {
  const saved = localStorage.getItem(`nova:${LANG}:${el.dataset.t}`) ?? (LANG === "es" ? localStorage.getItem("nova:" + el.dataset.t) : null);
  if (saved !== null) el.textContent = saved;
});
book.querySelectorAll("[data-mirror]").forEach(el => mirror(el.dataset.mirror));
book.addEventListener("input", e => {
  const key = e.target.dataset.t;
  if (!key) return;
  try { localStorage.setItem(`nova:${LANG}:${key}`, e.target.innerText); }
  catch { say(L("I could not save the text in this browser.", "No pude guardar el texto en este navegador.")); }
  mirror(key);
});

/* ---------- Fotos (IndexedDB) ---------- */
const dbReady = new Promise((resolve, reject) => {
  const req = indexedDB.open("nova", 1);
  req.onupgradeneeded = () => req.result.createObjectStore("photos");
  req.onsuccess = () => resolve(req.result);
  req.onerror = () => reject(req.error);
});

async function store(mode, run) {
  const db = await dbReady;
  return new Promise((resolve, reject) => {
    const tx = db.transaction("photos", mode);
    const req = run(tx.objectStore("photos"));
    tx.oncomplete = () => resolve(req.result);
    tx.onerror = tx.onabort = () => reject(tx.error);
  });
}

const slots = [...book.querySelectorAll(".slot")];

const still = matchMedia("(prefers-reduced-motion: reduce)");
const videos = new IntersectionObserver(entries => entries.forEach(({ target, isIntersecting }) => {
  if (isIntersecting && !still.matches) target.play().catch(() => {});
  else target.pause();
}), { threshold: .4 });

/* record: undefined = foto original; {removed} = vacío; {blob} = foto propia. */
function show(el, record) {
  const def = DEFAULTS[el.dataset.id];
  const own = record?.blob;
  const full = !record?.removed && !!(own || def);
  const contain = record?.contain ?? def?.contain ?? false;
  const old = el.querySelector("img");
  if (old?.src.startsWith("blob:")) URL.revokeObjectURL(old.src);
  el.querySelectorAll("video").forEach(v => videos.unobserve(v));
  el.replaceChildren();
  el.classList.toggle("full", full);
  el.classList.toggle("contain", full && contain);
  const url = !full ? "" : own ? URL.createObjectURL(own) : def.src;
  book.querySelectorAll(`[data-thumb="${el.dataset.id}"]`).forEach(t => { t.style.backgroundImage = url ? `url("${url}")` : ""; });
  if (!full) {
    el.innerHTML = EMPTY;
    el.tabIndex = 0;
    el.setAttribute("role", "button");
    el.setAttribute("aria-label", L("Add photo", "Añadir foto"));
    return;
  }
  el.removeAttribute("tabindex");
  el.removeAttribute("role");
  el.removeAttribute("aria-label");
  const img = new Image();
  img.src = PHONE_VIEW && !own ? url.replace("media/img/", "media/small/") : url;
  img.onerror = () => { img.onerror = null; img.src = url; };
  img.alt = "";
  img.decoding = "async";
  img.loading = "lazy";
  el.append(img);
  if (!own && def.video) {
    const v = document.createElement("video");
    Object.assign(v, { src: def.video, muted: true, loop: true, playsInline: true, preload: "none", poster: img.src }); // se ve la foto mientras el video carga
    // iOS y Android solo arrancan solos los videos silenciados y dentro de la página
    ["muted", "playsinline", "webkit-playsinline", "disablepictureinpicture"].forEach(a => v.setAttribute(a, ""));
    v.muted = v.defaultMuted = true;
    el.append(v);
    videos.observe(v);
  }
  const tools = document.createElement("div");
  tools.className = "tools";
  tools.innerHTML = `<button type="button" data-act="change">${L("Change", "Cambiar")}</button>
    <button type="button" data-act="fit">${contain ? L("Fill", "Llenar") : L("Fit whole", "Ver entera")}</button>
    <button type="button" data-act="remove">${L("Remove", "Quitar")}</button>`;
  el.append(tools);
}

/* Reduce la foto a 2400 px como máximo para que el libro y el PDF sean ligeros. */
async function shrink(file) {
  const bitmap = await createImageBitmap(file);
  const k = Math.min(1, 2400 / Math.max(bitmap.width, bitmap.height));
  const canvas = document.createElement("canvas");
  canvas.width = Math.round(bitmap.width * k);
  canvas.height = Math.round(bitmap.height * k);
  const ctx = canvas.getContext("2d");
  ctx.fillStyle = "#fff"; // planos en PNG con fondo transparente
  ctx.fillRect(0, 0, canvas.width, canvas.height);
  ctx.drawImage(bitmap, 0, 0, canvas.width, canvas.height);
  bitmap.close();
  return new Promise((resolve, reject) =>
    canvas.toBlob(b => (b ? resolve(b) : reject(new Error("toBlob"))), "image/jpeg", 0.9));
}

/* La primera foto va al recuadro elegido; las demás, a los siguientes vacíos. */
async function place(first, files) {
  const images = [...files].filter(f => f.type.startsWith("image/"));
  if (!images.length) return say(L("That file is not a photo.", "Ese archivo no es una foto."));
  const rest = slots.slice(slots.indexOf(first) + 1).filter(s => !s.classList.contains("full"));
  const targets = [first, ...rest];
  let done = 0;
  const failed = [];
  for (const file of images) {
    const el = targets[done];
    if (!el) break;
    try {
      const record = { blob: await shrink(file), contain: false };
      show(el, record);
      done++;
      await store("readwrite", s => s.put(record, el.dataset.id));
    } catch {
      failed.push(file.name);
    }
  }
  const left = images.length - done - failed.length;
  say(failed.length ? `${L("Could not open or save", "No pude abrir o guardar")}: ${failed.join(", ")}. ${L("Use JPG, PNG or WebP.", "Usa JPG, PNG o WebP.")}`
    : `${done} ${L("photo(s) placed.", "foto(s) colocada(s).")}` + (left > 0 ? ` ${left} ${L("left over: no empty frames further on.", "sobraron: no quedan recuadros vacíos.")}` : ""));
}

const picker = document.getElementById("file");
let pickerTarget = null;
picker.addEventListener("change", () => {
  if (pickerTarget && picker.files.length) place(pickerTarget, picker.files);
});

book.addEventListener("click", async e => {
  const el = e.target.closest(".slot");
  if (!el) return;
  const act = e.target.dataset.act;
  if (act === "change" || !el.classList.contains("full")) {
    pickerTarget = el;
    picker.value = "";
    picker.click();
  } else if (act === "remove") {
    const record = { removed: true };
    await store("readwrite", s => s.put(record, el.dataset.id));
    show(el, record);
  } else if (act === "fit") {
    const record = (await store("readonly", s => s.get(el.dataset.id))) || {};
    record.contain = !el.classList.contains("contain");
    await store("readwrite", s => s.put(record, el.dataset.id));
    show(el, record);
  }
});

/* Soltar fuera de un recuadro no debe abrir la foto y perder la página. */
let over = null;
const mark = el => { over?.classList.remove("over"); over = el; over?.classList.add("over"); };
window.addEventListener("dragover", e => { e.preventDefault(); mark(e.target.closest?.(".slot")); });
window.addEventListener("dragleave", e => { if (!e.relatedTarget) mark(null); });
window.addEventListener("drop", e => {
  e.preventDefault();
  const el = e.target.closest?.(".slot");
  mark(null);
  if (!PUBLIC && el && e.dataTransfer.files.length) place(el, e.dataTransfer.files);
});

async function exportPdf(short) {
  say(L("Preparing the photos for the PDF…", "Preparando las fotos para el PDF…"));
  document.body.classList.toggle("short", short);
  await Promise.all([...book.querySelectorAll(short ? ".core img" : "img")].map(img => { img.loading = "eager"; return img.decode().catch(() => {}); }));
  say(L("Ready: choose “Save as PDF”.", "Listo: elige «Guardar como PDF»."));
  window.print();
}
function savePdf(short) {
  if (!PUBLIC) return exportPdf(short);
  const link = document.createElement("a");
  link.href = `pdf/Jose-Miguel-Reina-Portfolio-${short ? "Short" : "Full"}.pdf`;
  link.download = "";
  link.click();
}
document.getElementById("pdf").addEventListener("click", () => savePdf(false));
document.getElementById("short").addEventListener("click", () => savePdf(true));
if (new URLSearchParams(location.search).has("short")) document.body.classList.add("short");

let zoom = Number(localStorage.getItem("nova:zoom")) || .85;
function setZoom(value) {
  zoom = Math.min(1.6, Math.max(.4, Math.round(value * 100) / 100));
  book.style.setProperty("--zoom", zoom);
  localStorage.setItem("nova:zoom", zoom);
}
setZoom(zoom);
document.getElementById("smaller").addEventListener("click", () => setZoom(zoom - .15));
document.getElementById("bigger").addEventListener("click", () => setZoom(zoom + .15));

document.getElementById("lang").addEventListener("click", () => {
  localStorage.setItem("nova:lang", L("es", "en"));
  location.href = location.pathname;
});
document.querySelectorAll("[data-ui]").forEach(el => {
  const [en, es] = el.dataset.ui.split("|");
  el.textContent = L(en, es);
});

const viewer = document.getElementById("viewer");
book.addEventListener("click", e => {
  const pin = e.target.closest(".pin"); // el pie abre su foto
  const img = pin ? pin.previousElementSibling.querySelector("img")
    : e.target.closest(".slot.full") && !e.target.closest(".tools") && e.target.closest(".slot").querySelector("img");
  if (!img) return;
  viewer.querySelector("img").src = img.src;
  viewer.showModal();
});
viewer.addEventListener("click", () => viewer.close());

document.getElementById("restore").addEventListener("click", async () => {
  if (!confirm(L("Restore the original photos? The photos you added or removed will be reset.", "¿Volver a las fotos originales? Se borran las fotos que hayas añadido o quitado."))) return;
  await store("readwrite", s => s.clear());
  slots.forEach(el => show(el));
});

/* ---------- Animaciones ---------- */
const reveal = new IntersectionObserver(entries => entries.forEach(({ target, isIntersecting }) => {
  if (!isIntersecting) return;
  target.classList.add("in");
  reveal.unobserve(target);
}), { threshold: PHONE_VIEW ? 0 : .2 }); // en celular las hojas son más altas que la pantalla
document.documentElement.classList.add("anim");
book.querySelectorAll(".page").forEach(page => {
  page.querySelectorAll(".slot").forEach((el, i) => el.style.setProperty("--i", i));
  reveal.observe(page);
});
const progress = document.getElementById("progress");
addEventListener("scroll", () => {
  progress.style.transform = `scaleX(${scrollY / (document.documentElement.scrollHeight - innerHeight || 1)})`;
}, { passive: true });

book.addEventListener("keydown", e => {
  if (e.target.classList.contains("slot") && (e.key === "Enter" || e.key === " ")) {
    e.preventDefault();
    e.target.click();
  }
});

document.getElementById("add").addEventListener("click", () => {
  pickerTarget = slots.find(s => !s.classList.contains("full"));
  if (!pickerTarget) return say(L("Every frame already has a photo.", "Todos los recuadros ya tienen foto."));
  picker.value = "";
  picker.click();
});

slots.forEach(async el => {
  show(el);
  try {
    const record = await store("readonly", s => s.get(el.dataset.id));
    if (record) show(el, record);
  } catch {
    say(L("This browser cannot save photos (private mode?).", "Este navegador no deja guardar fotos (¿modo incógnito?)."));
  }
});

/* La letra de cada columna crece hasta llenar su alto, sin desbordarse. */
function fitText() {
  document.body.classList.add("measuring");
  book.querySelectorAll(".fit").forEach(box => {
    let low = .8, high = 1.45;
    for (let step = 0; step < 8; step++) {
      const mid = (low + high) / 2;
      box.style.setProperty("--k", mid);
      const limit = box.getBoundingClientRect().bottom - parseFloat(getComputedStyle(box).paddingBottom);
      const last = box.lastElementChild.getBoundingClientRect().bottom;
      if (box.scrollHeight > box.clientHeight + 1 || last > limit + 1) high = mid; else low = mid;
    }
    box.style.setProperty("--k", low);
  });
  document.body.classList.remove("measuring");
}
fitText();
document.fonts.ready.then(fitText);
addEventListener("load", fitText);

/* Si el teléfono bloquea el inicio automático (ahorro de batería), el primer toque lo arranca. */
function resumeVideos() {
  if (still.matches) return;
  book.querySelectorAll(".sheet video").forEach(v => {
    const r = v.getBoundingClientRect();
    if (v.paused && !v.ended && r.width && r.bottom > 0 && r.top < innerHeight) v.play().catch(() => {});
  });
}
["touchend", "click"].forEach(type => addEventListener(type, resumeVideos, { passive: true }));
addEventListener("visibilitychange", () => { if (!document.hidden) resumeVideos(); });
/* En el teléfono, tocar un texto no debe abrir el teclado. */
if (IS_PHONE) book.querySelectorAll("[contenteditable]").forEach(el => el.removeAttribute("contenteditable"));
if (IS_PHONE) document.documentElement.classList.add("phone");
/* Al girar o cambiar el tamaño, la letra vuelve a ajustarse a la hoja. */
let refit;
addEventListener("resize", () => { clearTimeout(refit); refit = setTimeout(fitText, 250); }, { passive: true });

if (PUBLIC) {
  document.documentElement.classList.add("public");
  book.querySelectorAll("[contenteditable]").forEach(el => el.removeAttribute("contenteditable"));
}

/* Celular: barra sin desplazamiento, con Proyectos, Contacto / CV y el PDF a un toque. */
if (IS_PHONE) {
  const goTo = index => {
    const select = document.querySelector(".pager select");
    if (document.body.classList.contains("book") && select) { select.value = index; select.dispatchEvent(new Event("change")); }
    else book.children[index].scrollIntoView({ behavior: "instant" });
  };
  const quick = document.createElement("nav");
  quick.className = "quick";
  quick.innerHTML = `<button type="button" data-menu aria-haspopup="dialog">${L("Projects", "Proyectos")}</button>
    <button type="button" data-to="${book.children.length - 1}">${L("Contact / CV", "Contacto / CV")}</button>
    <a href="pdf/Jose-Miguel-Reina-Portfolio-Short.pdf" download>PDF</a>`;
  quick.addEventListener("click", e => { const b = e.target.closest("button[data-to]"); if (b) goTo(Number(b.dataset.to)); });
  document.querySelector(".bar").append(quick);
}
