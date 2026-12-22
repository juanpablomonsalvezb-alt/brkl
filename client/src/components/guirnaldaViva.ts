/**
 * Guirnalda navideña animada en un solo canvas: el pino se mece, las esferas cuelgan como péndulos,
 * las luces encienden y apagan por secuencias y cae nieve. Medidas en píxeles de la foto (baldosa de 1120).
 */
const BALDOSA = 1120;
const CAIDA = 80;
const ESFERA = { ancho: 97, alto: 106, diametro: 91 };
const LUCES = 16;
const PROGRAMA_S = 5;

/** Altura del cable: alta en los bordes de la baldosa (anclas), baja al centro. */
const cable = (x: number) => 30 + CAIDA * (1 - Math.abs(2 * (x / BALDOSA) - 1) ** 2);

// [posición 0 a 1, diámetro, distancia del cable al centro, 0 dorada | 1 roja]
const ESFERAS = [
  [0.085, 48, 34, 1], [0.19, 56, 34, 0], [0.418, 64, 38, 1], [0.5, 84, 52, 0],
  [0.582, 64, 38, 1], [0.81, 56, 34, 0], [0.915, 48, 34, 1],
] as const;

const azar = (n: number) => {
  const s = Math.sin(n * 127.1) * 43758.5453;
  return s - Math.floor(s);
};

/** Encendido deseado (0 a 1) de la luz `i`. Cada programa dura 5 s; ninguna luz supera 2 destellos por segundo. */
export function encendido(i: number, t: number): number {
  switch (Math.floor(t / PROGRAMA_S) % 4) {
    case 0: return Math.sin(i * 0.55 - t * 4) > 0 ? 1 : 0; // ola que recorre la guirnalda
    case 1: return (i + Math.floor(t / 0.7)) % 2; // alternadas
    case 2: return azar(i * 31 + Math.floor(t * 1.6 + azar(i))) > 0.5 ? 1 : 0; // destellos sueltos
    default: return 0.55 + 0.45 * Math.sin(t * 2.4); // todas respiran juntas
  }
}

function cargar(src: string): Promise<HTMLImageElement> {
  const img = new Image();
  img.src = src;
  return img.decode().then(() => img);
}

function lienzo(ancho: number, alto: number) {
  const c = document.createElement("canvas");
  c.width = Math.max(1, Math.round(ancho));
  c.height = Math.max(1, Math.round(alto));
  return c;
}

function halo(radio: number, nucleo: string, borde: string) {
  const c = lienzo(radio * 2, radio * 2);
  const g = c.getContext("2d")!;
  const d = g.createRadialGradient(radio, radio, 0, radio, radio, radio);
  d.addColorStop(0, "#FFFBEA");
  d.addColorStop(0.13, nucleo);
  d.addColorStop(0.32, borde);
  d.addColorStop(1, "rgba(255,120,20,0)");
  g.fillStyle = d;
  g.fillRect(0, 0, c.width, c.height);
  return c;
}

/** Inicia la escena y devuelve la función que la detiene. */
export function animarGuirnalda(canvas: HTMLCanvasElement): () => void {
  const ctx = canvas.getContext("2d");
  const zona = canvas.parentElement;
  if (!ctx || !zona) return () => {};
  const quieta = window.matchMedia("(prefers-reduced-motion: reduce)");

  let pino: HTMLImageElement, esferas: HTMLImageElement, pinoEscalado: HTMLCanvasElement, brillo: HTMLCanvasElement;
  let k = 1, dpr = 1, anchoB = 1, copias: number[] = [];
  let bolas: { x: number; y: number; esc: number; tipo: number; luz: number; ang: number; vel: number }[] = [];
  let luces: { x: number; y: number; nivel: number; indice: number }[] = [];
  let copos: { x: number; y: number; r: number; v: number; fase: number }[] = [];
  let cuadro = 0, previo = 0, t = 0, visible = true, lista = false, viva = true;

  function medir() {
    if (!lista) return;
    dpr = Math.min(2, window.devicePixelRatio || 1);
    const w = zona!.clientWidth, h = zona!.clientHeight;
    canvas.width = Math.round(w * dpr);
    canvas.height = Math.round(h * dpr);
    anchoB = Math.round((w <= 640 ? 400 : 560) * dpr);
    k = anchoB / BALDOSA;
    pinoEscalado = lienzo(anchoB, pino.naturalHeight * k);
    const p = pinoEscalado.getContext("2d")!;
    p.drawImage(pino, 0, 0, pinoEscalado.width, pinoEscalado.height);
    // Atenúa el pino para que se note cuando una luz enciende.
    p.globalCompositeOperation = "source-atop";
    p.fillStyle = "rgba(4,10,18,0.3)";
    p.fillRect(0, 0, pinoEscalado.width, pinoEscalado.height);
    brillo = halo(Math.round(62 * k), "rgba(255,206,110,1)", "rgba(255,150,45,0.42)");

    const lados = Math.ceil(canvas.width / 2 / anchoB);
    copias = Array.from({ length: lados * 2 }, (_, i) => Math.round(canvas.width / 2) + (i - lados) * anchoB);
    luces = copias.flatMap((origen, c) => Array.from({ length: LUCES }, (_, i) => {
      const x = ((i + 0.5) / LUCES) * BALDOSA;
      return { x: origen + x * k, y: (cable(x) + [-15, 12, -3, 22][i % 4]) * k, nivel: 0, indice: c * LUCES + i };
    }));
    bolas = copias.flatMap((origen) => ESFERAS.map(([f, diametro, baja, tipo]) => {
      const x = f * BALDOSA, esc = (diametro / ESFERA.diametro) * k, px = origen + x * k;
      const luz = luces.reduce((m, l, i) => (Math.abs(l.x - px) < Math.abs(luces[m].x - px) ? i : m), 0);
      return { x: px, y: (cable(x) + baja) * k - (ESFERA.alto * esc) / 2, esc, tipo, luz, ang: 0, vel: 0 };
    }));
    copos = Array.from({ length: Math.round(w / 20) }, (_, i) => ({
      x: azar(i + 1) * canvas.width, y: azar(i + 77) * canvas.height,
      r: (0.7 + azar(i + 5) * 1.5) * dpr, v: (9 + azar(i + 9) * 16) * dpr, fase: azar(i + 3) * 6.3,
    }));
    if (quieta.matches) luces.forEach((l) => { l.nivel = 1; });
    pintar();
  }

  /** Ráfaga que avanza de izquierda a derecha, entre -1 y 1. */
  const viento = (x: number) => {
    const u = x / dpr / 260;
    return 0.6 * Math.sin(t * 1.5 - u) + 0.4 * Math.sin(t * 2.7 - u * 1.7 + 1);
  };

  function avanzar(dt: number) {
    t += dt;
    for (const l of luces) l.nivel += (encendido(l.indice, t) - l.nivel) * (1 - Math.exp(-dt * 11));
    for (const b of bolas) {
      b.vel += (-26 * b.ang - 0.9 * b.vel + viento(b.x) * 5.5) * dt;
      b.ang += b.vel * dt;
    }
    for (const c of copos) {
      c.y += c.v * dt;
      c.x += (viento(c.x) * 10 + Math.sin(t + c.fase) * 6) * dpr * dt;
      if (c.y > canvas.height + c.r) { c.y = -c.r; c.x = Math.random() * canvas.width; }
    }
  }

  /** Vaivén vertical del pino: cero en las anclas, máximo al centro de cada onda. */
  function vaiven(x: number) {
    if (quieta.matches) return 0;
    const f = (((x - copias[0]) % anchoB) + anchoB) % anchoB / anchoB;
    return viento(x) * 3.2 * dpr * Math.sin(Math.PI * f);
  }

  function pintar() {
    const c = ctx!;
    c.setTransform(1, 0, 0, 1, 0, 0);
    c.clearRect(0, 0, canvas.width, canvas.height);
    const paso = 6;
    for (const origen of copias) {
      for (let x = 0; x < anchoB; x += paso) {
        const dx = origen + x, a = Math.min(paso, anchoB - x);
        if (dx + a < 0 || dx > canvas.width) continue;
        c.drawImage(pinoEscalado, x, 0, a, pinoEscalado.height, dx, vaiven(dx), a, pinoEscalado.height);
      }
    }
    for (const b of bolas) {
      c.setTransform(b.esc, 0, 0, b.esc, b.x, b.y + vaiven(b.x));
      c.rotate(b.ang);
      c.drawImage(esferas, b.tipo * ESFERA.ancho, 0, ESFERA.ancho, ESFERA.alto, -ESFERA.ancho / 2, 0, ESFERA.ancho, ESFERA.alto);
      // Reflejo de la luz vecina sobre la esfera.
      c.globalCompositeOperation = "lighter";
      c.globalAlpha = luces[b.luz].nivel * 0.4;
      c.drawImage(brillo, -34, 8, 56, 56);
      c.globalAlpha = 1;
      c.globalCompositeOperation = "source-over";
    }
    c.setTransform(1, 0, 0, 1, 0, 0);
    for (const l of luces) {
      const y = l.y + vaiven(l.x);
      c.fillStyle = "#8A6A34"; // ampolleta apagada
      c.beginPath();
      c.arc(l.x, y, 5 * k, 0, 7);
      c.fill();
      c.globalCompositeOperation = "lighter";
      c.globalAlpha = l.nivel;
      const lado = brillo.width * (0.75 + 0.25 * l.nivel);
      c.drawImage(brillo, l.x - lado / 2, y - lado / 2, lado, lado);
      c.globalAlpha = 1;
      c.globalCompositeOperation = "source-over";
    }
    if (quieta.matches) return;
    c.fillStyle = "#FFFFFF";
    for (const s of copos) {
      // Se desvanece al llegar abajo: la franja no tiene fondo que la corte.
      c.globalAlpha = (0.3 + 0.25 * (s.r / dpr)) * Math.min(1, Math.max(0, (canvas.height - s.y) / (canvas.height * 0.35)));
      c.beginPath();
      c.arc(s.x, s.y, s.r, 0, 7);
      c.fill();
    }
    c.globalAlpha = 1;
  }

  function ciclo(ahora: number) {
    cuadro = 0;
    avanzar(Math.min(0.04, (ahora - previo) / 1000 || 0));
    previo = ahora;
    pintar();
    arrancar();
  }
  function arrancar() {
    if (viva && lista && visible && !quieta.matches && !cuadro) cuadro = requestAnimationFrame(ciclo);
  }

  /** El puntero empuja las esferas que roza. */
  function empujar(e: PointerEvent) {
    const r = canvas.getBoundingClientRect();
    const x = (e.clientX - r.left) * dpr, impulso = Math.max(-14, Math.min(14, e.movementX));
    for (const b of bolas) {
      if (Math.abs(b.x - x) < 34 * dpr) b.vel = Math.max(-3.2, Math.min(3.2, b.vel - impulso * 0.14));
    }
  }
  function cambioMovimiento() {
    medir();
    arrancar();
  }

  const tamano = new ResizeObserver(medir);
  const vista = new IntersectionObserver(([e]) => {
    visible = e.isIntersecting;
    arrancar();
    if (!visible) { cancelAnimationFrame(cuadro); cuadro = 0; }
  });
  Promise.all([cargar("/images/navidad-pino.webp"), cargar("/images/navidad-esferas.webp")]).then(([p, e]) => {
    if (!viva) return;
    [pino, esferas, lista] = [p, e, true];
    medir();
    tamano.observe(zona);
    vista.observe(zona);
    zona.addEventListener("pointermove", empujar);
    quieta.addEventListener("change", cambioMovimiento);
    arrancar();
  }).catch(() => { /* sin imágenes queda la franja con el saludo */ });

  return () => {
    viva = false;
    cancelAnimationFrame(cuadro);
    tamano.disconnect();
    vista.disconnect();
    zona.removeEventListener("pointermove", empujar);
    quieta.removeEventListener("change", cambioMovimiento);
  };
}
