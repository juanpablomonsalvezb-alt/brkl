import { useEffect, useRef, useState } from "react";
import { motion, useMotionValueEvent, useReducedMotion, useScroll, useTransform, type MotionValue } from "framer-motion";
import { ArrowRight, X } from "lucide-react";
import type { AccionPortada } from "./BarkleyPortada";
import "./recorrido-plataforma.css";

/** Punto tocable: posición en % sobre la imagen de computador (x, y) y de celular (mx, my). */
type Punto = { x: number; y: number; mx: number; my: number; texto: string };
type Parada = { id: string; nombre: string; titulo: string; texto: string; enlace: string; accion: string; alt?: string; puntos: Punto[] };

const PARADAS: Parada[] = [
  {
    id: "vortice", nombre: "Vórtice", titulo: "Abre su aula y sabe qué sigue.",
    texto: "El libro oficial del MINEDUC, las guías, los videos y los podcasts están en un solo lugar. No hay que buscar ni comprar nada aparte.",
    enlace: "/vortice/demo", accion: "Entrar al aula de muestra", alt: "Inicio de Vórtice con el siguiente paso en Ciencias Naturales",
    puntos: [
      { x: 40, y: 46, mx: 91, my: 61, texto: "Retoma justo donde quedó, con un solo toque." },
      { x: 48, y: 81, mx: 46, my: 79, texto: "Cada asignatura muestra cuánto ha avanzado." },
    ],
  },
  {
    id: "umbral", nombre: "Umbral", titulo: "Avanza cuando comprende.",
    texto: "El siguiente módulo se abre al lograr 70 % o más en la prueba final. Si necesita otro intento, vuelve al contenido y practica.",
    enlace: "/como-funciona-umbral/", accion: "Ver cómo funciona Umbral", alt: "Módulos de un curso: el primero abierto y los siguientes con candado",
    puntos: [
      { x: 30, y: 48, mx: 73, my: 13, texto: "El módulo abierto: aquí estudia ahora." },
      { x: 82, y: 60, mx: 61, my: 32, texto: "Con candado hasta aprobar el módulo anterior." },
    ],
  },
  {
    id: "brujula", nombre: "Brújula", titulo: "Si cambian los planes, la semana se ajusta.",
    texto: "Ve qué completó y qué le falta en cada asignatura, y reordena su estudio cuando hay un viaje, un torneo o un mal día.",
    enlace: "/demo-brujula/", accion: "Probar Brújula", alt: "Ejemplo de programa en Brújula con unidades completadas y pendientes",
    puntos: [
      { x: 50, y: 47, mx: 67, my: 43, texto: "Lo que ya completó queda marcado." },
      { x: 42, y: 81, mx: 49, my: 74, texto: "Lo pendiente queda a la vista, sin sorpresas." },
    ],
  },
  {
    id: "together", nombre: "Together", titulo: "Estudia en silencio, pero no solo.",
    texto: "Entra a una sala compartida donde cada estudiante trabaja en lo suyo. Sin cámara y sin chat.",
    enlace: "/together", accion: "Conocer la sala de estudio", alt: "Entrada a la sala de estudio en silencio de Together",
    puntos: [
      { x: 71, y: 65, mx: 92, my: 68, texto: "Escribe qué quiere lograr en este bloque." },
      { x: 71, y: 75, mx: 92, my: 81, texto: "Y entra a la sala para concentrarse." },
    ],
  },
  {
    id: "familia", nombre: "Portal Familia", titulo: "Tú ves su avance, sin perseguirlo.",
    texto: "Sabes qué estudió, cómo le fue y si conviene apoyarlo esta semana, con el acompañamiento de su tutor.",
    enlace: "/familias", accion: "Ver qué recibe tu familia", puntos: [],
  },
];
const N = PARADAS.length;
const MATERIAS = [["Ciencias Naturales", 92], ["Matemática", 84], ["Historia y Geografía", 88], ["Lengua y Literatura", 78]] as const;

/** Cada parada queda quieta y solo se mueve en el último tercio de su tramo. */
function posicion(p: number) {
  const v = Math.min(Math.max(p, 0), 0.9999) * N;
  const i = Math.min(Math.floor(v), N - 1);
  const f = i === N - 1 ? 0 : Math.min(Math.max((v - i - 0.62) / 0.38, 0), 1);
  return i + f * f * (3 - 2 * f);
}

function Lamina({ parada, i, pos, quieto, activa }: { parada: Parada; i: number; pos: MotionValue<number>; quieto: boolean; activa: boolean }) {
  const [punto, setPunto] = useState<number | null>(null);
  useEffect(() => { if (!activa) setPunto(null); }, [activa]);
  const y = useTransform(pos, (p) => { const d = p - i; return d < 0 ? `${Math.min(-d, 1) * 240}%` : `${-Math.min(d, 2) * 3.2}%`; });
  const scale = useTransform(pos, (p) => { const d = p - i; return d < 0 ? 1 : 1 - Math.min(d, 3) * 0.055; });
  const rotateX = useTransform(pos, (p) => { const d = p - i; return d < 0 ? Math.max(d, -1) * 24 : 0; });
  const velo = useTransform(pos, (p) => Math.min(Math.max(p - i, 0) * 0.45, 0.8));
  const abierto = punto === null ? null : parada.puntos[punto];

  return (
    <motion.div
      className="rpl-lamina"
      style={quieto ? { opacity: activa ? 1 : 0 } : { y, scale, rotateX }}
      inert={!activa}
    >
      {parada.alt ? (
        <div className="rpl-zoom" data-abierto={abierto ? "" : undefined} style={abierto ? { "--x": `${abierto.x}%`, "--y": `${abierto.y}%`, "--mx": `${abierto.mx}%`, "--my": `${abierto.my}%` } as React.CSSProperties : undefined}>
          <picture>
            <source media="(max-width: 860px)" srcSet={`/images/recorrido/${parada.id}-m.webp?v=2`} />
            <img src={`/images/recorrido/${parada.id}.webp?v=2`} alt={parada.alt} loading="lazy" decoding="async" />
          </picture>
          {!abierto && parada.puntos.map((q, k) => (
            <button
              key={q.texto} type="button" className="rpl-punto" aria-label={`Acercar: ${q.texto}`}
              style={{ "--x": `${q.x}%`, "--y": `${q.y}%`, "--mx": `${q.mx}%`, "--my": `${q.my}%` } as React.CSSProperties}
              onClick={() => setPunto(k)}
            />
          ))}
        </div>
      ) : (
        <div className="rpl-familia">
          <p className="rpl-ejemplo">Resumen semanal · Ejemplo</p>
          <div className="rpl-kpis">
            <p><span>Constancia</span><strong>4 de 5 días</strong></p>
            <p><span>Dominio promedio</span><strong>85,5 %</strong></p>
          </div>
          {MATERIAS.map(([m, v]) => (
            <div key={m} className="rpl-materia">
              <p><strong>{m}</strong><span>{v} %</span></p>
              <div aria-hidden="true"><i style={{ width: activa ? `${v}%` : 0 }} /></div>
            </div>
          ))}
        </div>
      )}
      {abierto && (
        <button type="button" className="rpl-nota" onClick={() => setPunto(null)} aria-label={`${abierto.texto} Cerrar acercamiento`}>
          <span>{abierto.texto}</span><X size={18} aria-hidden="true" />
        </button>
      )}
      <motion.span className="rpl-velo" aria-hidden="true" style={{ opacity: quieto ? 0 : velo }} />
    </motion.div>
  );
}

export function RecorridoPlataforma({ medir }: { medir: (evento: AccionPortada) => void }) {
  const pista = useRef<HTMLDivElement>(null);
  const menu = useRef<HTMLElement>(null);
  const quieto = !!useReducedMotion();
  const [activa, setActiva] = useState(0);
  const { scrollYProgress } = useScroll({ target: pista, offset: ["start start", "end end"] });
  const pos = useTransform(scrollYProgress, posicion);
  useMotionValueEvent(pos, "change", (p) => setActiva(Math.min(Math.round(p), N - 1)));

  // El menú acompaña a la parada activa cuando no cabe completo (celular).
  useEffect(() => {
    const m = menu.current, b = m?.children[activa] as HTMLElement | undefined;
    if (m && b) m.scrollTo({ left: b.offsetLeft - (m.clientWidth - b.offsetWidth) / 2, behavior: quieto ? "auto" : "smooth" });
  }, [activa, quieto]);

  const irA = (i: number) => {
    const el = pista.current;
    if (!el) return;
    const largo = el.offsetHeight - window.innerHeight;
    window.scrollTo({ top: el.getBoundingClientRect().top + window.scrollY + (largo * (i + 0.3)) / N, behavior: quieto ? "auto" : "smooth" });
  };

  return (
    <section className="rpl-sec" aria-labelledby="rpl-titulo">
      <div className="bi-wrap rpl-cabeza">
        <p className="bi-label">En el aula · Plataforma real</p>
        <h2 id="rpl-titulo">Mira el colegio por dentro.</h2>
      </div>
      <div ref={pista} className="rpl-pista" style={{ "--n": N } as React.CSSProperties}>
        <div className="rpl-fijo">
          <div className="bi-wrap rpl-escena">
            <nav ref={menu} className="rpl-nav" aria-label="Partes del colegio">
              {PARADAS.map((p, i) => (
                <button key={p.id} type="button" aria-current={i === activa ? "step" : undefined} onClick={() => irA(i)}>{p.nombre}</button>
              ))}
            </nav>
            <div className="rpl-textos">
              {PARADAS.map((p, i) => (
                <div key={p.id} className="rpl-texto" data-estado={i === activa ? "activa" : i < activa ? "antes" : "despues"} inert={i !== activa}>
                  <p className="rpl-nombre">{p.nombre}</p>
                  <h3>{p.titulo}</h3>
                  <p>{p.texto}</p>
                  <a href={p.enlace} onClick={() => p.id === "vortice" && medir("explora_clase")}>{p.accion} <ArrowRight size={18} aria-hidden="true" /></a>
                </div>
              ))}
            </div>
            <div className="rpl-mazo">
              {PARADAS.map((p, i) => <Lamina key={p.id} parada={p} i={i} pos={pos} quieto={quieto} activa={i === activa} />)}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
