// Carta de solo lectura. Cada negocio define window.CARTA en config.js.
const cfg = window.CARTA;
const $ = id => document.getElementById(id);
const CLAVE = "carta-qr:" + cfg.id;
const nuevo = (tag, clase, texto) => {
  const n = document.createElement(tag);
  if (clase) n.className = clase;
  if (texto != null) n.textContent = texto;
  return n;
};
const llano = s => s.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();
const soles = n => "S/ " + n.toFixed(2);

const PRIMERAS = 4; // fotos visibles al abrir: se piden antes que el resto
let puestas = 0, estrenada = false;
let platos = [], secciones = [], pintado = "", fijadoHasta = 0;

function ponerPrecio(p) {
  const n = nuevo("span", "precio", p.agotado ? "Agotado" : p.precio == null ? "Consulta el precio" : soles(p.precio));
  if (!p.agotado && p.antes) { const s = nuevo("s", "", soles(p.antes)); s.setAttribute("aria-label", "antes " + soles(p.antes)); n.append(s); }
  return n;
}
function ponerFoto(url, alt, reserva, seccion) {
  const img = nuevo("img");
  if (puestas++ < PRIMERAS) img.fetchPriority = "high"; else img.loading = "lazy";
  img.decoding = "async"; img.alt = alt;
  img.referrerPolicy = "no-referrer";
  img.onerror = () => { if (reserva) { img.src = reserva; reserva = ""; } else img.remove(); };
  const marco = nuevo("span", "marco");
  marco.append(icono(seccion), img);
  img.onload = () => marco.classList.add("lista-foto");
  img.src = url;
  return marco;
}
function sinFoto(seccion) { const m = nuevo("span", "marco fija"); m.append(icono(seccion)); return m; }
function tarjeta(p) {
  const li = nuevo("li"), b = nuevo("button", "plato" + (p.agotado ? " agotado" : "")), d = nuevo("span", "datos");
  b.type = "button";
  d.append(nuevo("strong", "", p.nombre));
  if (p.desc) d.append(nuevo("span", "desc", p.desc));
  d.append(ponerPrecio(p));
  b.append(d);
  b.append(p.foto ? ponerFoto(p.foto, "", p.reserva, p.seccion) : sinFoto(p.seccion));
  b.onclick = () => abrirPlato(p);
  li.append(b);
  return li;
}
function abrirPlato(p) {
  const c = nuevo("div", "cuerpo");
  c.append(nuevo("h2", "", p.nombre));
  if (p.desc) c.append(nuevo("p", "", p.desc));
  c.append(ponerPrecio(p));
  $("plato").replaceChildren(...(p.foto ? [ponerFoto(p.foto, p.nombre, p.reserva, p.seccion)] : []), c);
  $("detalle").showModal();
  $("detalle").scrollTop = 0;
}

function pintar() {
  const q = llano($("q").value.trim());
  const visibles = q ? platos.filter(p => llano(p.nombre + " " + p.desc + " " + p.seccion).includes(q)) : platos;
  const orden = [...new Set([...(cfg.orden || []), ...platos.map(p => p.seccion)])];
  secciones = orden.map(nombre => ({ nombre, items: visibles.filter(p => p.seccion === nombre) })).filter(s => s.items.length);

  $("carta").replaceChildren(...secciones.map((s, i) => {
    const sec = nuevo("section"), ul = nuevo("ul", "lista");
    sec.id = "s" + i;
    ul.append(...s.items.map(tarjeta));
    const h = nuevo("h2", "", s.nombre); h.prepend(icono(s.nombre));
    sec.append(h, ul);
    return sec;
  }));
  if (!secciones.length) $("carta").append(nuevo("p", "vacio", "No encontramos «" + $("q").value.trim() + "». Prueba con otra palabra."));

  $("chips").replaceChildren(...secciones.map((s, i) => {
    const b = nuevo("button", "", s.nombre); b.type = "button"; b.prepend(icono(s.nombre)); b.onclick = () => irA(i); return b;
  }));
  $("lista-indice").replaceChildren(...secciones.map((s, i) => {
    const li = nuevo("li"), b = nuevo("button"); b.type = "button";
    b.append(icono(s.nombre), nuevo("span", "", s.nombre));
    b.onclick = () => { $("indice").close(); irA(i); };
    li.append(b); return li;
  }));
  // La entrada animada solo ocurre la primera vez, no al buscar.
  $("carta").classList.toggle("entrada", !estrenada);
  document.body.classList.remove("cargando");
  $("carta").removeAttribute("aria-busy");
  estrenada = true;
  $("abrir-indice").hidden = secciones.length < 2;
  marcar();
}
function irA(i) {
  fijadoHasta = Date.now() + 900;
  activar(i);
  $("s" + i).scrollIntoView();
}
function activar(i) {
  [...$("chips").children].forEach((b, j) => {
    if (j !== i) return b.removeAttribute("aria-current");
    if (b.hasAttribute("aria-current")) return;
    b.setAttribute("aria-current", "true");
    $("chips").scrollTo({ left: b.offsetLeft - $("chips").offsetLeft - ($("chips").clientWidth - b.offsetWidth) / 2, behavior: matchMedia("(prefers-reduced-motion:reduce)").matches ? "instant" : "smooth" });
  });
}
function marcar() {
  if (Date.now() < fijadoHasta || !secciones.length) return;
  let i = 0;
  secciones.forEach((_, j) => { if ($("s" + j).getBoundingClientRect().top < 150) i = j; });
  activar(i);
}

function mostrar(texto) {
  if (texto === pintado) return;
  const leidos = cfg.leer(texto);
  if (!leidos.length) throw new Error("Carta vacía");
  platos = leidos; pintado = texto;
  const y = scrollY;
  pintar();
  scrollTo({ top: y, behavior: "instant" });
}
async function pedir(url, opciones) {
  const r = await fetch(url, { ...opciones, signal: AbortSignal.timeout(8000) });
  if (!r.ok) throw new Error("HTTP " + r.status);
  return r.text();
}
async function cargar() {
  let guardado = null;
  try { guardado = localStorage.getItem(CLAVE); if (guardado) mostrar(guardado); } catch { guardado = null; }
  try {
    const vivo = await pedir(typeof cfg.url === "function" ? cfg.url() : cfg.url, { ...cfg.opciones, cache: "no-store" });
    mostrar(vivo);
    $("sin-red").hidden = true;
    try { localStorage.setItem(CLAVE, vivo); } catch {}
  } catch {
    $("sin-red").hidden = false;
    if (!guardado) try { mostrar(await pedir(cfg.respaldo)); } catch {
      document.body.classList.remove("cargando"); $("chips").replaceChildren(); $("carta").replaceChildren(nuevo("p", "vacio", "No pudimos abrir la carta. Revisa tu conexión y vuelve a cargar la página."));
    }
  }
}

let turno;
$("q").oninput = () => { clearTimeout(turno); turno = setTimeout(() => { pintar(); if (scrollY > $("carta").offsetTop) scrollTo({ top: $("carta").offsetTop - 130, behavior: "instant" }); }, 120); };
$("q").onkeydown = e => { if (e.key === "Enter") e.target.blur(); };
$("abrir-indice").onclick = () => $("indice").showModal();
for (const d of document.querySelectorAll("dialog")) {
  d.onclick = e => { if (e.target === d) d.close(); };
  for (const b of d.querySelectorAll(".cerrar, .equis")) b.onclick = () => d.close();
}
let pendiente = false;
addEventListener("scroll", () => {
  if (pendiente) return; pendiente = true;
  requestAnimationFrame(() => { pendiente = false; marcar(); });
}, { passive: true });
addEventListener("online", cargar);
cargar();
