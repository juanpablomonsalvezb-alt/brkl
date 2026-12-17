import { useEffect, useState } from "react";
import { ArrowRight, ArrowUpRight, ArrowLeft, Menu, X, ChevronDown } from "lucide-react";
import type { AccionPortada } from "./BarkleyPortada";
import "./instituto.css";
import BloqueValor from "./BloqueValor";
import { RutaPaesPortada } from "./RutaPaesPortada";
import { MetodoPortada } from "./MetodoPortada";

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
      const destino=Object.hasOwn(destinos,id) ? destinos[id] : null;
      if(destino && ruta!=="/"+destino) {
        location.replace("/"+destino+location.search+location.hash);
        return;
      }
      if(id) requestAnimationFrame(()=>document.getElementById(id)?.scrollIntoView());
    };
    ir();
    window.addEventListener("hashchange",ir);
    return ()=>{window.removeEventListener("hashchange",ir); document.title=anterior; if(canonical && previo) canonical.href=previo;};
  },[pagina,ruta]);
  return <>
    <header className={'bi-head'+(pagina?' bi-inner':'')} onKeyDown={e=>{if(e.key==='Escape') abrir(false)}}>
      <div className="bi-utility"><div className="bi-wrap">
        <span>Chile &nbsp; / &nbsp; Educación escolar asincrónica</span>
        <a href="/api/portal/alumno">Portal alumno <ArrowUpRight/></a>
        <a href="/api/portal/familia">Portal familia <ArrowUpRight/></a>
        <a href="/en" lang="en">EN</a>
      </div></div>
      <div className="bi-nav bi-wrap">
        <a href="/" className="bi-marca" aria-label="Barkley, inicio"><img alt="" src="/logos/barkley_isotipo_B_navy.svg"/><span>Barkley<small>Colegio Online</small></span></a>
        <button aria-controls="bi-navegacion" aria-expanded={abierto} onClick={()=>abrir(!abierto)}>{abierto?<X/>:<Menu/>} Menú</button>
        <nav id="bi-navegacion" aria-label="Principal" data-open={abierto}>
          {secciones.map(([url,nombre])=><a key={url} href={url} aria-current={ruta===url?"page":undefined}>{nombre}{url==="/admision"&&<ArrowUpRight/>}</a>)}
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
  {titulo:<>El tiempo de<br/><em>aprender.</em></>,texto:"Tu hijo elige cuándo estudiar y puede repetir cada lección. Avanza cuando demuestra que comprendió, con el apoyo de un tutor desde 1.º básico hasta 4.º medio.",accion:"Conoce el colegio",href:"/colegio",img:"/images/barkley-estudio.webp?v=2",seccion:"Nuestro modelo"},
  {titulo:<>Dentro de<br/><em>una lección.</em></>,texto:"¿Por qué dos cuartos equivalen a un medio? Explora una actividad de Matemática y descubre qué ocurre cuando necesitas otro intento.",accion:"Probar la actividad",href:"/colegio#clase-barkley",img:"/images/metodologia-asincronica.webp",seccion:"Una clase por dentro"},
  {titulo:<>Estudiar<br/><em>en familia.</em></>,texto:"Tu hijo estudia sin conectarse a una clase en vivo. Conoce qué apoyo necesita en casa y cómo seguir su avance por asignatura.",accion:"Orientación para familias",href:"/familias",img:"/images/barkley-apoyo-en-casa.webp",seccion:"Apoyo en casa"}
];
export function InicioInstituto({medir}:{medir:(evento:AccionPortada)=>void}){
  const [indice,cambiar]=useState(0);
  const h=historias[indice];
  return <main className="bi-home">
    <section className="bi-hero" aria-label="Conoce Barkley">
      <img key={h.img} className="bi-imagen" data-historia={indice} src={h.img} fetchPriority="high" alt=""/>
      <div className="bi-wrap bi-historia">
        <div aria-live="polite" key={indice}>
          <p className="bi-label">100 % asincrónico · Sin clases en vivo</p>
          <h1>{h.titulo}</h1>
          <p>{h.texto}</p>
          <a className="bi-cta" href={h.href} onClick={()=>{if(indice===1)medir("explora_clase")}}>{h.accion} <ArrowRight/></a>
        </div>
        <div className="bi-controles">
          <span>0{indice+1} &nbsp; / &nbsp; 03</span>
          <button aria-label="Historia anterior" onClick={()=>cambiar((indice+2)%3)}><ArrowLeft/></button>
          <button aria-label="Historia siguiente" onClick={()=>cambiar((indice+1)%3)}><ArrowRight/></button>
        </div>
      </div>
      <div className="bi-wrap bi-tabs">{historias.map((item,i)=><button key={item.href} aria-pressed={i===indice} onClick={()=>cambiar(i)}><span>0{i+1}</span>{item.seccion}</button>)}</div>
    </section>
    <section className="bi-wrap bi-academia">
      <div><p className="bi-label">Formación académica</p><h2>El recorrido escolar</h2>
      <p>Elige el curso de tu hijo para revisar qué estudiará y cómo se prepara para los exámenes libres del MINEDUC.</p>
      <a href="/formacion#mallas-2027">Ver las mallas curriculares 2027 <ArrowRight/></a></div>
      <div>{[["Primer ciclo básico","1.º a 4.º básico","basica-1-4"],["Segundo ciclo básico","5.º a 8.º básico","basica-5-8"],["Enseñanza media","1.º a 4.º medio","media"]].map(([nivel,curso,url])=><a key={url} href={"/plataforma/"+url}><span>{nivel}<small>{curso}</small></span><ArrowUpRight/></a>)}</div>
    </section>
    <section className="bi-practica"><div className="bi-wrap">
      <img src="/images/metodologia-asincronica.webp" loading="lazy" alt="Estudiante trabajando desde casa"/>
      <div><p className="bi-label">En el aula · Ciencias Naturales</p><h2>¿Cómo trabajan juntos los sistemas del cuerpo humano?</h2><p>Entra como estudiante de 8.º básico, abre el módulo de Biología y explora sus videos, podcasts e infografías.</p><a className="bi-cta" href="/vortice/demo" onClick={()=>medir("explora_clase")}>Explorar la demo de Vórtice <ArrowRight/></a></div>
    </div></section>
    <MetodoPortada />
    <BloqueValor />
    <RutaPaesPortada />
    <section className="bi-wrap bi-academia"><div><p className="bi-label">Admisión 2027</p><h2>Antes de elegir</h2><p>Revisa el calendario, los costos y el acompañamiento que necesitará tu hijo en casa.</p></div>
      <div><a href="/admision#precio" onClick={()=>medir("consulta_arancel")}>Aranceles y matrícula <ArrowRight/></a><a href="/formacion#calendario">Calendario académico <ArrowRight/></a><a href="/es-para-mi-hijo/" onClick={()=>medir("abre_test")}>¿Es Barkley para mi hijo? <ArrowRight/></a><a href="/familias#consultas">Hacer una consulta <ArrowRight/></a></div>
    </section>
  </main>;
}
