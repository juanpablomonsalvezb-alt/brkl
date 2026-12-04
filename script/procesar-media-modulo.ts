// Script maestro de producción multimedia por MÓDULO (NotebookLM -> FFmpeg Outro -> Desktop/CLASES).
// Regla oficial Barkley por módulo (6 piezas):
//   - 2 videos horizontales (Explicación Parte 1 y Parte 2) -> se les pega automáticamente el outro oficial de Barkley
//   - 1 presentación (.pdf / .pptx)
//   - 2 infografías (.png / .jpg / .webp)
//   - 1 podcast (.mp3 / .wav / .m4a)
//
// Uso:
//   1) Exportar libreto combinado del módulo para pegar en NotebookLM:
//      npx tsx script/procesar-media-modulo.ts --exportar-libreto 5b matematica 1
//
//   2) Procesar archivos descargados desde una carpeta origen (por defecto ~/Downloads/entrada-modulo)
//      pegando el outro a los videos y clasificándolos en Desktop/CLASES/...:
//      npx tsx script/procesar-media-modulo.ts --procesar /ruta/carpeta/descargas "/Users/juanpablomonsalvez/Desktop/CLASES/05_5o_Basico/Matematica/Modulo_1"
//
//   Opcional: --outro=/ruta/al/outro.mp4 (por defecto usa /Users/juanpablomonsalvez/Downloads/outro_matricula_gratis_4s.mp4)

import fs from "node:fs";
import path from "node:path";
import { execFileSync } from "node:child_process";

const DEFAULT_OUTRO = "/Users/juanpablomonsalvez/Downloads/outro_matricula_gratis_4s.mp4";
const LIBROS_DIR = path.resolve("client/src/data/libros");
const LIBRETOS_OUT_DIR = path.resolve("media-vortice/libretos-por-modulo");

const MODULOS_LIBROS: Record<string, string[]> = {
  "5b:matematica:1": ["mat-5b-oa1", "mat-5b-oa3", "mat-5b-oa4", "mat-5b-oa6"],
  "5b:matematica:2": ["mat-5b-oa7", "mat-5b-oa8", "mat-5b-oa10", "mat-5b-oa11", "mat-5b-oa13"],
  "5b:lenguaje:1": ["len-5b-oa3", "len-5b-oa4", "len-5b-oa6"],
  "5b:lenguaje:2": ["len-5b-oa5"],
  "5b:ciencias:1": ["cie-5b-oa12", "cie-5b-oa14"],
  "5b:ciencias:2": ["cie-5b-oa1", "cie-5b-oa5"],
  "5b:historia:1": ["his-5b-oa9", "his-5b-oa10"],
  "5b:historia:2": ["his-5b-oa2", "his-5b-oa3"],
  "5b:ingles:1": ["ing-5b-oa1", "ing-5b-oa12"],
  "5b:ingles:2": ["ing-5b-oa5", "ing-5b-oa13"],
};

function extraerTextoLibro(jsonPath: string): string {
  const data = JSON.parse(fs.readFileSync(jsonPath, "utf8"));
  const out: string[] = [];
  out.push(`=== ${data.capituloEtiqueta} (${data.curso} · ${data.asignatura}) ===`);
  for (const p of data.paginas ?? []) {
    out.push(`\n--- Página ${p.numero}: ${p.tituloCorto} ---`);
    if (p.subtituloIndice) out.push(p.subtituloIndice);
    for (const b of p.bloques ?? []) {
      if (b.tipo === "bajada" || b.tipo === "parrafo" || b.tipo === "subtitulo") out.push(b.texto);
      if (b.tipo === "recuadro" || b.tipo === "alerta") {
        out.push(`[${b.titulo}] ${(b.parrafos ?? []).join(" ")}`);
      }
      if (b.tipo === "ejemplo") {
        out.push(`EJEMPLO (${b.kicker}): ${b.enunciado}\nPasos: ${(b.pasos ?? []).join(" | ")}`);
      }
      if (b.tipo === "pausa_reflexiva") {
        out.push(`PREGUNTA: ${b.pregunta}\nRESPUESTA: ${b.respuesta}`);
      }
      if (b.tipo === "lista_numerada") {
        out.push((b.items ?? []).map((it: string, i: number) => `${i + 1}. ${it}`).join("\n"));
      }
      if (b.tipo === "tabla") {
        out.push(`TABLA: ${(b.columnas ?? []).join(" | ")}`);
        for (const fila of b.filas ?? []) out.push(`  - ${fila.join(" | ")}`);
      }
      if (b.tipo === "ecuacion") {
        out.push(`ECUACIÓN (${b.ariaLabel}): ${(b.elementos ?? []).join(" ")}`);
      }
    }
  }
  return out.join("\n").replace(/\*\*/g, "");
}

function exportarLibretoModulo(curso: string, asig: string, modulo: string) {
  const clave = `${curso}:${asig}:${modulo}`;
  const oas = MODULOS_LIBROS[clave];
  if (!oas) {
    throw new Error(`No existe definición para ${clave}. Claves disponibles: ${Object.keys(MODULOS_LIBROS).join(", ")}`);
  }
  fs.mkdirSync(LIBRETOS_OUT_DIR, { recursive: true });
  const partes: string[] = [
    `BARKLEY INSTITUTO · LIBRETO MAESTRO PARA NOTEBOOKLM`,
    `Curso: ${curso.toUpperCase()} | Asignatura: ${asig} | Módulo ${modulo}`,
    `Cuota objetivo de este cuaderno: 2 videos horizontales (Explicación Parte 1 y Parte 2), 1 presentación, 2 infografías, 1 podcast.`,
    `================================================================================\n`,
  ];
  for (const oa of oas) {
    const p = path.join(LIBROS_DIR, `${oa}.json`);
    if (fs.existsSync(p)) {
      partes.push(extraerTextoLibro(p));
      partes.push("\n");
    }
  }
  const dest = path.join(LIBRETOS_OUT_DIR, `${curso}-${asig}-modulo-${modulo}.txt`);
  fs.writeFileSync(dest, partes.join("\n"), "utf8");
  const kb = Math.round(fs.statSync(dest).size / 1024);
  console.log(`OK · Libreto del módulo exportado en ${dest} (${kb} KB, ${oas.length} capítulos)`);
}

function pegarOutroConFfmpeg(videoEntrada: string, outroPath: string, videoSalida: string) {
  if (!fs.existsSync(outroPath)) {
    throw new Error(`No se encontró el outro en ${outroPath}`);
  }
  // Normaliza ambos clips a 1920x1080 30fps + audio AAC 48kHz stereo para concatenación 100 % compatible
  execFileSync(
    "ffmpeg",
    [
      "-y",
      "-i", videoEntrada,
      "-i", outroPath,
      "-filter_complex",
      "[0:v]scale=1920:1080:force_original_aspect_ratio=decrease,pad=1920:1080:(ow-iw)/2:(oh-ih)/2,setsar=1,fps=30,format=yuv420p[v0];" +
        "[1:v]scale=1920:1080:force_original_aspect_ratio=decrease,pad=1920:1080:(ow-iw)/2:(oh-ih)/2,setsar=1,fps=30,format=yuv420p[v1];" +
        "[0:a]aresample=48000,aformat=sample_fmts=fltp:channel_layouts=stereo[a0];" +
        "[1:a]aresample=48000,aformat=sample_fmts=fltp:channel_layouts=stereo[a1];" +
        "[v0][a0][v1][a1]concat=n=2:v=1:a=1[v][a]",
      "-map", "[v]",
      "-map", "[a]",
      "-c:v", "libx264",
      "-preset", "fast",
      "-crf", "20",
      "-c:a", "aac",
      "-b:a", "192k",
      "-movflags", "+faststart",
      videoSalida,
    ],
    { stdio: "inherit" },
  );
}

function procesarCarpetaModulo(origenDir: string, destinoModuloDir: string, outroPath: string) {
  if (!fs.existsSync(origenDir)) {
    throw new Error(`Carpeta de entrada no existe: ${origenDir}`);
  }
  const subcarpetas = ["video", "podcast", "presentaciones", "infografia"];
  for (const s of subcarpetas) {
    fs.mkdirSync(path.join(destinoModuloDir, s), { recursive: true });
  }

  const archivos = fs.readdirSync(origenDir).filter((f) => !f.startsWith("."));
  let nVid = 0, nPod = 0, nPres = 0, nInf = 0;

  for (const nombre of archivos) {
    const full = path.join(origenDir, nombre);
    if (!fs.statSync(full).isFile()) continue;
    const ext = path.extname(nombre).toLowerCase();

    if (ext === ".mp4" || ext === ".mov") {
      nVid++;
      const dest = path.join(destinoModuloDir, "video", `video_${nVid}_explicacion_barkley.mp4`);
      console.log(`Pegando outro a ${nombre} -> ${dest}`);
      pegarOutroConFfmpeg(full, outroPath, dest);
    } else if (ext === ".mp3" || ext === ".wav" || ext === ".m4a") {
      nPod++;
      const dest = path.join(destinoModuloDir, "podcast", `podcast_${nPod}_barkley${ext}`);
      fs.copyFileSync(full, dest);
      console.log(`OK · Podcast copiado -> ${dest}`);
    } else if (ext === ".pdf" || ext === ".pptx") {
      nPres++;
      const dest = path.join(destinoModuloDir, "presentaciones", `presentacion_${nPres}_barkley${ext}`);
      fs.copyFileSync(full, dest);
      console.log(`OK · Presentación copiada -> ${dest}`);
    } else if (ext === ".png" || ext === ".jpg" || ext === ".jpeg" || ext === ".webp") {
      nInf++;
      const dest = path.join(destinoModuloDir, "infografia", `infografia_${nInf}_barkley${ext}`);
      fs.copyFileSync(full, dest);
      console.log(`OK · Infografía copiada -> ${dest}`);
    }
  }

  console.log(`\nRESUMEN DEL MÓDULO (${destinoModuloDir}):`);
  console.log(`  Videos con outro: ${nVid} / 2`);
  console.log(`  Presentaciones:   ${nPres} / 1`);
  console.log(`  Infografías:      ${nInf} / 2`);
  console.log(`  Podcasts:         ${nPod} / 1`);
}

function main() {
  const args = process.argv.slice(2);
  const outroArg = args.find((a) => a.startsWith("--outro="));
  const outroPath = outroArg ? outroArg.replace("--outro=", "") : DEFAULT_OUTRO;

  if (args[0] === "--exportar-libreto") {
    const [, curso, asig, mod] = args;
    if (!curso || !asig || !mod) {
      throw new Error("Uso: --exportar-libreto <curso> <asignatura> <modulo>");
    }
    exportarLibretoModulo(curso, asig, mod);
    return;
  }

  if (args[0] === "--procesar") {
    const [, origen, destino] = args;
    if (!origen || !destino) {
      throw new Error("Uso: --procesar <carpeta_descargas> <carpeta_modulo_destino>");
    }
    procesarCarpetaModulo(origen, destino, outroPath);
    return;
  }

  console.log("Uso:");
  console.log("  npx tsx script/procesar-media-modulo.ts --exportar-libreto 5b matematica 1");
  console.log("  npx tsx script/procesar-media-modulo.ts --procesar <origen> <destino> [--outro=<ruta.mp4>]");
}

main();
