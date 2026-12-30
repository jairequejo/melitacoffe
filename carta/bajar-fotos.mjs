// Descarga las fotos nuevas de la hoja a fotos/ y actualiza respaldo.csv.
// Uso, dentro de esta carpeta: node bajar-fotos.mjs
import { readFileSync, writeFileSync, existsSync, mkdirSync } from "node:fs";
const url = readFileSync("config.js", "utf8").match(/hoja: "([^"]+)"/)[1];
const r = await fetch(url), csv = await r.text();
if (!r.ok || !csv.includes("NOMBRE")) throw new Error("No se pudo leer la hoja");
writeFileSync("respaldo.csv", csv);
mkdirSync("fotos", { recursive: true });
const espera = ms => new Promise(ok => setTimeout(ok, ms));
const faltan = [...new Set([...csv.matchAll(/\/file\/d\/([\w-]+)/g)].map(m => m[1]))].filter(id => !existsSync(`fotos/${id}.webp`));
let fallos = 0;
for (const id of faltan) {
  let lista = false;
  for (let i = 0; i < 4 && !lista; i++) {
    const f = await fetch(`https://lh3.googleusercontent.com/d/${id}=w800-rw`);
    if (f.ok && f.headers.get("content-type").startsWith("image/")) { writeFileSync(`fotos/${id}.webp`, Buffer.from(await f.arrayBuffer())); lista = true; }
    else await espera(f.status === 429 ? 15000 : 2000);
  }
  if (!lista) { fallos++; console.log("Falló", id); }
  await espera(700);
}
console.log(`Fotos nuevas: ${faltan.length - fallos}. Fallos: ${fallos}.`);
