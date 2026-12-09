/**
 * Sube los PDFs de textos escolares MINEDUC a Cloudflare R2 y actualiza `pdfUrl` en
 * `client/src/data/libros-mineduc/<curso>.json`.
 *
 * Cero dependencias externas: usa firma AWS SigV4 nativa de Node.js + streaming HTTPS
 * (consume mínima memoria incluso con PDFs de >200 MB) y linealiza con `qpdf --linearize`
 * si está instalado para carga instantánea página por página (HTTP 206 Range Requests).
 *
 * Credenciales (en `.env.r2`, `.env.media` o variables de entorno):
 *   R2_ACCOUNT_ID=...
 *   R2_BUCKET=...
 *   R2_ACCESS_KEY_ID=...
 *   R2_SECRET_ACCESS_KEY=...
 *   R2_PUBLIC_URL=https://libros.barkleyinstituto.cl   (o https://pub-xxxx.r2.dev)
 *
 * Uso:
 *   npx tsx script/subir-libros-r2.ts --curso 7b --carpeta ~/Downloads/7ºbasico
 *   npx tsx script/subir-libros-r2.ts --curso 7b --carpeta ~/Downloads/7ºbasico --dry-run
 *   npx tsx script/subir-libros-r2.ts --curso 7b --carpeta ~/Downloads/7ºbasico --comprimir
 *   npx tsx script/subir-libros-r2.ts --solo-cors
 */

import { execFileSync } from "node:child_process";
import crypto from "node:crypto";
import fs from "node:fs";
import https from "node:https";
import os from "node:os";
import path from "node:path";
import { catalogoLibrosCursoSchema } from "../shared/libroMineduc";

const CORS_ORIGINS = [
  "https://www.barkleyinstituto.cl",
  "https://barkleyinstituto.cl",
  "http://localhost:5000",
  "http://localhost:5173",
  "http://127.0.0.1:5000",
];

const CORS_JSON_DASHBOARD = JSON.stringify(
  [
    {
      AllowedOrigins: CORS_ORIGINS,
      AllowedMethods: ["GET", "HEAD"],
      AllowedHeaders: ["Range", "If-None-Match", "If-Modified-Since"],
      ExposeHeaders: ["Accept-Ranges", "Content-Range", "Content-Length", "Content-Type", "ETag"],
      MaxAgeSeconds: 86400,
    },
  ],
  null,
  2,
);

interface R2Config {
  accountId: string;
  bucket: string;
  accessKeyId: string;
  secretAccessKey: string;
  publicUrl: string;
}

interface CliArgs {
  curso: string;
  carpeta: string;
  dryRun: boolean;
  comprimir: boolean;
  sinOptimizar: boolean;
  forzar: boolean;
  soloCors: boolean;
  actualizarJson: boolean;
}

function parseArgs(argv: string[]): CliArgs {
  let curso = "7b";
  let carpeta = "";
  let dryRun = false;
  let comprimir = false;
  let sinOptimizar = false;
  let forzar = false;
  let soloCors = false;
  let actualizarJson = true;

  for (let i = 0; i < argv.length; i++) {
    const a = argv[i];
    if (a === "--curso" && argv[i + 1]) {
      curso = argv[++i].trim().toLowerCase();
    } else if (a === "--carpeta" && argv[i + 1]) {
      carpeta = argv[++i].trim();
    } else if (a === "--dry-run") {
      dryRun = true;
    } else if (a === "--comprimir") {
      comprimir = true;
    } else if (a === "--sin-optimizar") {
      sinOptimizar = true;
    } else if (a === "--forzar") {
      forzar = true;
    } else if (a === "--solo-cors") {
      soloCors = true;
    } else if (a === "--no-actualizar-json") {
      actualizarJson = false;
    }
  }

  if (carpeta.startsWith("~/")) {
    carpeta = path.join(os.homedir(), carpeta.slice(2));
  }

  return { curso, carpeta, dryRun, comprimir, sinOptimizar, forzar, soloCors, actualizarJson };
}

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

function leerConfigR2(requireAll: boolean): R2Config | null {
  cargarEnvLocal(path.resolve(process.cwd(), ".env.r2"));
  cargarEnvLocal(path.resolve(process.cwd(), ".env.media"));

  const accountId = process.env.R2_ACCOUNT_ID?.trim() ?? "";
  const bucket = process.env.R2_BUCKET?.trim() ?? "";
  const accessKeyId = process.env.R2_ACCESS_KEY_ID?.trim() ?? "";
  const secretAccessKey = process.env.R2_SECRET_ACCESS_KEY?.trim() ?? "";
  const publicUrl = (process.env.R2_PUBLIC_URL?.trim() ?? "").replace(/\/+$/, "");

  const faltantes = [
    !accountId && "R2_ACCOUNT_ID",
    !bucket && "R2_BUCKET",
    !accessKeyId && "R2_ACCESS_KEY_ID",
    !secretAccessKey && "R2_SECRET_ACCESS_KEY",
    !publicUrl && "R2_PUBLIC_URL",
  ].filter(Boolean) as string[];

  if (faltantes.length > 0) {
    if (!requireAll) return null;
    console.error(`\nFaltan variables de Cloudflare R2: ${faltantes.join(", ")}`);
    console.error("\nCrea un archivo `.env.r2` en la raíz del proyecto (ya está en .gitignore) con:");
    console.error("  R2_ACCOUNT_ID=<tu-account-id-cloudflare>");
    console.error("  R2_BUCKET=<nombre-de-tu-bucket>");
    console.error("  R2_ACCESS_KEY_ID=<tu-access-key-id>");
    console.error("  R2_SECRET_ACCESS_KEY=<tu-secret-access-key>");
    console.error("  R2_PUBLIC_URL=https://<tu-dominio-o-pub-xxx.r2.dev>\n");
    process.exit(1);
  }

  const parsed = new URL(publicUrl);
  if (parsed.protocol !== "https:") {
    throw new Error(`R2_PUBLIC_URL debe comenzar con https:// (recibido: ${publicUrl})`);
  }

  return { accountId, bucket, accessKeyId, secretAccessKey, publicUrl };
}

function sha256Hex(data: Buffer | string): string {
  return crypto.createHash("sha256").update(data).digest("hex");
}

function hmacSha256(key: Buffer | string, data: string): Buffer {
  return crypto.createHmac("sha256", key).update(data).digest();
}

function encodeS3Path(objectKey: string): string {
  return objectKey.split("/").map(encodeURIComponent).join("/");
}

function firmarSigV4(opts: {
  cfg: R2Config;
  method: string;
  canonicalUri: string;
  canonicalQuery?: string;
  headers: Record<string, string>;
  payloadHash: string;
}): Record<string, string> {
  const host = `${opts.cfg.accountId}.r2.cloudflarestorage.com`;
  const now = new Date();
  const amzDate = now.toISOString().replace(/[:-]|\.\d{3}/g, "");
  const dateStamp = amzDate.slice(0, 8);
  const region = "auto";
  const service = "s3";

  const normalized: Record<string, string> = {};
  for (const [k, v] of Object.entries(opts.headers)) {
    normalized[k.toLowerCase()] = v.trim();
  }
  normalized["host"] = host;
  normalized["x-amz-content-sha256"] = opts.payloadHash;
  normalized["x-amz-date"] = amzDate;

  const sortedKeys = Object.keys(normalized).sort();
  const canonicalHeaders = sortedKeys.map((k) => `${k}:${normalized[k]}\n`).join("");
  const signedHeaders = sortedKeys.join(";");

  const canonicalRequest = [
    opts.method,
    opts.canonicalUri,
    opts.canonicalQuery ?? "",
    canonicalHeaders,
    signedHeaders,
    opts.payloadHash,
  ].join("\n");

  const credentialScope = `${dateStamp}/${region}/${service}/aws4_request`;
  const stringToSign = [
    "AWS4-HMAC-SHA256",
    amzDate,
    credentialScope,
    sha256Hex(canonicalRequest),
  ].join("\n");

  const kDate = hmacSha256(`AWS4${opts.cfg.secretAccessKey}`, dateStamp);
  const kRegion = hmacSha256(kDate, region);
  const kService = hmacSha256(kRegion, service);
  const kSigning = hmacSha256(kService, "aws4_request");
  const signature = crypto.createHmac("sha256", kSigning).update(stringToSign).digest("hex");

  return {
    ...opts.headers,
    Host: host,
    "x-amz-content-sha256": opts.payloadHash,
    "x-amz-date": amzDate,
    Authorization:
      `AWS4-HMAC-SHA256 Credential=${opts.cfg.accessKeyId}/${credentialScope}, ` +
      `SignedHeaders=${signedHeaders}, Signature=${signature}`,
  };
}

async function configurarCorsR2(cfg: R2Config): Promise<boolean> {
  const originsXml = CORS_ORIGINS.map((o) => `    <AllowedOrigin>${o}</AllowedOrigin>`).join("\n");
  const xml = [
    `<CORSConfiguration xmlns="http://s3.amazonaws.com/doc/2006-03-01/">`,
    `  <CORSRule>`,
    originsXml,
    `    <AllowedMethod>GET</AllowedMethod>`,
    `    <AllowedMethod>HEAD</AllowedMethod>`,
    `    <AllowedHeader>Range</AllowedHeader>`,
    `    <AllowedHeader>If-None-Match</AllowedHeader>`,
    `    <AllowedHeader>If-Modified-Since</AllowedHeader>`,
    `    <ExposeHeader>Accept-Ranges</ExposeHeader>`,
    `    <ExposeHeader>Content-Range</ExposeHeader>`,
    `    <ExposeHeader>Content-Length</ExposeHeader>`,
    `    <ExposeHeader>Content-Type</ExposeHeader>`,
    `    <ExposeHeader>ETag</ExposeHeader>`,
    `    <MaxAgeSeconds>86400</MaxAgeSeconds>`,
    `  </CORSRule>`,
    `</CORSConfiguration>`,
  ].join("\n");

  const bodyBuf = Buffer.from(xml, "utf8");
  const contentMd5 = crypto.createHash("md5").update(bodyBuf).digest("base64");
  const canonicalUri = `/${cfg.bucket}`;
  const headers = firmarSigV4({
    cfg,
    method: "PUT",
    canonicalUri,
    canonicalQuery: "cors=",
    headers: {
      "Content-Type": "application/xml",
      "Content-MD5": contentMd5,
      "Content-Length": String(bodyBuf.length),
    },
    payloadHash: sha256Hex(bodyBuf),
  });

  const url = `https://${cfg.accountId}.r2.cloudflarestorage.com${canonicalUri}?cors=`;
  const res = await fetch(url, {
    method: "PUT",
    headers,
    body: new Uint8Array(bodyBuf),
  });

  if (res.ok) {
    console.log("CORS configurado correctamente en el bucket R2.");
    return true;
  }

  const errText = await res.text().catch(() => "");
  console.warn(
    `Aviso: no se pudo aplicar CORS vía API (HTTP ${res.status}). Si el token solo tiene permisos de objeto, pega esta regla en Cloudflare -> R2 -> ${cfg.bucket} -> Settings -> CORS Policy:\n${CORS_JSON_DASHBOARD}`,
  );
  if (errText) console.warn(`Detalle R2: ${errText.slice(0, 240)}`);
  return false;
}

async function objetoExisteEnR2(cfg: R2Config, objectKey: string): Promise<number | null> {
  const canonicalUri = `/${cfg.bucket}/${encodeS3Path(objectKey)}`;
  const headers = firmarSigV4({
    cfg,
    method: "HEAD",
    canonicalUri,
    headers: {},
    payloadHash: sha256Hex(""),
  });
  const url = `https://${cfg.accountId}.r2.cloudflarestorage.com${canonicalUri}`;
  const res = await fetch(url, { method: "HEAD", headers });
  if (!res.ok) return null;
  const len = Number.parseInt(res.headers.get("content-length") ?? "", 10);
  return Number.isFinite(len) ? len : 0;
}

function subirArchivoStreamingR2(cfg: R2Config, objectKey: string, filePath: string): Promise<void> {
  const stat = fs.statSync(filePath);
  const totalBytes = stat.size;
  const canonicalUri = `/${cfg.bucket}/${encodeS3Path(objectKey)}`;
  const cacheControl = "public, max-age=31536000, immutable";

  const headers = firmarSigV4({
    cfg,
    method: "PUT",
    canonicalUri,
    headers: {
      "Content-Type": "application/pdf",
      "Cache-Control": cacheControl,
      "Content-Length": String(totalBytes),
    },
    payloadHash: "UNSIGNED-PAYLOAD",
  });

  return new Promise((resolve, reject) => {
    const req = https.request(
      {
        hostname: `${cfg.accountId}.r2.cloudflarestorage.com`,
        port: 443,
        path: canonicalUri,
        method: "PUT",
        headers,
      },
      (res) => {
        const chunks: Buffer[] = [];
        res.on("data", (c: Buffer) => chunks.push(c));
        res.on("end", () => {
          const status = res.statusCode ?? 0;
          if (status >= 200 && status < 300) {
            process.stdout.write("\n");
            resolve();
          } else {
            const body = Buffer.concat(chunks).toString("utf8");
            reject(new Error(`Error R2 PUT ${objectKey} (HTTP ${status}): ${body.slice(0, 300)}`));
          }
        });
      },
    );

    req.on("error", reject);

    const stream = fs.createReadStream(filePath, { highWaterMark: 1024 * 1024 });
    let enviados = 0;
    let ultimoPct = -1;

    stream.on("data", (chunk) => {
      enviados += chunk.length;
      const pct = Math.min(100, Math.floor((enviados / totalBytes) * 100));
      if (pct >= ultimoPct + 5 || pct === 100) {
        ultimoPct = pct;
        process.stdout.write(`\r  Subiendo ${path.basename(objectKey)} (${formatearMB(totalBytes)})... ${pct}%`);
      }
    });
    stream.on("error", (err) => {
      req.destroy(err);
      reject(err);
    });

    stream.pipe(req);
  });
}

function comandoDisponible(cmd: string): boolean {
  try {
    execFileSync("which", [cmd], { stdio: "ignore" });
    return true;
  } catch {
    return false;
  }
}

function prepararPdfParaWeb(
  origen: string,
  tmpDir: string,
  opts: { comprimir: boolean; sinOptimizar: boolean },
): { rutaLista: string; nota: string } {
  if (opts.sinOptimizar) {
    return { rutaLista: origen, nota: "original sin modificar" };
  }

  const base = path.basename(origen);
  const tieneQpdf = comandoDisponible("qpdf");
  const tieneGs = comandoDisponible("gs");

  let actual = origen;
  const notas: string[] = [];

  if (opts.comprimir && tieneGs) {
    const comprimido = path.join(tmpDir, `gs-${base}`);
    execFileSync(
      "gs",
      [
        "-sDEVICE=pdfwrite",
        "-dCompatibilityLevel=1.5",
        "-dPDFSETTINGS=/ebook",
        "-dNOPAUSE",
        "-dQUIET",
        "-dBATCH",
        `-sOutputFile=${comprimido}`,
        actual,
      ],
      { stdio: "inherit" },
    );
    if (fs.existsSync(comprimido) && fs.statSync(comprimido).size < fs.statSync(actual).size) {
      actual = comprimido;
      notas.push("comprimido 150dpi");
    }
  }

  if (tieneQpdf) {
    const linealizado = path.join(tmpDir, `web-${base}`);
    execFileSync("qpdf", ["--linearize", actual, linealizado], { stdio: "pipe" });
    actual = linealizado;
    notas.push("linealizado Fast Web View");
  }

  return {
    rutaLista: actual,
    nota: notas.length > 0 ? notas.join(" + ") : "original",
  };
}

function buscarArchivoPdf(carpeta: string, codigoMineduc: string): string | null {
  const directo = path.join(carpeta, `${codigoMineduc}.pdf`);
  if (fs.existsSync(directo)) return directo;

  const objetivo = `${codigoMineduc}.pdf`.toLowerCase();
  const pila = [carpeta];
  while (pila.length > 0) {
    const dir = pila.pop()!;
    for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
      const full = path.join(dir, entry.name);
      if (entry.isDirectory()) {
        pila.push(full);
      } else if (entry.name.toLowerCase() === objetivo) {
        return full;
      }
    }
  }
  return null;
}

async function verificarUrlPublica(urlPublica: string): Promise<{ ok: boolean; detalle: string }> {
  try {
    const res = await fetch(urlPublica, {
      method: "GET",
      headers: {
        Range: "bytes=0-1023",
        Origin: "https://www.barkleyinstituto.cl",
      },
    });
    const buf = Buffer.from(await res.arrayBuffer());
    const esPdf = buf.subarray(0, 5).toString("ascii") === "%PDF-";
    const acao = res.headers.get("access-control-allow-origin") ?? "";
    const contentRange = res.headers.get("content-range") ?? "";

    const problemas: string[] = [];
    if (res.status !== 206) problemas.push(`HTTP ${res.status} (esperado 206)`);
    if (!esPdf) problemas.push("no inicia con %PDF-");
    if (acao !== "https://www.barkleyinstituto.cl" && acao !== "*") {
      problemas.push(`CORS faltante (Access-Control-Allow-Origin="${acao || "vacío"}")`);
    }
    if (!contentRange) problemas.push("sin encabezado Content-Range");

    if (problemas.length === 0) {
      return { ok: true, detalle: `HTTP 206 OK · CORS OK (${contentRange})` };
    }
    return { ok: false, detalle: problemas.join(" · ") };
  } catch (err) {
    return { ok: false, detalle: err instanceof Error ? err.message : String(err) };
  }
}

function formatearMB(bytes: number): string {
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
}

async function main() {
  const args = parseArgs(process.argv.slice(2));

  if (args.soloCors) {
    const cfg = leerConfigR2(true)!;
    await configurarCorsR2(cfg);
    return;
  }

  if (!args.carpeta || !fs.existsSync(args.carpeta)) {
    console.error(
      "Uso: npx tsx script/subir-libros-r2.ts --curso 7b --carpeta ~/Downloads/7ºbasico [--dry-run] [--comprimir] [--forzar]",
    );
    process.exit(1);
  }

  const jsonPath = path.resolve(process.cwd(), `client/src/data/libros-mineduc/${args.curso}.json`);
  if (!fs.existsSync(jsonPath)) {
    console.error(`No existe el catálogo de curso: ${jsonPath}`);
    process.exit(1);
  }

  const catalogo = catalogoLibrosCursoSchema.parse(JSON.parse(fs.readFileSync(jsonPath, "utf8")));
  const cfg = leerConfigR2(!args.dryRun);
  const publicBase = cfg?.publicUrl ?? "https://<TU_R2_PUBLIC_URL>";

  console.log(`\n=== Subida de libros MINEDUC (${args.curso.toUpperCase()}) hacia Cloudflare R2 ===`);
  console.log(`Catálogo: ${jsonPath}`);
  console.log(`Carpeta local: ${args.carpeta}`);
  console.log(`Modo: ${args.dryRun ? "DRY-RUN (sin subir ni modificar JSON)" : "PUBLICACIÓN REAL"}`);

  if (!args.dryRun && cfg) {
    await configurarCorsR2(cfg);
  }

  const tmpDir = fs.mkdtempSync(path.join(os.tmpdir(), "brkl-libros-r2-"));
  let cambiosJson = 0;

  try {
    for (let i = 0; i < catalogo.asignaturas.length; i++) {
      const libro = catalogo.asignaturas[i];
      const idx = `[${i + 1}/${catalogo.asignaturas.length}]`;
      const archivoLocal = buscarArchivoPdf(args.carpeta, libro.codigoMineduc);

      if (!archivoLocal) {
        console.warn(`${idx} OMITIDO: no se encontró ${libro.codigoMineduc}.pdf en ${args.carpeta}`);
        continue;
      }

      const tamOriginal = fs.statSync(archivoLocal).size;
      const objectKey = `libros-mineduc/${args.curso}/${libro.codigoMineduc}.pdf`;
      const urlPublica = `${publicBase}/${objectKey}`;

      if (args.dryRun) {
        console.log(`${idx} ${libro.codigoMineduc}.pdf (${formatearMB(tamOriginal)}) -> ${urlPublica}`);
        continue;
      }

      const existente = await objetoExisteEnR2(cfg!, objectKey);
      if (existente !== null && !args.forzar) {
        console.log(`${idx} ${libro.codigoMineduc}.pdf ya existe en R2 (${formatearMB(existente)}). Usa --forzar para reemplazar.`);
      } else {
        console.log(`${idx} Preparando ${libro.codigoMineduc}.pdf (${formatearMB(tamOriginal)})...`);
        const { rutaLista, nota } = prepararPdfParaWeb(archivoLocal, tmpDir, {
          comprimir: args.comprimir,
          sinOptimizar: args.sinOptimizar,
        });
        const tamFinal = fs.statSync(rutaLista).size;
        console.log(`  Optimización: ${nota} (${formatearMB(tamOriginal)} -> ${formatearMB(tamFinal)})`);
        await subirArchivoStreamingR2(cfg!, objectKey, rutaLista);
      }

      const check = await verificarUrlPublica(urlPublica);
      console.log(`  Verificación pública: ${check.ok ? "OK" : "REVISAR"} -> ${check.detalle}`);

      if (libro.pdfUrl !== urlPublica) {
        libro.pdfUrl = urlPublica;
        cambiosJson++;
      }
    }

    if (!args.dryRun && args.actualizarJson && cambiosJson > 0) {
      catalogoLibrosCursoSchema.parse(catalogo);
      fs.writeFileSync(jsonPath, `${JSON.stringify(catalogo, null, 2)}\n`, "utf8");
      console.log(`\nCatálogo actualizado (${cambiosJson} URLs): ${jsonPath}`);
      console.log("Siguiente paso: revisa `git diff client/src/data/libros-mineduc/` y súbelo en un PR.");
    }
  } finally {
    fs.rmSync(tmpDir, { recursive: true, force: true });
  }
}

main().catch((err) => {
  console.error("\nError en subir-libros-r2:", err);
  process.exit(1);
});
