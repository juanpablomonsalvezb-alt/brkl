export type EtapaContenido = "ubicar" | "estudiar" | "practicar" | "comprobar";
export type PaginasContenido = readonly [number, number];

const etapas: ReadonlyArray<[EtapaContenido, string]> = [
  ["ubicar", "Me ubico"], ["estudiar", "Aprendo"], ["practicar", "Practico"], ["comprobar", "Compruebo"],
];

export function RutaContenido({ etapa, cambiar }: { etapa: EtapaContenido; cambiar: (etapa: EtapaContenido) => void }) {
  return <nav className="vx-aula-stepper vx-ruta-contenido" aria-label="Recorrido del contenido">
    {etapas.map(([id, titulo], i) => (
      <button key={id} type="button" aria-current={id === etapa ? "step" : undefined}
        className={`vx-aula-step-btn ${id === etapa ? "activo" : ""}`} onClick={() => cambiar(id)}>
        {i + 1}. {titulo}
      </button>
    ))}
  </nav>;
}

export function InicioContenido({ objetivo, pregunta, empezar, leer, inicioEnVideo }: {
  objetivo: string;
  pregunta?: string;
  empezar: () => void;
  leer: () => void;
  inicioEnVideo: boolean;
}) {
  return <section className="vx-aula-card space-y-3">
    <h2 className="vx-serif text-2xl">{pregunta || "¿Qué voy a aprender?"}</h2>
    <p>{objetivo}</p>
    <p>Estudia a tu ritmo. Después practica y comprueba lo que aprendiste.</p>
    <div className="flex flex-wrap gap-2">
      <button type="button" className="vx-aula-btn-primario" onClick={empezar}>
        {inicioEnVideo ? "Empezar con el video 1" : "Empezar con la guía"}
      </button>
      {inicioEnVideo && <button type="button" className="vx-aula-btn-suave" onClick={leer}>Prefiero empezar con la guía</button>}
    </div>
  </section>;
}

export interface TramoContenido {
  titulo: string;
  paginas: PaginasContenido;
  recursos: ReadonlyArray<{ titulo: string; abrir: () => void }>;
}
export function TramosContenido({ tramos }: { tramos: readonly TramoContenido[] }) {
  if (!tramos.length) return null;
  return <section aria-label="Tramos de estudio" className="mb-4 grid gap-3 sm:grid-cols-2">
    {tramos.map(({ titulo, paginas, recursos }, i) => (
      <div className="vx-aula-card" key={i}>
        <h3 className="font-semibold">{titulo}</h3>
        <p className="mb-2 text-sm">MINEDUC · páginas {paginas.join("–")}</p>
        <div className="flex flex-wrap gap-2">
          {recursos.map(r => <button type="button" key={r.titulo} className="vx-aula-btn-suave" onClick={r.abrir}>{r.titulo}</button>)}
        </div>
      </div>
    ))}
  </section>;
}
