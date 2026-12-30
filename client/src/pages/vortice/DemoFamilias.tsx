import { useEffect, useRef } from "react";
import { Link } from "wouter";
import { medir, medirUnaVez } from "@/lib/medir";
import { matriculaGratisVigente } from "@shared/precios";

/** Quien llega a la demo suele ser un papá o una mamá, no un estudiante: aquí se le explica qué va a ver. */
export function BienvenidaDemo({ corto, completa }: { corto: string; completa: string }) {
  return (
    <section className="vx-editorial mx-auto w-full max-w-5xl px-4 pt-[82px] sm:pt-[92px]" aria-labelledby="demo-bienvenida">
      <div className="vx-aula-card !mb-0 space-y-3">
        <h2 id="demo-bienvenida" className="vx-serif text-2xl sm:text-3xl">Así estudia un alumno de Barkley</h2>
        <p>
          Esta es una clase real de Ciencias, de 8.º básico. Mira un fragmento del video, responde dos preguntas y recibe
          la corrección al instante. Toma unos 3 minutos y no necesitas registrarte.
        </p>
        <div className="flex flex-wrap gap-2">
          <Link href={corto} className="vx-aula-btn-primario !h-12">Empezar el recorrido de 3 minutos</Link>
          <Link href={completa} className="vx-aula-btn-suave !h-12 !px-4 !text-[15px]">Ver la clase completa</Link>
        </div>
      </div>
    </section>
  );
}

/** Lo que ve la familia al responder bien la última pregunta. */
export function CierreDemo() {
  const caja = useRef<HTMLElement>(null);
  useEffect(() => {
    medirUnaVez("demo_termina");
    caja.current?.scrollIntoView({ block: "nearest" });
  }, []);
  return (
    <section ref={caja} className="vx-aula-card scroll-mb-28 space-y-3" aria-labelledby="demo-cierre">
      <h2 id="demo-cierre" className="vx-serif text-2xl sm:text-3xl">Así aprendería tu hijo en Barkley</h2>
      <ul className="list-disc space-y-1 pl-5">
        <li>Estudia a la hora que elijan, sin clases en vivo.</li>
        <li>Si se equivoca, repasa y vuelve a intentarlo.</li>
        <li>Abre el módulo siguiente cuando aprueba con 70 % o más.</li>
      </ul>
      {matriculaGratisVigente() && <p><strong>Matrícula $0</strong> hasta el 31 de diciembre.</p>}
      <div className="flex flex-wrap gap-2">
        <a href="/admision#inscripcion" className="vx-aula-btn-primario !h-12" onClick={() => medir("demo_postula")}>Postular a Admisión 2027</a>
        <a href="/es-para-mi-hijo/" className="vx-aula-btn-suave !h-12 !px-4 !text-[15px]" onClick={() => medir("demo_test")}>¿Es para mi hijo? Test de 3 minutos</a>
      </div>
    </section>
  );
}
