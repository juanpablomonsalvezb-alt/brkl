// Publicador automático de media (Videos, Audios y Presentaciones) hacia Cloudflare R2 + Turso.
// Cero dependencias externas: usa firma AWS SigV4 nativa de Node.js + @libsql/client.
//
// Uso:
//   npx tsx script/publicar-media.ts           -> sube archivos nuevos/modificados y actualiza Turso
//   npx tsx script/publicar-media.ts --dry-run -> muestra qué subiría sin tocar R2 ni Turso
//
// Convención de nombres en `media-vortice/`:
//   <oaId>.mp4  (o .webm)        -> puerta "video"
//   <oaId>.mp3  (o .m4a / .wav)  -> puerta "podcast" (Audio)
//   <oaId>.pdf                   -> puerta "presentacion"
// Ejemplo: oa7.mp4, mat-5b-oa1.mp4, cie-5b-oa1.mp4, len-5b-oa3.mp3, his-5b-oa9.pdf

import crypto from "node:crypto";
import fs from "node:fs";
import path from "node:path";
import { createClient } from "@libsql/client";
import { assertEscrituraAutorizada } from "../server/dbGuard";
import { youtubeVideoId } from "../client/src/lib/youtubeVideo";
import { PAQUETE_CONTENIDO, PIEZAS_CONTENIDO, paginasContenido } from "./fabrica-contenido.mjs";

const MEDIA_DIR = path.resolve(process.cwd(), "media-vortice");
const MANIFEST_PATH = path.join(MEDIA_DIR, ".publicados.json");
const ENV_MEDIA_PATH = path.resolve(process.cwd(), ".env.media");
const ENV_R2_PATH = path.resolve(process.cwd(), ".env.r2");

type RangoPaginas = [number, number];
type FuenteMineduc = { libro: string; codigo: string; desde: number; hasta: number };
type RecursoLote = { url?: string | null; archivo?: string; paginas?: RangoPaginas; orientacion?: "horizontal" };
type FilaLote = {
  paquete?: string;
  titulo?: string;
  fuenteMineduc?: FuenteMineduc;
  cortesVideo?: [RangoPaginas, RangoPaginas];
  recursos: Record<string, RecursoLote | undefined>;
};
type RegistroLote = Record<string, FilaLote>;

function enlaceBlobPublico(valor: string | null | undefined): string | null {
  if (!valor) return null;
  const url = new URL(valor);
  if (url.protocol !== "https:" || url.port || url.username || url.password || url.search || url.hash ||
    !/^[a-z0-9-]+\.public\.blob\.vercel-storage\.com$/.test(url.hostname)) {
    throw Error("El enlace de un archivo ya alojado debe apuntar a Vercel Blob público por HTTPS.");
  }
  return url.href;
}

const EXT_A_PUERTA: Record<string, { puerta: "video" | "podcast" | "presentacion"; contentType: string; carpeta: string }> = {
  ".mp4": { puerta: "video", contentType: "video/mp4", carpeta: "videos" },
  ".webm": { puerta: "video", contentType: "video/webm", carpeta: "videos" },
  ".mp3": { puerta: "podcast", contentType: "audio/mpeg", carpeta: "audios" },
  ".m4a": { puerta: "podcast", contentType: "audio/mp4", carpeta: "audios" },
  ".wav": { puerta: "podcast", contentType: "audio/wav", carpeta: "audios" },
  ".pdf": { puerta: "presentacion", contentType: "application/pdf", carpeta: "presentaciones" },
};

function cargarEnvLocal(filePath: string) {
  if (!fs.existsSync(filePath)) return;
  const lines = fs.readFileSync(filePath, "utf8").split("\n");
  for (const line of lines) {
    const t = line.trim();
    if (!t || t.startsWith("#")) continue;
    const eq = t.indexOf("=");
    if (eq === -1) continue;
    const k = t.slice(0, eq).trim();
    const v = t.slice(eq + 1).trim().replace(/^["']|["']$/g, "");
    if (!process.env[k]) process.env[k] = v;
  }
}

function sha256Hex(data: Buffer | string): string {
  return crypto.createHash("sha256").update(data).digest("hex");
}

function hmacSha256(key: Buffer | string, data: string): Buffer {
  return crypto.createHmac("sha256", key).update(data).digest();
}

async function subirAR2(opts: {
  accountId: string;
  bucket: string;
  accessKeyId: string;
  secretAccessKey: string;
  objectKey: string;
  body: Buffer;
  contentType: string;
}): Promise<void> {
  const host = `${opts.accountId}.r2.cloudflarestorage.com`;
  const canonicalUri = `/${opts.bucket}/${opts.objectKey.split("/").map(encodeURIComponent).join("/")}`;
  const url = `https://${host}${canonicalUri}`;

  const now = new Date();
  const amzDate = now.toISOString().replace(/[:-]|\.\d{3}/g, "");
  const dateStamp = amzDate.slice(0, 8);
  const region = "auto";
  const service = "s3";

  const payloadHash = sha256Hex(opts.body);
  const canonicalHeaders =
    `content-type:${opts.contentType}\n` +
    `host:${host}\n` +
    `x-amz-content-sha256:${payloadHash}\n` +
    `x-amz-date:${amzDate}\n`;
  const signedHeaders = "content-type;host;x-amz-content-sha256;x-amz-date";

  const canonicalRequest = [
    "PUT",
    canonicalUri,
    "",
    canonicalHeaders,
    signedHeaders,
    payloadHash,
  ].join("\n");

  const credentialScope = `${dateStamp}/${region}/${service}/aws4_request`;
  const stringToSign = [
    "AWS4-HMAC-SHA256",
    amzDate,
    credentialScope,
    sha256Hex(canonicalRequest),
  ].join("\n");

  const kDate = hmacSha256(`AWS4${opts.secretAccessKey}`, dateStamp);
  const kRegion = hmacSha256(kDate, region);
  const kService = hmacSha256(kRegion, service);
  const kSigning = hmacSha256(kService, "aws4_request");
  const signature = crypto.createHmac("sha256", kSigning).update(stringToSign).digest("hex");

  const authorization =
    `AWS4-HMAC-SHA256 Credential=${opts.accessKeyId}/${credentialScope}, ` +
    `SignedHeaders=${signedHeaders}, Signature=${signature}`;

  const res = await fetch(url, {
    method: "PUT",
    headers: {
      "Content-Type": opts.contentType,
      "x-amz-content-sha256": payloadHash,
      "x-amz-date": amzDate,
      Authorization: authorization,
    },
    body: new Uint8Array(opts.body),
  });

  if (!res.ok) {
    const errText = await res.text();
    throw new Error(`Error subiendo ${opts.objectKey} a R2 (HTTP ${res.status}): ${errText}`);
  }
}

// Cada contenido se escribe junto con todas las piezas de su paquete.
async function publicarLote(archivo: string, aplicar: boolean, oaFiltro?: string, estricto = false) {
  const registro: RegistroLote = JSON.parse(fs.readFileSync(archivo, "utf8"));
  type ItemListo =
    | { modo: "clasico"; oaId: string; video: string; podcast: string; imagen: string; imagenAlojada: string | null }
    | { modo: "completo" | "contenido"; oaId: string; video1: string; video2: string; podcast: string;
        imagenes: Array<{ archivo: string; alojada: string | null }>;
        mineduc: (FuenteMineduc & { paginas: Record<string, RangoPaginas> }) | null };
  const listos: ItemListo[] = [];
  const enlaces = new Set<string>();
  const seleccion = Object.entries(registro).filter(([id]) => !oaFiltro || oaFiltro === id);
  if (oaFiltro && !seleccion.length) throw Error(`El registro no contiene ${oaFiltro}.`);
  for (const [oaId, fila] of seleccion) {
    const { recursos } = fila;
    if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(oaId)) throw Error(`Identificador no válido: ${oaId}`);
    const esContenido = fila.paquete === PAQUETE_CONTENIDO;
    const esDoble = esContenido || Boolean(recursos.video1 || recursos.video2 || recursos.infografia1);
    if (esDoble) {
      let mineduc = null;
      if (esContenido) {
        if (!/^Módulo \d+ · Contenido: \S/.test(fila.titulo ?? "") ||
            Object.keys(recursos).some(tipo => !PIEZAS_CONTENIDO.includes(tipo))) {
          throw Error(`${oaId}: registro del paquete contenido incompatible.`);
        }
        const fuenteMineduc = fila.fuenteMineduc;
        if (!fuenteMineduc) throw Error(`${oaId}: falta el tramo MINEDUC.`);
        const { v1, v2, completo } = paginasContenido({ id: oaId, fuenteMineduc, cortesVideo: fila.cortesVideo });
        const paginas: Record<string, RangoPaginas> = { video1: v1, video2: v2, podcast: completo, infografia1: v1, infografia2: v2 };
        for (const [tipo, rango] of Object.entries(paginas)) {
          if (recursos[tipo] && JSON.stringify(recursos[tipo]?.paginas) !== JSON.stringify(rango)) {
            throw Error(`${oaId}: páginas MINEDUC incorrectas en ${tipo}.`);
          }
        }
        mineduc = { ...fuenteMineduc, paginas };
      }
      const video1 = youtubeVideoId(recursos.video1?.url ?? "");
      const video2 = youtubeVideoId(recursos.video2?.url ?? "");
      const formatoVideosValidado = !esContenido || [recursos.video1, recursos.video2].every(
        r => r?.orientacion === "horizontal" && !/\/shorts\//i.test(r.url ?? ""),
      );
      const podcast = youtubeVideoId(recursos.podcast?.url ?? "");
      for (const id of [video1, video2, podcast]) {
        if (!id) continue;
        if (enlaces.has(id)) throw Error(`El enlace de YouTube ${id} se repite en el lote (${oaId}).`);
        enlaces.add(id);
      }
      const imgs = esContenido ? [recursos.infografia1, recursos.infografia2] : [recursos.infografia1, recursos.infografia2, recursos.infografia3];
      const faltanImgs = imgs.flatMap((r, indice) => !r?.archivo || !fs.existsSync(r.archivo) ? [`infografía ${indice + 1} (WebP)`] : []);
      if (!video1 || !video2 || !podcast || faltanImgs.length || !formatoVideosValidado) {
        console.log(
          `${oaId}: pendiente de ${[
            !video1 && "enlace YouTube Oculto de video1",
            !video2 && "enlace YouTube Oculto de video2",
            !podcast && "enlace YouTube Oculto de podcast",
            !formatoVideosValidado && "validar orientación horizontal de ambos videos",
            ...faltanImgs,
          ].filter(Boolean).join(", ")}`,
        );
        continue;
      }
      const imagenes = imgs.map((r) => {
        if (!r?.archivo || path.extname(r.archivo) !== ".webp") throw Error(`Infografía no válida (.webp requerida): ${oaId}`);
        return { archivo: r.archivo, alojada: enlaceBlobPublico(r.url) };
      });
      listos.push({ modo: esContenido ? "contenido" : "completo", oaId, video1, video2, podcast, imagenes, mineduc });
      console.log(`${oaId}: listo para registrar 2 videos ${esContenido ? "horizontales" : "verticales"} (YouTube) + 1 podcast (YouTube) + ${imagenes.length} infografías (R2).`);
      continue;
    }

    const video = youtubeVideoId(recursos.video?.url ?? "");
    const podcast = youtubeVideoId(recursos.podcast?.url ?? "");
    for (const id of [video, podcast]) {
      if (!id) continue;
      if (enlaces.has(id)) throw Error(`El enlace de YouTube ${id} se repite en el lote (${oaId}).`);
      enlaces.add(id);
    }
    const imagen = recursos.infografia?.archivo;
    if (!video || !podcast || !imagen || !fs.existsSync(imagen)) {
      console.log(`${oaId}: pendiente de ${[!video && "enlace de video", !podcast && "enlace de podcast", (!imagen || !fs.existsSync(imagen)) && "infografía"].filter(Boolean).join(", ")}`);
      continue;
    }
    if (path.extname(imagen) !== ".webp") throw Error(`Recursos no válidos: ${oaId}`);
    const imagenAlojada = enlaceBlobPublico(recursos.infografia?.url);
    listos.push({ modo: "clasico", oaId, video, podcast, imagen, imagenAlojada });
    console.log(`${oaId}: listo para guardar los tres recursos multimedia.`);
  }
  if (aplicar && (estricto || oaFiltro) && (!listos.length || listos.length !== seleccion.length)) {
    throw Error("Hay contenidos con piezas pendientes. Completa el registro antes de publicar.");
  }
  if (!aplicar || !listos.length) return;

  cargarEnvLocal(ENV_MEDIA_PATH);
  cargarEnvLocal(ENV_R2_PATH);
  const { R2_ACCOUNT_ID: accountId, R2_BUCKET: bucket, R2_ACCESS_KEY_ID: accessKeyId, R2_SECRET_ACCESS_KEY: secretAccessKey,
    R2_PUBLIC_URL: base, TURSO_DATABASE_URL: url, TURSO_AUTH_TOKEN: authToken } = process.env;
  if (!url || !authToken) throw Error("Falta la configuración de Turso.");
  const necesitaR2 = listos.some((o) => o.modo === "clasico" ? !o.imagenAlojada : o.imagenes.some((i) => !i.alojada));
  if (necesitaR2 && (!accountId || !bucket || !accessKeyId || !secretAccessKey || !base)) {
    throw Error("Falta configurar R2 o registrar el enlace de la infografía ya alojada en Vercel Blob.");
  }
  if (base && new URL(base).protocol !== "https:") throw Error("R2_PUBLIC_URL debe usar HTTPS.");
  assertEscrituraAutorizada(process.env, url);
  const db = createClient({ url, authToken });
  try {
    // Antes de subir archivos, confirma que todos los identificadores tienen su lección y sus campos.
    for (const { oaId } of listos) {
      const { rows } = await db.execute({ sql: "SELECT payload_json FROM universal_lessons WHERE oa_id = ?", args: [oaId] });
      if (!rows.length) throw Error(`No existe la lección ${oaId} en Vórtice.`);
      const payload = JSON.parse(String(rows[0].payload_json));
      if (!payload.apoyos || !["video", "podcast"].every(p => payload.puertas?.[p])) throw Error(`Estructura incompleta para ${oaId}.`);
    }
    for (const item of listos) {
      const { oaId } = item;
      const servir = async (file: string, contentType: string, alojado: string | null) => {
        const servido = async (publicUrl: string) => {
          const res = await fetch(publicUrl, { method: "HEAD", redirect: "error", signal: AbortSignal.timeout(10000) });
          return res.ok && res.headers.get("content-type")?.split(";")[0] === contentType;
        };
        if (alojado) {
          if (!await servido(alojado)) throw Error(`El archivo alojado para ${oaId} no sirve ${contentType}.`);
          return alojado;
        }
        if (!accountId || !bucket || !accessKeyId || !secretAccessKey || !base) throw Error("Falta configurar R2.");
        const body = fs.readFileSync(file);
        const objectKey = `oa/${oaId}/${sha256Hex(body)}${path.extname(file)}`;
        const publicUrl = `${base.replace(/\/+$/, "")}/${objectKey}`;
        if (!await servido(publicUrl)) {
          await subirAR2({ accountId, bucket, accessKeyId, secretAccessKey, objectKey, body, contentType });
          if (!await servido(publicUrl)) throw Error(`No se puede servir ${contentType} para ${oaId}.`);
        }
        return publicUrl;
      };
      if (item.modo !== "clasico") {
        const urlsInf = [];
        for (const img of item.imagenes) {
          urlsInf.push(await servir(img.archivo, "image/webp", img.alojada));
        }
        const orientacion = item.modo === "contenido" ? "horizontal" : "vertical";
        const videosJson = JSON.stringify([item.video1, item.video2].map((video, i) => ({
          titulo: `Parte ${i + 1}`, url: `https://youtu.be/${video}`, orientacion,
        })));
        const infografiasJson = JSON.stringify(urlsInf.map((url, i) => ({ titulo: `Parte ${i + 1}`, url })));
        const metadataSql = item.mineduc ? ", '$.apoyos.fuenteMultimediaMineduc', json(?)" : "";
        const { rowsAffected } = await db.execute({
          sql: `UPDATE universal_lessons
            SET payload_json = json_set(
              json_remove(payload_json, '$.apoyos.fuenteMultimediaMineduc'),
              '$.puertas.video.mediaUrl', ?,
              '$.puertas.video.orientacion', ?,
              '$.puertas.video.videos', json(?),
              '$.puertas.podcast.mediaUrl', ?,
              '$.apoyos.infografiaUrl', ?,
              '$.apoyos.infografias', json(?)${metadataSql}
            ), updated_at = ?
            WHERE oa_id = ? AND json_type(payload_json, '$.apoyos') = 'object'
              AND json_type(payload_json, '$.puertas.video') = 'object'
              AND json_type(payload_json, '$.puertas.podcast') = 'object'`,
          args: [
            `https://youtu.be/${item.video1}`,
            orientacion,
            videosJson,
            `https://youtu.be/${item.podcast}`,
            urlsInf[0],
            infografiasJson,
            ...(item.mineduc ? [JSON.stringify(item.mineduc)] : []),
            Math.floor(Date.now() / 1000),
            oaId,
          ],
        });
        if (rowsAffected !== 1) throw Error(`No se pudo registrar ${oaId}.`);
        console.log(`${oaId}: 2 videos (${orientacion}) + 1 podcast + ${urlsInf.length} infografías registrados en Vórtice.`);
        continue;
      }

      const imagenUrl = await servir(item.imagen, "image/webp", item.imagenAlojada);
      const { rowsAffected } = await db.execute({
        sql: `UPDATE universal_lessons
          SET payload_json = json_set(payload_json, '$.puertas.video.mediaUrl', ?, '$.puertas.podcast.mediaUrl', ?,
              '$.apoyos.infografiaUrl', ?), updated_at = ?
          WHERE oa_id = ? AND json_type(payload_json, '$.apoyos') = 'object'
            AND json_type(payload_json, '$.puertas.video') = 'object'
            AND json_type(payload_json, '$.puertas.podcast') = 'object'`,
        args: [`https://youtu.be/${item.video}`, `https://youtu.be/${item.podcast}`, imagenUrl, Math.floor(Date.now() / 1000), oaId],
      });
      if (rowsAffected !== 1) throw Error(`No se pudo registrar ${oaId}.`);
      console.log(`${oaId}: tres recursos multimedia registrados en Vórtice.`);
    }
  } finally {
    db.close();
  }
}

async function main() {
  const lote = process.argv.indexOf("--lote");
  if (lote !== -1) {
    const archivo = process.argv[lote + 1];
    const oa = process.argv.indexOf("--oa");
    const oaFiltro = oa < 0 ? undefined : process.argv[oa + 1];
    if (!archivo || archivo.startsWith("--") || (oa >= 0 && (!oaFiltro || oaFiltro.startsWith("--")))) {
      throw Error("Usa --lote <registro.json> [--oa <id>] [--aplicar] [--estricto].");
    }
    await publicarLote(archivo, process.argv.includes("--aplicar") && !process.argv.includes("--dry-run"),
      oaFiltro, process.argv.includes("--estricto"));
    return;
  }
  const dryRun = process.argv.includes("--dry-run");
  cargarEnvLocal(ENV_MEDIA_PATH);
  cargarEnvLocal(ENV_R2_PATH);

  if (!fs.existsSync(MEDIA_DIR)) {
    fs.mkdirSync(MEDIA_DIR, { recursive: true });
    console.log(`Carpeta creada: ${MEDIA_DIR}`);
  }

  const archivos = fs
    .readdirSync(MEDIA_DIR)
    .filter((f) => !f.startsWith(".") && fs.statSync(path.join(MEDIA_DIR, f)).isFile())
    .map((f) => {
      const ext = path.extname(f).toLowerCase();
      const meta = EXT_A_PUERTA[ext];
      if (!meta) return null;
      const oaId = path.basename(f, ext).trim().toLowerCase();
      return { filename: f, fullPath: path.join(MEDIA_DIR, f), oaId, ext, ...meta };
    })
    .filter((x): x is NonNullable<typeof x> => Boolean(x));

  if (archivos.length === 0) {
    console.log(`No hay archivos (.mp4, .mp3, .pdf) en ${MEDIA_DIR}.`);
    console.log("Ejemplo: guarda oa7.mp4 o cie-5b-oa1.mp4 dentro de media-vortice/ y vuelve a correr este comando.");
    return;
  }

  const manifest: Record<string, { sha256: string; url: string; updatedAt: string }> = fs.existsSync(MANIFEST_PATH)
    ? JSON.parse(fs.readFileSync(MANIFEST_PATH, "utf8"))
    : {};

  const pendientes = archivos.filter((a) => {
    const hash = sha256Hex(fs.readFileSync(a.fullPath));
    return manifest[a.filename]?.sha256 !== hash;
  });

  if (pendientes.length === 0) {
    console.log(`Todo al día: los ${archivos.length} archivo(s) en media-vortice/ ya están publicados en R2 y Turso.`);
    return;
  }

  console.log(`Detectados ${pendientes.length} archivo(s) nuevo(s) o actualizado(s):`);
  for (const p of pendientes) {
    console.log(`  - ${p.filename} -> oaId="${p.oaId}" (${p.puerta})`);
  }

  if (dryRun) {
    console.log("\n[dry-run] No se subió nada ni se modificó Turso.");
    return;
  }

  const accountId = process.env.R2_ACCOUNT_ID?.trim();
  const bucket = process.env.R2_BUCKET?.trim();
  const accessKeyId = process.env.R2_ACCESS_KEY_ID?.trim();
  const secretAccessKey = process.env.R2_SECRET_ACCESS_KEY?.trim();
  const publicUrlBase = process.env.R2_PUBLIC_URL?.trim().replace(/\/+$/, "");
  const tursoUrl = process.env.TURSO_DATABASE_URL?.trim();
  const tursoToken = process.env.TURSO_AUTH_TOKEN?.trim();

  const faltantes = [
    ["R2_ACCOUNT_ID", accountId],
    ["R2_BUCKET", bucket],
    ["R2_ACCESS_KEY_ID", accessKeyId],
    ["R2_SECRET_ACCESS_KEY", secretAccessKey],
    ["R2_PUBLIC_URL", publicUrlBase],
    ["TURSO_DATABASE_URL", tursoUrl],
    ["TURSO_AUTH_TOKEN", tursoToken],
  ].filter(([, v]) => !v).map(([k]) => k);

  if (faltantes.length > 0) {
    throw new Error(
      `Faltan variables en .env.media (o entorno): ${faltantes.join(", ")}. Revisa media-vortice/LEEME.txt para configurarlas en 2 minutos.`,
    );
  }

  const db = createClient({ url: tursoUrl!, authToken: tursoToken! });

  for (const item of pendientes) {
    const body = fs.readFileSync(item.fullPath);
    const hash = sha256Hex(body);
    const objectKey = `${item.carpeta}/${item.oaId}${item.ext}`;
    const publicUrl = `${publicUrlBase}/${objectKey}`;

    console.log(`\nSubiendo ${item.filename} (${(body.length / (1024 * 1024)).toFixed(2)} MB) a Cloudflare R2...`);
    await subirAR2({
      accountId: accountId!,
      bucket: bucket!,
      accessKeyId: accessKeyId!,
      secretAccessKey: secretAccessKey!,
      objectKey,
      body,
      contentType: item.contentType,
    });

    const rowRes = await db.execute({
      sql: "SELECT id, payload_json FROM universal_lessons WHERE oa_id = ? LIMIT 1",
      args: [item.oaId],
    });
    const row = rowRes.rows[0];
    if (!row) {
      console.warn(`  [AVISO] Subido a R2 (${publicUrl}), pero no existe oa_id="${item.oaId}" en universal_lessons.`);
    } else {
      const payload = JSON.parse(String(row.payload_json));
      if (!payload.puertas) payload.puertas = {};
      if (!payload.puertas[item.puerta]) {
        payload.puertas[item.puerta] = {
          tipo: item.puerta,
          etiqueta: item.puerta === "video" ? "Video" : item.puerta === "podcast" ? "Audio" : "Presentación",
          duracion: "4 min",
          descripcion: payload.titulo ?? item.oaId,
          transcripcion: payload.objetivo ?? "",
        };
      }
      payload.puertas[item.puerta].mediaUrl = publicUrl;
      await db.execute({
        sql: "UPDATE universal_lessons SET payload_json = ?, updated_at = ? WHERE id = ?",
        args: [JSON.stringify(payload), Math.floor(Date.now() / 1000), String(row.id)],
      });
      console.log(`  [OK] En vivo en Turso -> oa_id="${item.oaId}" (${item.puerta}) = ${publicUrl}`);
    }

    manifest[item.filename] = { sha256: hash, url: publicUrl, updatedAt: new Date().toISOString() };
    fs.writeFileSync(MANIFEST_PATH, JSON.stringify(manifest, null, 2), "utf8");
  }

  db.close();
  console.log("\nPublicación completada con éxito.");
}

main().catch((err) => {
  console.error("\nError:", (err as Error).message);
  process.exit(1);
});
