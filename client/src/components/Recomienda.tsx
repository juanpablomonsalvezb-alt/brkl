import { useState } from "react";
import { APODO } from "@shared/planFamilia";
import "./recomienda.css";

const CLAVE = "bk_recomienda";
/** Nombre de quien recomendó, si la familia llegó por su enlace (/?de=Carla). Vive solo en esta pestaña. */
export function quienRecomienda(): string {
  try {
    const de = new URLSearchParams(location.search).get("de")?.trim() ?? "";
    if (APODO.test(de)) sessionStorage.setItem(CLAVE, de);
    return sessionStorage.getItem(CLAVE) ?? "";
  } catch { return ""; }
}

export function Recomienda() {
  const [nombre, setNombre] = useState("");
  const [aviso, setAviso] = useState("");
  const de = nombre.trim();
  const url = `https://www.barkleyinstituto.cl/?de=${encodeURIComponent(de)}`;

  const compartir = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!APODO.test(de)) { setAviso("Escribe tu nombre, solo con letras."); return; }
    const text = "Mira este colegio online. Puedes probar una clase y armar el 2027 de tu hijo, sin registrarte.";
    try {
      if (navigator.share) { await navigator.share({ title: "Barkley, Colegio Online", text, url }); setAviso("Gracias por recomendarnos."); return; }
      await navigator.clipboard.writeText(`${text} ${url}`);
      setAviso("Copiamos el mensaje con tu enlace. Pégalo donde quieras.");
    } catch (err) {
      if ((err as Error).name !== "AbortError") setAviso(`Copia tu enlace: ${url}`);
    }
  };

  return (
    <section className="rec" id="recomienda" aria-labelledby="rec-titulo">
      <div>
        <h2 id="rec-titulo">¿Conoces a una familia que lo necesita?</h2>
        <p>Escribe tu nombre y comparte tu enlace. Si esa familia postula, sabremos que llegó gracias a ti. No te pedimos los datos de nadie más.</p>
      </div>
      <form onSubmit={compartir}>
        <label htmlFor="rec-nombre">Tu nombre</label>
        <input id="rec-nombre" value={nombre} onChange={(e) => { setNombre(e.target.value); setAviso(""); }} maxLength={20} autoComplete="given-name" />
        <button>Compartir mi enlace</button>
        <p role="status">{aviso}</p>
      </form>
    </section>
  );
}
