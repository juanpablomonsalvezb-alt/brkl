// Verificación end-to-end del Motor Multi-curso (Bloque 2):
// Prueba el cargador genérico `cargarRepositorioAsignatura`, `universal_lessons`, `saveProgresoLeccion`,
// `evaluarEjercicioPracticaMultiCurso`, `registrarComprobacionProceso`, `cargarAutonomia`/`registrarAutonomia`,
// `verificarAccesoEstudiantePiloto` y `cargarMapaConocimiento` en un curso distinto del piloto (1.º Medio Matemática).
// Ejecutar: npx tsx script/multicurso-repositorio.check.ts (incluido en npm run check:vortice)
import assert from "node:assert/strict";
import crypto from "node:crypto";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import type { RepositorioAsignatura } from "../shared/repositorioEjercicios";

if (process.env.NODE_ENV === "production") {
  throw new Error("multicurso-repositorio.check no debe correr en producción");
}

const dir = fs.mkdtempSync(path.join(os.tmpdir(), "vortice-multicurso-"));
process.env.TEST_DATABASE_URL = `file:${path.join(dir, "multicurso.db")}`;

const { generateSQLiteDrizzleJson, generateSQLiteMigration } = await import("drizzle-kit/api");
const S = await import("../shared/schema");
const { db, client } = await import("../server/db");
const { aplicarMigracionesUnificadas } = await import("../server/migrarTodo");
const { cargarRepositorioAsignatura } = await import("../server/cargarRepositorioEjercicios");
const {
  listarAsignaturasAulaParaUsuario,
  listarDominiosConocimientoParaUsuario,
  obtenerLeccionesAulaDesdeDb,
} = await import("../server/aulaUniversalDb");
const {
  evaluarEjercicioPracticaMultiCurso,
  registrarComprobacionProceso,
  saveProgresoLeccion,
} = await import("../server/aulaUniversal");
const { cargarAutonomia, registrarAutonomia } = await import("../server/aulaAutonomia");
const { verificarAccesoEstudiantePiloto } = await import("../server/accesoAulaMapa");
const { cargarMapaConocimiento } = await import("../server/mapaConocimiento");

async function main() {
  const vacio = await generateSQLiteDrizzleJson({});
  const actual = await generateSQLiteDrizzleJson(S);
  const stmts = await generateSQLiteMigration(vacio, actual);
  for (const q of stmts) {
    if (q.trim()) await client.execute(q);
  }
  await aplicarMigracionesUnificadas(client);

  // Sembrar nivel 1.º Medio y asignatura Matemática + dos estudiantes (uno matriculado y otro no).
  await db.insert(S.levels).values({ id: "1m", name: "1° Medio", programType: "menores", sortOrder: 9 });
  await db.insert(S.subjects).values({ id: "sub-mat", name: "Matemática", slug: "matematica" });
  await db.insert(S.levelSubjects).values({ id: "1m-matematica", levelId: "1m", subjectId: "sub-mat" });

  await db.insert(S.users).values([
    { id: "est-1m", email: "est1m@test.cl", name: "Estudiante 1M" },
    { id: "est-sin", email: "sin@test.cl", name: "Estudiante Sin Matrícula" },
  ]);
  await db.insert(S.userProfiles).values([
    { userId: "est-1m", role: "student", levelId: "1m", evaluationProfile: "regular" },
    { userId: "est-sin", role: "student", levelId: "1m", evaluationProfile: "regular" },
  ]);
  await db.insert(S.enrollments).values({
    userId: "est-1m",
    levelSubjectId: "1m-matematica",
    isActive: true,
    enrolledAt: new Date("2026-03-01T12:00:00Z"),
  });

  const ejerciciosOa1 = Array.from({ length: 10 }, (_, idx) => ({
    id: `ej-1m-mat-oa1-${String(idx + 1).padStart(2, "0")}`,
    oaId: "1m-mat-oa1",
    familia: `potencias-racionales-f${(idx % 5) + 1}`,
    variante: Math.floor(idx / 5) + 1,
    banco: "practica" as const,
    dificultad: idx < 4 ? ("basico" as const) : idx < 8 ? ("intermedio" as const) : ("avanzado" as const),
    enunciado: `Calcula el valor de la operación racional #${idx + 1} con fracciones equivalentes.`,
    alternativas: [
      { id: "A" as const, texto: `Resultado correcto ${idx + 1}` },
      { id: "B" as const, texto: `Error de signo ${idx + 1}` },
      { id: "C" as const, texto: `Error de denominador ${idx + 1}` },
      { id: "D" as const, texto: `Error de potencia ${idx + 1}` },
    ],
    respuestaCorrecta: "A" as const,
    explicacion: `Explicación verificada para el ejercicio ${idx + 1}.`,
    fuenteMineduc: "GDD Matemática 1.º Medio Tomo 1, p. 15",
  }));

  const ejerciciosOa3 = [
    {
      id: "ej-1m-mat-oa3-01",
      oaId: "1m-mat-oa3",
      familia: "productos-notables-f1",
      variante: 1,
      banco: "practica" as const,
      dificultad: "intermedio" as const,
      enunciado: "Desarrolla el cuadrado de binomio (x + 3)^2.",
      alternativas: [
        { id: "A" as const, texto: "x^2 + 9" },
        { id: "B" as const, texto: "x^2 + 6x + 9" },
        { id: "C" as const, texto: "x^2 + 3x + 9" },
        { id: "D" as const, texto: "2x + 6" },
      ],
      respuestaCorrecta: "B" as const,
      explicacion: "El cuadrado de (a + b) incluye el doble producto 2ab = 6x.",
      fuenteMineduc: "GDD Matemática 1.º Medio Tomo 1, p. 9",
    },
  ];

  const puertaBase = {
    tipo: "explorar" as const,
    etiqueta: "Explorar",
    duracion: "5 min",
    descripcion: "Actividad guiada",
    transcripcion: "Contenido interactivo del OA",
    mediaUrl: null,
  };

  const repo1m: RepositorioAsignatura = {
    schemaVersion: 1,
    dominioId: "d-1m-matematica-u1",
    nombreDominio: "Matemática 1.º Medio · Números y Álgebra",
    levelId: "1m",
    cursoNombre: "1.º Medio",
    asignaturaSlug: "matematica",
    asignaturaNombre: "Matemática",
    codigoCurricularOficial: "MAT1M-U1",
    descripcionCurricular: "Números racionales, potencias y productos notables (1.º Medio)",
    anioFuente: 2026,
    items: [
      {
        oaId: "1m-mat-oa1",
        codigo: "MAT1M-OA01",
        titulo: "Operatoria con números racionales",
        definicionOperacional: "Resuelve operaciones combinadas en Q con fracciones y decimales.",
        prerrequisitos: [],
      },
      {
        oaId: "1m-mat-oa3",
        codigo: "MAT1M-OA03",
        titulo: "Productos notables",
        definicionOperacional: "Desarrolla cuadrado de binomio y suma por su diferencia.",
        prerrequisitos: [
          {
            prereqOaId: "1m-mat-oa1",
            relacion: "necesaria",
            justificacion: "Requiere dominio previo de operatoria con racionales y signos.",
          },
        ],
      },
    ],
    ejercicios: [...ejerciciosOa1, ...ejerciciosOa3],
    leccionesAula: [
      {
        oaId: "1m-mat-oa1",
        codigo: "OA 1",
        titulo: "Operatoria con números racionales",
        modulo: "Unidad 1 · Números",
        prioridad: "nucleo_examen",
        objetivo: "Operar con fracciones y decimales positivos y negativos.",
        tiempoEstimadoMin: 20,
        vocabulario: [],
        microTramos: [
          { titulo: "Tramo 1", consigna: "Identifica signos", contenido: "Regla de signos en fracciones." },
          { titulo: "Tramo 2", consigna: "Opera", contenido: "Suma y multiplicación en Q." },
        ],
        ejemploResuelto: {
          titulo: "Ejemplo 1",
          pasos: ["Iguala denominadores", "Opera numeradores"],
          errorFrecuente: "Sumar denominadores directamente.",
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
      {
        oaId: "1m-mat-oa3",
        codigo: "OA 3",
        titulo: "Productos notables",
        modulo: "Unidad 2 · Álgebra",
        prioridad: "nucleo_examen",
        objetivo: "Desarrollar productos notables de forma algebraica y geométrica.",
        tiempoEstimadoMin: 25,
        vocabulario: [],
        microTramos: [
          { titulo: "Tramo 1", consigna: "Reconoce el patrón", contenido: "(a+b)^2 = a^2 + 2ab + b^2." },
        ],
        ejemploResuelto: {
          titulo: "Ejemplo OA 3",
          pasos: ["Identifica a y b", "Aplica el doble producto"],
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
  };

  // 1. Carga inicial + idempotencia en segunda corrida.
  const carga1 = await cargarRepositorioAsignatura(client, repo1m);
  assert.equal(carga1.dominioId, "d-1m-matematica-u1");
  assert.equal(carga1.itemsCargados, 2);
  assert.equal(carga1.prerrequisitosCargados, 1);
  assert.equal(carga1.preguntasInsertadas, 11);
  assert.equal(carga1.leccionesUpsert, 2);

  const carga2 = await cargarRepositorioAsignatura(client, repo1m);
  assert.equal(carga2.yaPublicado, true);
  assert.equal(carga2.preguntasInsertadas, 0);
  assert.equal(carga2.preguntasOmitidas, 11);

  // 2. Control de acceso multi-curso por levelSubjectId y dominioId.
  const accesoOk = await verificarAccesoEstudiantePiloto(db, client, "est-1m", undefined, "1m-matematica");
  assert.equal(accesoOk.ok, true);
  const accesoDenegado = await verificarAccesoEstudiantePiloto(db, client, "est-sin", undefined, "1m-matematica");
  assert.equal(accesoDenegado.ok, false);
  const accesoDomOk = await verificarAccesoEstudiantePiloto(db, client, "est-1m", "d-1m-matematica-u1");
  assert.equal(accesoDomOk.ok, true);

  // 3. Listados dinámicos y catálogo BD filtrado por asignatura.
  const asigs = await listarAsignaturasAulaParaUsuario(db, client, "est-1m");
  assert.equal(asigs.length, 1);
  assert.equal(asigs[0].levelSubjectId, "1m-matematica");
  assert.equal(asigs[0].dominioId, "d-1m-matematica-u1");
  assert.equal(asigs[0].totalLecciones, 2);

  const doms = await listarDominiosConocimientoParaUsuario(db, client, "est-1m");
  assert.equal(doms.length, 1);
  assert.equal(doms[0].dominioId, "d-1m-matematica-u1");

  const leccionesDb = await obtenerLeccionesAulaDesdeDb(db, { levelSubjectId: "1m-matematica" });
  assert.equal(leccionesDb.length, 2);
  assert.equal(leccionesDb[0].curso, "1.º Medio");
  assert.equal(leccionesDb[0].asignatura, "Matemática");

  // 4. Progreso, práctica y comprobación de proceso fuera del piloto.
  const prog = await saveProgresoLeccion(db, {
    userId: "est-1m",
    oaId: "1m-mat-oa1",
    body: { pasoActual: "aprende", tramoActual: 1, puertaPreferida: "explorar", pasoEjemploVisto: 1 },
    now: new Date(),
  });
  assert.equal(prog.ok, true);

  const pracOk = await evaluarEjercicioPracticaMultiCurso(client, "1m-mat-oa1", "ej-1m-mat-oa1-01", "A");
  assert.equal(pracOk.ok, true);
  if (pracOk.ok) assert.equal(pracOk.correcta, true);

  const pracMal = await evaluarEjercicioPracticaMultiCurso(client, "1m-mat-oa1", "ej-1m-mat-oa1-01", "B");
  assert.equal(pracMal.ok, true);
  if (pracMal.ok) assert.equal(pracMal.correcta, false);

  const compIds = leccionesDb[0].ejerciciosComprobacion.map((e) => e.id);
  const compRes = await registrarComprobacionProceso(db, {
    userId: "est-1m",
    oaId: "1m-mat-oa1",
    body: { respuestas: Object.fromEntries(compIds.map((id) => [id, "A"])), origen: "normal" },
    now: new Date(),
    client,
  });
  assert.equal(compRes.ok, true);
  if (compRes.ok) assert.equal(compRes.value.estado, "logrado");

  // 5. Autonomía multi-curso (10 ejercicios leídos de DB y desbloqueo de OA3 vía knowledge_prerequisites).
  const autoIni = await cargarAutonomia(client, { userId: "est-1m", oaId: "1m-mat-oa1", perfil: "regular" });
  assert.equal(autoIni.ok, true);
  if (!autoIni.ok) throw new Error(autoIni.reason);
  assert.equal(autoIni.value.preguntas.length, 10);

  const respuestas8de10 = Object.fromEntries(
    autoIni.value.preguntas.map((q, idx) => [q.id, idx < 8 ? "A" : "B"]),
  );
  const autoEnv = await registrarAutonomia(
    client,
    { userId: "est-1m", oaId: "1m-mat-oa1", perfil: "regular" },
    { envioId: crypto.randomUUID(), respuestas: respuestas8de10 },
    new Date(),
  );
  assert.equal(autoEnv.ok, true);
  if (!autoEnv.ok) throw new Error(autoEnv.reason);
  assert.equal(autoEnv.value.resultado?.aprobado, true);
  assert.equal(autoEnv.value.resultado?.aciertos, 8);
  assert.deepEqual(autoEnv.value.siguientes, ["1m-mat-oa3"]);

  // 6. Mapa de conocimiento multi-curso con 2 nodos y 1 arista.
  const mapa = await cargarMapaConocimiento(client, { estudianteId: "est-1m", dominioId: "d-1m-matematica-u1" });
  assert.equal(mapa.disponible, true);
  assert.equal(mapa.dominioNombre, "Matemática 1.º Medio · Números y Álgebra");
  assert.equal(mapa.nodos.length, 2);
  assert.equal(mapa.aristas.length, 1);

  console.log("multicurso-repositorio: ok (1.º Medio Matemática cargado, evaluado y verificado end-to-end)");
}

main()
  .catch((err) => {
    console.error("multicurso-repositorio FAILED:", err);
    process.exitCode = 1;
  })
  .finally(() => {
    fs.rmSync(dir, { recursive: true, force: true });
  });
