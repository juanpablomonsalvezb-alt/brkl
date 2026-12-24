import {
  Bot, ClipboardCheck, DoorOpen, Gift, LayoutDashboard, Lightbulb,
  LineChart, Route, ShieldCheck, UserRound, Users,
} from "lucide-react";
import { ESCOLAR_NUMEROS, PRECIOS, matriculaGratisVigente } from "@shared/precios";
import { PROMEDIO_APROBACION } from "@/components/paginas-confianza/datos-examenes";

// Cuota mensual repartida en 30 días, redondeada a la centena.
const POR_DIA = "$" + (Math.round(ESCOLAR_NUMEROS.mensual / 3000) * 100).toLocaleString("es-CL");

const CUOTAS = ["Mar", "Abr", "May", "Jun", "Jul", "Ago", "Sep"];

const SERVICIOS = [
  { Icono: LayoutDashboard, nombre: "Todo el material incluido", que: "Aula Vórtice · Sin comprar libros aparte", detalle: "Textos del Estudiante oficiales del MINEDUC integrados, guías, videos, podcasts e infografías en un solo lugar." },
  { Icono: DoorOpen, nombre: "No avanza con vacíos", que: "Sistema Umbral · Dominio mínimo 70 %", detalle: "Tu hijo demuestra que comprendió antes de pasar al siguiente bloque. Si necesita repasar, repite sin presión." },
  { Icono: UserRound, nombre: "Acompañamiento humano", que: "Tutor asignado", detalle: "Un tutor acompaña el proceso académico de tu hijo y orienta cuando aparece una dificultad real." },
  { Icono: Bot, nombre: "Apoyo al instante ante dudas", que: "Tutor IA pedagógico", detalle: "Destraba conceptos paso a paso cuando surge una duda, sin regalar respuestas." },
  { Icono: Lightbulb, nombre: "Adaptado a su ritmo cognitivo", que: "Inteligencia pedagógica Barkley", detalle: "Bloques cortos, modo Confort, lectura en audio y recursos visuales para distintas formas de aprender." },
  { Icono: Users, nombre: "Visibilidad real para apoderados", que: "Portal Familia", detalle: "Sabes exactamente qué estudió y con qué nivel de dominio, sin tener que perseguirlo ni adivinar." },
  { Icono: Route, nombre: "Plan semanal claro y flexible", que: "Ruta académica MINEDUC", detalle: "Secuencia ordenada por módulos y contenidos alineada al temario oficial de 1.º básico a 4.º medio." },
  { Icono: ClipboardCheck, nombre: "Práctica antes del examen", que: "Evaluaciones y ensayos", detalle: "Comprobaciones por contenido, actividades didácticas y pruebas integradoras de módulo." },
  { Icono: LineChart, nombre: "Seguimiento preventivo", que: "Monitoreo continuo", detalle: "Detectamos a tiempo si lleva días sin avanzar para retomar el ritmo antes de acumular atrasos." },
];

/* Bloque comercial: precio (área A) y servicios incluidos (área B).
   El calendario mar–oct muestra que se pagan siete cuotas y que octubre va incluido. */
const CSS = `
.bv { --azul:#0A192F; --arena:#E9F0F8; --naranja:#0369A1; --naranja-hover:#075985; --papel:#F5F8FC; --linea:#CFDCEB; --tinta:#324966;
  background: var(--papel); padding: clamp(72px,9vw,112px) 24px; scroll-margin-top: 8px; }
.bv *, .bv *::before { box-sizing: border-box; }
.bv-marco { max-width: 1180px; margin: 0 auto; display: grid; grid-template-columns: minmax(0,460px) minmax(0,1fr); gap: 24px; align-items: stretch; }
.bv-serif { font-family: 'Newsreader', Georgia, serif; font-weight: 600; letter-spacing: -0.02em; font-variant-numeric: tabular-nums lining-nums; }
:where(.bv) :where(p, h2, h3, h4, ul) { margin: 0; padding: 0; }
.bv .bv-octubre h3, .bv .bv-anual h3, .bv .bv-lista h4 { font-family: 'Instrument Sans', system-ui, sans-serif; }
.bv-precio { background: var(--azul); color: #fff; border-radius: 16px; padding: clamp(24px,3vw,36px); display: flex; flex-direction: column; }
.bv-precio h2 { font-size: clamp(27px,2.88vw,34.2px); line-height: 1.08; color: #fff; text-wrap: balance; }
.bv-sub { margin-top: 10px; font-size: 15px; line-height: 1.6; color: rgba(255,255,255,.78); }
.bv-rotulo { margin-top: 20px; font-size: 13.5px; color: rgba(255,255,255,.78); }
.bv-total { font-size: clamp(50.4px,5.4vw,68.4px); line-height: 1; margin-top: 4px; }
.bv-cuotas { margin-top: 14px; font-size: 18.9px; font-weight: 700; }
.bv-periodo { font-size: 14px; color: rgba(255,255,255,.78); margin-top: 2px; }
.bv-meses { list-style: none; display: grid; grid-template-columns: repeat(7,minmax(0,1fr)) minmax(0,1.55fr); gap: 4px; margin-top: 16px; }
.bv-meses li { border: 1px solid rgba(255,255,255,.28); border-radius: 8px; padding: 8px 0; line-height: 1.3; text-align: center; display: grid; gap: 2px; font-size: 12.5px; font-weight: 600; }
.bv-meses li span { font-size: 12px; font-weight: 400; color: rgba(255,255,255,.78); }
.bv-meses li.oct { background: var(--arena); border-color: var(--arena); color: var(--azul); }
.bv-meses li.oct span { color: var(--azul); font-weight: 700; }
.bv-octubre { margin-top: 12px; background: var(--arena); color: var(--azul); border-radius: 12px; padding: 16px 18px; display: flex; gap: 14px; align-items: flex-start; }
.bv-octubre svg { flex-shrink: 0; margin-top: 2px; color: var(--naranja); }
.bv-octubre h3 { font-size: 19.8px; font-weight: 800; letter-spacing: .01em; color: var(--azul); line-height: 1.2; }
.bv-octubre p { font-size: 14px; line-height: 1.5; margin-top: 4px; font-weight: 500; }
.bv-anual { margin-top: 18px; padding-top: 16px; border-top: 1px solid rgba(232,220,201,.28); }
.bv-anual h3 { font-size: 13.5px; font-weight: 400; color: rgba(232,220,201,.86); }
.bv-anual-monto { display: flex; flex-wrap: wrap; align-items: baseline; gap: 6px 12px; margin-top: 2px; }
.bv-anual-monto strong { font-size: 36px; font-weight: 500; }
.bv-anual-monto span { font-size: 13.5px; font-weight: 700; color: var(--arena); }
.bv-anual p { font-size: 14px; }
.bv-matricula { margin-top: 16px; border: 1.5px dashed rgba(232,220,201,.65); border-radius: 12px; padding: 12px 16px; }
.bv-matricula strong { display: block; font-size: 14.4px; color: var(--arena); letter-spacing: .02em; }
.bv-matricula span { display: block; margin-top: 4px; font-size: 13.5px; line-height: 1.5; color: rgba(255,255,255,.88); }
.bv-prueba { display: flex; align-items: center; gap: 14px; margin-top: 18px; padding-top: 16px; border-top: 1px solid rgba(232,220,201,.28); color: #fff; text-decoration: none; }
.bv-prueba strong { font-size: 40px; line-height: 1; color: var(--arena); white-space: nowrap; }
.bv-prueba span { font-size: 13.5px; line-height: 1.5; color: rgba(255,255,255,.88); }
.bv-prueba:focus-visible { outline: 3px solid var(--arena); outline-offset: 3px; }
.bv-cta { display: block; text-align: center; background: var(--naranja); color: #ffffff; font-weight: 800; font-size: 16px; text-decoration: none; border-radius: 999px; padding: 16px; box-shadow: 0 4px 14px rgba(0,0,0,.22); transition: background 140ms ease, transform 140ms ease; }
.bv-cta:hover { background: var(--naranja-hover); transform: translateY(-1px); }
.bv-cta-caja { margin-top: auto; padding-top: 18px; }
.bv-garantia { margin-top: 14px; padding: 12px 14px; border-radius: 12px; background: rgba(232,220,201,.1); border: 1px solid rgba(232,220,201,.24); display: flex; gap: 10px; align-items: flex-start; font-size: 13px; line-height: 1.5; color: rgba(255,255,255,.9); }
.bv-garantia svg { flex-shrink: 0; color: var(--arena); margin-top: 2px; }
.bv-garantia strong { color: #fff; }
.bv-cta:focus-visible { outline: 3px solid var(--arena); outline-offset: 3px; }
.bv-tablero { background: #FFFFFF; border: 1px solid var(--linea); border-radius: 16px; box-shadow: 0 1px 2px rgba(10,25,47,.04), 0 8px 24px rgba(10,25,47,.06); overflow: hidden; display: flex; flex-direction: column; }
.bv-tablero > h3 { font-size: clamp(21.6px,2.16vw,27px); color: var(--azul); padding: 28px 26px 22px; border-bottom: 1px solid var(--linea); line-height: 1.15; }
.bv-lista { list-style: none; flex: 1; display: grid; grid-template-columns: repeat(3,minmax(0,1fr)); grid-auto-rows: 1fr; }
.bv-lista li { display: flex; flex-direction: column; padding: 30px 22px 24px; border-right: 1px solid var(--linea); border-bottom: 1px solid var(--linea); margin: 0 -1px -1px 0; }
.bv-icono { align-self: flex-start; display: inline-flex; width: 46px; height: 46px; border-radius: 12px; background: var(--arena); color: var(--azul); align-items: center; justify-content: center; }
.bv-lista h4 { margin: 14px 0 2px; font-size: 18px; font-weight: 700; color: var(--azul); line-height: 1.2; }
.bv-que { font-size: 13.5px; font-weight: 700; color: #0369A1; line-height: 1.4; }
.bv-detalle { margin-top: 10px; font-size: 14.5px; line-height: 1.6; color: var(--tinta); }
@media (max-width: 1099px) {
  .bv-marco { grid-template-columns: minmax(0,1fr); max-width: 760px; }
  .bv-lista { grid-template-columns: repeat(2,minmax(0,1fr)); }
}
@media (max-width: 600px) {
  .bv { padding: 56px 16px; }
  .bv-precio { padding: 24px 18px; }
  .bv-meses { grid-template-columns: repeat(4,minmax(0,1fr)); }
  .bv-lista { grid-template-columns: minmax(0,1fr); grid-auto-rows: auto; }
  .bv-lista li { display: grid; grid-template-columns: 46px minmax(0,1fr); column-gap: 14px; padding: 20px 18px; }
  .bv-lista li > .bv-icono { grid-row: span 3; align-self: start; }
  .bv-lista h4 { margin-top: 0; }
}
`;

export default function BloqueValor() {
  return (
    <section id="precio" className="bv" aria-labelledby="bv-titulo">
      <style>{CSS}</style>
      <div className="bv-marco">
        <div className="bv-precio">
          <h2 id="bv-titulo" className="bv-serif">Programa Académico Integral Barkley</h2>
          <p className="bv-sub">Aprendizaje asincrónico, inteligencia pedagógica y acompañamiento humano.</p>

          <p className="bv-rotulo">Precio regular · arancel anual</p>
          <p className="bv-total bv-serif" data-testid="precio-anual-lista">{PRECIOS.escolarAnualLista}</p>
          <p className="bv-cuotas">7 cuotas de {PRECIOS.escolar}</p>
          <p className="bv-periodo">Periodo de pago: marzo a septiembre · cerca de {POR_DIA} al día en cada mes de pago</p>

          <ul className="bv-meses" aria-label="Siete cuotas de marzo a septiembre; octubre incluido sin cobro">
            {CUOTAS.map((mes, i) => (
              <li key={mes}>{mes}<span>{i + 1}ª</span></li>
            ))}
            <li className="oct">Oct<span>Gratis</span></li>
          </ul>

          <div className="bv-octubre">
            <Gift size={28} aria-hidden />
            <div>
              <h3>OCTUBRE GRATIS</h3>
              <p>Tu programa académico continúa durante octubre. No pagas una cuota adicional.</p>
            </div>
          </div>

          <div className="bv-anual">
            <h3>Pago anual anticipado · pago único</h3>
            <div className="bv-anual-monto">
              <strong className="bv-serif">{PRECIOS.escolarAnual}</strong>
              <span>{PRECIOS.descuentoAnual} de descuento</span>
            </div>
            <p>Ahorras {PRECIOS.escolarAhorroAnual} pagando el año completo.</p>
          </div>

          <p className="bv-matricula">
            {matriculaGratisVigente() ? (
              <>
                <strong>MATRÍCULA GRATIS</strong>
                <span>Gratis si te inscribes hasta el 31 de diciembre. Desde el 1 de enero cuesta {PRECIOS.matricula}.</span>
              </>
            ) : (
              <strong>Matrícula {PRECIOS.matricula}</strong>
            )}
          </p>

          <a className="bv-prueba" href="/examenes-libres-y-resultados">
            <strong className="bv-serif">{PROMEDIO_APROBACION} %</strong>
            <span>de los inscritos aprobó sus Exámenes Libres (promedio 2023 a 2025). Ver cifras por año.</span>
          </a>

          <div className="bv-cta-caja">
            <a className="bv-cta" href="#inscripcion">
              {matriculaGratisVigente() ? "Asegurar matrícula $0 →" : "Reservar cupo 2027 →"}
            </a>
            <div className="bv-garantia">
              <ShieldCheck size={18} aria-hidden />
              <span>
                <strong>Sin amarres (derecho a retracto):</strong> si tu hijo no se adapta, pagas solo los días utilizados en el mes. Incluye los textos MINEDUC sin compras aparte.
              </span>
            </div>
          </div>
        </div>

        <div className="bv-tablero">
          <h3 className="bv-serif">Qué incluye el programa</h3>
          <ul className="bv-lista">
            {SERVICIOS.map(({ Icono, nombre, que, detalle }) => (
              <li key={nombre}>
                <span className="bv-icono"><Icono size={24} strokeWidth={1.8} aria-hidden /></span>
                <h4>{nombre}</h4>
                <p className="bv-que">{que}</p>
                <p className="bv-detalle">{detalle}</p>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
