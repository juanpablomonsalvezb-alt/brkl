import { useEffect, useRef, useState } from "react";
import { Check, Play } from "lucide-react";
import { AvisoMedio } from "@/components/AvisoMedio";
import contenidos from "@/data/demo-ciencias.json";
import { FRAGMENTO_CLASE, recorridoCiencias } from "@/data/recorridoCiencias";
import { medir, medirUnaVez } from "@/lib/medir";
import "./clase-prueba.css";

// La misma clase de /vortice/demo: mismo video, mismas preguntas y misma corrección.
const CLASE = contenidos[0];
const VIDEO = CLASE.recursos.find((r) => r.tipo === "video2")!.url;
const { practicar, comprobar } = recorridoCiencias["cie-8b-oa5"];
const PREGUNTAS = [practicar, comprobar];
const [INICIO, FIN] = FRAGMENTO_CLASE;

export function ClasePrueba() {
  const video = useRef<HTMLVideoElement>(null);
  const enunciado = useRef<HTMLHeadingElement>(null);
  const [conVideo, setConVideo] = useState(false);
  const [n, setN] = useState(0);
  const [elegida, elegir] = useState<number | null>(null);
  const [lista, setLista] = useState(false);
  const pregunta = PREGUNTAS[n];
  const bien = elegida === pregunta.correcta;

  // Al cambiar de pregunta o terminar, el foco va al enunciado nuevo (no en la primera carga).
  const movio = useRef(false);
  useEffect(() => { if (movio.current) enunciado.current?.focus({ preventScroll: true }); }, [n, lista]);

  const verFragmento = () => {
    medirUnaVez("explora_clase");
    setConVideo(true);
    const v = video.current;
    if (!v) return;
    if (v.readyState > 0) v.currentTime = INICIO;
    v.play().catch(() => {}); // AvisoMedio muestra el error de carga
  };
  const responder = (i: number) => {
    if (bien) return;
    elegir(i);
    if (i !== pregunta.correcta) return;
    video.current?.pause();
    medirUnaVez(n === 0 ? "demo_practica" : "demo_termina");
  };
  const avanzar = () => {
    movio.current = true;
    if (n === PREGUNTAS.length - 1) { setLista(true); return; }
    setN(n + 1);
    elegir(null);
  };

  return (
    <section className="cp" id="clase-de-prueba" data-sin-barra aria-labelledby="cp-titulo">
      <div className="bi-wrap">
        <div className="cp-cabeza">
          <h2 id="cp-titulo">Prueba una clase aquí mismo.</h2>
          <p>Es una clase real de Ciencias, de 8.º básico. Mira 40 segundos del video y responde dos preguntas, como lo haría tu hijo. Sin registrarte.</p>
        </div>
        <div className="cp-clase">
          <AvisoMedio className="cp-video">
            <video
              ref={video} src={`${VIDEO}#t=${INICIO},${FIN}`} poster="/images/clase-de-prueba.webp"
              preload="none" playsInline controls={conVideo} aria-label={`Video de la clase: ${CLASE.titulo}`}
            />
            {!conVideo && (
              <button type="button" onClick={verFragmento}>
                <span className="cp-play"><Play size={18} fill="currentColor" aria-hidden="true" /> Ver el video, 40 segundos</span>
              </button>
            )}
          </AvisoMedio>

          <div className="cp-pregunta">
            {lista ? (
              <>
                <h3 ref={enunciado} tabIndex={-1}>Así avanza tu hijo en Barkley.</h3>
                <p>Mira, responde y sigue cuando demuestra que comprendió. Si se equivoca, repasa y vuelve a intentarlo. Un tutor corrige su trabajo.</p>
                <div className="cp-acciones">
                  <a className="cp-primario" href="#inscripcion" onClick={() => medir("demo_postula")}>Postular a Admisión 2027</a>
                  <a className="cp-suave" href="/vortice/demo">Ver la demo completa</a>
                </div>
              </>
            ) : (
              <>
                <p className="cp-paso">Pregunta {n + 1} de {PREGUNTAS.length}</p>
                <h3 id="cp-enunciado" ref={enunciado} tabIndex={-1}>{pregunta.pregunta}</h3>
                <div className="cp-opciones" role="group" aria-labelledby="cp-enunciado">
                  {pregunta.opciones.map((opcion, i) => (
                    <button
                      key={opcion} type="button" aria-pressed={elegida === i} disabled={bien && elegida !== i}
                      data-estado={elegida !== i ? undefined : bien ? "bien" : "mal"} onClick={() => responder(i)}
                    >
                      <span>{opcion}</span>{elegida === i && bien && <Check size={20} aria-hidden="true" />}
                    </button>
                  ))}
                </div>
                <div className="cp-respuesta" role="status">
                  {elegida !== null && <p><strong>{bien ? "Correcto." : "Todavía no."}</strong> {bien ? pregunta.explicacion : "Vuelve al video y prueba otra vez: aquí equivocarse es parte de la clase."}</p>}
                </div>
                {elegida !== null && (bien
                  ? <button type="button" className="cp-primario" onClick={avanzar}>{n === 0 ? "Siguiente pregunta" : "Terminar la clase"}</button>
                  : <button type="button" className="cp-suave" onClick={verFragmento}>{conVideo ? "Repetir el video" : "Ver el video"}</button>)}
              </>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
