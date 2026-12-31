import { useEffect, useRef, useState } from "react";
import { ESCOLAR_NUMEROS, PRECIOS, matriculaGratisVigente } from "@shared/precios";
import { APODO, CURSOS, PREOCUPACIONES, etapaDe, horasTexto, nombreCurso, semanaDe, type Curso, type Preocupacion } from "@shared/planFamilia";
import { medirUnaVez } from "@/lib/medir";
import "./arma-2027.css";

const clp = (n: number) => "$" + n.toLocaleString("es-CL").replace(/,/g, ".");
// El tablero muestra de 7:00 a 23:00.
const pos = (h: number) => `${((h - 7) / 16) * 100}%`;
const TITULOS = ["¿A qué curso entra?", "¿A qué hora aprende mejor?", "¿Qué te preocupa hoy?", "¿Cómo le dicen en casa?"];

export function ArmaTu2027() {
  const [paso, setPaso] = useState(0);
  const [curso, setCurso] = useState<Curso | null>(null);
  const [hora, setHora] = useState(10);
  const [preocupa, setPreocupa] = useState<Preocupacion | null>(null);
  const [apodo, setApodo] = useState("");
  const [pago, setPago] = useState<"cuotas" | "anual">("cuotas");
  const [hijos, setHijos] = useState(1);
  const titulo = useRef<HTMLHeadingElement>(null);
  const movio = useRef(false);
  useEffect(() => { if (movio.current) titulo.current?.focus({ preventScroll: true }); }, [paso]);

  const ir = (n: number) => { movio.current = true; setPaso(n); };
  const etapa = curso && etapaDe(curso);
  const nombre = APODO.test(apodo.trim()) ? apodo.trim() : "";
  const apodoMalo = apodo.trim() !== "" && !nombre;
  const listo = paso === 4;

  const postular = () => {
    window.dispatchEvent(new CustomEvent("bk-curso", { detail: curso }));
    medirUnaVez("consulta_arancel");
  };

  return (
    <section className="a27" id="simulador-plan" data-sin-barra aria-labelledby="a27-titulo">
      <div className="bi-wrap">
        <div className="a27-cabeza">
          <h2 id="a27-titulo">Arma el 2027 de tu hijo.</h2>
          <p>Cuatro preguntas y ves su semana, sus horas de estudio y el valor del año. No pedimos datos para mostrarte el resultado.</p>
        </div>

        <div className="a27-mesa">
          <div className="a27-panel">
            {!listo ? <>
              <p className="a27-paso">Pregunta {paso + 1} de 4</p>
              <h3 ref={titulo} tabIndex={-1} id="a27-pregunta">{TITULOS[paso]}</h3>
              {paso === 0 && <div className="a27-cursos" role="group" aria-labelledby="a27-pregunta">
                {CURSOS.map((c) => <button key={c} type="button" aria-pressed={curso === c} onClick={() => { setCurso(c); ir(1); }}>{nombreCurso(c)}</button>)}
              </div>}
              {paso === 1 && <div className="a27-hora">
                <output htmlFor="a27-rango">Desde las {hora}:00</output>
                <input id="a27-rango" type="range" min={7} max={19} value={hora} onChange={(e) => setHora(Number(e.target.value))} aria-labelledby="a27-pregunta" aria-valuetext={`Desde las ${hora} horas`} />
                <div className="a27-escala" aria-hidden="true"><span>7:00</span><span>13:00</span><span>19:00</span></div>
                <button type="button" className="a27-si" onClick={() => ir(2)}>Esa es su hora</button>
              </div>}
              {paso === 2 && <div className="a27-lista" role="group" aria-labelledby="a27-pregunta">
                {(Object.keys(PREOCUPACIONES) as Preocupacion[]).map((k) => <button key={k} type="button" aria-pressed={preocupa === k} onClick={() => { setPreocupa(k); ir(3); }}>{PREOCUPACIONES[k].texto}</button>)}
              </div>}
              {paso === 3 && <form className="a27-nombre" onSubmit={(e) => { e.preventDefault(); if (!apodoMalo) ir(4); }}>
                <p>Un apodo basta. Solo sirve para ponerle título a su plan.</p>
                <input value={apodo} onChange={(e) => setApodo(e.target.value)} maxLength={20} autoComplete="off" aria-labelledby="a27-pregunta" aria-invalid={apodoMalo} aria-describedby={apodoMalo ? "a27-apodo-error" : undefined} />
                {apodoMalo && <p id="a27-apodo-error" className="a27-error">Usa solo letras.</p>}
                <button className="a27-si">{apodo.trim() ? "Ver su 2027" : "Ver el plan sin nombre"}</button>
              </form>}
              {paso > 0 && <button type="button" className="a27-volver" onClick={() => ir(paso - 1)}>Volver</button>}
            </> : curso && etapa && preocupa && <>
              <h3 ref={titulo} tabIndex={-1}>{PREOCUPACIONES[preocupa].texto}.</h3>
              <p className="a27-respuesta">{PREOCUPACIONES[preocupa].respuesta}{etapa.chico && " En estos cursos necesita un adulto cerca mientras estudia."}</p>
              <fieldset className="a27-valor">
                <legend>Lo que cuesta el año</legend>
                <div className="a27-dos">
                  <button type="button" aria-pressed={pago === "cuotas"} onClick={() => setPago("cuotas")}>{ESCOLAR_NUMEROS.mesesMensual} cuotas</button>
                  <button type="button" aria-pressed={pago === "anual"} onClick={() => setPago("anual")}>Un solo pago</button>
                </div>
                <div className="a27-dos" role="group" aria-label="Cantidad de hijos">
                  {[1, 2, 3].map((n) => <button key={n} type="button" aria-pressed={hijos === n} onClick={() => setHijos(n)}>{n} {n === 1 ? "hijo" : "hijos"}</button>)}
                </div>
                <p className="a27-monto" aria-live="polite">
                  <strong>{clp((pago === "cuotas" ? ESCOLAR_NUMEROS.mensual : ESCOLAR_NUMEROS.pagoUnico) * hijos)}</strong>
                  {pago === "cuotas" ? ` al mes, de marzo a septiembre. Total del año: ${clp(ESCOLAR_NUMEROS.listaAnual * hijos)}. Octubre no se cobra.` : ` por todo el año. Ahorras ${clp(ESCOLAR_NUMEROS.ahorro * hijos)}.`}
                </p>
                <p className="a27-nota">{matriculaGratisVigente() ? "Matrícula gratis si postulas hasta el 31 de diciembre." : `Matrícula: ${PRECIOS.matricula} por estudiante.`} El valor es el mismo en todos los cursos.</p>
              </fieldset>
              <a className="a27-si" href="#inscripcion" onClick={postular}>Postular con este plan</a>
              <button type="button" className="a27-volver" onClick={() => ir(0)}>Cambiar respuestas</button>
            </>}
          </div>

          <div className="a27-plan">
            <h3>{nombre ? `El 2027 de ${nombre}` : "Su semana en 2027"}</h3>
            <p>{curso && etapa ? `${nombreCurso(curso)}, ${horasTexto(etapa.horas)} horas al día. Son ${horasTexto(etapa.horas, 5)} horas a la semana.` : "Elige un curso y aparecen sus asignaturas."}</p>
            <ol className="a27-semana">
              {semanaDe(curso ?? "5° Básico").map(({ dia, ramos }) => (
                <li key={dia}>
                  <span className="a27-dia">{dia}{etapa && <span>{ramos.join(" y ")}</span>}</span>
                  <div className="a27-cielo">
                    {etapa && <i style={{ left: pos(hora), width: `${(etapa.horas[1] / 16) * 100}%` }} />}
                  </div>
                </li>
              ))}
            </ol>
            <div className="a27-escala" aria-hidden="true"><span>7:00</span><span>15:00</span><span>23:00</span></div>
            <p className="a27-nota">Es un ejemplo. No hay horario fijo: puede estudiar otro día o a otra hora.{etapa?.media && " La práctica PAES va aparte."}</p>
            {listo && curso && preocupa && <EnviarPlan plan={{ curso, hora, preocupacion: preocupa, apodo: nombre || undefined }} />}
          </div>
        </div>
      </div>
    </section>
  );
}

function EnviarPlan({ plan }: { plan: { curso: Curso; hora: number; preocupacion: Preocupacion; apodo?: string } }) {
  const [email, setEmail] = useState("");
  const [acepta, setAcepta] = useState(false);
  const [st, setSt] = useState<"nada" | "enviando" | "ok">("nada");
  const [err, setErr] = useState("");
  const enviando = useRef(false);

  const enviar = async (e: React.FormEvent) => {
    e.preventDefault();
    if (enviando.current) return;
    if (!/^\S+@\S+\.\S+$/.test(email.trim())) { setErr("Escribe un correo válido, como nombre@correo.cl."); return; }
    if (!acepta) { setErr("Marca la casilla para que podamos escribirte."); return; }
    enviando.current = true; setSt("enviando"); setErr("");
    try {
      const res = await fetch("/api/plan", { method: "POST", signal: AbortSignal.timeout(25_000), headers: { "Content-Type": "application/json" }, body: JSON.stringify({ ...plan, email: email.trim(), acepta }) });
      const d = await res.json().catch(() => ({}));
      if (!res.ok) { setErr(d.message || "No pudimos enviarlo. Intenta de nuevo."); setSt("nada"); return; }
      setSt("ok");
    } catch { setErr("No hay conexión o está muy lenta. Intenta de nuevo."); setSt("nada"); }
    finally { enviando.current = false; }
  };

  if (st === "ok") return <p className="a27-enviado" role="status">Listo. Enviamos el plan y la guía a {email.trim()}. Si no aparece, revisa el correo no deseado.</p>;
  return (
    <form className="a27-correo" onSubmit={enviar} noValidate>
      <h4>Recibe este plan y la guía de Exámenes Libres 2027</h4>
      <label><input type="checkbox" checked={acepta} onChange={(e) => setAcepta(e.target.checked)} /><span>Acepto recibir este correo de Barkley. Lee cómo cuidamos tus datos en <a href="/privacidad">Privacidad</a>.</span></label>
      <div>
        <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="Tu correo" aria-label="Tu correo" autoComplete="email" maxLength={200} />
        <button aria-disabled={st === "enviando"}>{st === "enviando" ? "Enviando" : "Enviármelo gratis"}</button>
      </div>
      {err && <p role="alert" className="a27-error">{err}</p>}
    </form>
  );
}
