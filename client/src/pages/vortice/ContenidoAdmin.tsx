import { useState } from "react";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { Link } from "wouter";
import { TIPO_ARCHIVO_PREGUNTAS, type AsignaturaContenido, type ResultadoMapa, type RevisionPreguntas } from "@shared/contenido";
import AvanceContenido from "@/components/vortice/AvanceContenido";
import "./vortice-editorial.css";

const API = "/api/admin/contenido";

const EJEMPLO = JSON.stringify({
  curso: "8b",
  asignatura: "matematica",
  preguntas: [{
    id: "8b-mat-oa1-001", oaId: "mat-8b-oa1", familia: "signos", variante: 1, dificultad: "basico",
    enunciado: "¿Cuál es el resultado de (−3) · 4?",
    alternativas: [{ id: "A", texto: "12" }, { id: "B", texto: "−12" }, { id: "C", texto: "1" }],
    respuestaCorrecta: "B", explicacion: "Signos distintos dan un producto negativo.",
    fuenteMineduc: "Texto del estudiante, página de ejemplo",
  }],
  prerrequisitos: [{ leccion: "mat-8b-oa2", requiere: ["mat-8b-oa1"], motivo: "Explica por qué la primera es base de la segunda" }],
}, null, 2);

const EJEMPLO_PALABRAS = JSON.stringify({
  curso: "8b",
  asignatura: "ciencias-naturales",
  palabras: [{
    leccion: "cie-8b-oa1",
    fuenteMineduc: "Texto del estudiante, página de ejemplo",
    lista: [
      { termino: "Célula", definicion: "Unidad básica que forma a todos los seres vivos.", ejemplo: "Una neurona." },
      { termino: "Tejido", definicion: "Conjunto de células que cumplen una misma función." },
    ],
  }],
}, null, 2);

const EJEMPLO_APOYOS = JSON.stringify({
  curso: "8b",
  asignatura: "matematica",
  errores: [{ pregunta: "8b-mat-oa1-001", alternativas: { A: "Olvidaste el signo: un negativo por un positivo da negativo.", C: "Sumaste en vez de multiplicar." } }],
  explicaciones: [{ modulo: 1, pregunta: "¿Por qué el producto de dos números negativos es positivo? Usa un ejemplo tuyo.", pauta: ["Explica la regla con sus palabras", "Incluye un ejemplo correcto"] }],
  prerrequisitos: [{ leccion: "mat-8b-oa1", requiere: ["mat-7b-oa1"], motivo: "Para multiplicar enteros hay que saber ubicarlos y sumarlos" }],
}, null, 2);

export default function ContenidoAdmin() {
  const cache = useQueryClient();
  const [texto, setTexto] = useState("");
  const [nombre, setNombre] = useState("");
  const [revision, setRevision] = useState<RevisionPreguntas | null>(null);
  const [ocupado, setOcupado] = useState(false);

  const estado = useQuery<AsignaturaContenido[]>({
    queryKey: [API],
    retry: false,
    queryFn: async () => {
      const res = await fetch(API, { credentials: "include" });
      if (!res.ok) throw new Error(String(res.status));
      return res.json();
    },
  });

  const enviar = async (contenido: string, aplicar: boolean) => {
    setOcupado(true);
    try {
      const res = await fetch(`${API}/preguntas${aplicar ? "?aplicar=1" : ""}`, {
        method: "POST", credentials: "include", headers: { "Content-Type": TIPO_ARCHIVO_PREGUNTAS }, body: contenido,
      });
      if (!res.ok && res.status !== 400) throw new Error();
      setRevision(await res.json());
      if (aplicar) await cache.invalidateQueries({ queryKey: [API] });
    } catch {
      setRevision({ ok: false, errores: ["No se pudo completar. Vuelve a intentarlo: las preguntas ya guardadas no se duplican."] });
    } finally {
      setOcupado(false);
    }
  };

  const [avance, setAvance] = useState<string | null>(null);
  const [fallas, setFallas] = useState<string[]>([]);
  const sinMapa = (estado.data ?? []).filter((f) => f.enMapa < f.lecciones);

  // De a una asignatura: si una falla, las demás siguen y se puede repetir sin duplicar.
  const activarMapas = async () => {
    // Con todo conectado, repasar las asignaturas pone al día las preguntas de lecciones corregidas.
    const pendientes = sinMapa.length ? sinMapa : estado.data ?? [];
    const errores: string[] = [];
    setFallas([]);
    for (const [i, f] of pendientes.entries()) {
      setAvance(`${i + 1} de ${pendientes.length}: ${f.nombreAsignatura}, ${f.nombreCurso}`);
      const r: ResultadoMapa | null = await fetch(`${API}/mapa`, {
        method: "POST", credentials: "include", headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ curso: f.curso, asignatura: f.asignatura }),
      }).then((res) => res.json()).catch(() => null);
      if (!r?.ok) errores.push(`${f.nombreAsignatura}, ${f.nombreCurso}: ${r?.errores?.join(" ") ?? "no se pudo conectar."}`);
    }
    setFallas(errores);
    setAvance(null);
    await cache.invalidateQueries({ queryKey: [API] });
  };

  if (estado.isError) {
    const sinSesion = (estado.error as Error).message === "401";
    return (
      <main className="vx-editorial min-h-screen grid place-content-center gap-4 p-6 text-center">
        <p>{sinSesion ? "Inicia sesión con tu cuenta de administración." : "No pudimos abrir el tablero. Esta pantalla es solo para administración."}</p>
        <a className="vx-btn-primary inline-flex justify-center" href={`/api/login?returnTo=/vortice/contenido`}>Iniciar sesión</a>
      </main>
    );
  }

  const filas = estado.data ?? [];
  const faltan = (n: number, total: number) => (n < total ? "font-semibold" : "text-(--vx-ink-soft)");

  return (
    <main className="vx-editorial min-h-screen">
      <div className="mx-auto max-w-5xl px-4 py-8 space-y-10">
        <header className="space-y-2">
          <Link href="/vortice/admin" className="underline">Volver a administración</Link>
          <h1 className="text-3xl">Contenido de Vórtice</h1>
          <p>Qué tiene cada lección y qué falta cargar.</p>
        </header>

        {filas.length > 0 && <AvanceContenido filas={filas} />}

        <section aria-labelledby="cargar" className="vx-card space-y-4">
          <h2 id="cargar" className="text-xl">Cargar contenido de estudio</h2>
          <p>Elige el archivo. Primero se revisa; nada se publica hasta que lo confirmes.</p>
          <div className="flex flex-wrap items-center gap-4">
            <input
              type="file" className="max-w-full" accept=".json" aria-label="Archivo de preguntas o palabras" disabled={ocupado}
              onChange={async (e) => {
                const archivo = e.target.files?.[0];
                if (!archivo) return;
                const contenido = await archivo.text();
                setNombre(archivo.name); setTexto(contenido); setRevision(null);
                await enviar(contenido, false);
              }}
            />
            <a className="underline" download="ejemplo-preguntas.json" href={`data:application/json;charset=utf-8,${encodeURIComponent(EJEMPLO)}`}>Ejemplo de preguntas</a>
            <a className="underline" download="ejemplo-palabras.json" href={`data:application/json;charset=utf-8,${encodeURIComponent(EJEMPLO_PALABRAS)}`}>Ejemplo de palabras para juegos</a>
            <a className="underline" download="ejemplo-apoyos.json" href={`data:application/json;charset=utf-8,${encodeURIComponent(EJEMPLO_APOYOS)}`}>Ejemplo de errores, explicaciones y bases</a>
          </div>
          <div aria-live="polite" className="space-y-3">
            {ocupado && <p>Trabajando…</p>}
            {!ocupado && revision && !revision.ok && (
              <div role="alert">
                <p className="font-semibold">Hay que corregir {nombre || "el archivo"}:</p>
                <ul className="list-disc pl-5">{revision.errores.map((e) => <li key={e}>{e}</li>)}</ul>
              </div>
            )}
            {!ocupado && revision?.ok && (
              <>
                <p>
                  {revision.publicado ? "Publicado" : "Archivo correcto"}: {revision.asignatura}, {revision.curso}.{" "}
                  {revision.nuevas} preguntas nuevas en {revision.temas} temas
                  {revision.palabras > 0 && `; palabras para juegos de ${revision.palabras} ${revision.palabras === 1 ? "lección" : "lecciones"}`}
                  {revision.dependencias > 0 && `; cambian las dependencias de ${revision.dependencias} ${revision.dependencias === 1 ? "lección" : "lecciones"}`}
                  {revision.errores > 0 && `; por qué falla cada alternativa en ${revision.errores} ${revision.errores === 1 ? "pregunta" : "preguntas"}`}
                  {revision.explicaciones > 0 && `; «Explícalo con tus palabras» de ${revision.explicaciones} ${revision.explicaciones === 1 ? "módulo" : "módulos"}`}
                  {revision.repetidas > 0 && `; ${revision.repetidas} ya estaban cargadas y no cambian`}.
                </p>
                {!revision.publicado && (revision.nuevas > 0 || revision.dependencias > 0 || revision.palabras > 0 || revision.errores > 0 || revision.explicaciones > 0) && (
                  <button type="button" className="vx-btn-primary" onClick={() => enviar(texto, true)}>Publicar</button>
                )}
              </>
            )}
          </div>
        </section>

        {filas.length > 0 && (
          <section aria-labelledby="mapas" className="vx-card space-y-4">
            <h2 id="mapas" className="text-xl">Mapa «Lo que sé»</h2>
            <p>
              {sinMapa.length === 0
                ? "Todas las lecciones están conectadas. Si corriges una pregunta de una lección, actualiza los mapas."
                : `${sinMapa.length === 1 ? "Una asignatura tiene" : `${sinMapa.length} asignaturas tienen`} lecciones fuera del mapa: sus respuestas se corrigen, pero no muestran al estudiante lo que ya domina. Se conectan con las preguntas que cada lección ya trae.`}
            </p>
            <button type="button" className="vx-btn-primary" disabled={!!avance} onClick={activarMapas}>{sinMapa.length ? "Activar mapas" : "Actualizar mapas"}</button>
            <div aria-live="polite">
              {avance && <p>Conectando {avance}. No cierres esta página.</p>}
              {fallas.length > 0 && <ul role="alert" className="list-disc pl-5">{fallas.map((e) => <li key={e}>{e}</li>)}</ul>}
            </div>
          </section>
        )}

        <section aria-labelledby="estado" className="space-y-3">
          <h2 id="estado" className="text-xl">Totales por asignatura</h2>
          <p>En negrita, lo incompleto.</p>
          {estado.isLoading ? <p>Cargando…</p> : filas.length === 0 ? <p>Todavía no hay lecciones cargadas.</p> : (
            <div className="overflow-x-auto" tabIndex={0} role="region" aria-labelledby="estado">
              <table className="w-full text-left">
                <thead>
                  <tr>{["Curso", "Asignatura", "Lecciones", "Con video", "Con podcast", "Con infografía", "En el mapa", "Preguntas", "Con 10 o más", "Palabras para juegos"].map((t) => <th key={t} scope="col" className="p-2 border-b border-(--vx-line)">{t}</th>)}</tr>
                </thead>
                <tbody>
                  {filas.map((f) => (
                    <tr key={`${f.curso}-${f.asignatura}`} className="border-b border-(--vx-line)">
                      <td className="p-2 whitespace-nowrap">{f.nombreCurso}</td>
                      <th scope="row" className="p-2 font-normal">{f.nombreAsignatura}</th>
                      <td className="p-2">{f.lecciones}</td>
                      <td className={`p-2 ${faltan(f.video, f.lecciones)}`}>{f.video}</td>
                      <td className={`p-2 ${faltan(f.podcast, f.lecciones)}`}>{f.podcast}</td>
                      <td className={`p-2 ${faltan(f.infografia, f.lecciones)}`}>{f.infografia}</td>
                      <td className={`p-2 ${faltan(f.enMapa, f.lecciones)}`}>{f.enMapa}</td>
                      <td className="p-2">{f.preguntas}</td>
                      <td className={`p-2 ${faltan(f.conDiez, f.lecciones)}`}>{f.conDiez}</td>
                      <td className="p-2">{f.palabras}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </section>
      </div>
    </main>
  );
}
