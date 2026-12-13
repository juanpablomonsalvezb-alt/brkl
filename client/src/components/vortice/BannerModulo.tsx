import { miniaturaAsignatura } from "./miniaturaAsignatura";
import "./banner-modulo.css";

const fotos: Record<string, string> = {
  "ciencias-naturales": "ciencias", "ciencias-media": "ciencias", lenguaje: "lengua",
  historia: "historia", matematica: "matematica", ingles: "ingles", filosofia: "filosofia",
  "educacion-ciudadana": "ciudadana", electivo: "electivo",
};

export function BannerModulo({ modulo, asignatura, curso, slug, media }: {
  modulo: string;
  asignatura: string;
  curso?: string;
  slug?: string;
  media?: boolean;
}) {
  const arte = miniaturaAsignatura(slug ?? "", asignatura, media ? "media" : null);
  const foto = arte && fotos[arte];
  const archivo = foto === "ciencias" ? "microscopio-biologia.webp" : `asig-${foto}.jpg`;
  return (
    <section className="vx-banner-modulo" data-asignatura={arte ?? undefined} aria-label={modulo}>
      <div className="vx-banner-modulo-texto">
        <p>{[asignatura, curso].filter(Boolean).join(" · ")}</p>
        <h2>{modulo}</h2>
      </div>
      {foto && <img className="vx-banner-foto" src={`/images/vortice/${archivo}`} alt="" />}
    </section>
  );
}
