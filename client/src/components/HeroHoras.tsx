import { useEffect, useRef, useState } from "react";
import { PRECIOS, matriculaGratisVigente } from "../../../shared/precios";
import { PROMEDIO_APROBACION } from "./paginas-confianza/datos-examenes";
import { luces, momento, reloj } from "@/lib/horasDelDia";
import "./hero-horas.css";

const DIA = 1440;
const PASO = 10;

export function HeroHoras() {
  const [min, fijar] = useState(990);
  const [completa, completar] = useState(false);
  const tocado = useRef(false);

  // Al abrir, el día avanza una sola vez hasta la hora real de quien mira.
  useEffect(() => {
    const ahora = new Date();
    const meta = Math.floor((ahora.getHours() * 60 + ahora.getMinutes()) / PASO) * PASO;
    // Las fotos de tarde y noche se piden cuando la página ya cargó, para no competir con la principal.
    const pedir = () => completar(true);
    if (document.readyState === "complete") pedir(); else window.addEventListener("load", pedir, { once: true });
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) { fijar(meta); return () => window.removeEventListener("load", pedir); }
    let id = 0, inicio = 0;
    const desde = 990;
    const cuadro = (t: number) => {
      if (tocado.current) return;
      inicio ||= t;
      const p = Math.min(1, (t - inicio) / 1800);
      fijar(Math.round((desde + (meta - desde) * (1 - (1 - p) ** 3)) / PASO) * PASO);
      if (p < 1) id = requestAnimationFrame(cuadro);
    };
    const espera = setTimeout(() => { id = requestAnimationFrame(cuadro); }, 700);
    return () => { window.removeEventListener("load", pedir); clearTimeout(espera); cancelAnimationFrame(id); };
  }, []);

  const { tarde, noche } = luces(min);
  const gratis = matriculaGratisVigente();
  const hora = reloj(min);

  return (
    <section className="hh" aria-label="Conoce Barkley">
      <div className="hh-foto" aria-hidden="true">
        <img src="/images/barkley-estudio.webp?v=2" fetchPriority="high" alt="" width={1920} height={1080} />
        {completa && <>
          <img src="/images/barkley-estudio-tarde.webp" alt="" style={{ opacity: tarde }} />
          <img src="/images/barkley-estudio-noche.webp" alt="" style={{ opacity: noche }} />
        </>}
      </div>

      <div className="bi-wrap hh-cuerpo">
        <h1>
          {hora.startsWith("01") ? "Es la" : "Son las"} <span className="hh-hora">{hora}</span>.<br />La clase lo espera.
        </h1>
        <p className="hh-bajada">
          Colegio online 100 % asincrónico en Chile, de 1.º básico a 4.º medio. Sin clases en vivo: tu hijo estudia a su hora, avanza cuando comprende y un tutor corrige su trabajo.
        </p>
        <div className="hh-acciones">
          <a className="hh-postular" href="#inscripcion">Postular a Admisión 2027</a>
          <a className="hh-demo" href="/vortice/demo">Probar la demo gratis</a>
        </div>
      </div>

      <div className="bi-wrap hh-dia">
        <p className="hh-momento"><label htmlFor="hh-rango">Mueve la hora.</label> <span>{momento(min)}</span></p>
        <input
          id="hh-rango" type="range" min={0} max={DIA - PASO} step={PASO} value={min}
          aria-valuetext={`${hora}. ${momento(min)}`}
          onChange={e => { tocado.current = true; fijar(Number(e.target.value)); }}
        />
        <div className="hh-marcas" aria-hidden="true"><span>00</span><span>06</span><span>12</span><span>18</span><span>24</span></div>
        <ul className="hh-datos">
          <li>{gratis ? <><b>Matrícula $0</b> hasta el 31 de diciembre</> : <><b>Sin pago hoy.</b> Te responde un asesor</>}</li>
          <li><a href="#precio"><b>{PRECIOS.escolar}</b> al mes, de marzo a septiembre</a></li>
          <li><a href="/examenes-libres-y-resultados"><b>{PROMEDIO_APROBACION} %</b> aprobó sus Exámenes Libres, 2023 a 2025</a></li>
        </ul>
      </div>
    </section>
  );
}
