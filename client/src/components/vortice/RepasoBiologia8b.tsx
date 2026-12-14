import { useEffect, useRef, useState } from "react";
import { ArrowLeft, ArrowRight } from "lucide-react";
import "./repaso-biologia.css";

const PISTAS = [
  { letra: "A", oa: "cie-8b-oa5", explicacion: "Sus paredes delgadas permiten el intercambio de gases con los capilares.", pista: "Sacos diminutos del pulmón donde el oxígeno pasa a la sangre.", respuestas: ["alvéolos", "alvéolo"] },
  { letra: "C", oa: "cie-8b-oa2", explicacion: "La clorofila de este organelo capta la luz que utiliza la célula vegetal.", pista: "Organelo de la célula vegetal donde se realiza la fotosíntesis.", respuestas: ["cloroplasto", "cloroplastos"] },
  { letra: "D", oa: "cie-8b-oa5", explicacion: "El oxígeno se mueve hacia donde su concentración es menor.", pista: "Proceso por el cual el oxígeno pasa del alvéolo a la sangre siguiendo una diferencia de concentración.", respuestas: ["difusión", "difusión simple", "difusión alveolar"] },
  { letra: "E", oa: "cie-8b-oa4", explicacion: "Al abrirse dejan entrar dióxido de carbono y salir vapor de agua.", pista: "Poros de las hojas que regulan el intercambio de gases y la pérdida de agua.", respuestas: ["estomas", "estoma"] },
  { letra: "F", oa: "cie-8b-oa4", explicacion: "Lleva los azúcares de las hojas hacia otras partes de la planta.", pista: "Tejido que distribuye los azúcares producidos en la fotosíntesis.", respuestas: ["floema"] },
  { letra: "G", oa: "cie-8b-oa2", explicacion: "Recibe proteínas y las prepara para llegar a su destino.", pista: "Apellido que da nombre al aparato celular que modifica, empaqueta y distribuye proteínas.", respuestas: ["Golgi", "aparato de Golgi"] },
  { letra: "H", oa: "cie-8b-oa5", explicacion: "Se une al oxígeno en los pulmones y lo libera en los tejidos.", pista: "Proteína de los glóbulos rojos que transporta oxígeno.", respuestas: ["hemoglobina"] },
  { letra: "M", oa: "cie-8b-oa2", explicacion: "Aquí la célula aprovecha el oxígeno para obtener energía de los nutrientes.", pista: "Organelo donde ocurre gran parte de la respiración celular.", respuestas: ["mitocondria", "mitocondrias"] },
  { letra: "X", oa: "cie-8b-oa4", explicacion: "Sus conductos transportan agua desde las raíces hacia las hojas.", pista: "Tejido que conduce agua y sales minerales desde las raíces.", respuestas: ["xilema"] },
] as const;

const RECORRIDO = [
  "Al inhalar, el aire llega a los alvéolos de los pulmones.",
  "El oxígeno pasa por difusión de los alvéolos a los capilares pulmonares.",
  "En la sangre, el oxígeno se une a la hemoglobina de los glóbulos rojos.",
  "La sangre oxigenada llega al lado izquierdo del corazón por las venas pulmonares.",
  "El corazón impulsa esa sangre por las arterias hasta los capilares de los tejidos.",
  "El oxígeno se libera y difunde desde la sangre hacia una célula muscular.",
] as const;

const TARJETAS_MEZCLADAS = [3, 0, 4, 1, 5, 2];
type EstadoPista = "resuelta" | "intento";

function normalizarRespuesta(texto: string) {
  return texto.normalize("NFD").replace(/[\u0300-\u036f]/g, "").trim().replace(/\s+/g, " ").toLowerCase();
}

function Rosco() {
  const [activa, setActiva] = useState(0);
  const [estados, setEstados] = useState<Record<number, EstadoPista>>({});
  const [respuesta, setRespuesta] = useState("");
  const entrada = useRef<HTMLInputElement>(null);
  const botonPasar = useRef<HTMLButtonElement>(null);
  const actual = PISTAS[activa];
  const resueltas = Object.values(estados).filter(estado => estado === "resuelta").length;

  function elegir(indice: number) {
    setActiva(indice);
    setRespuesta("");
    requestAnimationFrame(() => entrada.current?.focus());
  }

  function pasar() {
    for (let avance = 1; avance <= PISTAS.length; avance++) {
      const indice = (activa + avance) % PISTAS.length;
      if (estados[indice] !== "resuelta") {
        elegir(indice);
        return;
      }
    }
  }

  return (
    <section className="vx-aula-card vx-repaso-actividad" aria-labelledby="repaso-rosco-titulo">
      <h2 id="repaso-rosco-titulo">Rosco de biología</h2>
      <p>Elige una letra. Puedes pasar una pista y volver a ella cuando quieras.</p>
      <div className="vx-repaso-rosco-interior">
        <ul className="vx-repaso-rosco" aria-label="Letras del rosco">
          {PISTAS.map(({ letra }, indice) => {
            const angulo = (indice / PISTAS.length) * Math.PI * 2;
            const estado = estados[indice];
            return (
              <li key={letra} style={{ left: `${50 + 38 * Math.sin(angulo)}%`, top: `${50 - 38 * Math.cos(angulo)}%` }}>
                <button
                  type="button"
                  data-estado={estado}
                  aria-label={`${letra}, ${estado === "resuelta" ? "resuelta" : estado === "intento" ? "por revisar" : "pendiente"}`}
                  aria-pressed={activa === indice}
                  onClick={() => elegir(indice)}
                >
                  {letra}
                </button>
              </li>
            );
          })}
        </ul>
        <p className="vx-repaso-rosco-avance" aria-live="polite"><strong>{resueltas}/{PISTAS.length}</strong> pistas</p>
      </div>
      <form onSubmit={(event) => {
        event.preventDefault();
        if (!respuesta.trim()) return;
        const correcta = actual.respuestas.some(opcion => normalizarRespuesta(opcion) === normalizarRespuesta(respuesta));
        setEstados(previo => ({ ...previo, [activa]: correcta ? "resuelta" : "intento" }));
        if (correcta && resueltas + 1 < PISTAS.length) requestAnimationFrame(() => botonPasar.current?.focus());
      }}>
        <label htmlFor="repaso-rosco-respuesta"><strong>Con {actual.letra}.</strong> {actual.pista}</label>
        <input ref={entrada} id="repaso-rosco-respuesta" type="text" value={respuesta}
          onChange={(event) => setRespuesta(event.target.value)} disabled={estados[activa] === "resuelta"}
          autoComplete="off" spellCheck={false} maxLength={80} />
        <p className="vx-repaso-respuesta" role="status">
          {estados[activa] === "resuelta" ? `¡Correcto! ${actual.respuestas[0]}.`
            : estados[activa] === "intento" ? `La respuesta es ${actual.respuestas[0]}. ${actual.explicacion}` : ""}
        </p>
        {estados[activa] === "intento" && <a href={`/vortice/aula/${actual.oa}`}>Volver al contenido de esta pista</a>}
        <div className="vx-repaso-acciones">
          <button type="submit" className="vx-aula-btn-primario" disabled={!respuesta.trim() || estados[activa] === "resuelta"}>
            Revisar respuesta
          </button>
          <button type="button" ref={botonPasar} className="vx-aula-btn-suave" onClick={pasar} disabled={resueltas === PISTAS.length}>
            Pasar a otra letra
          </button>
          {Object.keys(estados).length > 0 && (
            <button type="button" className="vx-aula-btn-suave" onClick={() => { setEstados({}); elegir(0); }}>
              Reiniciar rosco
            </button>
          )}
        </div>
      </form>
    </section>
  );
}

function SecuenciaOxigeno() {
  const [orden, setOrden] = useState<number[]>([]);
  const [revisada, setRevisada] = useState(false);
  const completa = orden.length === RECORRIDO.length;
  const primeraIncorrecta = orden.findIndex((paso, indice) => paso !== indice);
  const disponible = TARJETAS_MEZCLADAS.filter(paso => !orden.includes(paso));
  const listaDisponible = useRef<HTMLUListElement>(null);
  const botonRevisar = useRef<HTMLButtonElement>(null);

  function cambiar(nuevoOrden: number[]) {
    setOrden(nuevoOrden);
    setRevisada(false);
    requestAnimationFrame(() => {
      const siguiente = listaDisponible.current?.querySelector("button") ?? botonRevisar.current;
      siguiente?.focus();
    });
  }

  return (
    <section className="vx-aula-card vx-repaso-actividad" aria-labelledby="repaso-oxigeno-titulo">
      <h2 id="repaso-oxigeno-titulo">El viaje del oxígeno</h2>
      <p>Selecciona cada tarjeta en el orden en que viaja el oxígeno, desde que inhalas hasta que llega a una célula.</p>
      <div className="vx-repaso-secuencia">
        <div>
          <h3>Tarjetas disponibles</h3>
          {disponible.length > 0 ? (
            <ul ref={listaDisponible}>
              {disponible.map(paso => (
                <li key={paso}><button className="vx-aula-opcion" type="button" onClick={() => cambiar([...orden, paso])}>
                  {RECORRIDO[paso]}
                </button></li>
              ))}
            </ul>
          ) : <p>Ya ordenaste todas las tarjetas.</p>}
        </div>
        <div>
          <h3>Tu recorrido</h3>
          {orden.length > 0 ? (
            <ol>
              {orden.map((paso, posicion) => (
                <li key={paso}>
                  <span>{RECORRIDO[paso]}</span>
                  <button type="button" className="vx-aula-btn-suave" aria-label={`Quitar paso ${posicion + 1}`}
                    onClick={() => cambiar(orden.filter(item => item !== paso))}>
                    Quitar
                  </button>
                </li>
              ))}
            </ol>
          ) : <p>Aquí aparecerán las tarjetas en el orden que elijas.</p>}
        </div>
      </div>
      <p className="vx-repaso-respuesta" role="status">
        {revisada && (primeraIncorrecta < 0
          ? "¡Recorrido completo! El oxígeno llega a la célula gracias al trabajo conjunto de los sistemas respiratorio y circulatorio."
          : `Revisa desde el paso ${primeraIncorrecta + 1}. Puedes quitar tarjetas y volver a ordenarlas.`)}
      </p>
      <div className="vx-repaso-acciones">
        <button type="button" ref={botonRevisar} className="vx-aula-btn-primario" disabled={!completa} onClick={() => setRevisada(true)}>
          Revisar recorrido
        </button>
        {orden.length > 0 && (
          <button type="button" className="vx-aula-btn-suave" onClick={() => cambiar([])}>
            Reiniciar recorrido
          </button>
        )}
      </div>
    </section>
  );
}

export default function RepasoBiologia8b({ volver, abrirPrueba }: { volver: () => void; abrirPrueba: () => void }) {
  const titulo = useRef<HTMLHeadingElement>(null);
  useEffect(() => { titulo.current?.focus(); }, []);

  return (
    <div className="vx-aula-repaso">
      <div className="vx-aula-card">
        <p className="vx-aula-kicker">Módulo 1 · Biología</p>
        <h1 className="vx-aula-h1" ref={titulo} tabIndex={-1}>Repaso interactivo</h1>
        <p className="vx-aula-objetivo">Practica a tu ritmo. El repaso es opcional, sin nota, y puedes repetirlo.</p>
      </div>
      <Rosco />
      <SecuenciaOxigeno />
      <div className="vx-aula-footer-nav">
        <button type="button" className="vx-aula-btn-suave" onClick={volver}><ArrowLeft size={15} /> Volver al contenido</button>
        <button type="button" className="vx-aula-btn-primario" onClick={abrirPrueba}>Ir a la prueba final <ArrowRight size={15} /></button>
      </div>
    </div>
  );
}
