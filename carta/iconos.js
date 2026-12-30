// Iconos de línea (24x24). La clave coincide con el nombre de la sección.
const TRAZOS = {
  "Cafés calientes": "M4 9h13v6a5 5 0 0 1-5 5H9a5 5 0 0 1-5-5zM17 10h1.5a2.5 2.5 0 0 1 0 5H17M8 3v3M12.5 3v3",
  "Chocolates": "M5 4h14v16H5zM12 4v16M5 9.3h14M5 14.6h14",
  "Infusiones": "M5 19C4 10 9 4 20 4c0 11-6 16-14 14M4 21c2-6 6-9 10-11",
  "Cafés fríos": "M6 8h12l-1.5 13h-9zM5 8h14M12 8l2-6h3M8.5 13h3v3h-3z",
  "Frappés": "M7 10h10l-1.3 11H8.300zM5.500 10h13M7 10a5 5 0 0 1 10 0M12 5V2",
  "Frozen": "M12 2v20M3.500 7l17 10M20.500 7l-17 10M9.500 3.500 12 6l2.500-2.500M9.500 20.500 12 18l2.500 2.500",
  "Jugos": "M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18zM12 3v18M3 12h18M5.700 5.700l12.600 12.600M18.300 5.700 5.700 18.300",
  "Batidos con leche": "M8 2h8M9 2v4L6.500 10v11h11V10L15 6V2M6.500 14h11",
  "Sándwiches": "M3 11 12 4l9 7zM3 11v3h18v-3M4 14l2 2 3-2 3 2 3-2 3 2 2-2M4 19h16",
  "Hamburguesas": "M4 10a8 6 0 0 1 16 0zM3 13.500h18M4 17h16v1a3 3 0 0 1-3 3H7a3 3 0 0 1-3-3z",
  "Waffles": "M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18zM8.500 4v16M15.500 4v16M4 8.500h16M4 15.500h16",
  "Piqueos": "M3 13h18a9 7 0 0 1-18 0zM7 13l1-7M12 13V4M17 13l-1-7",
  "Cócteles con café": "M4 4h16l-8 9zM12 13v8M8 21h8M8 8.500h8",
  "Cócteles sin café": "M4 4h16l-8 9zM12 13v8M8 21h8M14 4l3-3",
  "Cócteles especiales": "M7 3h10v5a5 5 0 0 1-10 0zM12 13v8M8 21h8M7 7h10",
  "Postres": "M4 12 14 5a6 6 0 0 1 6 7zM4 12v8h16v-8M4 16h16",
  "Embotellados": "M10 2h4v4l2 4v11H8V10l2-4zM8 13h8M8 17h8",
  otro: "M4 5h16M4 12h16M4 19h16",
  buscar: "M10.500 17a6.500 6.500 0 1 0 0-13 6.500 6.500 0 0 0 0 13zM15.500 15.500 21 21",
  categorias: "M4 4h6v6H4zM14 4h6v6h-6zM4 14h6v6H4zM14 14h6v6h-6z",
  cerrar: "M6 6l12 12M18 6 6 18",
  lugar: "M12 21s7-6 7-11.500a7 7 0 0 0-14 0C5 15 12 21 12 21zM12 12a2.500 2.500 0 1 0 0-5 2.500 2.500 0 0 0 0 5z",
  hora: "M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18zM12 7v5l3.500 2"
};
function icono(nombre) {
  const ns = "http://www.w3.org/2000/svg", s = document.createElementNS(ns, "svg"), p = document.createElementNS(ns, "path");
  s.setAttribute("viewBox", "0 0 24 24"); s.setAttribute("class", "ico"); s.setAttribute("aria-hidden", "true");
  p.setAttribute("d", TRAZOS[nombre] || TRAZOS.otro); s.append(p);
  return s;
}
for (const n of document.querySelectorAll("[data-ico]")) n.prepend(icono(n.dataset.ico));
