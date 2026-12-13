import fs from "node:fs";
import path from "node:path";
import puppeteer from "puppeteer";
import { PDFDocument } from "pdf-lib";
import { MALLAS_CURRICULARES, type MallaNivelAnual } from "../client/src/data/mallas/mallasCurriculares";

const carpeta = path.resolve("client/public/mallas-pdf");
const chrome = "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome";
const esc = (s:string) => s.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;");

// La extracción histórica resume los objetivos al llegar a 105 caracteres.
// Identificar los extractos para no presentar una frase cortada como texto completo.
function titulo(t: string) {
  const extracto = t.length >= 96 || / (y|o|de|del|la|las|los|un|una|a|en|por|para|con|que|sus|como)$/i.test(t);
  return esc(t) + (extracto ? "…" : "");
}

function html(nivel: MallaNivelAnual) {
  const cierre = nivel.calendario.at(-1)!;
  const filas = nivel.asignaturas.map(a => {
    const modulos = [...new Set(a.oas.map(o=>o.unidad))];
    const celdas = modulos.map(unidad=>{
      const temas=a.oas.filter(o=>o.unidad===unidad);
      const items=temas.map(o=>`<li>${titulo(o.titulo)}</li>`).join("");
      return `<div class="modulo"><div class="fecha">${temas[0].periodo}</div><b>${esc(unidad)}</b><ul>${items}</ul></div>`;
    }).join("");
    return `<section><div class="materia">${esc(a.nombre)}<small>${a.oas.length} contenidos</small></div><div class="temas">${celdas}</div></section>`;
  }).join("");
  return `<!doctype html><html lang="es"><meta charset="utf-8">
    <title>Barkley · Malla curricular 2027 · ${nivel.nombre}</title>
    <style>
    @page{size:A3 landscape;margin:0}*{box-sizing:border-box}
    body{margin:0;width:420mm;padding:12mm 14mm;color:#092e51;font:15px/1.27 Arial,sans-serif}
    header,footer,aside,section,.temas{display:flex}
    header,footer,aside{align-items:center;justify-content:space-between}
    header{border-top:6px solid #092e51;padding:14px 0}
    h1{font:normal 36px/1.1 Georgia,serif;margin:5px 0 0}
    .marca,.fecha,footer{font-size:13px;font-weight:bold;letter-spacing:.07em;text-transform:uppercase;color:#155b86}
    .ano{font:bold 26px Georgia,serif;text-align:right}
    small{font:normal 13px/1.45 Arial,sans-serif;display:block;margin-top:5px}
    section{border-top:1px solid #a9becc}
    .materia{width:14%;font-weight:bold;background:#edf4f9;padding:1em .8em;font-size:1.09em;display:flex;flex-direction:column;justify-content:center}
    .temas{width:86%}
    .modulo{flex:1;padding:.65em .9em;border-left:1px solid #c3d6e3}
    .fecha{margin-bottom:4px}
    ul{margin:.3em 0 0;padding-left:1.05em;color:#20394a}
    li+li{margin-top:.22em}
    li::marker{color:#2a75a5}
    aside{margin-top:16px;background:#092e51;color:white;padding:14px 20px;gap:22px}
    aside b{font:normal 22px Georgia,serif}aside span{font-size:16px;font-weight:bold}
    footer{font-size:11px;letter-spacing:.04em;margin-top:14px}
    </style><body>
    <header><div><div class="marca">Barkley Colegio Online &nbsp; / &nbsp; Plan de estudios 2027</div>
    <h1>Malla curricular · ${nivel.nombre}</h1></div>
    <div class="ano">Marzo a agosto<small>Desarrollo de contenidos nuevos en todas las asignaturas</small></div></header>
    ${filas}
    <aside><div><b>${cierre.etiqueta} · Todas las asignaturas</b>
    <small>Revisión de dificultades, ejercicios y simulacros. No se incorporan contenidos nuevos.</small></div>
    <span>${cierre.fechas}</span></aside>
    <footer><span>www.barkleyinstituto.cl</span><span>Planificación interna · Las fechas oficiales de examen las determina el MINEDUC</span></footer>
    </body></html>`;
}

async function generar() {
  const browser = await puppeteer.launch({executablePath:process.env.CHROME_BIN || (fs.existsSync(chrome)?chrome:undefined)});
  try {
    const page=await browser.newPage();
    await page.emulateMediaType("print");
    const todas=await PDFDocument.create();
    todas.setTitle("Barkley · Mallas curriculares 2027 · 1.º básico a 4.º medio");
    const archivos=new Map<string,Uint8Array>();
    for(const nivel of MALLAS_CURRICULARES){
      await page.setContent(html(nivel));
      const px=await page.evaluate(()=>{
        for(let size=18;size>=12;size-=0.5){
          document.body.style.fontSize=size+"px";
          if(document.body.getBoundingClientRect().height < 295*96/25.4) return size;
        }
        return 0;
      });
      if(!px) throw new Error("La malla excede el espacio disponible: "+nivel.nombre);
      const bytes=await page.pdf({preferCSSPageSize:true,printBackground:true});
      const doc=await PDFDocument.load(bytes);
      if(doc.getPageCount()!==1) throw new Error("Paginación incorrecta: "+nivel.nombre);
      const [hoja]=await todas.copyPages(doc,[0]);
      todas.addPage(hoja);
      const id=nivel.nivelId.replace("b","-basico").replace("m","-medio");
      archivos.set(path.join(carpeta,"malla-"+id+".pdf"),bytes);
      console.log(nivel.nombre,px+"px");
    }
    if(archivos.size!==12) throw new Error("Faltan cursos");
    archivos.set(path.resolve("client/public/docs/malla-curricular-barkley.pdf"),await todas.save());
    for(const [archivo,bytes] of archivos){
      fs.mkdirSync(path.dirname(archivo),{recursive:true});
      fs.writeFileSync(archivo,bytes);
    }
  } finally { await browser.close(); }
}
generar().catch(error=>{console.error(error);process.exitCode=1});
