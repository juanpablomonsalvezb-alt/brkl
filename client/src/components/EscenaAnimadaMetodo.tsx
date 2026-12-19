import { useEffect, useRef, useState } from "react";
import {
  BookOpen,
  CheckCircle2,
  Compass,
  FileText,
  Headphones,
  Image as ImageIcon,
  Lock,
  PlayCircle,
  Sparkles,
  Unlock,
  Users,
} from "lucide-react";
import { AnimatedBeam } from "@/components/magicui/animated-beam";
import { AnimatedCircularProgressBar } from "@/components/magicui/animated-circular-progress-bar";
import { AnimatedList } from "@/components/magicui/animated-list";
import { BorderBeam } from "@/components/magicui/border-beam";
import { OrbitingCircles } from "@/components/magicui/orbiting-circles";
import { Ripple } from "@/components/magicui/ripple";

export type PilarMetodoId = "asincrono" | "brujula" | "together" | "vortice" | "umbral";

const SUBTITULOS: Record<PilarMetodoId, string> = {
  asincrono: "Tu horario, sin clases en vivo",
  brujula: "Conexión clara de toda tu semana",
  together: "Foco compartido en silencio",
  vortice: "Todos los recursos orbitando un solo centro",
  umbral: "70 % de dominio abre el siguiente paso",
};

/* ─── 01 · ASINCRÓNICO: Magic UI AnimatedList + BorderBeam ─── */
const MOMENTOS = [
  { hora: "09:00", titulo: "Ciencias · La célula", meta: "25 min · En casa" },
  { hora: "11:30", titulo: "Entrenamiento / Pausa", meta: "Sin inasistencias" },
  { hora: "16:00", titulo: "Matemática · Bloque 2", meta: "30 min · A tu ritmo" },
  { hora: "18:15", titulo: "Podcast de repaso", meta: "5 min · Sin pantalla" },
];

function EscenaAsincrono() {
  return (
    <div className="bkm-wrap bkm-list-wrap">
      <div className="bkm-list-shell">
        <AnimatedList delay={1700} className="gap-2.5">
          {MOMENTOS.map((m) => (
            <div key={m.hora} className="bkm-list-item">
              <span className="bkm-list-time">{m.hora}</span>
              <div className="bkm-list-text">
                <strong>{m.titulo}</strong>
                <small>{m.meta}</small>
              </div>
              <CheckCircle2 size={16} color="#38BDF8" style={{ flexShrink: 0 }} />
            </div>
          ))}
        </AnimatedList>
      </div>
      <BorderBeam size={110} duration={7} colorFrom="#38BDF8" colorTo="#0284C7" borderWidth={1.5} />
    </div>
  );
}

/* ─── 02 · BRÚJULA™: Magic UI AnimatedBeam ─── */
function EscenaBrujula() {
  const contRef = useRef<HTMLDivElement>(null);
  const centroRef = useRef<HTMLDivElement>(null);
  const lunRef = useRef<HTMLDivElement>(null);
  const marRef = useRef<HTMLDivElement>(null);
  const mieRef = useRef<HTMLDivElement>(null);
  const jueRef = useRef<HTMLDivElement>(null);
  const vieRef = useRef<HTMLDivElement>(null);

  return (
    <div ref={contRef} className="bkm-wrap bkm-beam-wrap">
      <div className="bkm-beam-col">
        <div ref={lunRef} className="bkm-node">Lun</div>
        <div ref={marRef} className="bkm-node">Mar</div>
        <div ref={mieRef} className="bkm-node">Mié</div>
      </div>

      <div ref={centroRef} className="bkm-node-center" aria-label="Brújula">
        <Compass size={26} color="#38BDF8" />
      </div>

      <div className="bkm-beam-col">
        <div ref={jueRef} className="bkm-node">Jue</div>
        <div ref={vieRef} className="bkm-node bkm-node-ok">Vie ✓</div>
      </div>

      <AnimatedBeam containerRef={contRef} fromRef={lunRef} toRef={centroRef} curvature={-35} duration={3.2} gradientStartColor="#38BDF8" gradientStopColor="#0284C7" pathColor="rgba(186,230,253,0.22)" />
      <AnimatedBeam containerRef={contRef} fromRef={marRef} toRef={centroRef} curvature={0} duration={3.6} delay={0.4} gradientStartColor="#38BDF8" gradientStopColor="#0284C7" pathColor="rgba(186,230,253,0.22)" />
      <AnimatedBeam containerRef={contRef} fromRef={mieRef} toRef={centroRef} curvature={35} duration={3.4} delay={0.8} gradientStartColor="#38BDF8" gradientStopColor="#0284C7" pathColor="rgba(186,230,253,0.22)" />
      <AnimatedBeam containerRef={contRef} fromRef={centroRef} toRef={jueRef} curvature={-28} duration={3.2} delay={0.6} gradientStartColor="#38BDF8" gradientStopColor="#0284C7" pathColor="rgba(186,230,253,0.22)" />
      <AnimatedBeam containerRef={contRef} fromRef={centroRef} toRef={vieRef} curvature={28} duration={3.5} delay={1.0} gradientStartColor="#38BDF8" gradientStopColor="#0284C7" pathColor="rgba(186,230,253,0.22)" />
    </div>
  );
}

/* ─── 03 · TOGETHER™: Magic UI Ripple ─── */
function EscenaTogether() {
  return (
    <div className="bkm-wrap bkm-ripple-wrap">
      <Ripple mainCircleSize={92} mainCircleOpacity={0.34} numCircles={5} />
      <div className="bkm-ripple-core">
        <Users size={24} color="#38BDF8" />
        <strong>En compañía</strong>
        <small>Sin cámara · Sin chat</small>
      </div>
    </div>
  );
}

/* ─── 04 · VÓRTICE™: Magic UI OrbitingCircles ─── */
function EscenaVortice() {
  return (
    <div className="bkm-wrap bkm-orbit-wrap">
      <div className="bkm-orbit-core">
        <Sparkles size={20} color="#FFFFFF" />
      </div>

      <OrbitingCircles radius={56} duration={16} iconSize={34}>
        <span className="bkm-orb-icon" title="Libro MINEDUC"><BookOpen size={15} /></span>
        <span className="bkm-orb-icon" title="Guía"><FileText size={15} /></span>
        <span className="bkm-orb-icon" title="Videos"><PlayCircle size={15} /></span>
      </OrbitingCircles>

      <OrbitingCircles radius={104} duration={24} reverse iconSize={36}>
        <span className="bkm-orb-icon" title="Podcast"><Headphones size={16} /></span>
        <span className="bkm-orb-icon" title="Infografías"><ImageIcon size={16} /></span>
        <span className="bkm-orb-icon" title="Práctica"><CheckCircle2 size={16} /></span>
        <span className="bkm-orb-icon" title="Libro"><BookOpen size={16} /></span>
      </OrbitingCircles>
    </div>
  );
}

/* ─── 05 · UMBRAL™: Magic UI AnimatedCircularProgressBar + BorderBeam ─── */
function EscenaUmbral() {
  const valores = [58, 70, 88];
  const [idx, setIdx] = useState(0);

  useEffect(() => {
    const t = window.setInterval(() => setIdx((i) => (i + 1) % valores.length), 2200);
    return () => window.clearInterval(t);
  }, []);

  const valor = valores[idx];
  const abierto = valor >= 70;

  return (
    <div className="bkm-wrap bkm-umbral-wrap">
      <AnimatedCircularProgressBar
        max={100}
        min={0}
        value={valor}
        gaugePrimaryColor={abierto ? "#38BDF8" : "#0284C7"}
        gaugeSecondaryColor="rgba(186,230,253,0.16)"
        className="size-36 text-3xl text-white"
      />
      <div className={`bkm-umbral-pill${abierto ? " unlocked" : ""}`}>
        {abierto ? <Unlock size={14} color="#38BDF8" /> : <Lock size={14} color="#94A3B8" />}
        <span>{abierto ? "Módulo siguiente abierto" : "Umbral mínimo: 70 %"}</span>
        {abierto && <BorderBeam size={60} duration={4} colorFrom="#38BDF8" colorTo="#0284C7" borderWidth={1.5} />}
      </div>
    </div>
  );
}

export function EscenaAnimadaMetodo({ id, activo }: { id: PilarMetodoId; activo: boolean }) {
  return (
    <div className="bka-canvas" data-activo={activo ? "true" : undefined}>
      <div className="bka-aurora-1" aria-hidden="true" />
      <div className="bka-aurora-2" aria-hidden="true" />

      <div className="bka-body">
        {id === "asincrono" && <EscenaAsincrono />}
        {id === "brujula" && <EscenaBrujula />}
        {id === "together" && <EscenaTogether />}
        {id === "vortice" && <EscenaVortice />}
        {id === "umbral" && <EscenaUmbral />}
      </div>

      <div className="bka-footer">
        <span className="bka-fase-label">{SUBTITULOS[id]}</span>
      </div>
    </div>
  );
}
