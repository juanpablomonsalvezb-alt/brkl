// Verificación de Bloque 3 (Tutor IA contextual + rate limit distribuido en DB + repaso multi-curso).
// Ejecutar: npx tsx script/tutor-ia-vortice.check.ts (incluido en npm run check:vortice)
import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { planCopilotTurn } from "../shared/iaPolicy";
import { LIMITES, permitido } from "../server/limiteEnvios";

if (process.env.NODE_ENV === "production") {
  throw new Error("tutor-ia-vortice.check no debe correr en producción");
}

const dir = fs.mkdtempSync(path.join(os.tmpdir(), "vortice-tutoria-"));
process.env.TEST_DATABASE_URL = `file:${path.join(dir, "tutoria.db")}`;

const { generateSQLiteDrizzleJson, generateSQLiteMigration } = await import("drizzle-kit/api");
const S = await import("../shared/schema");
const { db, client } = await import("../server/db");
const { aplicarMigracionesUnificadas } = await import("../server/migrarTodo");
const { cargarRepositorioAsignatura } = await import("../server/cargarRepositorioEjercicios");
const { resolverContextoTutorIa } = await import("../server/tutorIaContexto");

async function main() {
  // 1. planCopilotTurn inyecta contexto pedagógico y redacta PII sin debilitar guardias de evaluación ni riesgo.
  const turn = planCopilotTurn({
    message: "No entiendo por qué en (x+3)^2 aparece 6x",
    history: [],
    track: "media",
    tutorContext: {
      curso: "1.º Medio",
      asignatura: "Matemática",
      oaCodigo: "OA 3",
      oaTitulo: "Productos notables",
      objetivo: "Desarrollar cuadrado de binomio.",
      errorFrecuente: "Olvidar el doble producto 2ab (ejemplo correo profe@test.cl).",
      pasoActual: "intentalo",
    },
  });
  assert.equal(turn.kind, "ask");
  if (turn.kind !== "ask") throw new Error("Esperaba plan ask");
  assert.ok(turn.systemPrompt.includes("1.º Medio"));
  assert.ok(turn.systemPrompt.includes("OA 3 · Productos notables"));
  assert.ok(turn.systemPrompt.includes("Error frecuente a vigilar"));
  assert.ok(turn.systemPrompt.includes("[correo]"), "Debe redactar PII dentro del contexto");
  assert.ok(!turn.systemPrompt.includes("profe@test.cl"));

  const turnRiesgo = planCopilotTurn({
    message: "me quiero matar no doy más",
    history: [],
    track: "media",
    tutorContext: { oaTitulo: "Productos notables" },
  });
  assert.equal(turnRiesgo.kind, "reply");
  if (turnRiesgo.kind === "reply") assert.equal(turnRiesgo.reason, "risk");

  const turnEval = planCopilotTurn({
    message: "Calcula el cuadrado de binomio siguiente con coeficientes enteros positivos",
    history: [],
    track: "media",
    evaluationQuestions: ["Calcula el cuadrado de binomio siguiente con coeficientes enteros positivos"],
    tutorContext: { oaTitulo: "Productos notables" },
  });
  assert.equal(turnEval.kind, "reply");
  if (turnEval.kind === "reply") assert.equal(turnEval.reason, "evaluation");

  // 2. Migraciones reales + rate limit distribuido en `limite_envios` (`LIMITES.tutorIa`).
  const vacio = await generateSQLiteDrizzleJson({});
  const actual = await generateSQLiteDrizzleJson(S);
  const stmts = await generateSQLiteMigration(vacio, actual);
  for (const q of stmts) {
    if (q.trim()) await client.execute(q);
  }
  await aplicarMigracionesUnificadas(client);

  const envPrueba = { ...process.env, LIMITE_SECRETO: "secreto-prueba-tutor-ia" };
  const limiteChico = { ...LIMITES.tutorIa, max: 2 };
  assert.equal(await permitido(client, limiteChico, "u-rate-1", envPrueba), true);
  assert.equal(await permitido(client, limiteChico, "u-rate-1", envPrueba), true);
  assert.equal(await permitido(client, limiteChico, "u-rate-1", envPrueba), false, "Debe bloquear al superar max en DB");

  // 3. Resolución segura de contexto desde BD: solo con matrícula activa (o admin), nunca expone respuestaCorrecta.
  await db.insert(S.levels).values({ id: "1m", name: "1° Medio", programType: "menores", sortOrder: 9 });
  await db.insert(S.subjects).values({ id: "sub-mat", name: "Matemática", slug: "matematica" });
  await db.insert(S.levelSubjects).values({ id: "1m-matematica", levelId: "1m", subjectId: "sub-mat" });
  await db.insert(S.users).values([
    { id: "est-ok", email: "ok@test.cl", name: "Estudiante Ok" },
    { id: "est-no", email: "no@test.cl", name: "Estudiante No" },
  ]);
  await db.insert(S.userProfiles).values([
    { userId: "est-ok", role: "student", levelId: "1m", evaluationProfile: "regular" },
    { userId: "est-no", role: "student", levelId: "1m", evaluationProfile: "regular" },
  ]);
  await db.insert(S.enrollments).values({
    userId: "est-ok",
    levelSubjectId: "1m-matematica",
    isActive: true,
    enrolledAt: new Date("2026-03-01T12:00:00Z"),
  });

  const puertaBase = {
    tipo: "explorar" as const,
    etiqueta: "Explorar",
    duracion: "5 min",
    descripcion: "Actividad",
    transcripcion: "Contenido",
    mediaUrl: null,
  };
  await cargarRepositorioAsignatura(client, {
    schemaVersion: 1,
    dominioId: "d-1m-mat-tutor",
    nombreDominio: "Matemática 1.º Medio · Álgebra",
    levelId: "1m",
    cursoNombre: "1.º Medio",
    asignaturaSlug: "matematica",
    asignaturaNombre: "Matemática",
    codigoCurricularOficial: "MAT1M-OA3",
    descripcionCurricular: "Productos notables",
    anioFuente: 2026,
    items: [
      {
        oaId: "1m-mat-oa3",
        codigo: "MAT1M-OA03",
        titulo: "Productos notables",
        definicionOperacional: "Desarrolla productos notables.",
        prerrequisitos: [],
      },
    ],
    ejercicios: [
      {
        id: "ej-tutor-1",
        oaId: "1m-mat-oa3",
        familia: "pn-f1",
        variante: 1,
        banco: "practica",
        dificultad: "basico",
        enunciado: "Desarrolla (x + 2)^2.",
        alternativas: [
          { id: "A", texto: "x^2 + 4" },
          { id: "B", texto: "x^2 + 4x + 4" },
          { id: "C", texto: "x^2 + 2x + 4" },
          { id: "D", texto: "2x + 4" },
        ],
        respuestaCorrecta: "B",
        explicacion: "CLAVE_SECRETA_NO_EXPONER",
        fuenteMineduc: "GDD 1.º Medio p. 9",
      },
    ],
    leccionesAula: [
      {
        oaId: "1m-mat-oa3",
        codigo: "OA 3",
        titulo: "Productos notables",
        modulo: "Unidad 2",
        prioridad: "nucleo_examen",
        objetivo: "Desarrollar cuadrado de binomio.",
        tiempoEstimadoMin: 20,
        vocabulario: [],
        microTramos: [{ titulo: "T1", consigna: "Lee", contenido: "Fórmula" }],
        ejemploResuelto: {
          titulo: "Ej",
          pasos: ["Paso 1"],
          errorFrecuente: "Olvidar el término central 2ab.",
        },
        puertaSugerida: "explorar",
        puertas: {
          video: { ...puertaBase, tipo: "video", etiqueta: "Video" },
          podcast: { ...puertaBase, tipo: "podcast", etiqueta: "Audio" },
          presentacion: { ...puertaBase, tipo: "presentacion", etiqueta: "Presentación" },
          explorar: puertaBase,
        },
        apoyos: { mapaMental: [], infografiaResumen: [], tarjetas: [] },
      },
    ],
  });

  const ctxOk = await resolverContextoTutorIa(db, "est-ok", { oaId: "1m-mat-oa3", pasoActual: "aprende" });
  assert.ok(ctxOk);
  assert.equal(ctxOk.tutorContext.curso, "1.º Medio");
  assert.equal(ctxOk.tutorContext.oaCodigo, "OA 3");
  assert.equal(ctxOk.tutorContext.errorFrecuente, "Olvidar el término central 2ab.");
  assert.ok(!JSON.stringify(ctxOk).includes("CLAVE_SECRETA_NO_EXPONER"));

  const ctxDenegado = await resolverContextoTutorIa(db, "est-no", { oaId: "1m-mat-oa3" });
  assert.equal(ctxDenegado, null, "Sin matrícula activa no debe adjuntar contexto");

  console.log("tutor-ia-vortice: ok (contexto seguro, PII, rate limit DB y guardias verificados)");
}

main()
  .catch((err) => {
    console.error("tutor-ia-vortice FAILED:", err);
    process.exitCode = 1;
  })
  .finally(() => {
    fs.rmSync(dir, { recursive: true, force: true });
  });
