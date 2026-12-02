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

const MEDIA_DIR = path.resolve(process.cwd(), "media-vortice");
const MANIFEST_PATH = path.join(MEDIA_DIR, ".publicados.json");
const ENV_MEDIA_PATH = path.resolve(process.cwd(), ".env.media");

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

async function main() {
  const dryRun = process.argv.includes("--dry-run");
  cargarEnvLocal(ENV_MEDIA_PATH);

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
