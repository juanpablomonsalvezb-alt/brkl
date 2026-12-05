// Catálogo de figuras parametrizadas (SVG y HTML) para el Modo Libro Editorial de Vórtice.
// 100 % estilizado con tokens --vx-* (cero verde) y reutilizable en todos los cursos y asignaturas.
import { useState } from "react";
import type { FiguraLibroSpec } from "@shared/libroEditorial";

function JarroFraccionSvg({ spec }: { spec: Extract<FiguraLibroSpec, { tipo: "jarro_fraccion" }> }) {
  const [partes, setPartes] = useState<number>(spec.graduaciones[0]?.den ?? spec.denominadorFijo);
  const ratio = spec.numeradorFijo / spec.denominadorFijo;
  const prod = spec.numeradorFijo * partes;
  const calzaExacto = prod % spec.denominadorFijo === 0;
  const numeradorExacto = prod / spec.denominadorFijo;

  const yTop = 36;
  const yBottom = 216;
  const altura = yBottom - yTop;
  const yNivel = yBottom - ratio * altura;
  const marcaInferior = Math.floor(ratio * partes);
  const marcaSuperior = Math.ceil(ratio * partes);
  const nombreGraduacion = spec.graduaciones.find((g) => g.den === partes)?.nombre.toLowerCase() ?? `${partes} partes`;

  return (
    <figure className="vx-libro-figura">
      <div className="vx-libro-figura-head">
        <span className="vx-libro-figura-rotulo">{spec.rotulo}</span>
      </div>

      <div className="vx-libro-controles-fig vx-libro-no-print" role="group" aria-label="Graduación del recipiente">
        {spec.graduaciones.map((op) => (
          <button
            key={op.den}
            type="button"
            className="vx-libro-chip"
            aria-pressed={partes === op.den}
            onClick={() => setPartes(op.den)}
          >
            {op.nombre} (1/{op.den})
          </button>
        ))}
      </div>

      <svg
        viewBox="0 0 620 248"
        className="w-full h-auto"
        role="img"
        aria-label={`Jarro medidor graduado en ${partes} partes iguales con ${spec.numeradorFijo}/${spec.denominadorFijo} ${spec.unidadTexto} de ${spec.liquidoTexto}`}
      >
        <path d="M 216 62 C 252 62, 254 156, 216 156" fill="none" stroke="var(--vx-ink)" strokeWidth="4.5" strokeLinecap="round" />
        <path d="M 216 62 C 252 62, 254 156, 216 156" fill="none" stroke="var(--vx-card)" strokeWidth="1.5" strokeLinecap="round" />
        <path
          d={`M 60 ${yTop} L 76 ${yTop + 14} L 76 ${yBottom - 10} Q 76 ${yBottom} 88 ${yBottom} L 204 ${yBottom} Q 216 ${yBottom} 216 ${yBottom - 10} L 216 ${yTop} Z`}
          fill="var(--vx-card)"
          stroke="var(--vx-ink)"
          strokeWidth="2.2"
          strokeLinejoin="round"
        />
        <path
          d={`M 78 ${yNivel} Q 112 ${yNivel - 4} 146 ${yNivel} T 214 ${yNivel} L 214 ${yBottom - 10} Q 214 ${yBottom - 2} 204 ${yBottom - 2} L 88 ${yBottom - 2} Q 78 ${yBottom - 2} 78 ${yBottom - 10} Z`}
          fill="var(--vx-naranja)"
          fillOpacity="0.28"
        />
        <path d={`M 78 ${yNivel} Q 112 ${yNivel - 4} 146 ${yNivel} T 214 ${yNivel}`} fill="none" stroke="var(--vx-naranja)" strokeWidth="3" />
        <line x1="90" y1={yTop + 18} x2="90" y2={yBottom - 16} stroke="var(--vx-card)" strokeWidth="3.5" strokeLinecap="round" opacity="0.65" />

        {Array.from({ length: partes + 1 }, (_, i) => {
          const y = yBottom - (i / partes) * altura;
          const coincide = calzaExacto && i === numeradorExacto;
          return (
            <g key={i}>
              <line
                x1={coincide ? 68 : 76}
                y1={y}
                x2={coincide ? 224 : 216}
                y2={y}
                stroke={coincide ? "var(--vx-primary)" : "var(--vx-ink-soft)"}
                strokeWidth={coincide ? 2.6 : 1}
                strokeDasharray={coincide || i === 0 || i === partes ? undefined : "4 3"}
                opacity={coincide || i === 0 || i === partes ? 1 : 0.6}
              />
              {(i === 0 || i === partes || coincide || partes <= 6) && (
                <text
                  x={i === partes ? "52" : "60"}
                  y={y + 4}
                  textAnchor="end"
                  fontSize="12"
                  fontWeight={coincide ? "700" : "500"}
                  fill={coincide ? "var(--vx-primary)" : "var(--vx-ink-soft)"}
                >
                  {i === 0 ? "0" : i === partes ? `1 ${spec.unidadTexto}` : `${i}/${partes}`}
                </text>
              )}
            </g>
          );
        })}

        <g transform="translate(274, 58)">
          <text x="0" y="0" fontSize="11.5" fontWeight="700" letterSpacing="0.8" fill="var(--vx-muted)">
            GRADUACIÓN ACTUAL: {partes} PARTES IGUALES
          </text>
          {calzaExacto ? (
            <>
              <text x="0" y="40" fontSize="25" fontWeight="700" fill="var(--vx-primary)">
                {spec.numeradorFijo}/{spec.denominadorFijo} {spec.unidadTexto} = {numeradorExacto}/{partes} {spec.unidadTexto}
              </text>
              <text x="0" y="72" fontSize="14" fill="var(--vx-ink)">
                La superficie del {spec.liquidoTexto} coincide exactamente
              </text>
              <text x="0" y="92" fontSize="14" fill="var(--vx-ink)">
                con la marca {numeradorExacto}/{partes}. La cantidad no cambia.
              </text>
              <rect x="0" y="112" width="322" height="34" rx="8" fill="var(--vx-primary-soft)" />
              <text x="14" y="134" fontSize="13" fontWeight="600" fill="var(--vx-primary)">
                Factor exacto: ×{partes / spec.denominadorFijo} en numerador y denominador.
              </text>
            </>
          ) : (
            <>
              <text x="0" y="38" fontSize="19" fontWeight="700" fill="var(--vx-naranja-text)">
                No coincide con ninguna marca
              </text>
              <text x="0" y="68" fontSize="14" fill="var(--vx-ink)">
                El nivel queda entre {marcaInferior}/{partes} y {marcaSuperior}/{partes} ({spec.unidadTexto}).
              </text>
              <text x="0" y="90" fontSize="14" fill="var(--vx-ink)">
                Por eso no podemos leer {spec.numeradorFijo}/{spec.denominadorFijo} {spec.unidadTexto} exacto
              </text>
              <text x="0" y="110" fontSize="14" fill="var(--vx-ink)">
                usando {nombreGraduacion}.
              </text>
            </>
          )}
        </g>
      </svg>

      <figcaption className="vx-libro-figura-pie">{spec.pie}</figcaption>
    </figure>
  );
}

function RectasParalelasSvg({ spec }: { spec: Extract<FiguraLibroSpec, { tipo: "rectas_paralelas" }> }) {
  const [idxFam, setIdxFam] = useState(0);
  const familia = spec.familias[idxFam] ?? spec.familias[0];
  const xInicio = 78;
  const largo = 430;
  const ratio = familia.numerador / familia.denominador;
  const xGuia = xInicio + ratio * largo;

  return (
    <figure className="vx-libro-figura">
      <div className="vx-libro-figura-head">
        <span className="vx-libro-figura-rotulo">{spec.rotulo}</span>
      </div>

      {spec.familias.length > 1 && (
        <div className="vx-libro-controles-fig vx-libro-no-print" role="group" aria-label="Elegir familia en la recta">
          {spec.familias.map((f, i) => (
            <button
              key={f.etiqueta}
              type="button"
              className="vx-libro-chip"
              aria-pressed={idxFam === i}
              onClick={() => setIdxFam(i)}
            >
              {f.etiqueta}
            </button>
          ))}
        </div>
      )}

      <svg
        viewBox={`0 0 560 ${familia.rectas.length * 48 + 34}`}
        className="w-full h-auto"
        role="img"
        aria-label={`Rectas numéricas paralelas para ${familia.etiqueta}`}
      >
        <line x1={xGuia} y1={12} x2={xGuia} y2={familia.rectas.length * 48 + 10} stroke="var(--vx-naranja)" strokeWidth="2" strokeDasharray="5 4" />
        {familia.rectas.map((den, rowIdx) => {
          const y = 34 + rowIdx * 48;
          const numEquiv = Math.round(ratio * den);
          return (
            <g key={den}>
              <text x="14" y={y + 4} fontSize="12" fontWeight="600" fill="var(--vx-muted)">
                {den} partes
              </text>
              <line x1={xInicio} y1={y} x2={xInicio + largo} y2={y} stroke="var(--vx-ink)" strokeWidth="1.8" />
              {Array.from({ length: den + 1 }, (_, k) => {
                const x = xInicio + (k / den) * largo;
                const esEquiv = k === numEquiv;
                return (
                  <g key={k}>
                    <line
                      x1={x}
                      y1={y - (esEquiv ? 9 : 5)}
                      x2={x}
                      y2={y + (esEquiv ? 9 : 5)}
                      stroke={esEquiv ? "var(--vx-primary)" : "var(--vx-ink-soft)"}
                      strokeWidth={esEquiv ? 2.5 : 1.2}
                    />
                    {esEquiv && (
                      <>
                        <circle cx={x} cy={y} r="5.5" fill="var(--vx-primary)" />
                        <text x={x} y={y - 13} textAnchor="middle" fontSize="13" fontWeight="700" fill="var(--vx-primary)">
                          {numEquiv}/{den}
                        </text>
                      </>
                    )}
                    {k === 0 && <text x={x} y={y + 19} textAnchor="middle" fontSize="11" fill="var(--vx-muted)">0</text>}
                    {k === den && <text x={x} y={y + 19} textAnchor="middle" fontSize="11" fill="var(--vx-muted)">1</text>}
                  </g>
                );
              })}
            </g>
          );
        })}
      </svg>

      <figcaption className="vx-libro-figura-pie">{spec.pie}</figcaption>
    </figure>
  );
}

function ArcosFraccionSvg({ spec }: { spec: Extract<FiguraLibroSpec, { tipo: "arcos_fraccion" }> }) {
  const anchoTotal = spec.paneles.length === 1 ? 304 : 600;
  return (
    <figure className="vx-libro-figura">
      <div className="vx-libro-figura-head">
        <span className="vx-libro-figura-rotulo">{spec.rotulo}</span>
      </div>
      <svg viewBox={`0 0 ${anchoTotal} 184`} className="w-full h-auto" role="img" aria-label={spec.rotulo}>
        <defs>
          <marker id="vx-flecha-pri" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
            <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--vx-primary)" />
          </marker>
          <marker id="vx-flecha-nar" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
            <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--vx-naranja)" />
          </marker>
        </defs>
        {spec.paneles.map((p, idx) => {
          const ox = idx === 0 ? 8 : 312;
          const esNaranja = p.color === "naranja";
          const colorTexto = esNaranja ? "var(--vx-naranja-text)" : "var(--vx-primary)";
          const colorLinea = esNaranja ? "var(--vx-naranja)" : "var(--vx-primary)";
          const colorSoft = esNaranja ? "var(--vx-naranja-soft)" : "var(--vx-primary-soft)";
          const marker = esNaranja ? "url(#vx-flecha-nar)" : "url(#vx-flecha-pri)";
          return (
            <g key={p.titulo} transform={`translate(${ox}, 0)`}>
              <rect x="0" y="8" width="280" height="168" rx="12" fill="var(--vx-card)" stroke="var(--vx-line)" />
              <text x="140" y="30" textAnchor="middle" fontSize="11.5" fontWeight="700" letterSpacing="0.8" fill={colorTexto}>
                {p.titulo}
              </text>
              <path d="M 88 64 Q 140 34 190 64" fill="none" stroke={colorLinea} strokeWidth="2" markerEnd={marker} />
              <rect x="122" y="38" width="36" height="20" rx="10" fill={colorSoft} />
              <text x="140" y="52" textAnchor="middle" fontSize="12.5" fontWeight="700" fill={colorTexto}>{p.operacion}</text>

              <text x="82" y="84" textAnchor="middle" fontSize="22" fontWeight="700" fill="var(--vx-ink)">{p.origenN}</text>
              <line x1="64" y1="93" x2="100" y2="93" stroke="var(--vx-ink)" strokeWidth="2" />
              <text x="82" y="117" textAnchor="middle" fontSize="22" fontWeight="700" fill="var(--vx-ink)">{p.origenD}</text>

              <text x="140" y="101" textAnchor="middle" fontSize="22" fontWeight="600" fill="var(--vx-muted)">=</text>

              <text x="198" y="84" textAnchor="middle" fontSize="22" fontWeight="700" fill={colorTexto}>{p.destinoN}</text>
              <line x1="180" y1="93" x2="216" y2="93" stroke={colorLinea} strokeWidth="2" />
              <text x="198" y="117" textAnchor="middle" fontSize="22" fontWeight="700" fill={colorTexto}>{p.destinoD}</text>

              <path d="M 88 126 Q 140 156 190 126" fill="none" stroke={colorLinea} strokeWidth="2" markerEnd={marker} />
              <rect x="122" y="138" width="36" height="20" rx="10" fill={colorSoft} />
              <text x="140" y="152" textAnchor="middle" fontSize="12.5" fontWeight="700" fill={colorTexto}>{p.operacion}</text>
            </g>
          );
        })}
      </svg>
      <figcaption className="vx-libro-figura-pie">{spec.pie}</figcaption>
    </figure>
  );
}

function BarrasComparacionSvg({ spec }: { spec: Extract<FiguraLibroSpec, { tipo: "barras_comparacion" }> }) {
  const largo = 356;
  const alto = spec.barras.length * 56 + 16;
  return (
    <figure className="vx-libro-figura">
      <div className="vx-libro-figura-head">
        <span className="vx-libro-figura-rotulo">{spec.rotulo}</span>
      </div>
      <svg viewBox={`0 0 540 ${alto}`} className={`w-full h-auto${spec.barras.every((b) => b.etiqueta.length <= 9) ? " vx-fig-barras" : ""}`} role="img" aria-label={spec.rotulo}>
        {spec.barras.map((b, rowIdx) => {
          const y = 16 + rowIdx * 56;
          const fillColor = b.color === "naranja" ? "var(--vx-naranja)" : "var(--vx-primary)";
          const textColor = b.color === "naranja" ? "var(--vx-naranja-text)" : "var(--vx-primary)";
          return (
            <g key={b.etiqueta}>
              <text x="10" y={y + 18} fontSize="13.5" fontWeight="700" fill={textColor}>{b.etiqueta}</text>
              {Array.from({ length: spec.totalPartes }, (_, i) => (
                <rect
                  key={i}
                  x={164 + i * (largo / spec.totalPartes)}
                  y={y}
                  width={Math.max(4, largo / spec.totalPartes - 2)}
                  height={28}
                  rx="3"
                  fill={i < b.pintadas ? fillColor : "var(--vx-card)"}
                  stroke="var(--vx-line-strong)"
                  strokeWidth="1"
                />
              ))}
            </g>
          );
        })}
      </svg>
      <figcaption className="vx-libro-figura-pie">{spec.pie}</figcaption>
    </figure>
  );
}

function RectaNumericaSvg({ spec }: { spec: Extract<FiguraLibroSpec, { tipo: "recta_numerica" }> }) {
  const x0 = 56;
  const ancho = 448;
  const span = Math.max(1e-6, spec.max - spec.min);
  const mapX = (v: number) => x0 + ((v - spec.min) / span) * ancho;
  const ticks: number[] = [];
  for (let v = spec.min; v <= spec.max + 1e-9; v += spec.paso) {
    ticks.push(Number(v.toFixed(4)));
  }

  // En móvil se agranda el texto solo si los rótulos tienen espacio para no pisarse.
  const xs = spec.puntos.map((p) => mapX(p.valor)).sort((a, b) => a - b);
  const holgada =
    Math.max(...ticks.map((v) => agrupar(v).length)) * 12 <= ancho / Math.max(1, ticks.length - 1) &&
    xs.every((x, i) => i === 0 || x - xs[i - 1] >= 60);

  return (
    <figure className="vx-libro-figura">
      <div className="vx-libro-figura-head">
        <span className="vx-libro-figura-rotulo">{spec.rotulo}</span>
      </div>
      <svg viewBox="0 0 560 110" className={`vx-fig-svg-recta w-full h-auto${holgada ? " vx-fig-recta" : ""}`} role="img" aria-label={spec.rotulo}>
        <line x1={x0} y1={68} x2={x0 + ancho} y2={68} stroke="var(--vx-ink)" strokeWidth="2" />
        {ticks.map((v) => {
          const x = mapX(v);
          return (
            <g key={v}>
              <line x1={x} y1={62} x2={x} y2={74} stroke="var(--vx-ink-soft)" strokeWidth={v === 0 ? 2 : 1.2} />
              <text x={x} y={92} textAnchor="middle" fontSize="11" fill="var(--vx-muted)">{agrupar(v)}</text>
            </g>
          );
        })}
        {spec.salto && (
          <g>
            <path
              d={`M ${mapX(spec.salto.desde)} 62 Q ${(mapX(spec.salto.desde) + mapX(spec.salto.hasta)) / 2} 18 ${mapX(spec.salto.hasta)} 62`}
              fill="none"
              stroke="var(--vx-naranja)"
              strokeWidth="2"
              strokeDasharray="4 3"
            />
            <text
              x={(mapX(spec.salto.desde) + mapX(spec.salto.hasta)) / 2}
              y={24}
              textAnchor="middle"
              fontSize="12"
              fontWeight="700"
              fill="var(--vx-naranja-text)"
            >
              {spec.salto.etiqueta}
            </text>
          </g>
        )}
        {spec.puntos.map((p) => {
          const x = mapX(p.valor);
          const color = p.color === "naranja" ? "var(--vx-naranja-text)" : "var(--vx-primary)";
          return (
            <g key={`${p.valor}-${p.etiqueta}`}>
              <circle cx={x} cy={68} r="6" fill={color} />
              <text x={x} y={p.arriba ? 32 : 50} textAnchor="middle" fontSize="12.5" fontWeight="700" fill={color} paintOrder="stroke" stroke="var(--vx-card)" strokeWidth={4} strokeLinejoin="round">{p.etiqueta}</text>
            </g>
          );
        })}
      </svg>
      <figcaption className="vx-libro-figura-pie">{spec.pie}</figcaption>
    </figure>
  );
}

function PlanoCartesianoSvg({ spec }: { spec: Extract<FiguraLibroSpec, { tipo: "plano_cartesiano" }> }) {
  const cx = 180;
  const cy = 120;
  const escala = 100 / spec.rango;
  const mapX = (x: number) => cx + x * escala;
  const mapY = (y: number) => cy - y * escala;

  return (
    <figure className="vx-libro-figura">
      <div className="vx-libro-figura-head">
        <span className="vx-libro-figura-rotulo">{spec.rotulo}</span>
      </div>
      <svg viewBox="0 0 360 240" className="w-full max-w-md mx-auto h-auto" role="img" aria-label={spec.rotulo}>
        <line x1={30} y1={cy} x2={330} y2={cy} stroke="var(--vx-line-strong)" strokeWidth="1.6" />
        <line x1={cx} y1={14} x2={cx} y2={226} stroke="var(--vx-line-strong)" strokeWidth="1.6" />
        <text x={334} y={cy + 4} fontSize="11" fill="var(--vx-muted)">x</text>
        <text x={cx + 6} y={20} fontSize="11" fill="var(--vx-muted)">y</text>
        {spec.recta && (
          <>
            <line
              x1={mapX(-spec.rango)}
              y1={mapY(spec.recta.pendiente * -spec.rango + spec.recta.intercepto)}
              x2={mapX(spec.rango)}
              y2={mapY(spec.recta.pendiente * spec.rango + spec.recta.intercepto)}
              stroke="var(--vx-primary)"
              strokeWidth="2.4"
            />
            <text x={24} y={28} fontSize="12" fontWeight="700" fill="var(--vx-primary)">{spec.recta.etiqueta}</text>
          </>
        )}
        {spec.puntos.map((p) => (
          <g key={p.etiqueta}>
            <circle cx={mapX(p.x)} cy={mapY(p.y)} r="5" fill="var(--vx-naranja-text)" />
            <text x={mapX(p.x) + 8} y={mapY(p.y) - 6} fontSize="11.5" fontWeight="600" fill="var(--vx-ink)">
              {p.etiqueta}
            </text>
          </g>
        ))}
      </svg>
      <figcaption className="vx-libro-figura-pie">{spec.pie}</figcaption>
    </figure>
  );
}

function LineaTiempoSvg({ spec }: { spec: Extract<FiguraLibroSpec, { tipo: "linea_tiempo" }> }) {
  return (
    <figure className="vx-libro-figura">
      <div className="vx-libro-figura-head">
        <span className="vx-libro-figura-rotulo">{spec.rotulo}</span>
      </div>
      <ol className="vx-libro-pasos" style={{ marginTop: 4 }}>
        {spec.hitos.map((h) => (
          <li key={`${h.fecha}-${h.titulo}`}>
            <span className="vx-libro-paso-num" style={{ minWidth: 52 }}>{h.fecha}</span>
            <span><strong>{h.titulo}:</strong> {h.detalle}</span>
          </li>
        ))}
      </ol>
      <figcaption className="vx-libro-figura-pie">{spec.pie}</figcaption>
    </figure>
  );
}

function EsquemaConceptosSvg({ spec }: { spec: Extract<FiguraLibroSpec, { tipo: "esquema_conceptos" }> }) {
  const n = spec.nodos.length;
  return (
    <figure className="vx-libro-figura">
      <div className="vx-libro-figura-head">
        <span className="vx-libro-figura-rotulo">{spec.rotulo}</span>
      </div>
      <div className="grid gap-3" style={{ gridTemplateColumns: `repeat(auto-fit, minmax(min(${n === 4 ? 260 : 150}px, 100%), 1fr))` }}>
        {spec.nodos.map((nodo, idx) => (
          <div
            key={nodo.titulo}
            className="rounded-xl p-3"
            style={{
              background: nodo.destacado ? "var(--vx-primary-soft)" : "var(--vx-card)",
              border: `1px solid ${nodo.destacado ? "var(--vx-primary)" : "var(--vx-line)"}`,
            }}
          >
            <p className="font-mono text-xs font-semibold" style={{ color: "var(--vx-primary)", margin: "0 0 4px", textAlign: "left" }}>
              0{idx + 1} · {nodo.titulo}
            </p>
            <p className="text-xs" style={{ color: "var(--vx-ink-soft)", margin: 0, lineHeight: 1.5 }}>{nodo.detalle}</p>
          </div>
        ))}
      </div>
      <figcaption className="vx-libro-figura-pie">{spec.pie}</figcaption>
    </figure>
  );
}

function IlustracionAnotadaFigura({ spec }: { spec: Extract<FiguraLibroSpec, { tipo: "ilustracion_anotada" }> }) {
  const [activo, setActivo] = useState<number>(spec.etiquetas[0]?.numero ?? 1);

  return (
    <figure className="vx-libro-figura">
      <div className="vx-libro-figura-head">
        <span className="vx-libro-figura-rotulo">{spec.rotulo}</span>
        <span style={{ fontSize: 12, color: "var(--vx-muted)" }}>Toca cada número para explorar</span>
      </div>

      <div
        style={{
          position: "relative",
          width: "100%",
          borderRadius: 14,
          overflow: "hidden",
          border: "1px solid var(--vx-line, #E6E0D6)",
          background: "#FAF8F5",
        }}
      >
        <img
          src={spec.imagenSrc}
          alt={spec.imagenAlt}
          style={{ width: "100%", height: "auto", display: "block" }}
          loading="lazy"
        />
        {spec.etiquetas.map((et) => {
          const esActivo = activo === et.numero;
          return (
            <button
              key={et.numero}
              type="button"
              onClick={() => setActivo(et.numero)}
              aria-label={`${et.numero}. ${et.titulo}`}
              aria-pressed={esActivo}
              style={{
                position: "absolute",
                left: `${et.xPct}%`,
                top: `${et.yPct}%`,
                transform: "translate(-50%, -50%)",
                width: esActivo ? 34 : 28,
                height: esActivo ? 34 : 28,
                borderRadius: "999px",
                border: "2.5px solid #FFFFFF",
                background: esActivo ? "var(--vx-accent, #C85A32)" : "var(--vx-primary, #1A4B8C)",
                color: "#FFFFFF",
                fontWeight: 700,
                fontSize: esActivo ? 14 : 12.5,
                cursor: "pointer",
                boxShadow: esActivo
                  ? "0 0 0 5px rgba(200, 90, 50, 0.28), 0 4px 12px rgba(20,23,31,0.22)"
                  : "0 2px 8px rgba(20,23,31,0.24)",
                transition: "all 150ms ease",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              {et.numero}
            </button>
          );
        })}
      </div>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(150px, 1fr))",
          gap: 10,
          marginTop: 14,
        }}
      >
        {spec.etiquetas.map((et) => {
          const esActivo = activo === et.numero;
          return (
            <button
              key={et.numero}
              type="button"
              onClick={() => setActivo(et.numero)}
              style={{
                textAlign: "left",
                padding: "10px 12px",
                borderRadius: 10,
                border: `1.5px solid ${esActivo ? "var(--vx-accent, #C85A32)" : "var(--vx-line, #E6E0D6)"}`,
                background: esActivo ? "#FFF6F2" : "#FFFFFF",
                cursor: "pointer",
                transition: "border-color 140ms ease, background 140ms ease",
              }}
            >
              <div style={{ display: "flex", alignItems: "center", gap: 6, marginBottom: 4 }}>
                <span
                  style={{
                    width: 20,
                    height: 20,
                    borderRadius: "999px",
                    background: esActivo ? "var(--vx-accent, #C85A32)" : "var(--vx-primary, #1A4B8C)",
                    color: "#FFFFFF",
                    fontSize: 11,
                    fontWeight: 700,
                    display: "inline-flex",
                    alignItems: "center",
                    justifyContent: "center",
                    flexShrink: 0,
                  }}
                >
                  {et.numero}
                </span>
                <strong style={{ fontSize: 13, color: "var(--vx-ink, #14171F)" }}>{et.titulo}</strong>
              </div>
              <p style={{ margin: 0, fontSize: 12.5, lineHeight: 1.45, color: "var(--vx-muted, #525A6B)", textAlign: "left" }}>
                {et.detalle}
              </p>
            </button>
          );
        })}
      </div>

      <figcaption className="vx-libro-figura-pie">{spec.pie}</figcaption>
    </figure>
  );
}

// 10000 en adelante se agrupa de tres en tres con espacio, como en el texto de las guías.
const agrupar = (v: number, desde = 10000) =>
  Math.abs(v) >= desde ? String(v).replace(/\B(?=(\d{3})+(?!\d))/g, "\u00a0") : String(v).replace(".", ",");

// Evita que un número como 10 000 000 se corte entre dos líneas.
const sinCorte = (t: string) => t.replace(/(\d) (?=\d{3}(?!\d))/g, "$1\u00a0");

function ModeloAreaFigura({ spec }: { spec: Extract<FiguraLibroSpec, { tipo: "modelo_area" }> }) {
  const n = (v: number) => agrupar(v, 1000);
  const suma = (xs: number[]) => xs.reduce((a, b) => a + b, 0);
  const ancho = suma(spec.columnas);
  const alto = suma(spec.filas);
  const maxCol = Math.max(...spec.columnas);
  const maxFila = Math.max(...spec.filas);
  const parciales = spec.filas.flatMap((f) => spec.columnas.map((c) => f * c));
  return (
    <figure className="vx-libro-figura">
      <div className="vx-libro-figura-head">
        <span className="vx-libro-figura-rotulo">{spec.rotulo}</span>
      </div>
      <table className="vx-fig-area" aria-label={`Modelo de área de ${n(ancho)} por ${n(alto)}`}>
        <colgroup>
          <col style={{ width: "3.6em" }} />
          {spec.columnas.map((c, i) => (
            // Proporción aproximada, con un mínimo para que la parte chica siga siendo legible.
            <col key={i} style={{ width: `${(Math.max(0.55, c / maxCol) / suma(spec.columnas.map((x) => Math.max(0.55, x / maxCol)))) * 80}%` }} />
          ))}
        </colgroup>
        <thead>
          <tr>
            <th scope="col">×</th>
            {spec.columnas.map((c, i) => <th key={i} scope="col">{n(c)}</th>)}
          </tr>
        </thead>
        <tbody>
          {spec.filas.map((f, i) => (
            <tr key={i}>
              <th scope="row">{n(f)}</th>
              {spec.columnas.map((c, j) => (
                <td key={j} data-alterna={(i + j) % 2} style={{ height: Math.round(54 + 40 * (f / maxFila)) }}>
                  <span>{spec.columnas.length > 1 ? `${n(f)} × ${n(c)}` : `${n(c)} × ${n(f)}`}</span>
                  <strong>{n(f * c)}</strong>
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
      <p className="vx-fig-area-total">
        {n(ancho)} × {n(alto)} = {parciales.length > 1 && <>{parciales.map(n).join(" + ")} = </>}<strong>{n(alto * ancho)}</strong>
      </p>
      <figcaption className="vx-libro-figura-pie">{spec.pie}</figcaption>
    </figure>
  );
}

function FlujoPasosFigura({ spec }: { spec: Extract<FiguraLibroSpec, { tipo: "flujo_pasos" }> }) {
  return (
    <figure className="vx-libro-figura">
      <div className="vx-libro-figura-head">
        <span className="vx-libro-figura-rotulo">{spec.rotulo}</span>
      </div>
      <ol className="vx-fig-flujo" aria-label={spec.rotulo}>
        {spec.pasos.map((p, i) => {
          const desde = p.foco ? p.expresion.indexOf(p.foco) : -1;
          return (
            <li key={i}>
              <span className="vx-fig-flujo-etiqueta">{p.etiqueta}</span>
              <span className="vx-fig-flujo-expresion">
                {desde < 0 ? sinCorte(p.expresion) : (
                  <>{sinCorte(p.expresion.slice(0, desde))}<mark>{sinCorte(p.foco!)}</mark>{sinCorte(p.expresion.slice(desde + p.foco!.length))}</>
                )}
              </span>
              {p.detalle && <span className="vx-fig-flujo-detalle">{p.detalle}</span>}
            </li>
          );
        })}
      </ol>
      <figcaption className="vx-libro-figura-pie">{spec.pie}</figcaption>
    </figure>
  );
}

export default function FigurasLibroSvg({ spec }: { spec: FiguraLibroSpec }) {
  switch (spec.tipo) {
    case "jarro_fraccion":
      return <JarroFraccionSvg spec={spec} />;
    case "rectas_paralelas":
      return <RectasParalelasSvg spec={spec} />;
    case "arcos_fraccion":
      return <ArcosFraccionSvg spec={spec} />;
    case "barras_comparacion":
      return <BarrasComparacionSvg spec={spec} />;
    case "recta_numerica":
      return <RectaNumericaSvg spec={spec} />;
    case "plano_cartesiano":
      return <PlanoCartesianoSvg spec={spec} />;
    case "linea_tiempo":
      return <LineaTiempoSvg spec={spec} />;
    case "esquema_conceptos":
      return <EsquemaConceptosSvg spec={spec} />;
    case "ilustracion_anotada":
      return <IlustracionAnotadaFigura spec={spec} />;
    case "modelo_area":
      return <ModeloAreaFigura spec={spec} />;
    case "flujo_pasos":
      return <FlujoPasosFigura spec={spec} />;
  }
}
