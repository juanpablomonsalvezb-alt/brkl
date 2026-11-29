import { readFileSync, writeFileSync } from "node:fs";
import { resolve } from "node:path";

const banco = new URL("../docs/vortice/piloto/mat5_resto/", import.meta.url);
const leer = (ruta) => JSON.parse(readFileSync(new URL(ruta, banco), "utf8"));
const estimulos = leer("oa26/estimulos.json");
const salida = resolve(process.argv[2] ?? "/tmp/vortice-mat5-banco-revision.html");
const objetivos = [
  { oa: 4, titulo: "División y resto", enlace: "División" },
  { oa: 6, titulo: "Problemas con operaciones", enlace: "Operaciones" },
  { oa: 19, titulo: "Medidas de longitud", enlace: "Longitud" },
  { oa: 26, titulo: "Tablas y gráficos", enlace: "Tablas y gráficos" },
];

function texto(valor) {
  return String(valor).replace(/[&<>"']/g, (caracter) => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;",
  })[caracter]);
}

function tabla({ columnas, filas }) {
  const encabezados = columnas.map((columna) => `<th scope="col">${texto(columna)}</th>`).join("");
  const cuerpo = filas.map(([rotulo, valor]) =>
    `<tr><th scope="row">${texto(rotulo)}</th><td>${texto(valor ?? "Por completar")}</td></tr>`).join("");
  return `<table><thead><tr>${encabezados}</tr></thead><tbody>${cuerpo}</tbody></table>`;
}

function recurso(estimulo) {
  const esTabla = estimulo.tipo === "tabla";
  const cuerpo = esTabla
    ? tabla(estimulo)
    : `<canvas data-grafico="${texto(JSON.stringify(estimulo))}" aria-hidden="true"></canvas>
      <details><summary>Leer los datos del gráfico en tabla</summary>${tabla(estimulo)}</details>`;
  return `<figure><figcaption>${texto(estimulo.titulo)}</figcaption>${cuerpo}</figure>`;
}

function seccion(oa, titulo) {
  const preguntas = leer(`oa${oa}/preguntas.json`);
  const tarjetas = preguntas.map((p, i) => {
    const recursos = (p.estimulos ?? []).map((id) => recurso(estimulos[id])).join("");
    const alternativas = p.alternativas.map((a) =>
      `<li><strong>${texto(a.id)}.</strong> ${texto(a.texto)}</li>`).join("");
    const clave = p.alternativas.find((a) => a.id === p.respuesta_correcta);
    return `<article id="${texto(p.id)}">
      <h3><span>${i + 1}.</span> ${texto(p.enunciado)}</h3>
      ${recursos}
      <ul>${alternativas}</ul>
      <details><summary>Ver clave para revisión</summary><p><strong>${texto(clave.id)}.</strong> ${texto(clave.texto)}</p>
        <p class="fuente">${texto(p.fuente.referencia)} · ${texto(p.fuente.ubicacion)}</p>
      </details>
    </article>`;
  }).join("");
  return `<section id="oa${oa}"><h2>OA ${oa} · ${texto(titulo)}</h2>${tarjetas}</section>`;
}

const html = `<!doctype html>
<html lang="es">
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Revisión de Matemática de 5.º Básico · Vórtice</title>
<style>
  * { box-sizing: border-box; }
  body { margin: 0; background: #f5f4ef; color: #14213a; font: 1rem/1.55 system-ui, sans-serif; }
  main { max-width: 56rem; margin: auto; padding: clamp(1rem, 4vw, 3rem); }
  h1, h2 { font-family: Georgia, serif; line-height: 1.15; }
  h1 { font-size: clamp(2rem, 6vw, 3rem); margin: .3rem 0 1rem; }
  h2 { margin-top: 2.7rem; font-size: 1.75rem; }
  h3 { font-size: 1.05rem; margin: 0 0 .85rem; }
  h3 span { color: #3b506c; }
  header p { color: #3b506c; }
  nav { display: flex; gap: 0.6rem 1.5rem; flex-wrap: wrap; }
  a, summary { color: #214a83; text-underline-offset: 0.2em; }
  article { margin: 1rem 0; padding: clamp(1rem, 3vw, 1.5rem); border: 1px solid #d9dfe8; border-radius: .8rem; background: #fff; }
  ul { padding: 0; list-style: none; }
  li { padding: .32rem 0; }
  summary { cursor: pointer; font-weight: 600; }
  details p { margin: .5rem 0 0; }
  .fuente { font-size: .9rem; color: #3b506c; }
  figure { margin: 1rem 0; padding: .8rem; border: 1px solid #d9dfe8; border-radius: .5rem; background: #fafbfe; }
  figcaption { font-weight: 650; margin-bottom: .35rem; }
  canvas { display: block; width: 100%; max-width: 40rem; height: 235px; }
  table { border-collapse: collapse; width: 100%; margin: .5rem 0; max-width: 28rem; }
  th, td { border-bottom: 1px solid #d9dfe8; text-align: left; padding: .35rem; font-variant-numeric: tabular-nums; }
  tbody th { font-weight: 500; }
  :focus-visible { outline: 3px solid #214a83; outline-offset: 3px; }
</style>
<main>
  <header>
    <h1>Matemática de 5.º Básico</h1>
    <p>Borrador para revisión pedagógica. Ejercicios con sus claves.</p>
    <nav aria-label="Objetivos de aprendizaje">${objetivos.map(({ oa, enlace }) =>
      `<a href="#oa${oa}">OA ${oa} · ${texto(enlace)}</a>`).join("")}</nav>
  </header>
  ${objetivos.map(({ oa, titulo }) => seccion(oa, titulo)).join("\n")}
</main>
<script>
function dibujar(lienzo, grafico) {
  const { escala, columnas, filas, tipo } = grafico;
  const ancho = lienzo.clientWidth;
  const alto = lienzo.clientHeight;
  const densidad = window.devicePixelRatio;
  lienzo.width = Math.round(ancho * densidad);
  lienzo.height = Math.round(alto * densidad);
  const ctx = lienzo.getContext("2d");
  ctx.scale(densidad, densidad);
  const izquierda = 34;
  const arriba = 25;
  const fondo = alto - 55;
  const derecha = ancho - 8;
  const pasoX = (derecha - izquierda) / filas.length;
  const x = (i) => izquierda + (i + 0.5) * pasoX;
  const y = (valor) => fondo - (valor - escala.min) * (fondo - arriba) / (escala.max - escala.min);
  const linea = (x1, y1, x2, y2) => {
    ctx.beginPath();
    ctx.moveTo(x1, y1);
    ctx.lineTo(x2, y2);
    ctx.stroke();
  };
  const partida = "#14213a";
  const datos = "#214a83";
  ctx.font = "12px system-ui";
  ctx.fillStyle = partida;
  ctx.fillText(columnas[1], izquierda, 15);
  for (let valor = escala.min; valor <= escala.max; valor += escala.paso) {
    ctx.strokeStyle = "#d9dfe8";
    linea(izquierda, y(valor), derecha, y(valor));
    ctx.textAlign = "right";
    ctx.fillText(valor, izquierda - 6, y(valor) + 4);
  }
  ctx.strokeStyle = "#3b506c";
  linea(izquierda, arriba, izquierda, fondo);
  linea(izquierda, fondo, derecha, fondo);
  ctx.textAlign = "center";
  ctx.font = "11px system-ui";
  filas.forEach(([rotulo, valor], i) => {
    ctx.fillStyle = partida;
    const palabras = rotulo.split(" ");
    const lineas = rotulo.length > 10 && palabras.length > 1 && pasoX < 72
      ? [palabras[0], palabras.slice(1).join(" ")]
      : [rotulo];
    lineas.forEach((linea, j) => ctx.fillText(linea, x(i), fondo + 15 + j * 12, pasoX - 3));
    if (tipo !== "barras") return;
    const barra = Math.min(pasoX * .56, 45);
    ctx.fillStyle = datos;
    if (valor === null) {
      ctx.font = "bold 18px system-ui";
      ctx.fillText("?", x(i), fondo - 12);
      ctx.font = "11px system-ui";
    } else {
      ctx.fillRect(x(i) - barra / 2, y(valor), barra, fondo - y(valor));
    }
  });
  if (tipo === "lineas") {
    ctx.strokeStyle = datos;
    ctx.fillStyle = datos;
    ctx.lineWidth = 2.5;
    filas.forEach(([, valor], i) => {
      if (i > 0) linea(x(i - 1), y(filas[i - 1][1]), x(i), y(valor));
      ctx.beginPath();
      ctx.arc(x(i), y(valor), 4, 0, 2 * Math.PI);
      ctx.fill();
    });
  }
  ctx.font = "12px system-ui";
  ctx.fillStyle = partida;
  ctx.fillText(columnas[0], (izquierda + derecha) / 2, alto - 5);
}

for (const lienzo of document.querySelectorAll("canvas[data-grafico]")) {
  const grafico = JSON.parse(lienzo.dataset.grafico);
  const redibujar = () => dibujar(lienzo, grafico);
  redibujar();
  new ResizeObserver(redibujar).observe(lienzo);
}
</script>
</html>
`;

writeFileSync(salida, html);
console.log(salida);
