import { useState } from "react";
import { useMutation, useQuery } from "@tanstack/react-query";
import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { apiRequest } from "@/lib/queryClient";
import type { CorreccionEjercicioGrafico, EjercicioGraficoPublico } from "@shared/aulaEjercicioGrafico";
import "./vortice-editorial.css";

const ruta = "/api/vortice/aula/revision/oa26";

function GraficoBarras({ titulo, columnas, filas, escala }: EjercicioGraficoPublico["grafico"]) {
  const marcas = Array.from({ length: Math.floor(escala.max / escala.paso) + 1 }, (_, indice) => indice * escala.paso);

  return (
    <figure className="rounded-xl border border-[#E6E2D8] bg-white p-3 sm:p-5">
      <figcaption className="mb-3 font-semibold">{titulo}</figcaption>
      <div aria-hidden="true" className="grid grid-cols-[minmax(5rem,25%)_minmax(0,1fr)] items-center gap-x-2 gap-y-2 sm:gap-x-4">
        {filas.map(([etiqueta, valor]) => (
          <div key={etiqueta} className="contents">
            <span className="text-sm">{etiqueta}</span>
            <div className="border-l border-[#5E5D59] bg-[#F4F5FA]" data-aula-barra>
              <div className="h-6 bg-[#253D8A]" style={{ width: `${100 * valor / escala.max}%` }} />
            </div>
          </div>
        ))}
        <div className="col-start-2 flex justify-between border-t border-[#5E5D59] pt-1 text-xs">
          {marcas.map((marca) => <span key={marca} className="w-0 text-center"><span className="inline-block -translate-x-1/2">{marca}</span></span>)}
        </div>
        <p className="col-start-2 text-center text-sm">{columnas[1]}</p>
      </div>
      <details className="mt-4">
        <summary className="cursor-pointer font-medium">Ver los datos como tabla</summary>
        <table className="mt-2 w-full border-collapse text-left text-sm" aria-label={titulo}>
          <thead>
            <tr>{columnas.map((columna) => <th key={columna} scope="col" className="border-b p-2">{columna}</th>)}</tr>
          </thead>
          <tbody>
            {filas.map(([etiqueta, valor]) => (
              <tr key={etiqueta}>
                <th scope="row" className="border-b p-2 font-normal">{etiqueta}</th>
                <td className="border-b p-2">{valor}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </details>
    </figure>
  );
}

export default function AulaRevisionOa26() {
  const [seleccion, setSeleccion] = useState("");
  const ejercicio = useQuery<EjercicioGraficoPublico>({ queryKey: [ruta] });
  const corregir = useMutation({
    mutationFn: async (alternativaId: string): Promise<CorreccionEjercicioGrafico> =>
      (await apiRequest("POST", ruta, { alternativaId })).json(),
  });

  return (
    <main className="vx-editorial min-h-screen p-4 sm:p-8">
      <div className="mx-auto max-w-2xl space-y-4">
        <Link href="/vortice/aula" className="underline underline-offset-4">Volver al Aula Universal</Link>
        <header>
          <h1 className="vx-serif text-3xl font-medium">OA 26 · Leer gráficos de barras</h1>
          <p>Ejercicio de revisión. Tu respuesta no cambia el avance del Aula.</p>
        </header>
        {ejercicio.isPending && <p role="status">Cargando el ejercicio…</p>}
        {ejercicio.isError && <p role="alert">No pudimos abrir el ejercicio. Revisa que tengas una sesión local con matrícula activa en Matemática de 5.º Básico.</p>}
        {ejercicio.data && (
          <form className="vx-paper space-y-4 rounded-2xl border border-[#E6E2D8] p-4 sm:p-6" onSubmit={(event) => {
            event.preventDefault();
            if (seleccion && !corregir.isPending) corregir.mutate(seleccion);
          }}>
            <GraficoBarras {...ejercicio.data.grafico} />
            <fieldset className="space-y-2" disabled={corregir.isPending || corregir.data?.correcta}>
              <legend className="mb-2 font-semibold">{ejercicio.data.enunciado}</legend>
              {ejercicio.data.alternativas.map((alternativa) => (
                <label key={alternativa.id} className="vx-option-card flex items-center gap-3">
                  <input type="radio" name="respuesta-oa26" value={alternativa.id} checked={seleccion === alternativa.id}
                    onChange={() => { setSeleccion(alternativa.id); corregir.reset(); }} />
                  {alternativa.texto}
                </label>
              ))}
            </fieldset>
            <Button type="submit" disabled={!seleccion || corregir.isPending || corregir.data?.correcta}>
              {corregir.isPending ? "Comprobando…" : "Comprobar respuesta"}
            </Button>
            {corregir.isError && <p role="alert">No pudimos comprobar la respuesta. Puedes volver a enviarla.</p>}
            {corregir.data && (
              <p role="status">
                <strong>{corregir.data.correcta ? "Correcto." : "Todavía no."}</strong> {corregir.data.explicacion}
              </p>
            )}
          </form>
        )}
      </div>
    </main>
  );
}
