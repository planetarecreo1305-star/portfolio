"use strict";

/* ---------- Idioma: inglés por defecto ---------- */
const LANG = new URLSearchParams(location.search).get("lang") || localStorage.getItem("nova:lang") || "en";
const L = (en, es) => (LANG === "es" ? es : en);
document.documentElement.lang = LANG;

/* ---------- Plantillas (el contenido viene de data.js) ---------- */
const DATA = { ...window.NOVA, ...window.NOVA[LANG] };
const DEFAULTS = {};
/* PDF para reclutador (14 páginas): el terminal primero, después la obra construida y la visualización. */
const SHORT = ["new-bus-terminal", "casa-imbaya", "residencia-zamdel"];
/* En celular: fotos de 900 px y diseño en columna. */
const PHONE_VIEW = !document.documentElement.classList.contains("desk") && matchMedia("screen and (max-width: 700px) and (orientation: portrait)").matches;
const IS_PHONE = navigator.maxTouchPoints > 0 && Math.min(screen.width, screen.height) <= 700;
const PARAMS = new URLSearchParams(location.search);
const PUBLIC = PARAMS.has("public") || !["localhost", "127.0.0.1", ""].includes(location.hostname);
const ORDER = ["new-bus-terminal", "casa-imbaya", "marea-verde", "prizma-tower", "residencia-zamdel"];
const rank = p => (ORDER.indexOf(p.id) + 1) || ORDER.length + 1;
DATA.projects = [...DATA.projects].sort((x, y) => rank(x) - rank(y));
if (PARAMS.has("short")) {
  const first = id => (SHORT.indexOf(id) + 1) || SHORT.length + 1;
  DATA.projects.sort((x, y) => first(x.id) - first(y.id));
}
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
  text("v8-name", "José Miguel Reina", "h1", "hero-title") +
  text("v10-spec", L("Architectural Designer · Visualization Specialist · 3D Modeling & CAD Drafting", "Diseñador arquitectónico · Especialista en visualización · Modelado 3D y CAD"), "div", "hero-sub hero-spec") +
  text("v8-studio", L("NOVA STUDIO · Architecture", "NOVA STUDIO · Arquitectura"), "div", "hero-hand") +
  text("v10-based", L("Chone, Ecuador (UTC−5) · Open to on-site positions and remote contracts.", "Chone, Ecuador (UTC−5) · Disponible para puestos presenciales y contratos remotos."), "div", "hero-sub") +
  `</div>` +
  slot("v2-cover", 0, 46, 100, 54, DATA.cover);

/* Resumen para quien solo tiene 30 segundos. */
/* Perfil contado por José Miguel: las cifras son las suyas. */
const about = () =>
  `<div class="abs accent band" style="${box(50, 0, 50, 100)}"></div>` +
  `<div class="abs rise fit" style="left:5%;top:9%;width:40%;height:82%">` + (
    `<div class="eyebrow">${L("About me", "Sobre mí")}</div>` +
    text("v5-about-h", L("Architectural designer, from first sketch to finished building", "Diseñador arquitectónico, del primer trazo a la obra terminada"), "h2", "story-title") +
    text("v5-about-1", L("I design, document and visualize, and I have supervised residential and commercial construction on site, so my drawings and models are made with building them in mind.",
      "Diseño, proyecto y renderizo, y he supervisado obras residenciales y comerciales en sitio, así que dibujo y modelo pensando en cómo se construye."), "p", "story-text") +
    text("v5-about-2", L("Architecture is my passion. I keep sharpening my technical skills and use AI daily to adapt to the way architecture is now practiced.",
      "La arquitectura me apasiona. Sigo aprendiendo tecnología y uso la inteligencia artificial a diario, como una ventaja para adaptarme a la nueva forma de hacer arquitectura."), "p", "story-text")) + `</div>` +
  at(56, 16, 38,
    `<div class="stat"><b>${DATA.projects.length}</b><span>${L("case studies", "casos en este portafolio")}</span></div>` +
    `<ul class="stat-list">${[L("Design", "Diseño"), L("Architectural documentation", "Proyecto arquitectónico"), L("3D modeling and rendering", "Modelado 3D y renders"), L("Construction administration", "Dirección y ejecución de obra"), L("AI-assisted workflow", "Flujo de trabajo con IA")].map(x => `<li>${x}</li>`).join("")}</ul>`, "rise stats");

const glance = () =>
  at(38, 8, 58, `<div class="eyebrow">${L("For hiring teams", "Para reclutadores")}</div><h2>${L("At a glance", "Resumen en 30 segundos")}</h2>`) +
  slot("v2-profile", 0, 0, 34, 100, DATA.profile) +
  at(38, 23, 58, text("v11-pitch", L("Architectural designer and visualization specialist in Chone, Ecuador (UTC−5): design, technical drawings, 3D modeling, renderings and site supervision.",
    "Diseñador arquitectónico y especialista en visualización en Chone, Ecuador (UTC−5): diseño, planos técnicos, modelado 3D, renders y supervisión de obra."), "div", "pitch")) +
  `<dl class="facts">${[
    [L("Availability", "Disponibilidad"), L("On-site positions: available full-time | Remote contracts: 20–30 hours per week", "Puestos presenciales: tiempo completo | Contratos remotos: 20–30 horas por semana")],
    [L("I designed", "Diseñé"), L("Otavalo Bus Terminal (thesis 2023, unbuilt) · Casa Imbaya (built 2024) · Residencia Zamdel", "Terminal de Otavalo (tesis 2023, no construida) · Casa Imbaya (construida 2024) · Residencia Zamdel")],
    [L("I produce", "Entrego"), L("Floor plans, sections, elevations, permit drawing sets, 3D models and renderings", "Plantas, cortes, fachadas, planos para permisos, modelos 3D y renders")],
    [L("Software", "Software"), L("SketchUp · Revit · AutoCAD · Lumion · Enscape · V-Ray · Photoshop · InDesign · AI-assisted visualization", "SketchUp · Revit · AutoCAD · Lumion · Enscape · V-Ray · Photoshop · InDesign · visualización asistida por IA")],
    [L("Education", "Título"), L("Architecture degree, Universidad Central del Ecuador, awarded August 2024", "Título de Arquitectura, Universidad Central del Ecuador, agosto de 2024")],
    [L("Languages", "Idiomas"), L("Spanish (native) · English (conversational)", "Español (nativo) · Inglés (conversacional)")],
    [L("Contact", "Contacto"), `<a href="mailto:${EMAIL}">${EMAIL}</a> · ${PHONE} · <a href="https://planetarecreo1305-star.github.io/portfolio/">Portfolio online</a>`],
  ].map(([k, v]) => `<div><dt>${k}</dt><dd>${v}</dd></div>`).join("")}</dl>`;

const experience = () =>
  heading(L("Background", "Trayectoria"), L("Experience", "Experiencia")) +
  `<ol class="jobs">${[
    [L("Mar 2023 – Present", "mar 2023 – hoy"), L("Independent Architectural Design & Visualization", "Diseño y visualización independiente"), L("Self-employed · remote", "Independiente · remoto"),
      L("SketchUp models, renderings and drawings; remote work for U.S. clients since 2024.", "Modelos SketchUp, renders y planos; trabajo remoto para clientes de EE. UU. desde 2024.")],
    ["2024 – 2025", L("Civil Works Resident", "Residente de obra civil"), "Consorcio RBMJ",
      L("Road work budgeting and earthworks supervision; support inspecting roads and sewerage.", "Presupuesto de rubros viales y supervisión de movimiento de tierras; apoyo en fiscalización de vías y alcantarillado.")],
    [L("Nov 2023 – Feb 2024", "nov 2023 – feb 2024"), L("Public Works Inspector", "Fiscalizador de obras"), "GAD Municipal de Chone",
      L("Verified quantities for progress payments, tracked schedules and prepared design proposals.", "Verificación de cantidades para planillas, seguimiento de avance y propuestas.")],
    ["2023 – 2024", L("Junior Architect (remote)", "Arquitecto junior (remoto)"), "Studio Jorge Ramón Arquitectos",
      L("Urban project development, research and design proposals.", "Desarrollo de proyectos urbanos, investigación y propuestas.")],
    ["2022 – 2024", L("Site Superintendent & Construction Inspector", "Residente y fiscalizador de obra"), "Bastidas Arquitectos S.A.S.",
      L("Supervised residential and commercial construction from structure through finishes.", "Supervisión de obras residenciales y comerciales, de la estructura a los acabados.")],
    [L("Jun 2022 – Dec 2022", "jun 2022 – dic 2022"), L("Construction Resident", "Residente de obra"), "NAOS Inmobiliaria · Constructora",
      L("Assisted inspection of MIDUVI housing and Alba Green Park; structure and finishes.", "Apoyo en la fiscalización de vivienda MIDUVI y Alba Green Park; estructura y acabados.")],
    [L("2021 – Present", "2021 – hoy"), L("Design & Construction Coordination", "Diseño y supervisión de obra"), "Studio Ayllu Design",
      L("Studio started at university: residential design, permit drawings and cost estimates.", "Estudio creado en la universidad: diseño residencial, planos para permisos y presupuestos.")],
    [L("Jun 2021 – Mar 2022", "jun 2021 – mar 2022"), L("Renovation Design & Site Supervision", "Diseño y supervisión de remodelación"), "Garcés & Garcés Constructora",
      L("Interior concept and works coordination for the Kilago Jewelry renovation.", "Concepto interior y coordinación de obra de la joyería Kilago.")],
  ].map(([when, role, where, what]) => `<li><span>${when}</span><div><h3>${role}</h3><b>${where}</b><p>${what}</p></div></li>`).join("")}</ol>`;

/* Índice en columnas: una mitad del libro por cada grupo de proyectos. */
const contents = ranges => {
  const column = (p, i) => `<a class="col${SHORT.includes(p.id) ? " core" : ""}" href="#${p.id}">
    <span class="col-num">${String(i + 1).padStart(2, "0")}</span><i data-thumb="${p.id}-hero"></i>
    <span class="col-head"><b>${esc(p.title)}</b><em>${ranges[i]}</em></span>
    <small>${esc([p.kind, p.year].filter(Boolean).join(" · "))}</small><small class="col-role">${p.id === "casa-imbaya" ? L("Design · Renders · Site supervision", "Diseño · Renders · Dirección de obra") : L("Design · 3D modeling · Renders", "Diseño · Modelado 3D · Renders")}</small></a>`;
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

/* Ficha de caso: lo que un reclutador necesita saber de un proyecto en una sola hoja. */
const CASES = {
  "casa-imbaya": { img: "media/img/imbaya/obra-01-balcon-terminado.jpg",
    challenge: ["A family house on a sloping Andean site in a cool climate.", "Una casa familiar en un terreno andino en pendiente y de clima frío."],
    year: ["2024 · built March 4 – December 20", "2024 · obra del 4 de marzo al 20 de diciembre"],
    decision: ["Three levels with balconies and large openings toward the landscape; timber roof and a stone base.", "Tres niveles con balcones y grandes vanos al paisaje; cubierta de madera y zócalo de piedra."],
    out: ["Elevations · 3D visualizations · construction photo record", "Elevaciones · visualizaciones 3D · registro fotográfico de obra"] },
  "prizma-tower": { img: "media/img/prizma-tower-hero.jpg",
    challenge: ["Combine work, café and housing in one building.", "Reunir trabajo, café y vivienda en un solo edificio."],
    decision: ["Coworking and café at street level, apartments above with balconies facing the mountains.", "Coworking y café en planta baja; departamentos arriba con balcones hacia la montaña."],
    out: ["Exterior and interior visualizations · typical floor plan", "Visualizaciones exteriores e interiores · planta tipo"] },
  "residencia-zamdel": { img: "media/img/residencia-zamdel-render-01.jpg",
    challenge: ["Privacy toward the street and an open social life toward the garden.", "Privacidad hacia la calle y vida social abierta al jardín."],
    decision: ["A composed street front; living and dining open onto a rear terrace.", "Fachada reservada al frente; sala y comedor se abren a una terraza posterior."],
    out: ["Two floor plans · four elevations · 3D visualizations", "Dos plantas · cuatro fachadas · visualizaciones 3D"] },
};
const casefile = (p, info) => {
  const c = CASES[p.id];
  const meta = info.meta.map(([k, v]) => [k, v]);
  if (c.year) meta[4] = [meta[4][0], pick(c.year)];
  const rows = [...meta.slice(3, 5), meta[2], meta[0], meta[1],
    [L("Challenge", "Problema"), pick(c.challenge)], [L("Design decision", "Decisión de diseño"), pick(c.decision)], [L("Deliverables", "Entregables"), pick(c.out)]];
  return slot(`${p.id}-case`, 0, 0, 44, 100, { src: c.img }) +
    `<div class="abs card casefile" style="left:44%;top:0;width:56%;height:100%">` +
    `<div class="eyebrow">${L("Case study", "Caso de estudio")}</div><h2 class="card-title">${esc(p.title)}</h2>` +
    `<dl class="card-facts">${rows.map(([k, v]) => `<div><dt>${esc(k)}</dt><dd>${esc(v)}</dd></div>`).join("")}</dl></div>`;
};

/* Versión compacta: varias fotos y textos por hoja, sin quitar nada.
   El PDF corto (?short) conserva las hojas originales. */
const SHORT_MODE = new URLSearchParams(location.search).has("short");
const chunk = (list, size) => list.length ? [list.slice(0, size), ...chunk(list.slice(size), size)] : [];
const box4 = (l, t, w, h) => `left:${l}%;top:${t}%;width:${w}%;height:${h}%`;

/* Columnas que se llenan solas: el texto toma lo que necesita (arriba y/o abajo)
   y las imágenes ocupan todo lo demás. fillColumns() las acomoda al medir. */
const words = (col, role, left, width, size, inner) =>
  `<div class="abs digest" data-col="${col}" data-role="${role}" data-size="${size}" style="left:${left}%;width:${width}%;top:${role === "head" ? 2.5 : 70}%">${inner}</div>`;
const media = (col, id, l, w, y, h, def) =>
  slot(id, l, y * 60 + 35, w, h * 60, def).replace("<figure ", `<figure data-of="${col}" data-y="${y}" data-h="${h}" `);

/* Las hojas se turnan: una con el texto arriba, la siguiente con las imágenes arriba. */
let turn = 0;
const digest = (p, blocks, first) => {
  const page = turn++;
  const w = 100 / blocks.length;
  const size = blocks.length === 3 ? 1.6 : 1.9;
  return blocks.map((block, c) => {
    const n = first + c, x = c * w, col = `${p.id}-st${n}`;
    const imgs = block.imgs.slice(0, 2).map(key => key === "end"
      ? { key, def: p.closing, r: 1.78, cap: "" }
      : (photo => ({ key, def: { src: photo.src }, r: photo.r, cap: photo.cap }))((key[0] === "w" ? p.works : p.photos)[Number(key.slice(1))]));
    /* Una grande y una pequeña: lado a lado si la columna es ancha o las fotos verticales; si no, una bajo otra. */
    const beside = blocks.length < 3 || imgs.every(i => i.r < 1.15);
    const boxes = imgs.length === 1 ? [[x, w, 0, 1]]
      : beside ? [[x, w * .64, 0, 1], [x + w * .64, w * .36, 0, 1]]
      : [[x, w, 0, .66], [x, w, .66, .34]];
    return words(col, (page + c) % 2 ? "foot" : "head", x + 1.6, w - 3.2, size,
        `<div class="eyebrow">${esc(p.title)} · ${String(n + 1).padStart(2, "0")}</div>` +
        text(`${col}h`, pick(block.h), "h3") +
        block.p.map((par, i) => text(`${col}p${i}`, pick(par), "p")).join("")) +
      imgs.map((img, i) => {
        const [l, bw, y, h] = boxes[i];
        return media(col, `${p.id}-${img.key}`, l + .5, bw - 1, y, h, img.def) +
          (img.cap && !i ? `<button type="button" class="pin" data-pin="${col}" data-y="${y}" data-h="${h}" style="left:${l + 1.2}%;bottom:5%;max-width:${bw - 2.4}%;--n:${i}"><i></i><span>${esc(img.cap)}</span></button>` : "");
      }).join("");
  }).join("");
};

/* Cuatro visualizaciones por hoja, cada una con su pie. */
const quad = (p, list) => list.map((g, n) => {
  const x = (n % 2) * 50, y = Math.floor(n / 2) * 50, tall = list.length === 2 ? 100 : 50;
  return slot(`${p.id}-g-${g.name}`, x + .15, y + .15, 49.7, tall - .3, { src: `media/img/terminal-${g.name}.jpg` }) +
    `<div class="abs render-cap mini" style="left:${x + 1}%;bottom:${100 - y - tall + 1.5}%"><h3>${g.t}</h3><p>${g.x}</p></div>`;
}).join("");

const infoPair = (p, pair, first) => pair.map((n, c) => {
  const i = first + c, x = c * 50, col = `${p.id}-t${i}`;
  const pics = n.pics.length;
  const size = pics ? 1.55 : 2.1;
  return words(col, "head", x + 3, 44, size, `<div class="eyebrow">${esc(p.title)}</div><h3>${n.t}</h3><p>${n.intro}</p>`) +
    n.pics.map((v, k) => media(col, `${col}-${k}`, x + 3 + k * 44 / pics, 44 / pics - .6, 0, 1, { src: `media/img/tesis-${v}.jpg`, contain: true })).join("") +
    (n.items.length ? words(col, "foot", x + 3, 44, size, `<div class="info-grid" style="grid-template-columns:1fr 1fr">` +
      n.items.map(([h, t]) => `<div><h4>${h}</h4><p>${t}</p></div>`).join("") + `</div>`) : "");
}).join("");

/* El texto del dossier va dentro de las hojas de bocetos y planos. */
/* Plantas grandes: sólo un análisis corto debajo. */
const BRIEF = {
  "fachada-este": ["On the platform side, buses dock along a light canopy, with waiting areas behind and shops above.", "Del lado de los andenes, los buses se acoplan bajo una cubierta ligera, con salas de espera detrás y locales arriba."],
  "lamina-cortes": ["Two levels on a mostly 8 m grid: ticket offices and shops below, food court and retail above.", "Dos niveles sobre una retícula de 8 m: boleterías y locales abajo, patio de comidas y comercio arriba."],
  "planta-alta": ["The upper level holds shops, a food court and offices around the courtyard void.", "La planta alta reúne locales, patio de comidas y oficinas alrededor del vacío del patio."],
  "fachada-norte": ["White frames, vertical louvres and brick-toned panels break the long front into smaller volumes.", "Marcos blancos, quiebrasoles verticales y paneles color ladrillo dividen el frente largo en volúmenes pequeños."],
  "planta-implantacion": ["Chosen site: 50,000 m² with gentle slopes and road access. Buses loop one way behind; people arrive from the front through gardens.", "Terreno elegido: 50.000 m², con pendientes suaves y acceso vial. Los buses giran en un solo sentido atrás; las personas llegan por el frente entre jardines."],
  "planta-baja": ["A central courtyard organises the plan: entrance, ticket offices, waiting halls and platforms around it, with passengers and buses kept apart.", "Un patio central ordena la planta: ingreso, boleterías, salas de espera y andenes alrededor, con pasajeros y buses separados."],
};
const DOSSIER = { "planta-alta": [4], "fachada-norte": [1], "fachada-este": [2], "lamina-cortes": [8], "lamina-estructura": [0, 9] };
const more = n => `<h4>${n.t}</h4><p>${n.intro} ${n.items.map(([h, t]) => `<b>${h}:</b> ${t}`).join(" ")}</p>`;

const processPage = (p, col, title, caption, shots, info) =>
  words(col, "head", 3, 94, 2, `<div class="eyebrow">${esc(p.title)} · ${L("Process", "Proceso")}</div><h3>${title}</h3><p>${caption}</p>`) +
  shots.map(([n, l, w]) => media(col, `${p.id}-b${n}`, l, w, 0, 1, { src: `media/img/terminal-boceto-${n}.jpg`, contain: true })).join("") +
  words(col, "foot", 3, 94, 1.6, more(info));

const drawingPair = (p, pair) => pair.map((d, c) => {
  const x = pair.length === 1 ? 14 : c * 50 + .5, w = pair.length === 1 ? 72 : 49, col = `${p.id}-d-${d.name}`;
  return media(col, col, x, w, 0, 1, { src: `media/img/terminal-${d.name}.jpg`, contain: true }) +
    words(col, "foot", x + 2, w - 4, 1.5, `<div class="eyebrow">${esc(p.title)} · ${L("Drawings", "Planos")}</div><h3>${d.t}</h3><p>${BRIEF[d.name] ? pick(BRIEF[d.name]) : d.x}</p>` + (BRIEF[d.name] ? [] : DOSSIER[d.name] || []).map(i => more(p.info[i])).join(""));
}).join("");

function fillColumns() {
  book.querySelectorAll(".digest[data-col]").forEach(first => {
    const sheet = first.parentElement, col = first.dataset.col, H = sheet.clientHeight;
    if (!H || first !== sheet.querySelector(`.digest[data-col="${col}"]`)) return;
    const head = sheet.querySelector(`.digest[data-col="${col}"][data-role="head"]`);
    const foot = sheet.querySelector(`.digest[data-col="${col}"][data-role="foot"]`);
    const shots = sheet.querySelectorAll(`[data-of="${col}"]`);
    const boxes = [head, foot].filter(Boolean);
    const tall = el => el ? el.offsetHeight / H * 100 : 0;
    let size = +first.dataset.size;
    boxes.forEach(el => el.style.fontSize = `${size}cqw`);
    /* La letra baja sólo si el texto no dejaría sitio a las imágenes. */
    while (size > .9 && tall(head) + tall(foot) > (shots.length ? 48 : 90)) {
      size -= .05;
      boxes.forEach(el => el.style.fontSize = `${size}cqw`);
    }
    const top = head ? 2.5 + tall(head) + 2.5 : 0;
    const bottom = foot ? 97.5 - tall(foot) - 2 : 100;
    if (foot) foot.style.top = `${shots.length ? 97.5 - tall(foot) : top + 2}%`;
    shots.forEach(el => {
      el.style.top = `${top + el.dataset.y * (bottom - top) + .4}%`;
      el.style.height = `${el.dataset.h * (bottom - top) - .8}%`;
    });
    sheet.querySelectorAll(`[data-pin="${col}"]`).forEach(el => {
      el.style.bottom = `${100 - top - (+el.dataset.y + +el.dataset.h) * (bottom - top) + 1.6}%`;
    });
  });
}

const compactPages = (p, pages, extra, sheets) => {
  const page = html => ({ html, core: false });
  if (p.boards) {
    const at = k => pages.find(x => x.k === k);
    const g = names => page(quad(p, names.map(n => p.gallery.find(x => x.name === n))));
    const d = names => page(drawingPair(p, names.map(n => p.drawings.find(x => x.name === n))));
    /* La chakana: concepto y diagrama grandes, la descripción a un lado. */
    const chakana = page(
      slot(`${p.id}-b1`, .5, 2, 29, 96, { src: "media/img/terminal-boceto-1.jpg", contain: true }) +
      slot(`${p.id}-b2`, 30, 2, 45.5, 96, { src: "media/img/terminal-boceto-2.jpg", contain: true }) +
      `<div class="abs sheet-side fit" style="left:76%;top:0;width:24%;height:100%">` +
      `<div class="eyebrow">${esc(p.title)} · ${L("Process", "Proceso")}</div>` +
      `<h2 class="sheet-title">${L("Starting from the chakana", "La chakana como origen")}</h2>` +
      `<p class="sheet-text">${L("The Andean cross is split into planes and reconnected around an open centre, which becomes the courtyard that organises the spaces.", "La cruz andina se divide en planos y se reconecta en torno a un centro libre, que se vuelve el patio que organiza los espacios.")}</p>` +
      `<p class="sheet-text">${p.info[5].intro.replace(/\s*(Artwork|Obra|Pintura|Imagen)\b[^.]*\.$/, "")}</p></div>`);
    const volume = page(processPage(p, `${p.id}-pr2`, L("From grid to volume", "De la trama al volumen"),
      L("The cross sets the plan: main entrance, courtyard, circulation axes and platforms. Extrusion gives the volume.", "La cruz define la planta: ingreso, patio, ejes de circulación y andenes. La extrusión da el volumen."),
      [[3, 3, 47], [4, 51, 46]], p.info[6]));
    return [at("pan"), at("open"), volume, chakana, g(["bays", "street", "hall", "platforms"]),
      at("tall"), g(["mezzanine", "dusk"]),
      d(["planta-alta", "fachada-norte"]), d(["planta-implantacion", "planta-baja"]), d(["fachada-este", "lamina-cortes"]), at("lamina-estructura")];
  }
  const size = extra.blocks.length === 4 ? 2 : 3;
  const stories = chunk(extra.blocks, size).map((blocks, k) => page(digest(p, blocks, k * size)));
  /* Cada plano o lámina en su propia hoja, grande y con la descripción al lado. */
  const plates = sheets.map((s, i) => page(sheet(p)(s, i)));
  const front = pages.filter(x => !/^(story|sheet)/.test(x.k || ""));
  /* En Bamboo Paradise y Prizma Tower las láminas van antes que los capítulos. */
  return ["bamboo-paradise", "prizma-tower"].includes(p.id) ? [...front, ...plates, ...stories] : [...front, ...stories, ...plates];
};

const ROLES = {
  "casa-imbaya": ["I designed, documented and rendered the house and supervised its construction", "Diseñé, documenté y rendericé la casa y supervisé su obra"],
  "new-bus-terminal": ["My thesis: I analysed the site, designed the terminal and prepared sketches, drawings and visualizations", "Mi tesis: analicé el sitio, diseñé la terminal y preparé bocetos, planos y visualizaciones"],
  "residencia-zamdel": ["I designed the house, modelled it in 3D and rendered it, with two floor plans and four elevations", "Diseñé la casa, la modelé en 3D y la rendericé, con dos plantas y cuatro fachadas"],
  "marea-verde": ["I designed two lofts linked by a boardwalk, modelled and rendered them", "Diseñé dos lofts unidos por una pasarela, los modelé y rendericé"],
  "prizma-tower": ["I designed the mixed-use building, modelled it in 3D and rendered it", "Diseñé el edificio de uso mixto, lo modelé en 3D y lo rendericé"],
  "residencia-entre-bosques": ["I designed the single-level house, modelled it and rendered it", "Diseñé la casa de una planta, la modelé y la rendericé"],
  "tropical-plaza": ["I designed the bamboo-roofed retail concept, modelled it and rendered it", "Diseñé el concepto comercial con cubierta de bambú, lo modelé y lo rendericé"],
  "bamboo-paradise": ["I designed the guadua retreat, modelled it and rendered it", "Diseñé el refugio de guadúa, lo modelé y lo rendericé"],
};
/* "core" marca las páginas del PDF corto para reclutadores. */
const project = (p, i) => {
  const core = CASES[p.id] !== undefined; // proyectos con ficha de caso
  const extra = window.STORY[p.id];
  const role = pick(ROLES[p.id] || ["I designed, modelled in 3D and rendered the project", "Diseñé, modelé en 3D y rendericé el proyecto"]);
  const info = { ...p, meta: p.meta.map((row, n) => (n === 0 ? [row[0], role] : row)) };
  // Prizma: sin área ni planta baja hasta verificar esa lámina (calles que no son de Papallacta)
  if (p.id === "prizma-tower") info.meta = info.meta.filter(([, v]) => v !== "190 m²");
  if (extra.desc) info.desc = pick(extra.desc);
  if (!p.hero.video && p.closing?.video) info.hero = p.closing;
  const sheets = p.sheets.filter(s => !/esquema-volumetrico|planta-baja/.test(s.src));
  const plan = s => /zamdel-(planta|fachadas)/.test(s.src);
  const pages = [
    /* Si hay vista frontal, ella abre el proyecto y los renders van enseguida. */
    ...(p.panorama ? [{ k: "pan", id: p.id, html: heading(esc(p.title), L("Street elevation", "Vista frontal")) + `<div class="abs info fit" style="left:52%;top:6%;width:43%;height:16%"><p>${L("The long front seen from the street: a glazed central entrance framed by two raised volumes.", "El frente largo desde la calle: un ingreso central vidriado entre dos volúmenes elevados.")}</p></div>` + slot(`${p.id}-pan`, 0, 24, 100, 75.6, { src: p.panorama }), core: false }] : []),
    { k: "open", id: p.panorama ? undefined : p.id, html: opening(info, i), core: false },
    ...(p.gallery || []).map(g => ({ k: g.name, core: false, html: g.wide
      ? heading(esc(p.title), g.t) + `<div class="abs info fit" style="left:52%;top:6%;width:43%;height:16%"><p>${g.x}</p></div>` +
        slot(`${p.id}-g-${g.name}`, 0, 24, 100, 76, { src: `media/img/terminal-${g.name}.jpg` })
      : slot(`${p.id}-g-${g.name}`, 0, 0, 100, 100, { src: `media/img/terminal-${g.name}.jpg` }) +
        `<div class="abs render-cap"><h3>${g.t}</h3><p>${g.x}</p></div>` })),
    ...(p.tall ? [{ k: "tall", core: false, html: heading(esc(p.title), L("Life inside and at the platforms", "La vida dentro y en los andenes")) +
      `<div class="abs info fit" style="left:62%;top:5%;width:34%;height:18%"><p>${L("Entrance ramps and stairs, the covered platform walk, the stair to the upper floor and craft stalls inside the concourse.", "Rampas y gradas de ingreso, el paso cubierto de andenes, la escalera a la planta alta y la venta de artesanías en el vestíbulo.")}</p></div>` +
      p.tall.map((v, k) => slot(`${p.id}-${v}`, k * 25.15, 24, 24.55, 76, { src: `media/img/terminal-${v}.jpg` })).join("") }] : []),
    ...(core ? [{ html: casefile(p, info), core }] : []),
    ...(p.id === "casa-imbaya" ? [{ html: compare(info), core }] : []),
    ...extra.blocks.map((block, n) => ({ k: `story${n}`, html: story(info, block, n, extra.blocks.length), core: (p.id === "casa-imbaya" && n === 2) || (p.id === "prizma-tower" && n === 0) })),
    ...sheets.map((x, n) => ({ k: `sheet${n}`, html: sheet(p)(x, n), core: plan(x) })),
    /* Dossier de la tesis: texto y gráficos. */
    ...(p.info || []).map((n, i) => ({ k: `info${i}`, core: false, html: heading(esc(p.title), n.t) +
      `<div class="abs info fit" style="left:5%;top:23%;width:90%;height:12%"><p>${n.intro}</p></div>` +
      n.pics.map((v, k) => slot(`${p.id}-t${i}-${k}`, 5 + k * 90 / n.pics.length, 37, 90 / n.pics.length - 1, n.items.length ? 30 : 58, { src: `media/img/tesis-${v}.jpg`, contain: true })).join("") +
      (n.items.length ? `<div class="abs info fit" style="left:5%;top:${n.pics.length ? 69 : 40}%;width:90%;height:${n.pics.length ? 29 : 54}%"><div class="info-grid" style="grid-template-columns:repeat(${n.pics.length ? n.items.length : 2},1fr)">` +
        n.items.map(([h, x]) => `<div><h3>${h}</h3><p>${x}</p></div>`).join("") + `</div></div>` : "") })),
    /* Proceso: dos páginas, dos bocetos en cada una. */
    ...(p.boards ? [
      { k: "chakana", title: L("Starting from the chakana", "La chakana como origen"), pics: [[1, 3, 24, 30, 72], [2, 35, 24, 62, 52]], at: "left:35%;top:79%;width:62%;height:17%",
        x: L("The Andean cross is split into planes and reconnected around an open centre, which becomes the courtyard that organises the spaces.", "La cruz andina se divide en planos y se reconecta en torno a un centro libre, que se vuelve el patio que organiza los espacios.") },
      { k: "volume", title: L("From grid to volume", "De la trama al volumen"), pics: [[3, 3, 24, 47, 56], [4, 51, 24, 46, 56]], at: "left:5%;top:83%;width:90%;height:13%",
        x: L("The cross sets the plan: main entrance, courtyard, circulation axes and platforms. Extrusion gives the volume.", "La cruz define la planta: ingreso, patio, ejes de circulación y andenes. La extrusión da el volumen.") },
    ].map(s => ({ k: s.k, core: false, html: heading(`${esc(p.title)} · ${L("Process", "Proceso")}`, s.title) +
      s.pics.map(([n, x, y, w, h]) => slot(`${p.id}-b${n}`, x, y, w, h, { src: `media/img/terminal-boceto-${n}.jpg`, contain: true })).join("") +
      `<div class="abs info fit" style="${s.at}"><p>${s.x}</p></div>` })) : []),
    /* Planos del anteproyecto, enteros, con su descripción al lado. */
    ...(p.drawings || []).map(d => ({ k: d.name, core: false, html:
      slot(`${p.id}-d-${d.name}`, 0, 0, 72, 100, { src: `media/img/terminal-${d.name}.jpg`, contain: true }) +
      `<div class="abs sheet-side fit" style="left:72%;top:0;width:28%;height:100%"><div class="eyebrow">${esc(p.title)} · ${L("Drawings", "Planos")}</div><h2 class="sheet-title">${d.t}</h2><p class="sheet-text">${d.x}</p></div>` })),
  ];
  if (!SHORT_MODE) return compactPages(p, pages, extra, sheets);
  if (!p.order) return pages;
  const at = x => { const n = p.order.indexOf(x.k); return n < 0 ? p.order.length : n; };
  return pages.sort((x, y) => at(x) - at(y));
};

/* La prueba más fuerte: lo dibujado, lo visualizado y lo construido, lado a lado. */
const compare = p => heading(`${esc(p.title)} · ${L("Design to construction", "Del diseño a la obra")}`, L("Drawn, visualized, built", "Dibujado, visualizado, construido")) +
  `<div class="abs compare">${[
    ["media/img/imbaya/fachada-frontal.jpg", L("1 · Elevation drawing", "1 · Dibujo de fachada"), L("Presentation elevation: levels and openings", "Fachada de presentación: niveles y vanos"), "contain"],
    ["media/img/casa-imbaya-hero.jpg", L("2 · Design visualization", "2 · Visualización del diseño"), L("Design-stage image; built finishes differ", "Imagen de diseño; los acabados construidos difieren"), ""],
    ["media/img/imbaya/obra-10-balcon-social.jpg", L("3 · Built work", "3 · Obra construida"), L("Site photograph", "Fotografía de obra"), ""],
  ].map(([src, t, note, fit]) => `<figure><img src="${src}" alt="${t}" class="${fit}"><figcaption><b>${t}</b><span>${note}</span></figcaption></figure>`).join("")}</div>`;

const process_ = () =>
  heading(L("My process", "Cómo trabajo"), L("From concept to completion", "De la idea a la obra")) +
  at(64, 9.5, 31, `<p class="process-lead">${L("From the first idea to the built space.", "De la primera idea a la materialización del espacio.")}</p>`, "rise") +
  `<ol class="steps process">${DATA.steps.map((s, i) => `<li><img src="media/img/process/${i + 1}.jpg" alt="" loading="lazy"><div><span>${esc(s.n)}</span><h3>${esc(s.title)}</h3><p class="small">${esc(s.text)}</p></div></li>`).join("")}</ol>`;

const closing = () => {
  const facts = [
    [L("Name", "Nombre"), "José Miguel Reina Delgado"],
    [L("Profile", "Perfil"), L("Architectural Designer · Visualization Specialist · 3D Modeling & CAD Drafting", "Especialista en visualización arquitectónica · Artista 3D · Diseñador arquitectónico")],
    [L("Education", "Título"), L("Architecture, Universidad Central del Ecuador, 2018–2022 · degree awarded 2024", "Arquitectura, Universidad Central del Ecuador, 2018–2022 · título 2024")],
    [L("Experience", "Trayectoria"), L("Construction supervision · architectural visualization", "Supervisión de obra · visualización arquitectónica")],
    [L("Software", "Software"), "SketchUp · Revit · AutoCAD · Lumion · Enscape · V-Ray · Photoshop"],
    [L("Languages", "Idiomas"), L("Spanish (native) · English (conversational)", "Español (nativo) · Inglés (conversacional)")],
  ];
  const links = [
    [L("Email", "Correo"), EMAIL, `mailto:${EMAIL}`],
    ["WhatsApp", PHONE, `https://wa.me/${PHONE.replace(/\D/g, "")}`],
    [L("Phone", "Teléfono"), PHONE, `tel:${PHONE.replace(/\s/g, "")}`],
    [L("Location", "Ubicación"), "Chone, Ecuador · UTC−5", "https://www.google.com/maps/search/?api=1&query=Chone%2C+Ecuador"],
    [L("ATS Resume", "CV ATS"), L("One column, plain text (PDF)", "Una columna, solo texto (PDF)"), "media/CV-Jose-Miguel-Reina.pdf"],
    [L("Visual Resume", "CV visual"), L("Editorial version with photo (PDF)", "Versión editorial con foto (PDF)"), "media/CV-Jose-Miguel-Reina-Visual.pdf"],
  ];
  return slot("v7-face", 0, 0, 36, 100, DATA.profile) +
    `<div class="abs card" style="left:36%;top:0;width:64%;height:100%">` +
    `<div class="eyebrow">${L("On-site: full-time · Remote: 20–30 h/week", "Presencial: tiempo completo · Remoto: 20–30 h/semana")}</div>` +
    text("v7-thanks", L("Thank you. It will always be a pleasure to work together.", "Gracias. Siempre será un gusto trabajar juntos."), "h2", "card-title") +
    `<dl class="card-facts">${facts.map(([k, v]) => `<div><dt>${k}</dt><dd>${v}</dd></div>`).join("")}</dl>` +
    `<div class="card-links">${links.map(([k, v, href, mode]) => `<a href="${href}" ${mode || 'target="_blank" rel="noopener"'}><b>${k}</b><span>${v}</span></a>`).join("")}</div>` +
    `</div>`;
};

/* ---------- Versión para reclutador ---------- */
const rcText = (l, t, w, h, inner, cls = "") => `<div class="abs rc ${cls}" style="left:${l}%;top:${t}%;width:${w}%;height:${h}%">${inner}</div>`;
const rcHead = (eyebrow, title) => `<div class="eyebrow">${eyebrow}</div><h2>${title}</h2>`;
const rcFacts = rows => `<dl>${rows.map(([k, v]) => `<div><dt>${k}</dt><dd>${v}</dd></div>`).join("")}</dl>`;
const shot = (id, l, t, w, h, src, contain) => slot(`rc-${id}`, l, t, w, h, { src: `media/img/${src}.jpg`, contain });

const recruiterPages = () => {
  const T = (n, en, es) => `${L("Case 01 · Bus terminal, Otavalo", "Caso 01 · Terminal terrestre, Otavalo")} · ${n}/6 · ${L(en, es)}`;
  const casa = DATA.projects.find(p => p.id === "casa-imbaya");
  const list = [
    { html: cover() }, { html: glance() },
    { id: "new-bus-terminal", html: shot("aerial", 0, 0, 62, 100, "terminal-aerial") + rcText(62, 0, 38, 100,
      rcHead(T(1, "Context", "Contexto"), L("New Bus Terminal", "Nuevo Terminal Terrestre")) +
      `<p>${L("This is my undergraduate thesis at Universidad Central del Ecuador (2023). Otavalo's existing terminal sat next to the historic centre without enough capacity: buses and pedestrians shared local streets, with no proper waiting areas or platforms. I set out to reorganise regional transport and give the city a civic plaza.", "Es mi tesis de grado en la Universidad Central del Ecuador (2023). La terminal existente de Otavalo estaba junto al centro histórico y sin capacidad suficiente: buses y peatones compartían las calles, sin salas de espera ni andenes adecuados. Me propuse reordenar el transporte regional y dar a la ciudad una plaza cívica.")}</p>` +
      rcFacts([[L("Status", "Estado"), L("Academic proposal, unbuilt", "Propuesta académica, no construida")], [L("Site", "Terreno"), "50,000 m²"],
        [L("My contribution", "Mi aporte"), L("Site analysis, architectural design, sketches, drawings, visualizations", "Análisis del sitio, diseño, bocetos, planos, visualizaciones")], [L("Tools", "Herramientas"), L("SketchUp · Revit · Photoshop · AI-assisted visualization", "SketchUp · Revit · Photoshop · visualización asistida por IA")]]), "side") },
    { html: shot("b1", .5, 2, 22, 96, "terminal-boceto-1", true) + shot("b2", 23, 2, 44, 96, "terminal-boceto-3", true) + rcText(68, 0, 32, 100,
      rcHead(T(2, "Site and concept", "Sitio y concepto"), L("Site, chakana and form", "Sitio, chakana y forma")) +
      `<p>${L("I compared three sites on ten variables, including access, topography, risks, area and infrastructure, and chose about 50,000 m² with better slopes, utilities and road links on the Pan-American North highway.", "Comparé tres terrenos con diez variables, entre ellas accesos, topografía, riesgos, área e infraestructura, y elegí unos 50.000 m² con mejores pendientes, servicios y vías sobre la Panamericana Norte.")}</p>` +
      `<p>${L("For the form I reinterpreted the chakana, the Andean stepped cross: I split it into planes and reconnected it around an open centre that became the courtyard.", "Para la forma reinterpreté la chakana, la cruz escalonada andina: la dividí en planos y la reconecté en torno a un centro libre que se volvió el patio.")}</p>` +
      `<p>${L("I then developed the volume step by step: a proportional grid, circulation axes through the courtyard and an extrusion that follows the programme.", "Luego desarrollé el volumen por pasos: una malla de proporción, ejes de circulación por el patio y una extrusión según el programa.")}</p>`, "side") },
    { html: shot("site", 0, 0, 66, 100, "terminal-planta-implantacion", true) + rcText(66, 0, 34, 100,
      rcHead(T(3, "Site plan and circulation", "Implantación y circulación"), L("Two movement systems", "Dos sistemas de movimiento")) +
      `<p>${L("I planned passenger and bus circulation separately to reduce conflicts.", "Planifiqué por separado la circulación de pasajeros y de buses para reducir conflictos.")}</p>` +
      rcFacts([[L("Passengers", "Pasajeros"), L("Entrance → information → tickets → waiting → platform", "Ingreso → información → boletería → espera → andén")],
        [L("Buses", "Buses"), L("Entry → manoeuvring → drop-off → boarding → exit", "Ingreso → maniobra → desembarco → embarque → salida")],
        [L("Arrival", "Llegada"), L("Cars and pedestrians from the front, through parking and gardens; bus yard behind", "Autos y peatones por el frente, entre parqueos y jardines; patio de buses atrás")]]), "side") },
    { html: shot("ground", .5, 0, 49, 74, "terminal-planta-baja", true) + shot("upper", 50.5, 0, 49, 74, "terminal-planta-alta", true) +
      rcText(0, 75, 50, 25, rcHead(T(4, "Floor plans", "Plantas"), L("Ground floor +0.80", "Planta baja +0,80")) + `<p>${L("I organised entrance, ticket offices, waiting halls and platforms around one central courtyard, so people orient themselves from a single space.", "Organicé ingreso, boleterías, salas de espera y andenes alrededor de un patio central, para orientarse desde un solo espacio.")}</p>`) +
      rcText(50, 75, 50, 25, rcHead("&nbsp;", L("Upper floor +5.00", "Planta alta +5,00")) + `<p>${L("I placed shops, a food court and offices around the courtyard void.", "Ubiqué locales, patio de comidas y oficinas alrededor del vacío del patio.")}</p>`) },
    { html: shot("sections", .5, 0, 49, 74, "terminal-lamina-cortes", true) + shot("north", 50.5, 0, 49, 37, "terminal-fachada-norte-crop", true) + shot("east", 50.5, 37, 49, 37, "terminal-fachada-este-crop", true) +
      rcText(0, 75, 50, 25, rcHead(T(5, "Sections and elevations", "Cortes y fachadas"), L("Sections B-B and C-C", "Cortes B-B y C-C")) + `<p>${L("I developed two levels on a mostly 8 m grid, with a steel frame on reinforced-concrete footings.", "Desarrollé dos niveles sobre una retícula mayormente de 8 m, con estructura metálica sobre zapatas de hormigón armado.")}</p>`) +
      rcText(50, 75, 50, 25, rcHead("&nbsp;", L("North and east elevations", "Fachadas norte y este")) + `<p>${L("I used white frames, vertical louvres and brick-toned panels to break the long front into smaller volumes.", "Usé marcos blancos, quiebrasoles verticales y paneles color ladrillo para dividir el frente largo en volúmenes menores.")}</p>`) },
    { html: shot("street", 0, 0, 100, 58, "terminal-street") + shot("bays", 0, 58.4, 34.8, 41.6, "terminal-bays") + shot("dusk", 35.2, 58.4, 34.8, 41.6, "terminal-dusk") +
      rcText(70, 58, 30, 42, rcHead(T(6, "Proposal", "Propuesta"), L("One legible civic building", "Un edificio cívico legible")) +
      `<p>${L("Transport, waiting, commerce and a public plaza share one courtyard building. The images are AI-assisted concept visualizations; the drawings govern layout and dimensions.", "Transporte, espera, comercio y plaza pública comparten un edificio con patio. Las imágenes son visualizaciones conceptuales asistidas por IA; los planos mandan en distribución y medidas.")}</p>`, "side") },
    { id: "casa-imbaya", html: shot("casa", 0, 0, 62, 100, "casa-imbaya-hero") + rcText(62, 0, 38, 100,
      rcHead(L("Case 02 · Built work", "Caso 02 · Obra construida"), "Casa Imbaya") +
      `<p>${L("I designed, documented and rendered this house and supervised its construction. On a sloping Andean site with a cool climate, I set three levels with balconies and large openings to the landscape, a double-height living space with a stone fireplace, exposed brick, a timber roof and a stone base.", "Diseñé, documenté y rendericé esta casa y supervisé su obra. En un terreno andino en pendiente y de clima frío planteé tres niveles con balcones y grandes vanos al paisaje, un área social de doble altura con chimenea de piedra, ladrillo visto, cubierta de madera y zócalo de piedra.")}</p>` +
      rcFacts([[L("Location", "Ubicación"), "Otavalo, Ecuador · 335 m²"], [L("Built", "Obra"), L("March 4 – December 20, 2024", "4 de marzo – 20 de diciembre de 2024")],
        [L("Tools", "Herramientas"), "SketchUp · Revit · AutoCAD · Lumion · Enscape · V-Ray"]]), "side") },
    { html: compare(casa) },
    { html: shot("o2", 0, 0, 34.8, 49.6, "imbaya/obra-02-montaje-estructura") + shot("o5", 35.2, 0, 34.8, 49.6, "imbaya/obra-05-losa-entrepiso") +
      shot("o4", 0, 50.4, 34.8, 49.6, "imbaya/obra-04-mamposteria-ladrillo") + shot("o10", 35.2, 50.4, 34.8, 49.6, "imbaya/obra-10-balcon-social") + rcText(70, 0, 30, 100,
      rcHead(L("Case 02 · On site", "Caso 02 · En obra"), L("From drawings to the finished house", "Del plano a la casa terminada")) +
      `<p>${L("On site I checked progress and build quality through steel frame erection, the upper-floor slab over welded wire mesh, brick infill and finishes.", "En obra controlé el avance y la calidad: montaje de la estructura metálica, losa de entrepiso sobre malla electrosoldada, mampostería de ladrillo y acabados.")}</p><p>${L("These four images are real site photographs.", "Las cuatro imágenes son fotografías reales de obra.")}</p>`, "side") },
    { id: "residencia-zamdel", html: shot("zplan", 0, 0, 68, 100, "residencia-zamdel-planta", true) + rcText(68, 0, 32, 100,
      rcHead(L("Case 03 · Design visualization", "Caso 03 · Visualización de diseño"), "Residencia Zamdel") +
      `<p>${L("I designed, modelled and rendered this house. I kept study, hall and garage toward the street and opened living, dining and kitchen to a rear terrace, with three bedrooms and a family room upstairs.", "Diseñé, modelé y rendericé esta casa. Dejé estudio, hall y garaje hacia la calle y abrí sala, comedor y cocina hacia una terraza posterior; arriba, tres dormitorios y una sala familiar.")}</p>` +
      rcFacts([[L("Location", "Ubicación"), "Cumbayá, Quito · 437 m²"], [L("Year", "Año"), "2025"], [L("Tools", "Herramientas"), "SketchUp · Revit · AutoCAD · Lumion · Enscape · V-Ray"]]), "side") },
    { html: shot("zelev", 0, 0, 58, 74, "residencia-zamdel-fachadas", true) + shot("zfront", 58.4, 0, 41.6, 49.6, "residencia-zamdel-poster") + shot("zrear", 58.4, 50.4, 41.6, 49.6, "residencia-zamdel-render-02") +
      rcText(0, 75, 58, 25, rcHead(L("Case 03 · Drawings and views", "Caso 03 · Planos y vistas"), L("Four elevations, matching views", "Cuatro fachadas y vistas que coinciden")) +
      `<p>${L("Front: carport, timber louvres and planters. Rear: full-height glazing to living and dining.", "Frente: cochera, lamas de madera y jardineras. Atrás: ventanales de piso a techo en sala y comedor.")}</p>`) },
    { html: closing() },
  ];
  return list.map(page => ({ ...page, core: true }));
};

const PAGES = SHORT_MODE ? recruiterPages() : [
  { html: cover(), core: true }, { html: glance(), core: true }, { html: about() }, { html: "" }, { html: experience(), core: true },
  ...DATA.projects.flatMap(project),
  { html: process_(), tail: true }, { html: closing(), core: true },
];

if (!SHORT_MODE) {
  const starts = DATA.projects.map(p => PAGES.findIndex(page => page.id === p.id) + 1);
  const lastProjectPage = PAGES.findIndex(page => page.tail);
  PAGES[3].html = contents(starts.map((from, i) => `${from}–${i + 1 < starts.length ? starts[i + 1] - 1 : lastProjectPage}`));
}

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
  const src = def?.src || "";
  el.dataset.kind = !full || own || /profile|process|\.mp4/.test(src) ? ""
    : /\/obra-/.test(src) ? L("Site photograph", "Fotografía de obra")
    : /tesis-/.test(src) ? L("Thesis material", "Material de tesis")
    : /terminal-|new-bus/.test(src) && !/boceto|planta|fachada|lamina/.test(src) ? L("AI-assisted concept visualization", "Visualización conceptual asistida por IA")
    : /boceto/.test(src) ? L("Process sketch", "Boceto de proceso")
    : /terminal-(planta|fachada|lamina)/.test(src) ? L("Original thesis drawing", "Plano original de tesis")
    : /planta|fachada|lamina|esquema/.test(src) ? L("Presentation drawing", "Dibujo de presentación")
    : L("3D visualization", "Visualización 3D");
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
  const owner = DATA.projects.find(p => url.includes(p.id) || el.dataset.id.startsWith(p.id));
  const file = url.split("/").pop().replace(/\.\w+$/, "").replace(/[-_]+/g, " ");
  img.alt = /profile/.test(url) ? "José Miguel Reina" : [el.dataset.kind, owner?.title, file].filter(Boolean).join(" · ");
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
  fillColumns();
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
