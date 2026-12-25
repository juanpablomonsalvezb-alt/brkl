import { useMemo, useState } from "react";
import { ArrowLeft, CheckCircle2, Grid3X3, Layers, Link2, RotateCcw, Sparkles } from "lucide-react";
import {
  generarGrillaSopa,
  normalizarRespuesta,
  type CeldaCoord,
  type PaqueteActividadesModulo,
} from "@/data/actividades-modulo/tipos";
import { juegosDisponibles } from "@/data/actividades-modulo/generar";
import type { JuegoId } from "@shared/juegos";
import "./actividades-modulo.css";


interface Props {
  paquete: PaqueteActividadesModulo;
  terminados: JuegoId[];
  porRepasar: string[];
  guardar: (juego: JuegoId, falladas: string[]) => Promise<void>;
  volver: () => void;
  abrirPrueba: () => void;
}

const PESTANAS: Array<{ id: JuegoId; titulo: string; subtitulo: string; Icono: typeof Sparkles }> = [
  { id: "rosco", titulo: "Rosco Pasapalabra", subtitulo: "Vocabulario clave", Icono: Sparkles },
  { id: "parejas", titulo: "Conecta parejas", subtitulo: "Concepto y función", Icono: Link2 },
  { id: "clasificador", titulo: "Clasificador", subtitulo: "Agrupa categorías", Icono: Layers },
  { id: "sopa", titulo: "Sopa con pista", subtitulo: "Encuentra el término", Icono: Grid3X3 },
];

function RoscoJuego({
  paquete,
  onCompletar,
}: {
  paquete: PaqueteActividadesModulo;
  onCompletar: (falladas: string[]) => void;
}) {
  const [estados, setEstados] = useState<Array<"pendiente" | "correcto" | "fallo">>(() =>
    paquete.rosco.map(() => "pendiente"),
  );
  const [indice, setIndice] = useState(0);
  const [entrada, setEntrada] = useState("");
  const [aviso, setAviso] = useState<{ tipo: "ok" | "error" | "paso"; texto: string } | null>(null);

  const actual = paquete.rosco[indice];
  const aciertos = estados.filter((e) => e === "correcto").length;
  const respondidas = estados.filter((e) => e !== "pendiente").length;
  const terminado = respondidas === paquete.rosco.length;

  function siguientePendiente(desde: number, lista: Array<"pendiente" | "correcto" | "fallo">) {
    for (let paso = 1; paso <= lista.length; paso++) {
      const idx = (desde + paso) % lista.length;
      if (lista[idx] === "pendiente") return idx;
    }
    return desde;
  }

  function responder(e: React.FormEvent) {
    e.preventDefault();
    if (terminado || !entrada.trim()) return;
    const norm = normalizarRespuesta(entrada);
    const validas = [actual.respuesta, ...(actual.alternativas ?? [])].map(normalizarRespuesta);
    const correcto = validas.includes(norm);
    const siguienteEstado = estados.map((est, i) => (i === indice ? (correcto ? "correcto" : "fallo") : est));
    setEstados(siguienteEstado);
    setEntrada("");
    setAviso(
      correcto
        ? { tipo: "ok", texto: `Correcto: ${actual.respuesta}.` }
        : { tipo: "error", texto: `La respuesta era "${actual.respuesta}".` },
    );
    const todosResueltos = siguienteEstado.every((est) => est !== "pendiente");
    if (todosResueltos) {
      onCompletar(paquete.rosco.filter((_, i) => siguienteEstado[i] === "fallo").map((item) => item.respuesta));
    } else {
      setIndice(siguientePendiente(indice, siguienteEstado));
    }
  }

  function pasarPalabra() {
    if (terminado) return;
    setEntrada("");
    setAviso({ tipo: "paso", texto: `Pasapalabra en la letra ${actual.letra}. Volverás a ella después.` });
    setIndice(siguientePendiente(indice, estados));
  }

  function reiniciar() {
    setEstados(paquete.rosco.map(() => "pendiente"));
    setIndice(0);
    setEntrada("");
    setAviso(null);
  }

  return (
    <div className="vx-act-panel">
      <div className="vx-act-barra">
        <span>
          Aciertos: <strong>{aciertos}</strong> / {paquete.rosco.length} · Sin límite de tiempo
        </span>
        <button type="button" className="vx-act-btn-sec" onClick={reiniciar}>
          <RotateCcw size={14} /> Reiniciar
        </button>
      </div>

      <div className="vx-rosco-letras" role="list" aria-label="Letras del rosco">
        {paquete.rosco.map((item, i) => (
          <button
            key={item.letra}
            type="button"
            onClick={() => {
              if (estados[i] === "pendiente") {
                setIndice(i);
                setAviso(null);
              }
            }}
            className={`vx-rosco-letra ${estados[i]} ${i === indice && !terminado ? "actual" : ""}`}
            aria-label={`Letra ${item.letra}, estado ${estados[i]}`}
          >
            {item.letra}
          </button>
        ))}
      </div>

      {!terminado ? (
        <div className="vx-rosco-tarjeta">
          <p className="vx-act-etiqueta">
            {actual.tipo === "empieza" ? `Empieza con la letra ${actual.letra}` : `Contiene la letra ${actual.letra}`}
          </p>
          <p className="vx-rosco-pista">{actual.pista}</p>
          <form onSubmit={responder} className="vx-rosco-form">
            <input
              type="text"
              value={entrada}
              onChange={(e) => setEntrada(e.target.value)}
              placeholder="Escribe tu respuesta (no importa si faltan tildes)..."
              className="vx-rosco-input"
              autoComplete="off"
            />
            <div className="vx-rosco-acciones">
              <button type="submit" className="vx-act-btn-pri" disabled={!entrada.trim()}>
                Responder
              </button>
              <button type="button" className="vx-act-btn-sec" onClick={pasarPalabra}>
                Pasapalabra
              </button>
            </div>
          </form>
        </div>
      ) : (
        <div className="vx-act-resumen">
          <CheckCircle2 size={24} />
          <div>
            <strong>Rosco completado: {aciertos} de {paquete.rosco.length} aciertos.</strong>
            <p>
              {aciertos >= Math.ceil(paquete.rosco.length * 0.7)
                ? "Excelente dominio del vocabulario del módulo."
                : "Buen repaso. Puedes reiniciar para afianzar los conceptos pendientes."}
            </p>
          </div>
        </div>
      )}

      {aviso && <p className={`vx-act-aviso ${aviso.tipo}`}>{aviso.texto}</p>}
    </div>
  );
}

function ParejasJuego({
  paquete,
  onCompletar,
}: {
  paquete: PaqueteActividadesModulo;
  onCompletar: (falladas: string[]) => void;
}) {
  // Orden determinista distinto para definiciones para que no coincidan fila a fila.
  const definicionesMezcladas = useMemo(() => {
    const copia = [...paquete.parejas];
    return copia.sort((a, b) => a.definicion.localeCompare(b.definicion));
  }, [paquete.parejas]);

  const [conceptoSel, setConceptoSel] = useState<string | null>(null);
  const [resueltas, setResueltas] = useState<string[]>([]);
  const [errorPar, setErrorPar] = useState<string | null>(null);
  const [dudas, setDudas] = useState<string[]>([]);

  const terminado = resueltas.length === paquete.parejas.length;

  function elegirDefinicion(idDef: string) {
    if (!conceptoSel || resueltas.includes(idDef)) return;
    if (conceptoSel === idDef) {
      const nuevas = [...resueltas, idDef];
      setResueltas(nuevas);
      setConceptoSel(null);
      setErrorPar(null);
      if (nuevas.length === paquete.parejas.length) onCompletar(paquete.parejas.filter((p) => dudas.includes(p.id)).map((p) => p.concepto));
    } else {
      setDudas((d) => [...d, conceptoSel]);
      setErrorPar("Esa definición corresponde a otro concepto. Intenta de nuevo.");
    }
  }

  function reiniciar() {
    setConceptoSel(null);
    setResueltas([]);
    setErrorPar(null);
    setDudas([]);
  }

  return (
    <div className="vx-act-panel">
      <div className="vx-act-barra">
        <span>
          Parejas conectadas: <strong>{resueltas.length}</strong> / {paquete.parejas.length}
        </span>
        <button type="button" className="vx-act-btn-sec" onClick={reiniciar}>
          <RotateCcw size={14} /> Reiniciar
        </button>
      </div>

      <p className="vx-act-instruccion">
        Toca primero un <strong>concepto</strong> a la izquierda y luego su <strong>función</strong> a la derecha.
      </p>

      <div className="vx-parejas-grid">
        <div className="vx-parejas-col">
          <p className="vx-act-etiqueta">Conceptos</p>
          {paquete.parejas.map((p) => {
            const lista = resueltas.includes(p.id);
            const sel = conceptoSel === p.id;
            return (
              <button
                key={p.id}
                type="button"
                disabled={lista}
                onClick={() => {
                  setConceptoSel(p.id);
                  setErrorPar(null);
                }}
                className={`vx-pareja-btn ${lista ? "resuelta" : sel ? "seleccionada" : ""}`}
              >
                {lista && <CheckCircle2 size={15} />} {p.concepto}
              </button>
            );
          })}
        </div>

        <div className="vx-parejas-col">
          <p className="vx-act-etiqueta">Funciones / definiciones</p>
          {definicionesMezcladas.map((p) => {
            const lista = resueltas.includes(p.id);
            return (
              <button
                key={p.id}
                type="button"
                disabled={lista || !conceptoSel}
                onClick={() => elegirDefinicion(p.id)}
                className={`vx-pareja-btn def ${lista ? "resuelta" : conceptoSel ? "disponible" : ""}`}
              >
                {p.definicion}
              </button>
            );
          })}
        </div>
      </div>

      {errorPar && <p className="vx-act-aviso error">{errorPar}</p>}
      {terminado && (
        <div className="vx-act-resumen">
          <CheckCircle2 size={24} />
          <div>
            <strong>¡Todas las parejas conectadas!</strong>
            <p>Relacionaste correctamente todos los conceptos clave del módulo.</p>
          </div>
        </div>
      )}
    </div>
  );
}

function ClasificadorJuego({
  paquete,
  onCompletar,
}: {
  paquete: PaqueteActividadesModulo;
  onCompletar: (falladas: string[]) => void;
}) {
  const { consigna, categorias, items } = paquete.clasificador;
  const [indice, setIndice] = useState(0);
  const [aciertos, setAciertos] = useState(0);
  const [feedback, setFeedback] = useState<{ ok: boolean; texto: string } | null>(null);

  const terminado = indice >= items.length;
  const actual = items[indice];

  function clasificar(catId: string) {
    if (terminado || feedback) return;
    const ok = actual.categoriaId === catId;
    if (ok) setAciertos((a) => a + 1);
    const correcta = categorias.find((c) => c.id === actual.categoriaId)?.etiqueta ?? "";
    setFeedback({
      ok,
      texto: ok ? `Correcto. ${actual.explicacion}` : `Corresponde a "${correcta}". ${actual.explicacion}`,
    });
  }

  function siguiente() {
    const next = indice + 1;
    setIndice(next);
    setFeedback(null);
    if (next >= items.length) onCompletar([]);
  }

  function reiniciar() {
    setIndice(0);
    setAciertos(0);
    setFeedback(null);
  }

  return (
    <div className="vx-act-panel">
      <div className="vx-act-barra">
        <span>
          Tarjeta {Math.min(indice + 1, items.length)} de {items.length} · Aciertos: <strong>{aciertos}</strong>
        </span>
        <button type="button" className="vx-act-btn-sec" onClick={reiniciar}>
          <RotateCcw size={14} /> Reiniciar
        </button>
      </div>

      <p className="vx-act-instruccion">{consigna}</p>

      {!terminado ? (
        <div className="vx-clasif-card">
          <p className="vx-clasif-texto">{actual.texto}</p>
          <div className="vx-clasif-cats">
            {categorias.map((cat) => (
              <button
                key={cat.id}
                type="button"
                disabled={Boolean(feedback)}
                onClick={() => clasificar(cat.id)}
                className="vx-clasif-cat-btn"
              >
                {cat.etiqueta}
              </button>
            ))}
          </div>

          {feedback && (
            <div className={`vx-act-aviso ${feedback.ok ? "ok" : "error"}`} style={{ marginTop: 14 }}>
              <p style={{ margin: 0 }}>{feedback.texto}</p>
              <button type="button" className="vx-act-btn-pri" onClick={siguiente} style={{ marginTop: 10 }}>
                {indice + 1 < items.length ? "Siguiente tarjeta" : "Ver resultado"}
              </button>
            </div>
          )}
        </div>
      ) : (
        <div className="vx-act-resumen">
          <CheckCircle2 size={24} />
          <div>
            <strong>Clasificador terminado: {aciertos} de {items.length} aciertos.</strong>
            <p>Ya distinguiste los rasgos esenciales de cada categoría del módulo.</p>
          </div>
        </div>
      )}
    </div>
  );
}

function SopaJuego({
  paquete,
  onCompletar,
}: {
  paquete: PaqueteActividadesModulo;
  onCompletar: (falladas: string[]) => void;
}) {
  const grilla = useMemo(
    () => generarGrillaSopa(paquete.sopa.pistas, paquete.sopa.tamano),
    [paquete.sopa.pistas, paquete.sopa.tamano],
  );
  const [inicio, setInicio] = useState<CeldaCoord | null>(null);
  const [encontradas, setEncontradas] = useState<string[]>([]);
  const [mensaje, setMensaje] = useState<string | null>(null);

  const celdasEncontradas = useMemo(() => {
    const set = new Set<string>();
    for (const ub of grilla.ubicaciones) {
      if (encontradas.includes(ub.palabra)) {
        for (const c of ub.celdas) set.add(`${c.fila}-${c.col}`);
      }
    }
    return set;
  }, [grilla.ubicaciones, encontradas]);

  function tocarCelda(fila: number, col: number) {
    setMensaje(null);
    if (!inicio) {
      setInicio({ fila, col });
      return;
    }
    if (inicio.fila === fila && inicio.col === col) {
      setInicio(null);
      return;
    }

    const coincidencia = grilla.ubicaciones.find((ub) => {
      if (encontradas.includes(ub.palabra)) return false;
      const prim = ub.celdas[0];
      const ult = ub.celdas[ub.celdas.length - 1];
      const directo = prim.fila === inicio.fila && prim.col === inicio.col && ult.fila === fila && ult.col === col;
      const inverso = ult.fila === inicio.fila && ult.col === inicio.col && prim.fila === fila && prim.col === col;
      return directo || inverso;
    });

    if (coincidencia) {
      const nuevas = [...encontradas, coincidencia.palabra];
      setEncontradas(nuevas);
      setMensaje(`¡Encontraste "${coincidencia.palabra}"!`);
      if (nuevas.length === grilla.ubicaciones.length) onCompletar([]);
    } else {
      setMensaje("Esas letras no forman una palabra de las pistas. Prueba tocando la primera y la última letra.");
    }
    setInicio(null);
  }

  function reiniciar() {
    setInicio(null);
    setEncontradas([]);
    setMensaje(null);
  }

  return (
    <div className="vx-act-panel">
      <div className="vx-act-barra">
        <span>
          Encontradas: <strong>{encontradas.length}</strong> / {grilla.ubicaciones.length}
        </span>
        <button type="button" className="vx-act-btn-sec" onClick={reiniciar}>
          <RotateCcw size={14} /> Reiniciar
        </button>
      </div>

      <p className="vx-act-instruccion">{paquete.sopa.consigna}</p>

      <div className="vx-sopa-layout">
        <div
          className="vx-sopa-grid"
          style={{ gridTemplateColumns: `repeat(${grilla.tamano}, minmax(0, 1fr))` }}
          role="grid"
          aria-label="Grilla de sopa de letras"
        >
          {grilla.matriz.map((filaLetras, f) =>
            filaLetras.map((letra, c) => {
              const esInicio = inicio?.fila === f && inicio?.col === c;
              const hallada = celdasEncontradas.has(`${f}-${c}`);
              return (
                <button
                  key={`${f}-${c}`}
                  type="button"
                  onClick={() => tocarCelda(f, c)}
                  className={`vx-sopa-celda ${hallada ? "hallada" : ""} ${esInicio ? "inicio" : ""}`}
                >
                  {letra}
                </button>
              );
            }),
          )}
        </div>

        <div className="vx-sopa-pistas">
          <p className="vx-act-etiqueta">Pistas ({grilla.ubicaciones.length})</p>
          <ul>
            {grilla.ubicaciones.map((ub) => {
              const ok = encontradas.includes(ub.palabra);
              return (
                <li key={ub.palabra} className={ok ? "ok" : ""}>
                  {ok ? (
                    <strong>
                      <CheckCircle2 size={14} /> {ub.palabra}
                    </strong>
                  ) : (
                    <span className="vx-sopa-guiones">{ub.palabra.length} letras</span>
                  )}
                  <p>{ub.pista}</p>
                </li>
              );
            })}
          </ul>
        </div>
      </div>

      {mensaje && (
        <p className={`vx-act-aviso ${mensaje.startsWith("¡") ? "ok" : "paso"}`}>{mensaje}</p>
      )}
    </div>
  );
}

export default function ActividadesModulo({ paquete: paqueteInicial, terminados, porRepasar, guardar, volver, abrirPrueba }: Props) {
  // Guardar un resultado cambia el orden de las palabras: la partida en curso conserva las suyas.
  const [paquete] = useState(paqueteInicial);
  const pestanas = PESTANAS.filter(({ id }) => juegosDisponibles(paquete).includes(id));
  const [juegoActivo, setJuegoActivo] = useState<JuegoId>(pestanas[0].id);
  const [recientes, setRecientes] = useState<JuegoId[]>([]);
  const [errorGuardar, setErrorGuardar] = useState(false);
  const hecho = (id: JuegoId) => terminados.includes(id) || recientes.includes(id);
  const totalCompletados = pestanas.filter(({ id }) => hecho(id)).length;

  function marcarCompletado(id: JuegoId, falladas: string[]) {
    setRecientes((prev) => [...prev, id]);
    setErrorGuardar(false);
    guardar(id, falladas).catch(() => setErrorGuardar(true));
  }

  return (
    <section className="vx-act-contenedor" aria-label={`Actividades didácticas Módulo ${paquete.modulo}`}>
      <header className="vx-act-hero">
        <div className="vx-act-header">
          <button type="button" className="vx-act-volver" onClick={volver}>
            <ArrowLeft size={14} /> Volver al contenido
          </button>
          <div className="vx-act-racha" aria-label={`Actividades completadas: ${totalCompletados} de ${pestanas.length}`}>
            <span>{totalCompletados}/{pestanas.length}</span>
            <div className="vx-act-medallas" aria-hidden="true">
              {pestanas.map(({ id }) => (
                <span key={id} className={`vx-act-medalla ${hecho(id) ? "ganada" : ""}`} />
              ))}
            </div>
          </div>
        </div>

        <p className="vx-act-kicker">
          Repaso interactivo · {paquete.asignatura} · Módulo {paquete.modulo}
        </p>
        <h1 className="vx-act-titulo">{paquete.tituloModulo}</h1>
        {porRepasar.length > 0 && <p className="vx-act-repasar">Para repasar: <strong>{porRepasar.join(", ")}</strong></p>}
      </header>

      <div className="vx-act-cuerpo">
        <div className="vx-act-tabs" role="tablist" aria-label="Juegos de repaso del módulo">
          {pestanas.map(({ id, titulo, Icono }) => (
            <button
              key={id}
              type="button"
              role="tab"
              aria-selected={juegoActivo === id}
              onClick={() => setJuegoActivo(id)}
              className={`vx-act-tab ${juegoActivo === id ? "activo" : ""} ${hecho(id) ? "hecho" : ""}`}
            >
              <Icono size={15} />
              <span>{titulo}</span>
              {hecho(id) && <CheckCircle2 size={14} className="vx-act-tab-ok" aria-label="Completado" />}
            </button>
          ))}
        </div>

        {juegoActivo === "rosco" && (
          <RoscoJuego paquete={paquete} onCompletar={(f) => marcarCompletado("rosco", f)} />
        )}
        {juegoActivo === "parejas" && (
          <ParejasJuego paquete={paquete} onCompletar={(f) => marcarCompletado("parejas", f)} />
        )}
        {juegoActivo === "clasificador" && (
          <ClasificadorJuego paquete={paquete} onCompletar={(f) => marcarCompletado("clasificador", f)} />
        )}
        {juegoActivo === "sopa" && (
          <SopaJuego paquete={paquete} onCompletar={(f) => marcarCompletado("sopa", f)} />
        )}

        {errorGuardar && <p role="alert" className="vx-act-aviso error">Terminaste el juego, pero no pudimos guardarlo. Revisa tu conexión y juégalo de nuevo.</p>}

        <div className="vx-act-footer">
          <p>¿Listo para evaluar este módulo?</p>
          <button type="button" className="vx-act-btn-cta" onClick={abrirPrueba}>
            Ir a Prueba final Módulo {paquete.modulo} (≥ 70 %)
          </button>
        </div>
      </div>
    </section>
  );
}
