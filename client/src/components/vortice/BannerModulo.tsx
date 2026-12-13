import { BookOpen } from "lucide-react";
import { miniaturaAsignatura } from "./miniaturaAsignatura";
import "./banner-modulo.css";

export function BannerModulo({ modulo, asignatura, curso, slug, media }: {
  modulo: string;
  asignatura: string;
  curso?: string;
  slug?: string;
  media?: boolean;
}) {
  const arte = miniaturaAsignatura(slug ?? "", asignatura, media ? "media" : null);
  return (
    <section className="vx-banner-modulo" data-asignatura={arte ?? undefined} aria-label={modulo}>
      <div className="vx-banner-modulo-texto">
        <p>{[asignatura, curso].filter(Boolean).join(" · ")}</p>
        <h2>{modulo}</h2>
      </div>
      <div className="vx-banner-modulo-arte" aria-hidden="true">
        {arte ? <img src={`/images/vortice/asignaturas/${arte}-400.webp`}
          srcSet={`/images/vortice/asignaturas/${arte}-400.webp 400w, /images/vortice/asignaturas/${arte}-800.webp 800w`}
          sizes="(max-width: 520px) 112px, 220px" alt="" width={400} height={300} decoding="async" />
          : <BookOpen />}
      </div>
    </section>
  );
}
