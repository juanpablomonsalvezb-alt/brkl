import { useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import {
  ArrowRight, BookOpen, CheckCircle2, FileText, Headphones,
  Image as ImageIcon, PlayCircle, ShieldCheck, Sparkles, UserCheck,
} from "lucide-react";
import type { AccionPortada } from "./BarkleyPortada";
import "./plataforma-portada.css";

type Vista = "vortice" | "familia";

const RECURSOS = [
  { Icono: BookOpen, label: "Libro MINEDUC", activo: true },
  { Icono: FileText, label: "Guía", activo: false },
  { Icono: PlayCircle, label: "Videos", activo: false },
  { Icono: Headphones, label: "Podcast", activo: false },
  { Icono: ImageIcon, label: "Infografías", activo: false },
];

const MATERIAS_FAMILIA = [
  { nombre: "Ciencias Naturales", avance: 92, estado: "Módulo 1 aprobado" },
  { nombre: "Matemática", avance: 84, estado: "Módulo 2 en curso" },
  { nombre: "Historia y Geografía", avance: 88, estado: "Módulo 1 aprobado" },
  { nombre: "Lengua y Literatura", avance: 78, estado: "En práctica guiada" },
];

export function PlataformaPortada({ medir }: { medir: (evento: AccionPortada) => void }) {
  const [vista, setVista] = useState<Vista>("vortice");
  const reducir = useReducedMotion();

  return (
    <section className="pp-sec" aria-labelledby="pp-titulo">
      <div className="bi-wrap">
        <div className="pp-cabeza">
          <p className="bi-label">En el aula · Plataforma real</p>
          <h2 id="pp-titulo">Mira el colegio por dentro.</h2>
          <p className="pp-lead">
            Tu hijo estudia en <strong>Vórtice</strong> con el libro oficial del MINEDUC, guías, videos y podcasts en un solo lugar. Tú sigues su avance real en <strong>Portal Familia</strong>, sin perseguirlo.
          </p>

          <div className="pp-switch" role="tablist" aria-label="Vista de plataforma">
            <button
              type="button"
              role="tab"
              aria-selected={vista === "vortice"}
              onClick={() => setVista("vortice")}
            >
              Vista Estudiante · Vórtice
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={vista === "familia"}
              onClick={() => setVista("familia")}
            >
              Vista Apoderado · Portal Familia
            </button>
          </div>
        </div>

        <motion.div
          className="pp-ventana"
          initial={reducir ? false : { opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.65, ease: [0.23, 1, 0.32, 1] }}
        >
          <div className="pp-barra">
            <span className="pp-puntos" aria-hidden="true"><i /><i /><i /></span>
            <span className="pp-url">
              {vista === "vortice" ? "barkleyinstituto.cl / vortice / ciencias-8-basico" : "barkleyinstituto.cl / portal-familia / resumen-semanal"}
            </span>
            <span className="pp-badge">
              {vista === "vortice" ? "Umbral 70 % activo" : "Modo observador"}
            </span>
          </div>

          {vista === "vortice" ? (
            <div className="pp-cuerpo pp-vortice" role="tabpanel">
              <aside className="pp-sidebar" aria-label="Ruta del módulo">
                <p className="pp-kicker">8.º Básico · Ciencias Naturales</p>
                <h3>Módulo 1: La célula</h3>
                <ul className="pp-modulos">
                  <li data-estado="hecho">
                    <CheckCircle2 size={16} aria-hidden="true" />
                    <span><strong>Contenido 1</strong><small>Teoría celular · 92 % dominio</small></span>
                  </li>
                  <li data-estado="actual">
                    <Sparkles size={16} aria-hidden="true" />
                    <span><strong>Contenido 2</strong><small>Organelos y especialización</small></span>
                  </li>
                  <li data-estado="pendiente">
                    <ShieldCheck size={16} aria-hidden="true" />
                    <span><strong>Prueba final Módulo 1</strong><small>Se desbloquea al completar</small></span>
                  </li>
                </ul>
              </aside>

              <div className="pp-stage">
                <div className="pp-recursos" aria-label="Recursos disponibles por contenido">
                  {RECURSOS.map(({ Icono, label, activo }) => (
                    <span key={label} className={activo ? "pp-rec activo" : "pp-rec"}>
                      <Icono size={14} aria-hidden="true" />
                      {label}
                    </span>
                  ))}
                </div>

                <div className="pp-leccion">
                  <div>
                    <p className="pp-kicker">Contenido 2 · En curso</p>
                    <h4>¿Cómo trabajan juntos los sistemas del cuerpo humano?</h4>
                    <p>
                      Explora las páginas oficiales del Texto del Estudiante MINEDUC junto a la guía de estudio, dos videos breves, un podcast de repaso y tres infografías descargables.
                    </p>
                  </div>
                  <div className="pp-progreso">
                    <div>
                      <span>Dominio del módulo</span>
                      <strong>86 %</strong>
                    </div>
                    <div className="pp-track" aria-hidden="true"><span style={{ width: "86%" }} /></div>
                    <small>Sin horarios fijos · Repite cuantas veces necesite</small>
                  </div>
                </div>
              </div>
            </div>
          ) : (
            <div className="pp-cuerpo pp-familia" role="tabpanel">
              <div className="pp-fam-top">
                <div className="pp-kpi">
                  <span>Constancia semanal</span>
                  <strong>4 de 5 días</strong>
                  <small>Ritmo acorde a su meta de octubre</small>
                </div>
                <div className="pp-kpi">
                  <span>Promedio de dominio</span>
                  <strong>85,5 %</strong>
                  <small>Sobre el umbral mínimo de 70 %</small>
                </div>
                <div className="pp-kpi">
                  <span>Acompañamiento</span>
                  <strong><UserCheck size={18} aria-hidden="true" /> Tutor asignado</strong>
                  <small>Sin alertas de atraso esta semana</small>
                </div>
              </div>

              <div className="pp-fam-grid">
                {MATERIAS_FAMILIA.map((m) => (
                  <div key={m.nombre} className="pp-materia">
                    <div className="pp-materia-head">
                      <strong>{m.nombre}</strong>
                      <span>{m.avance} %</span>
                    </div>
                    <div className="pp-track" aria-hidden="true"><span style={{ width: `${m.avance}%` }} /></div>
                    <small>{m.estado}</small>
                  </div>
                ))}
              </div>
            </div>
          )}
        </motion.div>

        <div className="pp-pie">
          <a className="bi-cta" href="/vortice/demo" onClick={() => medir("explora_clase")}>
            Explorar la demo de Vórtice <ArrowRight />
          </a>
          <span>Acceso abierto sin registro ni tarjeta</span>
        </div>
      </div>
    </section>
  );
}
