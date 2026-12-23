import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { ArrowRight, ArrowUpRight, ArrowLeft, Menu, X, ChevronDown, CheckCircle2 } from "lucide-react";
import { matriculaGratisVigente } from "../../../shared/precios";
import type { AccionPortada } from "./BarkleyPortada";
import "./instituto.css";
import BloqueValor from "./BloqueValor";
import { RutaPaesPortada } from "./RutaPaesPortada";
import { MetodoPortada } from "./MetodoPortada";
import { PlataformaPortada } from "./PlataformaPortada";
import { PerfilesFamiliares } from "./PerfilesFamiliares";
import { SimuladorPlanBarkley } from "./SimuladorPlanBarkley";
import { DiagnosticoRapido } from "./DiagnosticoRapido";
import { TransicionModulo } from "./TransicionModulo";
import { AdornoNavidad } from "./AdornoNavidad";

const secciones = [
  ["/colegio", "El colegio", "Cómo se estudia en Barkley", "Barkley es un colegio 100 % asincrónico. No hay clases en vivo. Cada estudiante organiza su horario, revisa las lecciones y practica con el apoyo de un tutor."],
  ["/formacion", "Formación académica", "De primero básico a cuarto medio", "Consulta las asignaturas y la malla de cada curso. Barkley prepara para rendir exámenes libres ante el MINEDUC."],
  ["/familias", "Familias", "Acompañar desde casa", "Qué apoyo necesita un estudiante, cómo seguir su progreso y dónde pedir orientación."],
  ["/admision", "Admisión 2027", "Admisión y aranceles", "Revisa el valor anual, las opciones de pago y los pasos para solicitar un cupo."],
];
const destinos: Record<string, string> = {
  precio:"admision", inscripcion:"admision", consultas:"familias", faq:"familias",
  calendario:"formacion", "mallas-2027":"formacion", metodo:"formacion",
  "metodo-barkley":"colegio", plataforma:"colegio", "ia-barkley":"colegio",
  nosotros:"colegio", referentes:"colegio", "clase-barkley":"colegio", "resultados-modulo":"formacion",
};

const ETAPAS = [
  {
    num: "01",
    rango: "1.º a 4.º básico",
    nivel: "Primer ciclo básico",
    resumen: "4 asignaturas · Hábito de estudio y comprensión sin apuro.",
    img: "/images/etapa-basica-1-4.webp?v=3",
    url: "/plataforma/basica-1-4",
  },
  {
    num: "02",
    rango: "5.º a 8.º básico",
    nivel: "Segundo ciclo básico",
    resumen: "5 asignaturas · Autonomía guiada y dominio real por módulo.",
    img: "/images/etapa-basica-5-8.webp?v=3",
    url: "/plataforma/basica-5-8",
  },
  {
    num: "03",
    rango: "1.º a 4.º medio",
    nivel: "Enseñanza media",
    resumen: "Validación MINEDUC + preparación PAES integrada.",
    img: "/images/etapa-media.webp?v=3",
    url: "/plataforma/media",
  },
];

export function CabeceraInstituto({ruta}:{ruta:string}) {
  const [abierto, abrir] = useState(false);
  const pagina = secciones.find(s=>s[0]===ruta);
  useEffect(()=>{
    const anterior=document.title;
    const canonical=document.querySelector<HTMLLinkElement>('link[rel="canonical"]');
    const previo=canonical?.href;
    if(pagina) {
      document.title=pagina[1]+" | Barkley Colegio Online";
      if(canonical) canonical.href="https://www.barkleyinstituto.cl"+ruta;
    }
    const ir=()=>{
      const id=location.hash.slice(1);
      if(id && document.getElementById(id)) {
        requestAnimationFrame(()=>document.getElementById(id)?.scrollIntoView({ behavior: "smooth" }));
        return;
      }
      const destino=Object.hasOwn(destinos,id) ? destinos[id] : null;
      if(destino && ruta!=="/"+destino) {
        location.replace("/"+destino+location.search+location.hash);
        return;
      }
      if(id) requestAnimationFrame(()=>document.getElementById(id)?.scrollIntoView({ behavior: "smooth" }));
    };
    ir();
    window.addEventListener("hashchange",ir);
    return ()=>{window.removeEventListener("hashchange",ir); document.title=anterior; if(canonical && previo) canonical.href=previo;};
  },[pagina,ruta]);
  return <>
    <header className={'bi-head'+(pagina?' bi-inner':'')} onKeyDown={e=>{if(e.key==='Escape') abrir(false)}}>
      <AdornoNavidad />
      <div className="bi-utility"><div className="bi-wrap">
        <span>Chile &nbsp; / &nbsp; Educación escolar asincrónica</span>
        <a href="/api/portal/alumno">Portal alumno <ArrowUpRight/></a>
        <a href="/api/portal/familia">Portal familia <ArrowUpRight/></a>
        <a href="/en" lang="en">EN</a>
      </div></div>
      <div className="bi-nav bi-wrap">
        <a href="/" className="bi-marca" aria-label="Barkley, inicio"><img alt="" src="/logos/barkley_logo_blanco.svg" width={265} height={60}/></a>
        <button aria-controls="bi-navegacion" aria-expanded={abierto} onClick={()=>abrir(!abierto)}>{abierto?<X/>:<Menu/>} Menú</button>
        <nav id="bi-navegacion" aria-label="Principal" data-open={abierto}>
          {[...secciones.slice(0,-1),["/vortice/demo","Demo Vórtice"],...secciones.slice(-1)].map(([url,nombre])=><a key={url} href={url} aria-current={ruta===url?"page":undefined}>{nombre}{url==="/admision"&&<ArrowUpRight/>}</a>)}
        </nav>
      </div>
    </header>
    {pagina && <section className="bi-intro"><div className="bi-wrap">
      <a href="/"><ArrowLeft size={16}/> Inicio</a>
      <p className="bi-label">{pagina[1]}</p><h1>{pagina[2]}</h1><p>{pagina[3]}</p>
      <nav aria-label="En esta página">{(ruta==='/formacion'?[['metodo','Niveles'],['mallas-2027','Mallas por curso'],['calendario','Calendario']]:ruta==='/colegio'?[['clase-barkley','Una lección'],['metodo-barkley','Método'],['plataforma','Plataforma']]:ruta==='/familias'?[['faq','Preguntas de las familias'],['consultas','Enviar una consulta']]:[['precio','Aranceles'],['inscripcion','Solicitar cupo']]).map(([id,t])=><a key={id} href={'#'+id}>{t}<ChevronDown size={16}/></a>)}</nav>
    </div></section>}
  </>;
}

const historias=[
  {titulo:<>El tiempo de<br/><em>aprender.</em></>,texto:"Tu hijo elige cuándo estudiar y puede repetir cada lección. Avanza cuando demuestra que comprendió, con el apoyo de un tutor desde 1.º básico hasta 4.º medio.",accion:"Probar la demo de Vórtice",href:"/vortice/demo",img:"/images/barkley-estudio.webp?v=2",seccion:"Nuestro modelo"},
  {titulo:<>Dentro de<br/><em>una lección.</em></>,texto:"¿Por qué dos cuartos equivalen a un medio? Explora una actividad de Matemática y descubre qué ocurre cuando necesitas otro intento.",accion:"Probar la actividad",href:"/colegio#clase-barkley",img:"/images/metodologia-asincronica.webp",seccion:"Una clase"},
  {titulo:<>Estudiar<br/><em>en familia.</em></>,texto:"Tu hijo estudia sin conectarse a una clase en vivo. Conoce qué apoyo necesita en casa y cómo seguir su avance por asignatura.",accion:"Orientación para familias",href:"/familias",img:"/images/barkley-apoyo-en-casa.webp",seccion:"Apoyo en casa"}
];

export function InicioInstituto({medir}:{medir:(evento:AccionPortada)=>void}){
  const [indice,cambiar]=useState(0);
  const h=historias[indice];
  const reducir = useReducedMotion();
  const heroRef = useRef<HTMLElement>(null);
  const { scrollYProgress: heroScroll } = useScroll({ target: heroRef, offset: ["start start", "end start"] });
  const heroImgY = useTransform(heroScroll, [0, 1], reducir ? ["0%", "0%"] : ["0%", "14%"]);
  const heroImgScale = useTransform(heroScroll, [0, 1], reducir ? [1, 1] : [1, 1.07]);
  const heroCopyY = useTransform(heroScroll, [0, 1], reducir ? [0, 0] : [0, 48]);
  const heroCopyOpacity = useTransform(heroScroll, [0, 0.85], reducir ? [1, 1] : [1, 0.35]);

  return <main className="bi-home">
    <section ref={heroRef} className="bi-hero" aria-label="Conoce Barkley">
      <div className="bi-hero-media" aria-hidden="true">
        <AnimatePresence mode="sync" initial={false}>
          <motion.img
            key={h.img}
            className="bi-imagen"
            data-historia={indice}
            src={h.img}
            fetchPriority="high"
            alt=""
            style={{ y: heroImgY, scale: heroImgScale }}
            initial={reducir ? false : { opacity: 0.25 }}
            animate={{ opacity: 1 }}
            exit={reducir ? undefined : { opacity: 0 }}
            transition={{ duration: 0.65, ease: [0.23, 1, 0.32, 1] }}
          />
        </AnimatePresence>
      </div>
      <motion.div className="bi-wrap bi-historia" style={{ y: heroCopyY, opacity: heroCopyOpacity }}>
        <div aria-live="polite" key={indice}>
          <h1>
            <span className="bi-label">Colegio online 100 % asincrónico en Chile · Sin clases en vivo</span>
            {h.titulo}
          </h1>
          <p>{h.texto}</p>
          <div className="bi-hero-ctas">
            <a className="bi-cta" href="#inscripcion">Postular Admisión 2027 <ArrowRight/></a>
            <a className="bi-cta-sec" href={h.href} onClick={()=>{if(indice===1)medir("explora_clase")}}>{h.accion} <ArrowUpRight size={17}/></a>
          </div>
          <p className="bi-hero-trust">
            <CheckCircle2 size={15} aria-hidden="true" />
            <span>{matriculaGratisVigente() ? "Sin pago hoy · Matrícula $0 hasta el 31 dic · Te responde un asesor" : "Sin pago hoy · Pago anual desde febrero o cuotas desde marzo 2027 · Te responde un asesor"}</span>
          </p>
        </div>
        <div className="bi-controles">
          <span>0{indice+1} &nbsp; / &nbsp; 03</span>
          <button aria-label="Historia anterior" onClick={()=>cambiar((indice+2)%3)}><ArrowLeft/></button>
          <button aria-label="Historia siguiente" onClick={()=>cambiar((indice+1)%3)}><ArrowRight/></button>
        </div>
      </motion.div>
      <div className="bi-wrap bi-tabs">{historias.map((item,i)=><button key={item.href} aria-pressed={i===indice} onClick={()=>cambiar(i)}><span>0{i+1}</span>{item.seccion}</button>)}</div>
    </section>

    {/* Hoja arena que sube cubriendo el hero con galería fotográfica real de las 3 etapas */}
    <div className="bi-hoja-inicio">
      <section className="bi-wrap bi-etapas" aria-labelledby="bi-etapas-titulo">
        <div className="bi-etapas-cabeza">
          <div>
            <p className="bi-label">Formación académica</p>
            <h2 id="bi-etapas-titulo">El recorrido escolar</h2>
          </div>
          <div className="bi-etapas-meta">
            <p>Elige la etapa de tu hijo para ver qué estudiará y cómo se prepara para los exámenes libres del MINEDUC.</p>
            <a href="/formacion#mallas-2027">Ver las mallas curriculares 2027 <ArrowRight size={17}/></a>
          </div>
        </div>
        <div className="bi-etapas-grid">
          {ETAPAS.map((etapa, i) => (
            <motion.a
              key={etapa.url}
              href={etapa.url}
              className="bi-etapa-card"
              initial={reducir ? false : { opacity: 0, y: 36 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.6, delay: i * 0.1, ease: [0.23, 1, 0.32, 1] }}
            >
              <img src={etapa.img} loading="lazy" decoding="async" alt={`${etapa.nivel} (${etapa.rango})`} />
              <span className="bi-etapa-pill">{etapa.num} · {etapa.rango}</span>
              <div className="bi-etapa-info">
                <div>
                  <h3>{etapa.nivel}</h3>
                  <p>{etapa.resumen}</p>
                </div>
                <span className="bi-etapa-orb" aria-hidden="true"><ArrowUpRight size={19} /></span>
              </div>
            </motion.a>
          ))}
        </div>
      </section>
    </div>

    <TransicionModulo><PlataformaPortada medir={medir} /></TransicionModulo>
    <TransicionModulo><PerfilesFamiliares /></TransicionModulo>
    <MetodoPortada />
    <TransicionModulo><SimuladorPlanBarkley /></TransicionModulo>
    <TransicionModulo><BloqueValor /></TransicionModulo>
    <TransicionModulo><RutaPaesPortada /></TransicionModulo>
    <TransicionModulo><DiagnosticoRapido /></TransicionModulo>

    {/* Cierre fotográfico inmersivo con tarjetas de vidrio translúcido */}
    <TransicionModulo>
    <section className="bi-cierre-sec" aria-labelledby="bi-cierre-titulo">
      <div className="bi-wrap">
        <div className="bi-cierre">
          <img className="bi-cierre-bg" src="/images/barkley-apoyo-en-casa.webp" loading="lazy" decoding="async" alt="" aria-hidden="true" />
          <div className="bi-cierre-copy">
            <p className="bi-label">Admisión 2027</p>
            <h2 id="bi-cierre-titulo">Antes de elegir.</h2>
            <p>Revisa los aranceles, el calendario oficial y el acompañamiento en casa antes de reservar un cupo. Sin pagos hoy ni letra chica.</p>
            <a className="bi-cta" href="#inscripcion">Reservar cupo 2027 sin costo <ArrowRight/></a>
          </div>
          <div className="bi-cierre-grid">
            <a href="/admision#precio" onClick={()=>medir("consulta_arancel")}><span><strong>Aranceles y matrícula</strong><small>Cuotas, pago anual y retracto</small></span><ArrowUpRight/></a>
            <a href="/formacion#calendario"><span><strong>Calendario académico</strong><small>Fechas del año y MINEDUC</small></span><ArrowUpRight/></a>
            <a href="/es-para-mi-hijo/" onClick={()=>medir("abre_test")}><span><strong>¿Es Barkley para mi hijo?</strong><small>Evaluación rápida en 2 minutos</small></span><ArrowUpRight/></a>
            <a href="/familias#consultas"><span><strong>Hacer una consulta</strong><small>Escríbenos sin compromiso</small></span><ArrowUpRight/></a>
          </div>
        </div>
      </div>
    </section>
    </TransicionModulo>
  </main>;
}
