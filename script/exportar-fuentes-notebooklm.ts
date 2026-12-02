// Exporta todos los capítulos JSON del Modo Libro Editorial a archivos .txt limpios
// dentro de `media-vortice/fuentes-notebooklm/` para subirlos directo a NotebookLM.
// Uso: npx tsx script/exportar-fuentes-notebooklm.ts
import fs from "node:fs";
import path from "node:path";

const LIBROS_DIR = path.resolve(process.cwd(), "client/src/data/libros");
const DEST_DIR = path.resolve(process.cwd(), "media-vortice/fuentes-notebooklm");
const LEEME_PATH = path.resolve(process.cwd(), "media-vortice/LEEME.txt");

fs.mkdirSync(DEST_DIR, { recursive: true });

const jsonFiles = fs.readdirSync(LIBROS_DIR).filter((f) => f.endsWith(".json")).sort();
const listaNombres: string[] = [];

for (const file of jsonFiles) {
  const cap = JSON.parse(fs.readFileSync(path.join(LIBROS_DIR, file), "utf8"));
  const out: string[] = [
    `TÍTULO: ${cap.curso} · ${cap.asignatura} · ${cap.capituloEtiqueta}`,
    `OA ID PARA ARCHIVO DE VIDEO: ${cap.oaId}.mp4`,
    `FUENTE OFICIAL: ${cap.fuenteMineduc}`,
    "",
  ];
  for (const p of cap.paginas) {
    out.push(`=== PÁGINA ${p.numero}: ${p.tituloCorto} ===`);
    out.push(`Resumen: ${p.subtituloIndice}`);
    for (const b of p.bloques) {
      if (b.tipo === "bajada" || b.tipo === "parrafo") out.push(b.texto.replace(/\[\[|\]\]|\*\*/g, ""));
      else if (b.tipo === "subtitulo" || b.tipo === "subtitulo_h3") out.push(`\n## ${b.texto}`);
      else if (b.tipo === "recuadro" || b.tipo === "alerta") out.push(`\n[${b.titulo.toUpperCase()}]\n${b.parrafos.join("\n").replace(/\[\[|\]\]|\*\*/g, "")}`);
      else if (b.tipo === "ejemplo") out.push(`\n[${b.kicker}]\nEnunciado: ${b.enunciado}\nPasos:\n- ${b.pasos.join("\n- ").replace(/\[\[|\]\]|\*\*/g, "")}`);
      else if (b.tipo === "pausa_reflexiva") out.push(`\nPregunta clave: ${b.pregunta}\nRespuesta: ${b.respuesta}`);
      else if (b.tipo === "lista_numerada") out.push(`\nPuntos clave:\n- ${b.items.join("\n- ")}`);
    }
    out.push("");
  }
  const destFile = path.join(DEST_DIR, `${cap.oaId}.txt`);
  fs.writeFileSync(destFile, out.join("\n"), "utf8");
  listaNombres.push(`  - ${cap.oaId}.mp4  (${cap.asignatura} · ${cap.capituloEtiqueta})`);
}

const leeme = `PUBLICADOR AUTOMÁTICO DE VIDEOS / AUDIOS / PRESENTACIONES (VÓRTICE -> CLOUDFLARE R2 + TURSO)
===========================================================================================

1. CREA EL ARCHIVO .env.media EN LA RAÍZ DEL PROYECTO (ignorado por Git) CON ESTAS 7 VARIABLES:
   R2_ACCOUNT_ID=tu_account_id_de_cloudflare
   R2_BUCKET=vortice-media
   R2_ACCESS_KEY_ID=tu_r2_access_key_id
   R2_SECRET_ACCESS_KEY=tu_r2_secret_access_key
   R2_PUBLIC_URL=https://pub-xxxxxxxx.r2.dev
   TURSO_DATABASE_URL=libsql://brkl-db-juanpablomonsalvezb-alt.aws-us-west-2.turso.io
   TURSO_AUTH_TOKEN=tu_turso_auth_token

2. GUARDA TUS ARCHIVOS DESCARGADOS DE NOTEBOOKLM EN ESTA CARPETA (media-vortice/):
   - Videos:         <oaId>.mp4   (ej. oa7.mp4)
   - Audios/Podcast: <oaId>.mp3   (ej. oa7.mp3)
   - Presentaciones: <oaId>.pdf   (ej. oa7.pdf)

3. EJECUTA UN SOLO COMANDO EN TERMINAL:
   npx tsx script/publicar-media.ts

   (Para probar sin subir nada: npx tsx script/publicar-media.ts --dry-run)

4. NOMBRES EXACTOS DE LOS 25 CAPÍTULOS DEL SEMESTRE 1 (5.º BÁSICO):
${listaNombres.join("\n")}

Nota: En media-vortice/fuentes-notebooklm/ ya tienes los 25 archivos .txt listos para subir a NotebookLM.
`;

fs.writeFileSync(LEEME_PATH, leeme, "utf8");
console.log(`Exportadas ${jsonFiles.length} fuentes limpias en ${DEST_DIR} y guía en ${LEEME_PATH}`);
