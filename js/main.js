const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

function el(tag, cls, html) {
  const e = document.createElement(tag);
  if (cls) e.className = cls;
  if (html) e.innerHTML = html;
  return e;
}

// Immagine con placeholder se il file manca
function safeImage(src, alt, cls, lazy) {
  const img = new Image();
  img.src = src; img.alt = alt; img.draggable = false;
  if (cls) img.className = cls;
  if (lazy) img.loading = "lazy";
  img.onerror = () => {
    const ph = el("div", "ph " + (cls || ""), "<span>Inserire foto qui</span><small>" + src + "</small>");
    ph.setAttribute("role", "img"); ph.setAttribute("aria-label", alt);
    img.replaceWith(ph);
  };
  return img;
}

// Carosello riutilizzabile
function createCarousel(images, label, alt, opts = {}) {
  const root = el("div", "carousel " + (opts.cls || ""));
  root.tabIndex = 0;
  root.setAttribute("role", "region");
  root.setAttribute("aria-roledescription", "carosello");
  root.setAttribute("aria-label", label);
  const slides = el("div", "slides");
  const items = images.map((src, k) => {
    const s = el("div", "slide");
    s.setAttribute("role", "group"); s.setAttribute("aria-label", (k + 1) + " di " + images.length);
    s.appendChild(safeImage(src, alt + " – foto " + (k + 1), "", k > 0));
    slides.appendChild(s); return s;
  });
  root.appendChild(slides);
  if (opts.overlay) root.appendChild(opts.overlay);

  let i = 0, timer = null, dots = [];
  const show = (n) => {
    i = (n + images.length) % images.length;
    items.forEach((s, k) => { s.classList.toggle("on", k === i); s.setAttribute("aria-hidden", k !== i); });
    dots.forEach((d, k) => { d.classList.toggle("on", k === i); d.setAttribute("aria-current", k === i); });
  };
  if (images.length > 1) {
    const prev = el("button", "arrow prev", "‹"), next = el("button", "arrow next", "›");
    prev.setAttribute("aria-label", "Foto precedente"); next.setAttribute("aria-label", "Foto successiva");
    prev.onclick = () => show(i - 1); next.onclick = () => show(i + 1);
    const dotWrap = el("div", "dots");
    dots = images.map((_, k) => {
      const d = el("button"); d.setAttribute("aria-label", "Vai alla foto " + (k + 1));
      d.onclick = () => show(k); dotWrap.appendChild(d); return d;
    });
    root.append(prev, next, dotWrap);
  }
  show(0);

  root.addEventListener("keydown", (e) => {
    if (e.key === "ArrowLeft") { e.preventDefault(); show(i - 1); }
    if (e.key === "ArrowRight") { e.preventDefault(); show(i + 1); }
  });
  let x0 = null;
  root.addEventListener("pointerdown", (e) => { x0 = e.clientX; });
  root.addEventListener("pointerup", (e) => {
    if (x0 === null) return;
    const dx = e.clientX - x0; x0 = null;
    if (Math.abs(dx) > 40) show(dx < 0 ? i + 1 : i - 1);
  });
  if (opts.autoplay && images.length > 1 && !reduced) {
    const stop = () => clearInterval(timer);
    const start = () => { stop(); timer = setInterval(() => show(i + 1), opts.autoplay); };
    start();
    root.addEventListener("mouseenter", stop); root.addEventListener("mouseleave", start);
    root.addEventListener("focusin", stop); root.addEventListener("focusout", start);
  }
  return root;
}

document.getElementById("logo-slot").appendChild(safeImage(SITE.logo, "Logo A Casa di Franca", "logo"));

const heroText = el("div", "hero-text", "<h1>Benvenuti a casa di Franca</h1>");
document.getElementById("home").appendChild(
  createCarousel(SITE.heroImages, "Fotografie del B&B", "A Casa di Franca", { cls: "hero", autoplay: 6000, overlay: heroText })
);

document.getElementById("about-slot").appendChild(safeImage(SITE.aboutImage, "Interno di A Casa di Franca", "about-img", true));

// Camere generate dall'elenco ROOMS
const list = document.getElementById("rooms-list");
ROOMS.forEach((r, k) => {
  const art = el("article", "room" + (k % 2 ? " rev" : ""));
  art.setAttribute("aria-labelledby", "room-" + r.id);
  art.appendChild(createCarousel(r.images, "Fotografie della camera " + r.name, "Camera " + r.name));
  art.appendChild(el("div", "room-text",
    '<p class="room-type">' + r.type + '</p><h3 id="room-' + r.id + '">' + r.name + '</h3><span class="rule" aria-hidden="true"></span><p>' + r.description + "</p>"));
  list.appendChild(art);
});

document.getElementById("f-year").textContent = new Date().getFullYear();
document.getElementById("f-cin").textContent = SITE.cin;
const mail = document.getElementById("f-email");
mail.textContent = SITE.email; mail.href = "mailto:" + SITE.email;

const burger = document.getElementById("burger"), menu = document.getElementById("menu");
const setMenu = (open) => {
  menu.classList.toggle("open", open);
  burger.setAttribute("aria-expanded", open);
  burger.setAttribute("aria-label", open ? "Chiudi menu" : "Apri menu");
};
burger.onclick = () => setMenu(!menu.classList.contains("open"));
menu.querySelectorAll("a").forEach((a) => a.addEventListener("click", () => setMenu(false)));
document.querySelector(".brand").addEventListener("click", () => setMenu(false));
