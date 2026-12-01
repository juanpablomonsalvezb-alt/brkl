// Suite end-to-end para las 7 mejoras internacionales de Vórtice:
// P1 Simulador Examen Libre + Ruta de rescate, P2 Modo Repasar mis errores,
// P3 Ejercicios multi-formato (numérica, corta, ordenar pasos, A-D),
// P4 Resumen semanal accionable + opt-in apoderado, P5 Diagnóstico puente entre cursos.
// Ejecutar: npx tsx script/siete-mejoras.check.ts (incluido en npm run check:vortice)
import assert from "node:assert/strict";
import crypto from "node:crypto";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import {
  evaluarRespuestaInteractiva,
  parsearNumeroChileno,
} from "../shared/ejerciciosInteractivos";

if (process.env.NODE_ENV === "production") {
  throw new Error("siete-mejoras.check no debe correr en producción");
}

const dir = fs.mkdtempSync(path.join(os.tmpdir(), "vortice-siete-"));
process.env.TEST_DATABASE_URL = `file:${path.join(dir, "siete.db")}`;

const { generateSQLiteDrizzleJson, generateSQLiteMigration } = await import("drizzle-kit/api");
const S = await import("../shared/schema");
const { db, client } = await import("../server/db");
const { aplicarMigracionesUnificadas } = await import("../server/migrarTodo");
const { cargarRepositorioAsignatura } = await import("../server/cargarRepositorioEjercicios");
const {
  corregirSimuladorExamen,
  iniciarSimuladorExamen,
  listarEnsayosDisponibles,
} = await import("../server/simuladorExamen");
const { cargarErroresPendientes, responderRepasoError } = await import("../server/erroresRepaso");
const { cargarDiagnosticoPuente, evaluarDiagnosticoPuente } = await import("../server/diagnosticoPuente");
const {
  actualizarOptInResumenSemanalApoderado,
  cargarDigestSemanalApoderado,
} = await import("../server/familiaDigest");
const { upsertGuardianLink } = await import("../server/familia");
const { registrarPracticaEnMotor } = await import("../server/mapaConocimiento");

async function main() {
  // === P3: Evaluador puro de los 4 tipos de ejercicios ===
  assert.equal(parsearNumeroChileno("3/4"), 0.75);
  assert.equal(parsearNumeroChileno("0,75"), 0.75);
  assert.equal(parsearNumeroChileno("2 1/2"), 2.5);
  assert.equal(parsearNumeroChileno("-6/8"), -0.75);

  assert.equal(evaluarRespuestaInteractiva({ tipo: "numerica", correctOptionId: "0.75" }, "3/4"), true);
  assert.equal(evaluarRespuestaInteractiva({ tipo: "numerica", correctOptionId: "0.75" }, "6/8"), true);
  assert.equal(evaluarRespuestaInteractiva({ tipo: "numerica", correctOptionId: "0.75" }, "0,75"), true);
  assert.equal(evaluarRespuestaInteractiva({ tipo: "numerica", correctOptionId: "0.75" }, "0,5"), false);

  assert.equal(
    evaluarRespuestaInteractiva(
      { tipo: "respuesta_corta", correctOptionId: "fotosíntesis", respuestasAceptadas: ["fotosíntesis"] },
      "  FOTOSINTESIS ",
    ),
    true,
  );
  assert.equal(
    evaluarRespuestaInteractiva(
      { tipo: "ordenar_pasos", correctOptionId: "p1,p2,p3", ordenCorrecto: ["p1", "p2", "p3"] },
      ["p1", "p2", "p3"],
    ),
    true,
  );
  assert.equal(
    evaluarRespuestaInteractiva(
      { tipo: "ordenar_pasos", correctOptionId: "p1,p2,p3", ordenCorrecto: ["p1", "p2", "p3"] },
      ["p2", "p1", "p3"],
    ),
    false,
  );

  // === Base SQLite real con migraciones ===
  const vacio = await generateSQLiteDrizzleJson({});
  const actual = await generateSQLiteDrizzleJson(S);
  const stmts = await generateSQLiteMigration(vacio, actual);
  for (const q of stmts) {
    if (q.trim()) await client.execute(q);
  }
  await aplicarMigracionesUnificadas(client);

  await db.insert(S.levels).values({ id: "1m", name: "1° Medio", programType: "menores", sortOrder: 9 });
  await db.insert(S.subjects).values({ id: "sub-mat", name: "Matemática", slug: "matematica" });
  await db.insert(S.levelSubjects).values({ id: "1m-matematica", levelId: "1m", subjectId: "sub-mat" });
  await db.insert(S.users).values([
    { id: "est-7", email: "est7@test.cl", name: "Sofía Rojas" },
    { id: "apo-7", email: "apo7@test.cl", name: "Carmen Rojas" },
    { id: "adm-7", email: "adm7@test.cl", name: "Admin" },
  ]);
  await db.insert(S.userProfiles).values([
    { userId: "est-7", role: "student", levelId: "1m", evaluationProfile: "regular" },
    { userId: "apo-7", role: "guardian" },
    { userId: "adm-7", role: "admin" },
  ]);
  await db.insert(S.enrollments).values({
    userId: "est-7",
    levelSubjectId: "1m-matematica",
    isActive: true,
    enrolledAt: new Date("2026-03-01T12:00:00Z"),
  });

  // Cargar repositorio multi-formato (alternativas + numérica + respuesta_corta + ordenar_pasos)
  const puertaBase = {
    tipo: "explorar" as const,
    etiqueta: "Explorar",
    duracion: "5 min",
    descripcion: "Actividad",
    transcripcion: "Guía",
    mediaUrl: null,
  };

  await cargarRepositorioAsignatura(client, {
    schemaVersion: 1,
    dominioId: "d-1m-mat-siete",
    nombreDominio: "Matemática 1.º Medio · Ensayo Integral",
    levelId: "1m",
    cursoNombre: "1.º Medio",
    asignaturaSlug: "matematica",
    asignaturaNombre: "Matemática",
    codigoCurricularOficial: "MAT1M-INT",
    descripcionCurricular: "Números racionales y álgebra",
    anioFuente: 2026,
    items: [
      { oaId: "1m-oa1", codigo: "OA 1", titulo: "Racionales", definicionOperacional: "Opera con racionales.", prerrequisitos: [] },
      { oaId: "1m-oa3", codigo: "OA 3", titulo: "Productos notables", definicionOperacional: "Desarrolla binomios.", prerrequisitos: [] },
    ],
    ejercicios: [
      {
        id: "qv-prac-m1-a1",
        oaId: "1m-oa1",
        familia: "rac-alt-1",
        variante: 1,
        banco: "practica",
        tipo: "alternativas",
        dificultad: "basico",
        enunciado: "¿Cuánto es 1/2 + 1/4?",
        alternativas: [
          { id: "A", texto: "3/4" },
          { id: "B", texto: "2/6" },
          { id: "C", texto: "1/3" },
          { id: "D", texto: "2/4" },
        ],
        respuestaCorrecta: "A",
        explicacion: "1/2 = 2/4, luego 2/4 + 1/4 = 3/4.",
        fuenteMineduc: "GDD 1.º Medio",
      },
      {
        id: "qv-prac-m1-a2",
        oaId: "1m-oa1",
        familia: "rac-alt-2",
        variante: 1,
        banco: "practica",
        tipo: "alternativas",
        dificultad: "intermedio",
        enunciado: "¿Cuál es equivalente a 2/5?",
        alternativas: [
          { id: "A", texto: "4/10" },
          { id: "B", texto: "3/6" },
          { id: "C", texto: "2/10" },
          { id: "D", texto: "5/2" },
        ],
        respuestaCorrecta: "A",
        explicacion: "Amplifica por 2: 2/5 = 4/10.",
        fuenteMineduc: "GDD 1.º Medio",
      },
      {
        id: "qv-prac-m1-num",
        oaId: "1m-oa1",
        familia: "rac-num-1",
        variante: 1,
        banco: "practica",
        tipo: "numerica",
        dificultad: "intermedio",
        enunciado: "Escribe como decimal o fracción el resultado de 1/4 + 1/2.",
        respuestaCorrecta: "0.75",
        tolerancia: 1e-4,
        explicacion: "Equivale a 3/4 o 0,75.",
        fuenteMineduc: "GDD 1.º Medio",
      },
      {
        id: "qv-prac-m3-corta",
        oaId: "1m-oa3",
        familia: "alg-corta-1",
        variante: 1,
        banco: "practica",
        tipo: "respuesta_corta",
        dificultad: "basico",
        enunciado: "¿Cómo se llama la expresión (a + b)(a - b) = a^2 - b^2?",
        respuestaCorrecta: "suma por su diferencia",
        respuestasAceptadas: ["suma por su diferencia", "diferencia de cuadrados"],
        explicacion: "Corresponde al producto notable suma por su diferencia.",
        fuenteMineduc: "GDD 1.º Medio",
      },
      {
        id: "qv-prac-m3-pasos",
        oaId: "1m-oa3",
        familia: "alg-pasos-1",
        variante: 1,
        banco: "practica",
        tipo: "ordenar_pasos",
        dificultad: "avanzado",
        enunciado: "Ordena los pasos para desarrollar (x + 3)^2.",
        pasos: [
          { id: "p2", texto: "Calcular el doble producto 2·x·3 = 6x" },
          { id: "p1", texto: "Elevar al cuadrado el primer término: x^2" },
          { id: "p3", texto: "Sumar el cuadrado del segundo término: + 9" },
        ],
        ordenCorrecto: ["p1", "p2", "p3"],
        respuestaCorrecta: "p1,p2,p3",
        explicacion: "(x + 3)^2 = x^2 + 6x + 9.",
        fuenteMineduc: "GDD 1.º Medio",
      },
      {
        id: "m3-eval-secreta",
        oaId: "1m-oa3",
        familia: "alg-eval-secreta",
        variante: 1,
        banco: "evaluacion",
        tipo: "alternativas",
        dificultad: "avanzado",
        enunciado: "Pregunta oficial sellada de evaluación (no debe filtrarse al simulador ni al repaso).",
        alternativas: [
          { id: "A", texto: "Respuesta secreta correcta" },
          { id: "B", texto: "Distractor 1" },
          { id: "C", texto: "Distractor 2" },
        ],
        respuestaCorrecta: "A",
        explicacion: "Explicación sellada hasta review_at.",
        fuenteMineduc: "Evaluación oficial",
      },
    ],
    leccionesAula: [
      {
        oaId: "1m-oa1",
        codigo: "OA 1",
        titulo: "Racionales",
        modulo: "Unidad 1",
        prioridad: "nucleo_examen",
        objetivo: "Operar con racionales.",
        tiempoEstimadoMin: 20,
        vocabulario: [],
        microTramos: [{ titulo: "T1", consigna: "Lee", contenido: "Suma con igual denominador." }],
        ejemploResuelto: { titulo: "Ej", pasos: ["Paso 1"], errorFrecuente: "Sumar denominadores directamente." },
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

  // === P1: Simulador de Examen Libre + Ruta de rescate ===
  const disponibles = await listarEnsayosDisponibles(db, client, "est-7");
  assert.equal(disponibles.length, 1);
  assert.equal(disponibles[0].totalPreguntasDisponibles, 5, "Solo debe contar preguntas de bank='practica'");

  // Incluso pidiendo cantidad > banco práctica, nunca debe filtrar preguntas de bank='evaluacion'
  const sesionRes = await iniciarSimuladorExamen(db, client, "est-7", "d-1m-mat-siete", 10);
  assert.equal(sesionRes.ok, true);
  if (!sesionRes.ok) throw new Error(sesionRes.reason);
  assert.equal(sesionRes.value.preguntas.length, 5);
  assert.ok(!sesionRes.value.preguntas.some((p) => p.preguntaId.includes("m3-eval-secreta")));
  // Verificar que ninguna pregunta filtra respuestaCorrecta al cliente
  assert.ok(!JSON.stringify(sesionRes.value).includes("respuestaCorrecta"));

  // Corregir una pregunta de bank='evaluacion' en el simulador debe rechazarse
  const evalIdRow = await client.execute({
    sql: "SELECT id FROM question_versions WHERE bank = 'evaluacion' LIMIT 1",
  });
  const evalQuestionId = String(evalIdRow.rows[0].id);
  const corrEvalBloqueado = await corregirSimuladorExamen(db, client, "est-7", {
    dominioId: "d-1m-mat-siete",
    preguntaIds: [evalQuestionId],
    respuestas: { [evalQuestionId]: "A" },
  });
  assert.equal(corrEvalBloqueado.ok, false, "El simulador no puede actuar como oráculo de bank='evaluacion'");

  const corrRes = await corregirSimuladorExamen(db, client, "est-7", {
    dominioId: "d-1m-mat-siete",
    preguntaIds: sesionRes.value.preguntas.map((p) => p.preguntaId),
    respuestas: {
      "qv-prac-m1-a1": "A",
      "qv-prac-m1-a2": "A",
      "qv-prac-m1-num": "3/4", // fracción equivalente a 0.75!
      "qv-prac-m3-corta": "Suma por su diferencia",
      "qv-prac-m3-pasos": ["p2", "p1", "p3"], // fallada a propósito para activar Ruta de rescate en OA 3!
    },
  });
  assert.equal(corrRes.ok, true);
  if (!corrRes.ok) throw new Error(corrRes.reason);
  assert.equal(corrRes.value.correctas, 4);
  assert.equal(corrRes.value.porcentaje, 80);
  assert.equal(corrRes.value.aprobado, true);
  assert.equal(corrRes.value.rutaRescate.length, 1);
  assert.equal(corrRes.value.rutaRescate[0].oaCodigo, "OA 3");

  // === P2: Modo Repasar mis errores ===
  // Regresión de seguridad: responderRepasoError no puede corregir bank='evaluacion' ni otro dominio
  const repasoEvalBloqueado = await responderRepasoError(client, {
    userId: "est-7",
    dominioId: "d-1m-mat-siete",
    oaId: "1m-oa3",
    preguntaId: evalQuestionId,
    respuesta: "A",
    clientSubmissionId: crypto.randomUUID(),
  });
  assert.equal(repasoEvalBloqueado.ok, false, "Repaso no debe responder preguntas de bank='evaluacion'");
  const repasoOtroDominio = await responderRepasoError(client, {
    userId: "est-7",
    dominioId: "d-ajeno",
    oaId: "1m-oa1",
    preguntaId: "qv-prac-m1-a1",
    respuesta: "A",
    clientSubmissionId: crypto.randomUUID(),
  });
  assert.equal(repasoOtroDominio.ok, false, "Repaso debe rechazar preguntas de otro dominio");

  await registrarPracticaEnMotor(client, {
    estudianteId: "est-7",
    dominioId: "d-1m-mat-siete",
    oaId: "1m-oa1",
    preguntaId: "m1-a1",
    opcionId: "B", // incorrecta!
    usoPista: false,
    clientSubmissionId: crypto.randomUUID(),
  });
  const err1 = await cargarErroresPendientes(client, "est-7", { dominioId: "d-1m-mat-siete" });
  assert.equal(err1.totalPendientes, 1);
  assert.equal(err1.items[0].pregunta.id, "qv-prac-m1-a2", "Debe ofrecer una variante distinta a la fallada");
  assert.equal(err1.items[0].errorFrecuente, "Sumar denominadores directamente.");

  // Responder 2 veces correctamente (incluyendo una variante numérica multi-formato!) para superar el error
  const r1 = await responderRepasoError(client, {
    userId: "est-7",
    dominioId: "d-1m-mat-siete",
    oaId: "1m-oa1",
    preguntaId: "qv-prac-m1-num",
    respuesta: "3/4",
    clientSubmissionId: crypto.randomUUID(),
  });
  assert.equal(r1.ok && r1.correcta && r1.registradoEnMotor, true, "Variante numérica debe registrarse en motor");
  const r2 = await responderRepasoError(client, {
    userId: "est-7",
    dominioId: "d-1m-mat-siete",
    oaId: "1m-oa1",
    preguntaId: "qv-prac-m1-a2",
    respuesta: "A",
    clientSubmissionId: crypto.randomUUID(),
  });
  assert.equal(r2.ok && r2.correcta && r2.registradoEnMotor, true);
  const err2 = await cargarErroresPendientes(client, "est-7", { dominioId: "d-1m-mat-siete" });
  assert.equal(err2.totalPendientes, 0, "Tras 2 aciertos posteriores el error queda superado");

  // === P5: Diagnóstico puente entre cursos ===
  const puente = cargarDiagnosticoPuente("1m", "matematica");
  assert.equal(puente.preguntas.length, 5);
  const resPuente = evaluarDiagnosticoPuente("1m", "matematica", {
    "puente-mat-fracciones": "A",
    "puente-mat-decimales": "0,6",
    "puente-mat-enteros": "0",
    "puente-mat-porcentajes": "18000", // fallada -> debe recomendar cápsula de porcentajes
    "puente-mat-ecuacion": "5",
  });
  assert.equal(resPuente.correctas, 4);
  assert.equal(resPuente.listoSinLagunas, false);
  assert.equal(resPuente.capsulasRecomendadas.length, 1);
  assert.equal(resPuente.capsulasRecomendadas[0].id, "cap-porcentajes");

  // === P4: Resumen semanal accionable para el apoderado + opt-in ===
  await upsertGuardianLink(db, {
    guardianUserId: "apo-7",
    studentUserId: "est-7",
    status: "activo",
    createdBy: "adm-7",
  });
  const digest1 = await cargarDigestSemanalApoderado(db, client, "apo-7", "est-7", new Date("2026-06-15T15:00:00Z"));
  assert.ok(digest1);
  assert.equal(digest1.correoSemanalActivo, false);
  assert.ok(digest1.accionSugerida.titulo.length > 5);
  assert.ok(digest1.mensajeCompartible.includes("Sofía Rojas"));

  const opt = await actualizarOptInResumenSemanalApoderado(db, client, "apo-7", "est-7", true, new Date("2026-06-15T15:00:00Z"));
  assert.equal(opt.ok && opt.correoSemanalActivo, true);

  console.log("siete-mejoras: ok (P1 Simulador+Rescate, P2 Errores, P3 Multi-formato, P4 Digest Familia, P5 Puente verificados)");
}

main()
  .catch((err) => {
    console.error("siete-mejoras FAILED:", err);
    process.exitCode = 1;
  })
  .finally(() => {
    fs.rmSync(dir, { recursive: true, force: true });
  });
