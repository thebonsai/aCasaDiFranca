// Genera la pagina della camera indicata in camera.html?id=NOME dai dati in data.js
const page = document.getElementById("room-page");
const room = ROOMS.find((r) => r.id === new URLSearchParams(location.search).get("id"));

function bulletList(cls, items) {
  const ul = el("ul", cls);
  items.forEach((t) => { const li = el("li"); li.textContent = t; ul.appendChild(li); });
  return ul;
}
function section(cls, title, content) {
  const s = el("section", "info " + cls);
  const w = el("div", "wrap narrow");
  if (title) w.appendChild(el("h2", "", title));
  if (title) w.appendChild(el("span", "rule", ""));
  [].concat(content).forEach((c) => w.appendChild(c));
  s.appendChild(w); return s;
}

if (!room) {
  document.title = "Camera non trovata – A Casa di Franca";
  page.appendChild(section("", "Camera non trovata", [el("p", "", '<a class="btn" href="index.html#camere">Vai alle camere</a>')]));
} else {
  document.title = room.name + " – " + room.type + " | A Casa di Franca";
  document.querySelector('meta[name="description"]').content = room.type + " " + room.name + ": servizi, orari e regole di A Casa di Franca.";

  // Hero: nome della camera sopra una sola foto
  const hero = el("section", "room-hero");
  hero.setAttribute("aria-label", "Camera " + room.name);
  hero.appendChild(safeImage(room.heroImage || room.images[0], "Camera " + room.name, ""));
  hero.appendChild(el("div", "inner", '<p class="room-type"></p><h1></h1>'));
  hero.querySelector(".room-type").textContent = room.type;
  hero.querySelector("h1").textContent = room.name;
  page.appendChild(hero);

  // Descrizione + servizi
  const desc = el("p", "lead"); desc.textContent = room.description;
  const blocks = [desc];
  if (room.amenities && room.amenities.length) blocks.push(bulletList("amenities", room.amenities));
  const first = section("", "Servizi della camera", blocks);
  first.id = "servizi"; page.appendChild(first);

  // Orario in cui la camera deve essere sgombra
  const co = room.checkout || SITE.checkout;
  if (co) {
    const box = el("div", "checkout", '<p class="co-label"></p><p class="co-time"></p><p class="co-note"></p>');
    box.querySelector(".co-label").textContent = co.label || "";
    box.querySelector(".co-time").textContent = co.time || "";
    box.querySelector(".co-note").textContent = co.note || "";
    page.appendChild(section("alt", "Orario di rilascio", box));
  }

  // Regole (generali + eventuali della singola camera)
  const rules = (SITE.rules || []).concat(room.extraRules || []);
  if (rules.length) page.appendChild(section("", "Regole della struttura", bulletList("rules", rules)));

  page.appendChild(section("alt", "", el("p", "center", '<a class="btn" href="index.html#camere">← Tutte le camere</a>')));
}
