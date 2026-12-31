import { useEffect, useRef, useState } from "react";
import { VolumeX, Play } from "lucide-react";

const NAVY = "#14294B";
const GOLD = "#F6CE86";

const FORMATOS = {
  horizontal: { base: "/videos/que-es-barkley", poster: "/videos/que-es-barkley-poster.webp", ratio: "16 / 9" },
  movil: { base: "/videos/que-es-barkley-movil", poster: "/videos/que-es-barkley-movil-poster.webp", ratio: "1080 / 832" },
};

/**
 * Video de 3 minutos que explica qué es Barkley. Se descarga recién cuando el módulo se acerca a la pantalla,
 * corre sin sonido mientras está visible y se pausa al salir. En celular usa
 * un corte con los subtítulos grandes debajo. Con el sonido activo aparecen los controles. Con "reducir movimiento" activo no arranca sola.
 */
export function IntroVideo() {
  const ref = useRef<HTMLVideoElement>(null);
  const [movil, setMovil] = useState(() => typeof window !== "undefined" && window.matchMedia("(max-width: 767px)").matches);
  const [cargado, setCargado] = useState(false);
  const [silencio, setSilencio] = useState(true);
  const [enPausa, setEnPausa] = useState(true);
  const yaConSonido = useRef(false);
  const enVista = useRef(false);
  const reducirMovimiento = typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const f = movil ? FORMATOS.movil : FORMATOS.horizontal;

  useEffect(() => {
    const mq = window.matchMedia("(max-width: 767px)");
    const cambio = () => setMovil(mq.matches);
    mq.addEventListener("change", cambio);
    return () => mq.removeEventListener("change", cambio);
  }, []);

  useEffect(() => {
    const v = ref.current;
    if (!v) return;
    const cerca = new IntersectionObserver(([e]) => { if (e.isIntersecting) setCargado(true); }, { rootMargin: "400px 0px" });
    const visible = new IntersectionObserver(([e]) => {
      enVista.current = e.intersectionRatio >= 0.5;
      if (reducirMovimiento) return;
      if (enVista.current) v.play().catch(() => {});
      else v.pause();
    }, { threshold: [0, 0.5] });
    cerca.observe(v);
    visible.observe(v);
    return () => { cerca.disconnect(); visible.disconnect(); };
  }, [reducirMovimiento, movil]);

  const activarSonido = () => {
    const v = ref.current;
    if (!v) return;
    if (!yaConSonido.current) {
      // La primera vez que activan el sonido, el video parte desde el inicio para escucharlo completo.
      yaConSonido.current = true;
      v.currentTime = 0;
    }
    v.muted = false;
    v.play().catch(() => {});
  };

  // Las fuentes se agregan recién al acercarse: el navegador necesita load() para tomarlas.
  useEffect(() => { if (cargado) ref.current?.load(); }, [cargado, movil]);

  const reproducir = () => { setCargado(true); ref.current?.play().catch(() => {}); };

  const botonSonido = (
    <button type="button" onClick={activarSonido}
      style={{ ...(movil ? { width: "100%", marginTop: 14, justifyContent: "center" } : { position: "absolute" as const, right: 14, bottom: 14 }), display: "flex", alignItems: "center", gap: 8, border: "none", borderRadius: 999, padding: "12px 18px", background: movil ? GOLD : "rgba(0,11,28,.82)", color: movil ? NAVY : "#fff", fontSize: 15, fontWeight: 700, cursor: "pointer" }}>
      <VolumeX style={{ width: 18, height: 18 }} aria-hidden="true" /> Activar sonido
    </button>
  );

  return (
    <section id="intro-video" aria-label="Conoce Barkley en 3 minutos" style={{ background: "#1A312C", padding: movil ? "28px 12px 36px" : "56px 24px 64px" }}>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "VideoObject",
            name: "Conoce Barkley en 3 minutos: colegio online de 1.º básico a 4.º medio",
            description: "Qué es Barkley, para quién es y cómo se estudia sin clases en vivo. Recorrido por Vórtice, Umbral, Brújula, Together, tutor y Portal Familia, y los cuatro pasos de los Exámenes Libres del MINEDUC.",
            thumbnailUrl: "https://www.barkleyinstituto.cl/videos/que-es-barkley-poster.webp",
            uploadDate: "2026-12-31T18:00:00-03:00",
            duration: "PT3M12S",
            contentUrl: "https://www.barkleyinstituto.cl/videos/que-es-barkley.mp4",
            embedUrl: "https://www.barkleyinstituto.cl/#intro-video",
          }),
        }}
      />
      <div style={{ maxWidth: movil ? 640 : 1180, margin: "0 auto" }}>
        <p style={{ margin: "0 0 16px", textAlign: "center", color: GOLD, fontSize: 13, fontWeight: 700, letterSpacing: "0.18em", textTransform: "uppercase" }}>
          Conoce Barkley en 3 minutos
        </p>
        <div style={{ position: "relative", aspectRatio: f.ratio, maxHeight: movil ? "80vh" : undefined, margin: "0 auto", borderRadius: movil ? 18 : 24, overflow: "hidden", boxShadow: "0 30px 80px rgba(0,0,0,.45)", background: NAVY }}>
          <video
            key={f.base}
            ref={ref}
            poster={f.poster}
            muted
            loop
            controls={!silencio}
            onVolumeChange={(e) => setSilencio(e.currentTarget.muted)}
            playsInline
            preload="none"
            onLoadedData={(e) => { if (enVista.current && !reducirMovimiento) e.currentTarget.play().catch(() => {}); }}
            onPlay={() => setEnPausa(false)}
            onPause={() => setEnPausa(true)}
            aria-label="Video de presentación de Barkley"
            style={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }}
          >
            {cargado && <source src={`${f.base}.mp4`} type="video/mp4" />}
          </video>
          {enPausa && reducirMovimiento && (
            <button type="button" onClick={reproducir} aria-label="Reproducir video"
              style={{ position: "absolute", inset: 0, margin: "auto", width: 84, height: 84, borderRadius: "50%", border: "none", background: GOLD, color: NAVY, display: "flex", alignItems: "center", justifyContent: "center", cursor: "pointer" }}>
              <Play style={{ width: 34, height: 34, marginLeft: 4 }} fill={NAVY} />
            </button>
          )}
          {!movil && silencio && botonSonido}
        </div>
        {/* En celular va debajo: encima taparía los subtítulos. */}
        {movil && silencio && botonSonido}
      </div>
    </section>
  );
}
