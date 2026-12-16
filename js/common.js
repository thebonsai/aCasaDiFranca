// Funzioni condivise da tutte le pagine (menu, logo, footer, immagini con placeholder)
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

document.getElementById("logo-slot").appendChild(safeImage(SITE.logo, "Logo A Casa di Franca", "logo"));

document.getElementById("f-year").textContent = new Date().getFullYear();
document.getElementById("f-cin").textContent = SITE.cin;
const mail = document.getElementById("f-email");
mail.textContent = SITE.email; mail.href = "mailto:" + SITE.email;

const tel = document.getElementById("f-phone");
if (tel) {
  tel.textContent = SITE.phone;
  tel.href = "tel:" + SITE.phone.replace(/[^+\d]/g, "");
}

const burger = document.getElementById("burger"), menu = document.getElementById("menu");
const setMenu = (open) => {
  menu.classList.toggle("open", open);
  burger.setAttribute("aria-expanded", open);
  burger.setAttribute("aria-label", open ? "Chiudi menu" : "Apri menu");
};
burger.onclick = () => setMenu(!menu.classList.contains("open"));
menu.querySelectorAll("a").forEach((a) => a.addEventListener("click", () => setMenu(false)));
document.querySelector(".brand").addEventListener("click", () => setMenu(false));
