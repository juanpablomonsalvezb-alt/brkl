import { useState } from "react";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { Link } from "wouter";
import { TIPO_ARCHIVO_PREGUNTAS, type AsignaturaContenido, type RevisionPreguntas } from "@shared/contenido";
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
          <p>Qué tiene cada asignatura y qué falta cargar. En negrita, lo incompleto.</p>
        </header>

        <section aria-labelledby="cargar" className="vx-card space-y-4">
          <h2 id="cargar" className="text-xl">Cargar preguntas</h2>
          <p>Elige el archivo. Primero se revisa; nada se publica hasta que lo confirmes.</p>
          <div className="flex flex-wrap items-center gap-4">
            <input
              type="file" className="max-w-full" accept=".json" aria-label="Archivo de preguntas" disabled={ocupado}
              onChange={async (e) => {
                const archivo = e.target.files?.[0];
                if (!archivo) return;
                const contenido = await archivo.text();
                setNombre(archivo.name); setTexto(contenido); setRevision(null);
                await enviar(contenido, false);
              }}
            />
            <a className="underline" download="ejemplo-preguntas.json" href={`data:application/json;charset=utf-8,${encodeURIComponent(EJEMPLO)}`}>Descargar archivo de ejemplo</a>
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
                  {revision.repetidas > 0 && `; ${revision.repetidas} ya estaban cargadas y no cambian`}.
                </p>
                {!revision.publicado && revision.nuevas > 0 && (
                  <button type="button" className="vx-btn-primary" onClick={() => enviar(texto, true)}>Publicar preguntas</button>
                )}
              </>
            )}
          </div>
        </section>

        <section aria-labelledby="estado" className="space-y-3">
          <h2 id="estado" className="text-xl">Estado por curso</h2>
          {estado.isLoading ? <p>Cargando…</p> : filas.length === 0 ? <p>Todavía no hay lecciones cargadas.</p> : (
            <div className="overflow-x-auto" tabIndex={0} role="region" aria-labelledby="estado">
              <table className="w-full text-left">
                <thead>
                  <tr>{["Curso", "Asignatura", "Lecciones", "Con video", "Con podcast", "Con infografía", "Preguntas", "Con 10 o más"].map((t) => <th key={t} scope="col" className="p-2 border-b border-(--vx-line)">{t}</th>)}</tr>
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
                      <td className="p-2">{f.preguntas}</td>
                      <td className={`p-2 ${faltan(f.conDiez, f.lecciones)}`}>{f.conDiez}</td>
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
