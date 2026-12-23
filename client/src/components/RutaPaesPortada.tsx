import { useState } from "react";
import { ArrowUpRight, Check, ShieldCheck } from "lucide-react";
import { ESCOLAR_NUMEROS, PRECIOS } from "@shared/precios";
import "./ruta-paes-portada.css";

import { pruebas } from "@/data/rutaPaes";

const pesos = (valor: number) => "$" + valor.toLocaleString("es-CL");

export function RutaPaesPortada() {
  const [nivel, setNivel] = useState("4.º medio");
  const [elegidas, elegir] = useState<string[]>(() =>
    pruebas.filter(([, , tipo]) => tipo.toLowerCase().includes("obligat")).map(([id]) => id),
  );
  const [anual, setAnual] = useState(false);
  const [colegio, setColegio] = useState(false);
  const fecha = new Intl.DateTimeFormat("sv-SE", { timeZone: "America/Santiago" }).format(new Date());
  const preventa = fecha <= "2027-02-28";
  const cuotas = fecha < "2027-03-01" ? 9 : fecha > "2027-11-30" ? 0 : 12 - Number(fecha.slice(5, 7));
  const mensual = pruebas.reduce((total, [id, , , valor]) => total + (elegidas.includes(id) ? valor : 0), 0);
  const lista = mensual * cuotas;
  const porcentaje = anual ? (preventa ? 15 : 10) : 0;
  const modulo = Math.round((lista * (100 - porcentaje)) / 100);
  const escolar = colegio && lista ? (anual ? ESCOLAR_NUMEROS.pagoUnico : ESCOLAR_NUMEROS.listaAnual) : 0;
  const regular = lista + (colegio && lista ? ESCOLAR_NUMEROS.listaAnual : 0);

  function cambiar(id: string) {
    elegir((actuales) =>
      actuales.includes(id) ? actuales.filter((prueba) => prueba !== id) : [...actuales, id],
    );
  }

  const parametros = new URLSearchParams({
    programa: "ruta-paes",
    curso: nivel.startsWith("3") ? "3" : "4",
    pago: anual ? "anual" : "cuotas",
    colegio: colegio ? "1" : "0",
  });
  elegidas.forEach((id) => parametros.append("prueba", id));
  const inscripcion = "/admision?" + parametros.toString() + "#inscripcion";

  return (
    <section id="ruta-paes" className="rp-portada" aria-labelledby="rp-titulo">
      <div className="bi-wrap">
        <header className="rp-cabeza">
          <p className="bi-label">3.º y 4.º medio · Propuesta 2027</p>
          <h2 id="rp-titulo">Ruta PAES</h2>
          <p>
            Elige de una a cinco pruebas para preparar con Barkley y compara el valor del módulo solo o junto al colegio.
          </p>
        </header>

        {/* Panel editorial unificado en Navy (inspirado en Ancla) */}
        <div className="rp-ancla">
          <div className="rp-ancla-top">
            <div className="rp-ancla-precio" aria-live="polite">
              <p className="rp-ancla-eyebrow">
                Tu estimación · {nivel} · {elegidas.length} {elegidas.length === 1 ? "prueba" : "pruebas"}
              </p>
              <h3>{pesos(modulo + escolar)}</h3>
              <p className="rp-ancla-sub">
                Total {colegio ? "con colegio" : "del módulo"} · sin matrícula
                {regular > modulo + escolar && (
                  <span className="rp-ahorro">
                    <s>{pesos(regular)}</s> · Ahorras {pesos(regular - modulo - escolar)}
                  </span>
                )}
              </p>
            </div>

            <div className="rp-controles">
              <div className="rp-segmento" role="group" aria-label="Curso del estudiante">
                {["3.º medio", "4.º medio"].map((curso) => (
                  <button
                    key={curso}
                    type="button"
                    aria-pressed={nivel === curso}
                    onClick={() => setNivel(curso)}
                  >
                    {curso}
                  </button>
                ))}
              </div>
              <div className="rp-segmento" role="group" aria-label="Forma de pago">
                <button type="button" aria-pressed={!anual} onClick={() => setAnual(false)}>
                  En cuotas
                </button>
                <button type="button" aria-pressed={anual} onClick={() => setAnual(true)}>
                  Anual anticipado
                </button>
              </div>
            </div>
          </div>

          <div className="rp-ancla-cuerpo">
            <fieldset className="rp-columna">
              <legend>Pruebas a preparar</legend>
              <div className="rp-lista">
                {pruebas.map(([id, nombre, tipo, valor]) => {
                  const activa = elegidas.includes(id);
                  return (
                    <label className="rp-item" data-activa={activa || undefined} key={id}>
                      <input
                        type="checkbox"
                        checked={activa}
                        onChange={() => cambiar(id)}
                      />
                      <span className="rp-check" aria-hidden="true">
                        {activa && <Check size={13} strokeWidth={3} />}
                      </span>
                      <span className="rp-item-texto">
                        <strong>{nombre}</strong>
                        <small>{tipo}</small>
                      </span>
                      <span className="rp-item-valor">+{pesos(valor)}/mes</span>
                    </label>
                  );
                })}
              </div>
              <p className="rp-pista">
                Competencia Lectora y M1 son obligatorias para rendir la PAES. En Barkley puedes preparar cualquiera por separado, incluso solo M2 o una electiva.
              </p>
            </fieldset>

            <div className="rp-columna rp-resumen-col">
              <p className="rp-col-titulo">Resumen y opciones</p>

              <label className="rp-colegio-toggle" data-activa={colegio || undefined}>
                <input
                  type="checkbox"
                  checked={colegio}
                  onChange={(e) => setColegio(e.target.checked)}
                />
                <span className="rp-check" aria-hidden="true">
                  {colegio && <Check size={13} strokeWidth={3} />}
                </span>
                <span>
                  <strong>Incluir el colegio completo</strong>
                  <small>Programa Académico Integral 2027 (1.º a 4.º medio)</small>
                </span>
              </label>

              <dl className="rp-desglose">
                <div>
                  <dt>Módulo en cuotas</dt>
                  <dd>
                    {cuotas} × {pesos(mensual)}
                  </dd>
                </div>
                <div>
                  <dt>Total módulo {porcentaje > 0 && `con ${porcentaje} % de descuento`}</dt>
                  <dd>{pesos(modulo)}</dd>
                </div>
                {colegio && (
                  <div>
                    <dt>Colegio · {anual ? "anual" : `${ESCOLAR_NUMEROS.mesesMensual} cuotas`}</dt>
                    <dd>{pesos(escolar)}</dd>
                  </div>
                )}
              </dl>

              <p className="rp-detalle-pago">
                {preventa
                  ? "Hasta el 28 de febrero de 2027, el pago anticipado considera 15 % en Ruta PAES."
                  : "El pago anticipado considera 10 % en Ruta PAES."}{" "}
                El colegio tiene su propio descuento anual del 10 %. Matrícula de referencia {PRECIOS.matricula}, una sola vez cuando corresponda.
              </p>
            </div>
          </div>

          <div className="rp-ancla-pie">
            <span className="rp-garantia">
              <ShieldCheck size={17} aria-hidden="true" />
              Sin amarres · Cambios de pruebas disponibles hasta el 30 de abril de 2027
            </span>
            {lista > 0 ? (
              <a className="rp-cta" href={inscripcion}>
                Inscribirme en Ruta PAES <ArrowUpRight size={17} />
              </a>
            ) : (
              <button className="rp-cta" disabled>
                Elige al menos una prueba
              </button>
            )}
          </div>
        </div>

        <details className="rp-details">
          <summary>Fechas, cambios de pruebas y Sprint PAES</summary>
          <p>
            El módulo contempla nueve cuotas entre marzo y noviembre de 2027. Quienes ingresen después del inicio pagan los meses restantes. Hasta el 30 de abril se pueden agregar o quitar pruebas. Después solo se agregan, con cobro desde el mes siguiente.
          </p>
          <p>
            Sprint PAES es independiente: octubre y noviembre, dos cuotas de $44.990 ($89.980 en total).
          </p>
        </details>
        <p className="rp-nota">
          Valores y fechas referenciales para Admisión 2027. Barkley prepara para exámenes libres, cuya certificación corresponde al MINEDUC. La familia realiza y paga la inscripción PAES directamente en DEMRE. La preparación no garantiza puntajes.
        </p>
      </div>
    </section>
  );
}
