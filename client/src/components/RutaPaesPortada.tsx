import { useState } from "react";
import { ArrowUpRight } from "lucide-react";
import { ESCOLAR_NUMEROS, PRECIOS } from "@shared/precios";
import "./ruta-paes-portada.css";

const pruebas = [
  ["CL", "Competencia Lectora", "Obligatoria", 15000],
  ["M1", "Competencia Matemática 1", "Obligatoria", 19990],
  ["CIE", "Ciencias", "Electiva", 15000],
  ["HIS", "Historia y Ciencias Sociales", "Electiva", 15000],
  ["M2", "Competencia Matemática 2", "Adicional según carrera", 15000],
] as const;
const pesos = (valor: number) => "$" + valor.toLocaleString("es-CL");

export function RutaPaesPortada() {
  const [nivel, setNivel] = useState("4.º medio");
  const [elegidas, elegir] = useState<string[]>(["CL", "M1"]);
  const [confirmar, setConfirmar] = useState(false);
  const [anual, setAnual] = useState(false);
  const [colegio, setColegio] = useState(false);
  const fecha = new Intl.DateTimeFormat("sv-SE", { timeZone:"America/Santiago" }).format(new Date());
  const preventa = fecha <= "2027-01-31";
  const cuotas = fecha < "2027-03-01" ? 9 : fecha > "2027-11-30" ? 0 : 12 - Number(fecha.slice(5,7));
  const mensual = pruebas.reduce((total,[id,,,valor]) => total + (elegidas.includes(id) ? valor : 0),0);
  const lista = mensual * cuotas;
  const porcentaje = anual ? (preventa ? 15 : 10) : 0;
  const modulo = Math.round(lista * (100 - porcentaje) / 100);
  const escolar = colegio && lista ? (anual ? ESCOLAR_NUMEROS.pagoUnico : ESCOLAR_NUMEROS.listaAnual) : 0;
  const regular = lista + (colegio && lista ? ESCOLAR_NUMEROS.listaAnual : 0);
  function cambiar(id:string) {
    setConfirmar(false);
    if ((id === "CL" || id === "M1") && elegidas.includes(id)) { setConfirmar(true); return; }
    const proximas = new Set(elegidas);
    if (proximas.has(id)) proximas.delete(id);
    else {
      proximas.add(id);
      if (["CL","M1","M2"].includes(id)) { proximas.add("CL"); proximas.add("M1"); }
    }
    elegir([...proximas]);
  }
  const seleccion = pruebas.filter(([id])=>elegidas.includes(id)).map(([id])=>id).join(", ");
  const correo = "mailto:admisiones@barkleyinstituto.cl?subject="+encodeURIComponent("Consulta Ruta PAES 2027")+"&body="+encodeURIComponent("Quiero consultar por Ruta PAES para "+nivel+". Pruebas: "+seleccion+". Modalidad: "+(anual?"pago anual":"cuotas")+". "+(colegio?"Con colegio.":"Solo módulo.")+" Total estimado sin matrícula: "+pesos(modulo+escolar)+".");
  return <section id="ruta-paes" className="rp-portada" aria-labelledby="rp-titulo"><div className="bi-wrap">
    <header><p className="bi-label">3.º y 4.º medio · Propuesta 2027</p><h2 id="rp-titulo">Ruta PAES</h2><p>Elige las pruebas que necesitas preparar y compara el valor del módulo solo o junto al colegio.</p></header>
    <div className="rp-layout"><div className="rp-opciones">
      <label className="rp-nivel">Curso del estudiante <select value={nivel} onChange={e=>setNivel(e.target.value)}><option>3.º medio</option><option>4.º medio</option></select></label>
      <fieldset><legend>Elige tus pruebas</legend>
      {pruebas.map(([id,nombre,tipo,valor])=><label className="rp-prueba" key={id}><input type="checkbox" checked={elegidas.includes(id)} onChange={()=>cambiar(id)}/><span>{nombre}<small>{tipo}</small></span><strong>{pesos(valor)}<small>al mes</small></strong></label>)}</fieldset>
      {confirmar && <div className="rp-aviso" role="group" aria-label="Confirmar cambio">¿Ya tienes cubiertas Lectora y M1? Al quitarlas también se retira M2.<div><button onClick={()=>{elegir(elegidas.filter(id=>!["CL","M1","M2"].includes(id)));setConfirmar(false)}}>Sí, quitarlas</button> <button onClick={()=>setConfirmar(false)}>Conservarlas</button></div></div>}
      <p>Lectora y M1 se seleccionan juntas. Elige Ciencias o Historia según tu carrera y revisa si también exige M2.</p>
    </div><aside className="rp-resumen" aria-live="polite"><p>Tu estimación · {nivel}</p>
      <h3>{pesos(modulo + escolar)}</h3><p>Total {colegio?"con colegio":"del módulo"} · sin matrícula</p>
      {regular>modulo+escolar && <p><s>{pesos(regular)}</s> · Ahorras {pesos(regular-modulo-escolar)}</p>}
      <fieldset><legend>Forma de pago</legend><label><input type="radio" name="rp-pago" checked={!anual} onChange={()=>setAnual(false)}/> En cuotas</label><label><input type="radio" name="rp-pago" checked={anual} onChange={()=>setAnual(true)}/> Anual anticipado</label></fieldset>
      <label><input type="checkbox" checked={colegio} onChange={e=>setColegio(e.target.checked)}/> Incluir el colegio</label>
      <dl><div><dt>Módulo en cuotas</dt><dd>{cuotas} × {pesos(mensual)}</dd></div><div><dt>Total módulo {porcentaje>0 && 'con '+porcentaje+' % de descuento'}</dt><dd>{pesos(modulo)}</dd></div>{colegio && <div><dt>Colegio · {anual?"anual":ESCOLAR_NUMEROS.mesesMensual+" cuotas"}</dt><dd>{pesos(escolar)}</dd></div>}</dl>
      <p>{preventa?"Hasta el 31 de enero de 2027, el pago anticipado considera 15 % en Ruta PAES.":"El pago anticipado considera 10 % en Ruta PAES."} El colegio tiene su propio descuento anual del 10 %.</p>
      <p>Matrícula de referencia {PRECIOS.matricula}, una sola vez cuando corresponda.</p>
      {lista>0?<a href={correo}>Consultar esta selección <ArrowUpRight size={17}/></a>:<button disabled>Consultar esta selección</button>}
    </aside></div>
    <details><summary>Fechas, cambios de pruebas y Sprint PAES</summary><p>El módulo contempla nueve cuotas entre marzo y noviembre de 2027. Quienes ingresen después del inicio pagan los meses restantes. Hasta el 30 de abril se pueden agregar o quitar pruebas. Después solo se agregan, con cobro desde el mes siguiente.</p><p>Sprint PAES es independiente: octubre y noviembre, dos cuotas de $44.990 ($89.980 en total).</p></details>
    <p className="rp-nota">Simulación con valores y fechas propuestos para 2027. Barkley prepara para exámenes libres, cuya certificación corresponde al MINEDUC. La familia realiza y paga la inscripción PAES directamente en DEMRE. La preparación no garantiza puntajes.</p>
  </div></section>;
}
