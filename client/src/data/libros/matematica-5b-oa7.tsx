// Capítulo editorial modelo (Estándar Barkley Modo Libro · MINEDUC 2026).
// Matemática 5.º Básico · Unidad 2 · Capítulo 8 · OA 7: Fracciones equivalentes.
// Fuente curricular: Guía Didáctica del Docente MINEDUC 2026 (Tomo 1, págs. 148–153).
import { useState, type ReactNode } from "react";
import { ChevronDown, ChevronUp } from "lucide-react";

export interface PaginaEditorialLibro {
  numero: number;
  tituloCorto: string;
  subtituloIndice: string;
  textoVoz: string;
  render: () => ReactNode;
}

export function FracInline({ n, d }: { n: ReactNode; d: ReactNode }) {
  return (
    <span className="vx-frac-inline" aria-label={`${n} partidos en ${d}`}>
      <span className="vx-frac-inline-n">{n}</span>
      <span className="vx-frac-inline-barra" aria-hidden="true">⁄</span>
      <span className="vx-frac-inline-d">{d}</span>
    </span>
  );
}

export function FracDisplay({ n, d }: { n: ReactNode; d: ReactNode }) {
  return (
    <span className="vx-frac" aria-label={`${n} partidos en ${d}`}>
      <span className="vx-frac-n">{n}</span>
      <span className="vx-frac-d">{d}</span>
    </span>
  );
}

export function PausaReflexiva({ pregunta, respuesta }: { pregunta: ReactNode; respuesta: ReactNode }) {
  const [abierta, setAbierta] = useState(false);
  return (
    <aside className="vx-libro-pausa" aria-label="Pausa de comprobación">
      <p className="vx-libro-pausa-kicker">Detente y piensa 10 segundos · Sin nota</p>
      <p className="vx-libro-pausa-pregunta">{pregunta}</p>
      <button
        type="button"
        className="vx-libro-pausa-toggle vx-libro-no-print"
        aria-expanded={abierta}
        onClick={() => setAbierta((v) => !v)}
      >
        {abierta ? (
          <>Ocultar explicación <ChevronUp size={14} aria-hidden="true" /></>
        ) : (
          <>Ver explicación <ChevronDown size={14} aria-hidden="true" /></>
        )}
      </button>
      {abierta && <div className="vx-libro-pausa-respuesta">{respuesta}</div>}
    </aside>
  );
}

function FiguraJarroJugo() {
  const [partes, setPartes] = useState<2 | 3 | 4 | 5 | 6 | 8 | 12>(2);
  const opciones: Array<{ den: 2 | 3 | 4 | 5 | 6 | 8 | 12; nombre: string }> = [
    { den: 2, nombre: "Medios" },
    { den: 3, nombre: "Tercios" },
    { den: 4, nombre: "Cuartos" },
    { den: 5, nombre: "Quintos" },
    { den: 6, nombre: "Sextos" },
    { den: 8, nombre: "Octavos" },
    { den: 12, nombre: "Doceavos" },
  ];

  const calzaExacto = partes % 2 === 0;
  const numeradorExacto = partes / 2;

  const yTop = 36;
  const yBottom = 216;
  const altura = yBottom - yTop;
  const yJugo = yTop + altura / 2;

  return (
    <figure className="vx-libro-figura">
      <div className="vx-libro-figura-head">
        <span className="vx-libro-figura-rotulo">Figura 1 · Jarro medidor con medio litro de jugo</span>
      </div>

      <div className="vx-libro-controles-fig vx-libro-no-print" role="group" aria-label="Graduación del recipiente">
        {opciones.map((op) => (
          <button
            key={op.den}
            type="button"
            className="vx-libro-chip"
            aria-pressed={partes === op.den}
            onClick={() => setPartes(op.den)}
          >
            {op.nombre} (1/{op.den})
          </button>
        ))}
      </div>

      <svg
        viewBox="0 0 620 248"
        className="w-full h-auto"
        role="img"
        aria-label={`Jarro medidor graduado en ${partes} partes iguales con medio litro de jugo de naranja`}
      >
        <path
          d="M 216 62 C 252 62, 254 156, 216 156"
          fill="none"
          stroke="var(--vx-ink)"
          strokeWidth="4.5"
          strokeLinecap="round"
        />
        <path
          d="M 216 62 C 252 62, 254 156, 216 156"
          fill="none"
          stroke="var(--vx-card)"
          strokeWidth="1.5"
          strokeLinecap="round"
        />
        <path
          d={`M 60 ${yTop} L 76 ${yTop + 14} L 76 ${yBottom - 10} Q 76 ${yBottom} 88 ${yBottom} L 204 ${yBottom} Q 216 ${yBottom} 216 ${yBottom - 10} L 216 ${yTop} Z`}
          fill="var(--vx-card)"
          stroke="var(--vx-ink)"
          strokeWidth="2.2"
          strokeLinejoin="round"
        />
        <path
          d={`M 78 ${yJugo} Q 112 ${yJugo - 4} 146 ${yJugo} T 214 ${yJugo} L 214 ${yBottom - 10} Q 214 ${yBottom - 2} 204 ${yBottom - 2} L 88 ${yBottom - 2} Q 78 ${yBottom - 2} 78 ${yBottom - 10} Z`}
          fill="var(--vx-naranja)"
          fillOpacity="0.28"
        />
        <path
          d={`M 78 ${yJugo} Q 112 ${yJugo - 4} 146 ${yJugo} T 214 ${yJugo}`}
          fill="none"
          stroke="var(--vx-naranja)"
          strokeWidth="3"
        />
        <line x1="90" y1={yTop + 18} x2="90" y2={yBottom - 16} stroke="var(--vx-card)" strokeWidth="3.5" strokeLinecap="round" opacity="0.65" />

        {Array.from({ length: partes + 1 }, (_, i) => {
          const y = yBottom - (i / partes) * altura;
          const coincide = calzaExacto && i === numeradorExacto;
          return (
            <g key={i}>
              <line
                x1={coincide ? 68 : 76}
                y1={y}
                x2={coincide ? 224 : 216}
                y2={y}
                stroke={coincide ? "var(--vx-primary)" : "var(--vx-ink-soft)"}
                strokeWidth={coincide ? 2.6 : 1}
                strokeDasharray={coincide || i === 0 || i === partes ? undefined : "4 3"}
                opacity={coincide || i === 0 || i === partes ? 1 : 0.6}
              />
              {(i === 0 || i === partes || coincide || partes <= 6) && (
                <text
                  x={i === partes ? "52" : "60"}
                  y={y + 4}
                  textAnchor="end"
                  fontSize="12"
                  fontWeight={coincide ? "700" : "500"}
                  fill={coincide ? "var(--vx-primary)" : "var(--vx-ink-soft)"}
                >
                  {i === 0 ? "0" : i === partes ? "1 L" : `${i}/${partes}`}
                </text>
              )}
            </g>
          );
        })}

        <g transform="translate(274, 58)">
          <text x="0" y="0" fontSize="11.5" fontWeight="700" letterSpacing="0.8" fill="var(--vx-muted)">
            GRADUACIÓN ACTUAL: {partes} PARTES IGUALES
          </text>
          {calzaExacto ? (
            <>
              <text x="0" y="40" fontSize="25" fontWeight="700" fill="var(--vx-primary)">
                1/2 L = {numeradorExacto}/{partes} L
              </text>
              <text x="0" y="72" fontSize="14" fill="var(--vx-ink)">
                La superficie del jugo coincide exactamente
              </text>
              <text x="0" y="92" fontSize="14" fill="var(--vx-ink)">
                con la marca {numeradorExacto}/{partes}. No agregamos ni sacamos jugo.
              </text>
              <rect x="0" y="112" width="318" height="34" rx="8" fill="var(--vx-primary-soft)" />
              <text x="14" y="134" fontSize="13" fontWeight="600" fill="var(--vx-primary)">
                Patrón: el denominador ({partes}) es el doble de {numeradorExacto}.
              </text>
            </>
          ) : (
            <>
              <text x="0" y="38" fontSize="19" fontWeight="700" fill="var(--vx-naranja-text)">
                No coincide con ninguna marca
              </text>
              <text x="0" y="68" fontSize="14" fill="var(--vx-ink)">
                El jugo queda entre {Math.floor(partes / 2)}/{partes} y {Math.ceil(partes / 2)}/{partes} de litro.
              </text>
              <text x="0" y="90" fontSize="14" fill="var(--vx-ink)">
                Por eso no podemos leer exactamente 1/2 L
              </text>
              <text x="0" y="110" fontSize="14" fill="var(--vx-ink)">
                cuando el jarro está graduado en {partes === 3 ? "tercios" : "quintos"}.
              </text>
            </>
          )}
        </g>
      </svg>

      <figcaption className="vx-libro-figura-pie">
        Cambia las marcas del recipiente: la altura del jugo permanece fija en medio litro, pero la fracción cambia según en cuántas partes iguales se divide el litro completo.
      </figcaption>
    </figure>
  );
}

function FiguraRectasParalelas() {
  const [objetivo, setObjetivo] = useState<"medio" | "tercio">("medio");
  const rectas = objetivo === "medio" ? [2, 4, 6, 8, 12] : [3, 6, 9, 12];
  const xInicio = 78;
  const largo = 430;
  const fraccionObj = objetivo === "medio" ? 0.5 : 1 / 3;
  const xGuia = xInicio + fraccionObj * largo;

  return (
    <figure className="vx-libro-figura">
      <div className="vx-libro-figura-head">
        <span className="vx-libro-figura-rotulo">Figura 2 · Rectas numéricas alineadas entre 0 y 1</span>
      </div>

      <div className="vx-libro-controles-fig vx-libro-no-print" role="group" aria-label="Elegir fracción en la recta">
        <button
          type="button"
          className="vx-libro-chip"
          aria-pressed={objetivo === "medio"}
          onClick={() => setObjetivo("medio")}
        >
          Ver familia de 1/2
        </button>
        <button
          type="button"
          className="vx-libro-chip"
          aria-pressed={objetivo === "tercio"}
          onClick={() => setObjetivo("tercio")}
        >
          Ver familia de 1/3
        </button>
      </div>

      <svg
        viewBox={`0 0 560 ${rectas.length * 48 + 34}`}
        className="w-full h-auto"
        role="img"
        aria-label={`Rectas numéricas alineadas mostrando fracciones equivalentes a ${objetivo === "medio" ? "un medio" : "un tercio"}`}
      >
        <line
          x1={xGuia}
          y1={12}
          x2={xGuia}
          y2={rectas.length * 48 + 10}
          stroke="var(--vx-naranja)"
          strokeWidth="2"
          strokeDasharray="5 4"
        />

        {rectas.map((den, rowIdx) => {
          const y = 34 + rowIdx * 48;
          const numEquiv = objetivo === "medio" ? den / 2 : den / 3;
          return (
            <g key={den}>
              <text x="14" y={y + 4} fontSize="12" fontWeight="600" fill="var(--vx-muted)">
                {den} partes
              </text>
              <line x1={xInicio} y1={y} x2={xInicio + largo} y2={y} stroke="var(--vx-ink)" strokeWidth="1.8" />
              {Array.from({ length: den + 1 }, (_, k) => {
                const x = xInicio + (k / den) * largo;
                const esEquiv = k === numEquiv;
                return (
                  <g key={k}>
                    <line
                      x1={x}
                      y1={y - (esEquiv ? 9 : 5)}
                      x2={x}
                      y2={y + (esEquiv ? 9 : 5)}
                      stroke={esEquiv ? "var(--vx-primary)" : "var(--vx-ink-soft)"}
                      strokeWidth={esEquiv ? 2.5 : 1.2}
                    />
                    {esEquiv && (
                      <>
                        <circle cx={x} cy={y} r="5.5" fill="var(--vx-primary)" />
                        <text x={x} y={y - 13} textAnchor="middle" fontSize="13" fontWeight="700" fill="var(--vx-primary)">
                          {numEquiv}/{den}
                        </text>
                      </>
                    )}
                    {k === 0 && (
                      <text x={x} y={y + 19} textAnchor="middle" fontSize="11" fill="var(--vx-muted)">0</text>
                    )}
                    {k === den && (
                      <text x={x} y={y + 19} textAnchor="middle" fontSize="11" fill="var(--vx-muted)">1</text>
                    )}
                  </g>
                );
              })}
            </g>
          );
        })}
      </svg>

      <figcaption className="vx-libro-figura-pie">
        Al bajar una línea vertical desde {objetivo === "medio" ? "1/2" : "1/3"}, todos los puntos que caen sobre esa misma vertical representan el mismo número aunque tengan denominadores distintos.
      </figcaption>
    </figure>
  );
}

function FiguraArcosOperacion() {
  return (
    <figure className="vx-libro-figura">
      <div className="vx-libro-figura-head">
        <span className="vx-libro-figura-rotulo">Figura 3 · Cómo actúan la amplificación y la simplificación</span>
      </div>

      <svg
        viewBox="0 0 600 184"
        className="w-full h-auto"
        role="img"
        aria-label="Diagrama con flechas curvas mostrando amplificar tres cuartos por tres para obtener nueve doceavos, y simplificar ocho doceavos entre cuatro para obtener dos tercios"
      >
        <defs>
          <marker id="flecha-azul" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
            <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--vx-primary)" />
          </marker>
          <marker id="flecha-naranja" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
            <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--vx-naranja)" />
          </marker>
        </defs>

        <rect x="8" y="8" width="280" height="168" rx="12" fill="var(--vx-card)" stroke="var(--vx-line)" />
        <text x="148" y="30" textAnchor="middle" fontSize="11.5" fontWeight="700" letterSpacing="0.8" fill="var(--vx-primary)">
          AMPLIFICAR (× MISMO NÚMERO)
        </text>
        <path d="M 96 64 Q 148 34 198 64" fill="none" stroke="var(--vx-primary)" strokeWidth="2" markerEnd="url(#flecha-azul)" />
        <rect x="131" y="38" width="34" height="20" rx="10" fill="var(--vx-primary-soft)" />
        <text x="148" y="52" textAnchor="middle" fontSize="12.5" fontWeight="700" fill="var(--vx-primary)">× 3</text>

        <text x="90" y="84" textAnchor="middle" fontSize="22" fontWeight="700" fill="var(--vx-ink)">3</text>
        <line x1="74" y1="93" x2="106" y2="93" stroke="var(--vx-ink)" strokeWidth="2" />
        <text x="90" y="117" textAnchor="middle" fontSize="22" fontWeight="700" fill="var(--vx-ink)">4</text>
        <text x="148" y="101" textAnchor="middle" fontSize="22" fontWeight="600" fill="var(--vx-muted)">=</text>
        <text x="206" y="84" textAnchor="middle" fontSize="22" fontWeight="700" fill="var(--vx-primary)">9</text>
        <line x1="188" y1="93" x2="224" y2="93" stroke="var(--vx-primary)" strokeWidth="2" />
        <text x="206" y="117" textAnchor="middle" fontSize="22" fontWeight="700" fill="var(--vx-primary)">12</text>

        <path d="M 96 126 Q 148 156 198 126" fill="none" stroke="var(--vx-primary)" strokeWidth="2" markerEnd="url(#flecha-azul)" />
        <rect x="131" y="138" width="34" height="20" rx="10" fill="var(--vx-primary-soft)" />
        <text x="148" y="152" textAnchor="middle" fontSize="12.5" fontWeight="700" fill="var(--vx-primary)">× 3</text>

        <rect x="312" y="8" width="280" height="168" rx="12" fill="var(--vx-card)" stroke="var(--vx-line)" />
        <text x="452" y="30" textAnchor="middle" fontSize="11.5" fontWeight="700" letterSpacing="0.8" fill="var(--vx-naranja-text)">
          SIMPLIFICAR (÷ MISMO DIVISOR)
        </text>
        <path d="M 400 64 Q 452 34 502 64" fill="none" stroke="var(--vx-naranja)" strokeWidth="2" markerEnd="url(#flecha-naranja)" />
        <rect x="435" y="38" width="34" height="20" rx="10" fill="var(--vx-naranja-soft)" />
        <text x="452" y="52" textAnchor="middle" fontSize="12.5" fontWeight="700" fill="var(--vx-naranja-text)">÷ 4</text>

        <text x="394" y="84" textAnchor="middle" fontSize="22" fontWeight="700" fill="var(--vx-ink)">8</text>
        <line x1="376" y1="93" x2="412" y2="93" stroke="var(--vx-ink)" strokeWidth="2" />
        <text x="394" y="117" textAnchor="middle" fontSize="22" fontWeight="700" fill="var(--vx-ink)">12</text>
        <text x="452" y="101" textAnchor="middle" fontSize="22" fontWeight="600" fill="var(--vx-muted)">=</text>
        <text x="510" y="84" textAnchor="middle" fontSize="22" fontWeight="700" fill="var(--vx-naranja-text)">2</text>
        <line x1="494" y1="93" x2="526" y2="93" stroke="var(--vx-naranja-text)" strokeWidth="2" />
        <text x="510" y="117" textAnchor="middle" fontSize="22" fontWeight="700" fill="var(--vx-naranja-text)">3</text>

        <path d="M 400 126 Q 452 156 502 126" fill="none" stroke="var(--vx-naranja)" strokeWidth="2" markerEnd="url(#flecha-naranja)" />
        <rect x="435" y="138" width="34" height="20" rx="10" fill="var(--vx-naranja-soft)" />
        <text x="452" y="152" textAnchor="middle" fontSize="12.5" fontWeight="700" fill="var(--vx-naranja-text)">÷ 4</text>
      </svg>

      <figcaption className="vx-libro-figura-pie">
        Lo que haces en el numerador debes repetirlo exactamente igual en el denominador: así las partes cambian de tamaño, pero la cantidad total se conserva.
      </figcaption>
    </figure>
  );
}

function FiguraComparacionPista() {
  const largo = 360;
  return (
    <figure className="vx-libro-figura">
      <div className="vx-libro-figura-head">
        <span className="vx-libro-figura-rotulo">Figura 4 · La misma pista dividida en 15 tramos iguales</span>
      </div>
      <svg viewBox="0 0 540 132" className="w-full h-auto" role="img" aria-label="Comparación de Camila dos tercios o diez quinceavos frente a Diego tres quintos o nueve quinceavos">
        <text x="10" y="34" fontSize="13.5" fontWeight="700" fill="var(--vx-primary)">Camila: 2/3 = 10/15</text>
        {Array.from({ length: 15 }, (_, i) => (
          <rect
            key={`a-${i}`}
            x={156 + i * (largo / 15)}
            y={16}
            width={largo / 15 - 2}
            height={28}
            rx="3"
            fill={i < 10 ? "var(--vx-primary)" : "var(--vx-card)"}
            stroke="var(--vx-line-strong)"
            strokeWidth="1"
          />
        ))}
        <text x="10" y="92" fontSize="13.5" fontWeight="700" fill="var(--vx-naranja-text)">Diego: 3/5 = 9/15</text>
        {Array.from({ length: 15 }, (_, i) => (
          <rect
            key={`b-${i}`}
            x={156 + i * (largo / 15)}
            y={74}
            width={largo / 15 - 2}
            height={28}
            rx="3"
            fill={i < 9 ? "var(--vx-naranja)" : "var(--vx-card)"}
            stroke="var(--vx-line-strong)"
            strokeWidth="1"
          />
        ))}
      </svg>
      <figcaption className="vx-libro-figura-pie">
        Al expresar ambos recorridos en quinceavos, comparamos tramos idénticos: Camila avanzó 10 tramos y Diego 9 tramos, es decir, Camila recorrió una mayor distancia.
      </figcaption>
    </figure>
  );
}

export const PAGINAS_MAT5B_OA7: PaginaEditorialLibro[] = [
  {
    numero: 1,
    tituloCorto: "El jarro de medio litro",
    subtituloIndice: "Puente previo y noción de fracción equivalente",
    textoVoz:
      "Capítulo 8. Fracciones equivalentes. Antes de empezar, recuerda: el denominador indica en cuántas partes iguales se divide un entero, el numerador indica cuántas partes tomamos, y una fracción propia es menor que un entero. Ahora imagina que viertes exactamente medio litro de jugo de naranja en un jarro medidor. Si el jarro está graduado en medios lees un medio litro; en cuartos lees dos cuartos; en sextos lees tres sextos. El jugo no cambió, solo cambió el tamaño de las marcas. Las fracciones que representan exactamente la misma cantidad se llaman fracciones equivalentes.",
    render: () => (
      <>
        <header className="vx-libro-apertura">
          <div className="vx-libro-num-grande" aria-hidden="true">08</div>
          <div>
            <p className="vx-libro-etiqueta-cap">Unidad 2 · Números y fracciones · OA 7</p>
            <h1 className="vx-libro-h1">Fracciones equivalentes</h1>
          </div>
        </header>

        <p className="vx-libro-bajada">
          En este capítulo descubrirás por qué distintas fracciones pueden representar exactamente la misma cantidad, cómo encontrarlas sin dibujar y cómo usarlas para comparar medidas con seguridad.
        </p>

        <div className="vx-libro-puente-grid">
          <section className="vx-libro-puente-box" aria-label="Antes de empezar">
            <p className="vx-libro-puente-kicker">Antes de empezar, recuerda</p>
            <ul className="vx-libro-puente-lista">
              <li><strong>Denominador:</strong> partes iguales en que se divide el entero.</li>
              <li><strong>Numerador:</strong> cuántas de esas partes consideramos.</li>
              <li><strong>Fracción propia:</strong> su numerador es menor que el denominador (vale menos que 1 entero).</li>
            </ul>
          </section>
          <section className="vx-libro-puente-box" aria-label="Qué dominarás">
            <p className="vx-libro-puente-kicker">Qué vas a lograr</p>
            <ul className="vx-libro-puente-lista">
              <li>Reconocer familias de fracciones equivalentes en dibujos y rectas.</li>
              <li>Amplificar y simplificar fracciones con rapidez y precisión.</li>
              <li>Comparar fracciones propias de distinto denominador.</li>
            </ul>
          </section>
        </div>

        <p>
          Imagina que sirves exactamente <FracInline n={1} d={2} /> litro de jugo de naranja en un jarro transparente. Si el jarro tiene una sola marca en la mitad, leerás sin dudar que hay <FracInline n={1} d={2} /> litro.
        </p>
        <p>
          Pero ¿qué ocurre si dibujamos más rayitas en el mismo recipiente sin agregar ni sacar ni una gota de jugo? Si lo dividimos en 4 partes iguales, el líquido llega exactamente a <FracInline n={2} d={4} />. Si lo dividimos en 6 partes iguales, llega a <FracInline n={3} d={6} />. Prueba cambiar la graduación en la figura y observa también qué pasa con los tercios y los quintos.
        </p>

        <FiguraJarroJugo />

        <div className="vx-libro-recuadro">
          <p className="vx-libro-recuadro-titulo">Idea clave</p>
          <p>
            Dos o más fracciones son <strong>equivalentes</strong> cuando, aunque se escriban con numeradores y denominadores distintos, representan exactamente <strong>la misma cantidad o la misma medida</strong>.
          </p>
        </div>
      </>
    ),
  },
  {
    numero: 2,
    tituloCorto: "En la recta numérica",
    subtituloIndice: "Familias infinitas que ocupan el mismo punto",
    textoVoz:
      "De los dibujos a la recta numérica. Cuando ubicamos fracciones propias entre cero y uno en rectas paralelas divididas en medios, cuartos, sextos, octavos y doceavos, todas las fracciones equivalentes a un medio caen exactamente sobre la misma línea vertical. Existen infinitas fracciones equivalentes a cualquier fracción porque siempre podemos dividir cada tramo en partes más pequeñas.",
    render: () => (
      <>
        <h2 className="vx-libro-h2">De los dibujos a la recta numérica</h2>
        <p>
          Los jarros nos ayudan a ver las fracciones como volumen, pero en matemática también representamos las fracciones como <strong>puntos en la recta numérica</strong> entre 0 y 1. Cada unidad se divide en tantas partes iguales como indique el denominador.
        </p>
        <p>
          Si alineamos varias rectas del mismo largo con distintas divisiones, ocurre algo notable: todas las fracciones equivalentes quedan ubicadas exactamente una debajo de otra, marcando <strong>el mismo punto</strong>.
        </p>

        <FiguraRectasParalelas />

        <div className="vx-libro-ecuacion" aria-label="Un medio igual a dos cuartos, tres sextos, cuatro octavos, cinco décimos y seis doceavos">
          <FracDisplay n={1} d={2} /> <span>=</span> <FracDisplay n={2} d={4} /> <span>=</span> <FracDisplay n={3} d={6} /> <span>=</span> <FracDisplay n={4} d={8} /> <span>=</span> <FracDisplay n={5} d={10} /> <span>=</span> <FracDisplay n={6} d={12} /> <span>= …</span>
        </div>

        <p>
          ¿Podríamos continuar esta familia sin volver a dibujar una recta? Sí: la siguiente fracción equivalente a <FracInline n={1} d={2} /> es <FracInline n={7} d={14} />, luego <FracInline n={8} d={16} />, o incluso <FracInline n={50} d={100} />. Aunque en papel se vuelva imposible trazar cien rayitas, <strong>numéricamente existen infinitas fracciones equivalentes</strong> para cualquier fracción.
        </p>

        <PausaReflexiva
          pregunta={<>¿Existe una fracción equivalente a <FracInline n={1} d={2} /> que tenga denominador 9?</>}
          respuesta={
            <p>
              <strong>No.</strong> Para representar exactamente la mitad del entero, el denominador debe poder dividirse en dos mitades enteras (tiene que ser un número par). Como 9 es impar, la mitad cae entre <FracInline n={4} d={9} /> y <FracInline n={5} d={9} />.
            </p>
          }
        />
      </>
    ),
  },
  {
    numero: 3,
    tituloCorto: "Amplificar y simplificar",
    subtituloIndice: "El método rápido con arcos y ejemplos guiados",
    textoVoz:
      "El método rápido: amplificar y simplificar. Para encontrar una fracción equivalente sin dibujar, multiplicamos numerador y denominador por el mismo número mayor que uno; eso se llama amplificar. Si en cambio dividimos ambos por un mismo divisor común para escribirla con números más pequeños, eso se llama simplificar.",
    render: () => (
      <>
        <h2 className="vx-libro-h2">El método rápido: amplificar y simplificar</h2>
        <p>
          Mira con atención las parejas equivalentes de la recta numérica: para pasar de <FracInline n={1} d={3} /> a <FracInline n={2} d={6} />, multiplicamos arriba y abajo por <strong>2</strong>; para llegar a <FracInline n={3} d={9} />, multiplicamos ambos números por <strong>3</strong>. Cada parte del entero se subdividió en trozos más pequeños, pero la porción total siguió intacta.
        </p>

        <FiguraArcosOperacion />

        <div className="vx-libro-ejemplo">
          <p className="vx-libro-ejemplo-kicker">Ejemplo 1 · Amplificar hasta un denominador pedido</p>
          <p className="vx-libro-ejemplo-enunciado">
            Encuentra una fracción equivalente a <FracInline n={3} d={4} /> cuyo denominador sea 12.
          </p>
          <ol className="vx-libro-pasos">
            <li>
              <span className="vx-libro-paso-num">1.</span>
              <span>Identifica el factor observando los denominadores: como 4 × 3 = 12, debes amplificar por <strong>3</strong>.</span>
            </li>
            <li>
              <span className="vx-libro-paso-num">2.</span>
              <span>Aplica la misma multiplicación al numerador para conservar el valor: 3 × 3 = 9.</span>
            </li>
            <li>
              <span className="vx-libro-paso-num">3.</span>
              <span>Concluye que <FracInline n={3} d={4} /> y <FracInline n={9} d={12} /> representan la misma cantidad.</span>
            </li>
          </ol>
        </div>

        <div className="vx-libro-ejemplo">
          <p className="vx-libro-ejemplo-kicker">Ejemplo 2 · Simplificar hasta su forma irreductible</p>
          <p className="vx-libro-ejemplo-enunciado">
            Simplifica <FracInline n={8} d={12} /> hasta que no se pueda reducir más.
          </p>
          <ol className="vx-libro-pasos">
            <li>
              <span className="vx-libro-paso-num">1.</span>
              <span>Busca el mayor número que divida exactamente a 8 y a 12. Ese divisor común es <strong>4</strong>.</span>
            </li>
            <li>
              <span className="vx-libro-paso-num">2.</span>
              <span>Divide arriba y abajo por 4: 8 ÷ 4 = 2 y 12 ÷ 4 = 3.</span>
            </li>
            <li>
              <span className="vx-libro-paso-num">3.</span>
              <span>Obtenemos <FracInline n={2} d={3} />, llamada fracción <strong>irreductible</strong> porque 2 y 3 ya no comparten divisores mayores que 1.</span>
            </li>
          </ol>
        </div>

        <PausaReflexiva
          pregunta={<>Si amplificas <FracInline n={2} d={5} /> por 4, ¿qué fracción equivalente obtienes?</>}
          respuesta={
            <p>
              Multiplicamos ambos términos por 4: 2 × 4 = 8 y 5 × 4 = 20. La fracción equivalente es <FracInline n={8} d={20} />.
            </p>
          }
        />
      </>
    ),
  },
  {
    numero: 4,
    tituloCorto: "Problema aplicado y trampa típica",
    subtituloIndice: "Comparar fracciones en contexto tipo Examen Libre",
    textoVoz:
      "Cómo usar equivalentes en un problema real. Camila recorrió dos tercios de una pista y Diego recorrió tres quintos de la misma pista. Como tienen denominadores distintos, amplificamos ambas hasta el denominador común quince: dos tercios equivale a diez quinceavos y tres quintos equivale a nueve quinceavos, por lo tanto Camila avanzó más. Recuerda evitar la trampa clásica: sumar el mismo número al numerador y al denominador cambia la fracción y no produce una equivalente.",
    render: () => (
      <>
        <h2 className="vx-libro-h2">Aplicarlo en un problema real: comparar fracciones</h2>
        <p>
          Cuando dos fracciones tienen el mismo denominador (como <FracInline n={5} d={8} /> y <FracInline n={3} d={8} />), basta mirar el numerador porque todas las partes miden lo mismo. El verdadero desafío aparece cuando los denominadores son diferentes, una situación muy frecuente en los Exámenes Libres MINEDUC.
        </p>

        <div className="vx-libro-ejemplo">
          <p className="vx-libro-ejemplo-kicker">Ejemplo 3 · Problema en contexto (estilo Examen Libre)</p>
          <p className="vx-libro-ejemplo-enunciado">
            Camila recorrió <FracInline n={2} d={3} /> de una pista de atletismo y Diego recorrió <FracInline n={3} d={5} /> de la misma pista. ¿Quién avanzó una mayor distancia?
          </p>
          <ol className="vx-libro-pasos">
            <li>
              <span className="vx-libro-paso-num">1.</span>
              <span><strong>Verifica que el entero sea el mismo:</strong> ambos corrieron en la misma pista, así que podemos comparar las fracciones directamente.</span>
            </li>
            <li>
              <span className="vx-libro-paso-num">2.</span>
              <span><strong>Iguala denominadores:</strong> un múltiplo común de 3 y 5 es <strong>15</strong>. Amplificamos <FracInline n={2} d={3} /> por 5 para obtener <FracInline n={10} d={15} />, y amplificamos <FracInline n={3} d={5} /> por 3 para obtener <FracInline n={9} d={15} />.</span>
            </li>
            <li>
              <span className="vx-libro-paso-num">3.</span>
              <span><strong>Compara y responde completo:</strong> como <FracInline n={10} d={15} /> &gt; <FracInline n={9} d={15} />, Camila avanzó una mayor distancia que Diego.</span>
            </li>
          </ol>
        </div>

        <FiguraComparacionPista />

        <div className="vx-libro-alerta">
          <p className="vx-libro-alerta-titulo">Cuidado con esta trampa frecuente</p>
          <p>
            <strong>Sumar el mismo número arriba y abajo NO produce una fracción equivalente.</strong> Si a <FracInline n={1} d={2} /> le sumas 2 al numerador y 2 al denominador obtienes <FracInline n={3} d={4} />, que es bastante más que la mitad. Para mantener el mismo valor solo se puede <strong>multiplicar o dividir</strong> ambos términos por el mismo número distinto de cero.
          </p>
        </div>

        <PausaReflexiva
          pregunta={<>¿Son equivalentes <FracInline n={4} d={6} /> y <FracInline n={6} d={9} /> aunque 6 no sea múltiplo directo de 4?</>}
          respuesta={
            <p>
              <strong>Sí son equivalentes.</strong> Si simplificas <FracInline n={4} d={6} /> por 2 obtienes <FracInline n={2} d={3} />, y si simplificas <FracInline n={6} d={9} /> por 3 también obtienes <FracInline n={2} d={3} />. Ambas pertenecen a la misma familia.
            </p>
          }
        />
      </>
    ),
  },
  {
    numero: 5,
    tituloCorto: "Síntesis del capítulo",
    subtituloIndice: "Cuatro ideas centrales y tabla de referencia rápida",
    textoVoz:
      "Síntesis del capítulo 8. Cuatro ideas centrales: primero, dos fracciones son equivalentes cuando representan la misma cantidad o el mismo punto en la recta numérica. Segundo, cada fracción tiene infinitas equivalentes. Tercero, solo se obtienen multiplicando o dividiendo numerador y denominador por un mismo número distinto de cero, nunca sumando. Cuarto, las equivalentes permiten igualar denominadores para comparar fracciones propias con seguridad.",
    render: () => (
      <>
        <h2 className="vx-libro-h2">Síntesis del capítulo</h2>
        <p>
          Antes de cerrar tu lectura teórica, repasa las cuatro ideas esenciales que resumen todo el capítulo y conserva a mano la tabla de familias más usadas:
        </p>

        <ol className="vx-libro-pasos" style={{ marginBottom: 22 }}>
          <li>
            <span className="vx-libro-paso-num">01</span>
            <span><strong>Misma medida, distinta escritura:</strong> <FracInline n={1} d={2} />, <FracInline n={2} d={4} /> y <FracInline n={3} d={6} /> ocupan exactamente el mismo lugar en la recta numérica.</span>
          </li>
          <li>
            <span className="vx-libro-paso-num">02</span>
            <span><strong>Familias infinitas:</strong> siempre es posible dividir el entero en partes más pequeñas y construir nuevas equivalentes.</span>
          </li>
          <li>
            <span className="vx-libro-paso-num">03</span>
            <span><strong>Solo multiplicar o dividir:</strong> amplificar (×) y simplificar (÷) por el mismo número conservan el valor; sumar arriba y abajo lo altera.</span>
          </li>
          <li>
            <span className="vx-libro-paso-num">04</span>
            <span><strong>Puente para comparar:</strong> igualar denominadores convierte cualquier comparación difícil en una comparación directa de numeradores.</span>
          </li>
        </ol>

        <h3 className="vx-libro-h3">Tabla rápida de familias frecuentes</h3>
        <table className="vx-libro-tabla">
          <thead>
            <tr>
              <th>Fracción base</th>
              <th>Equivalentes más usadas</th>
              <th>Pista visual</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><FracDisplay n={1} d={2} /></td>
              <td><FracDisplay n={2} d={4} />, <FracDisplay n={3} d={6} />, <FracDisplay n={4} d={8} />, <FracDisplay n={5} d={10} />, <FracDisplay n={6} d={12} /></td>
              <td>El denominador es el doble del numerador.</td>
            </tr>
            <tr>
              <td><FracDisplay n={1} d={3} /></td>
              <td><FracDisplay n={2} d={6} />, <FracDisplay n={3} d={9} />, <FracDisplay n={4} d={12} /></td>
              <td>El denominador es el triple del numerador.</td>
            </tr>
            <tr>
              <td><FracDisplay n={1} d={4} /></td>
              <td><FracDisplay n={2} d={8} />, <FracDisplay n={3} d={12} />, <FracDisplay n={4} d={16} /></td>
              <td>Equivale a la mitad de un medio.</td>
            </tr>
            <tr>
              <td><FracDisplay n={3} d={4} /></td>
              <td><FracDisplay n={6} d={8} />, <FracDisplay n={9} d={12} />, <FracDisplay n={12} d={16} /></td>
              <td>Falta exactamente un cuarto para el entero.</td>
            </tr>
          </tbody>
        </table>

        <p className="vx-libro-fuente">
          Fuente curricular de referencia: Guía Didáctica del Docente MINEDUC 2026 · Matemática 5.º Básico · Tomo 1, Unidad 2, Capítulo 8 (págs. 148–153), OA 7.
        </p>
      </>
    ),
  },
];

export const LIBROS_EDITORIALES_POR_OA: Record<string, { capituloEtiqueta: string; paginas: PaginaEditorialLibro[] }> = {
  oa7: {
    capituloEtiqueta: "Capítulo 8 · OA 7",
    paginas: PAGINAS_MAT5B_OA7,
  },
};
