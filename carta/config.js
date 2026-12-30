// La carta se lee del Google Sheet que Melita ya usa: al editar la hoja, cambia aquí.
window.CARTA = {
  id: "melita",
  // El sw.js de melitacoffe.com guarda la hoja para siempre; el minuto en la URL evita precios viejos.
  url: () => window.CARTA.hoja + "&_=" + Math.floor(Date.now() / 60000),
  hoja: "https://docs.google.com/spreadsheets/d/e/2PACX-1vTzSpg2Btp_n--dUIHh_jdevzHmS1dd_jjDJ5AAWFrB2FkcgOypVDdC3XoQS-Sxy6GVK6eSYaIAuPDi/pub?gid=1058584065&single=true&output=csv",
  respaldo: "respaldo.csv",
  // Nombres más claros cuando la subcategoría se lee sola.
  nombres: { "Café Caliente": "Cafés calientes", "Café Frío": "Cafés fríos", "Otras Bebidas Calientes": "Chocolates",
    "Bebidas Frozen": "Frozen", "Batidos con Leche": "Batidos con leche", "Sándwiches y Triples": "Sándwiches", "Piqueos y Acompañamientos": "Piqueos",
    "Cócteles Con Café": "Cócteles con café", "Cócteles Sin Café": "Cócteles sin café", "Especiales": "Cócteles especiales" },
  leer(texto) {
    const filas = leerCsv(texto);
    if (!filas[0]?.includes("NOMBRE")) throw new Error("La hoja no tiene el formato esperado");
    const numero = v => { const n = parseFloat((v || "").replace(",", ".")); return Number.isFinite(n) ? n : null; };
    return filas.slice(1).filter(f => f[1]?.trim()).map(f => {
      // "Mr. Bush ( Carne + queso )" -> nombre y descripción
      const [, nombre, detalle] = f[1].match(/^([^(]*)(?:\((.*))?$/s);
      const desc = (detalle || "").replace(/\)\s*$/, "").replace(/\s*\+\s*/g, ", ").trim();
      const base = numero(f[4]), rebaja = numero(f[6]) || 0;
      const id = f[5]?.match(/\/d\/([\w-]+)/)?.[1];
      const sub = f[3]?.trim() || f[2]?.trim() || "Otros";
      return { nombre: nombre.trim(), seccion: this.nombres[sub] || sub, desc: desc && desc[0].toUpperCase() + desc.slice(1),
        precio: base == null ? null : base * (1 - rebaja / 100), antes: base && rebaja ? base : null,
        agotado: f[7]?.trim().toLowerCase() === "agotado", 
        // Copia local; si la foto es nueva y aún no se descargó, se pide a Google.
        foto: id ? "fotos/" + id + ".webp" : "", reserva: id ? "https://lh3.googleusercontent.com/d/" + id + "=w800" : "" };
    });
  }
};
function leerCsv(t) {
  const filas = [[""]]; let comillas = false;
  for (let i = 0; i < t.length; i++) {
    const c = t[i], fila = filas[filas.length - 1];
    if (c === '"') { if (comillas && t[i + 1] === '"') { fila[fila.length - 1] += c; i++; } else comillas = !comillas; }
    else if (c === "," && !comillas) fila.push("");
    else if (c === "\n" && !comillas) filas.push([""]);
    else if (c !== "\r") fila[fila.length - 1] += c;
  }
  return filas;
}
