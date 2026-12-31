// Aviso por correo cuando alguien completa un formulario del sitio (inscripción o reserva).
// No bloquea la respuesta al usuario: se dispara y se ignoran errores de envío.
import { PRECIOS, matriculaGratisVigente } from "../shared/precios";
import { PREOCUPACIONES, etapaDe, horasTexto, nombreCurso, semanaDe, type Plan } from "../shared/planFamilia";

const esc = (v: string) => v.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

export async function notifyByEmail(subject: string, rows: Record<string, string | undefined>): Promise<boolean> {
  // .trim(): un salto de línea invisible al final de la variable de entorno
  // (típico de `echo` al cargarlas en Vercel) rompe el header Authorization y
  // la dirección del destinatario — Resend rechaza el envío sin explicación.
  const apiKey = process.env.RESEND_API_KEY?.trim();
  const to = process.env.NOTIFY_EMAIL?.trim();
  if (!apiKey || !to) {
    console.error("Aviso no enviado: falta RESEND_API_KEY o NOTIFY_EMAIL");
    return false;
  }

  const html = `
    <div style="font-family: sans-serif; max-width: 600px; margin: 0 auto;">
      <h2 style="color: #003366;">${esc(subject)}</h2>
      <table style="width: 100%; border-collapse: collapse;">
        ${Object.entries(rows)
          .filter(([, v]) => v)
          .map(
            ([k, v]) =>
              `<tr><td style="padding:8px;border-bottom:1px solid #eee;font-weight:bold;">${esc(k)}</td><td style="padding:8px;border-bottom:1px solid #eee;white-space:pre-wrap;">${esc(String(v))}</td></tr>`,
          )
          .join("")}
      </table>
    </div>
  `;

  try {
    const res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      signal: AbortSignal.timeout(8000),
      headers: { Authorization: `Bearer ${apiKey}`, "Content-Type": "application/json" },
      body: JSON.stringify({
        from: "Barkley Online <notificaciones@barkleyinstituto.cl>",
        to: [to],
        subject,
        html,
      }),
    });
    if (!res.ok) {
      console.error("Resend rechazó el envío:", res.status, await res.text());
    } else {
      console.log("Resend aceptó el aviso interno");
    }
    return res.ok;
  } catch (err) {
    console.error("No se pudo enviar la notificación por correo:", err);
    return false;
  }
}

// Confirmación al propio apoderado/estudiante que llenó el formulario — distinto
// del aviso interno de arriba (que va al admin). Sin esto, el usuario no tiene
// ninguna señal de que su inscripción se recibió salvo la pantalla de éxito.
export async function sendConfirmationEmail(to: string, name: string) {
  const apiKey = process.env.RESEND_API_KEY?.trim();
  if (!apiKey || !to) return;
  const matriculaGratis = matriculaGratisVigente();

  const html = `
    <div style="font-family: sans-serif; max-width: 600px; margin: 0 auto; color: #3a3a3a; line-height: 1.6;">
      <h2 style="color: #003366;">¡Hola${name ? `, ${esc(name)}` : ""}!</h2>
      <p>Qué alegría tenerte con nosotros. Tu inscripción a Barkley Online quedó <strong>confirmada</strong> — diste el primer paso hacia un año escolar distinto, a tu propio ritmo, sin clases en vivo, sin horarios que te aprieten.</p>
      ${matriculaGratis ? `<p>Y tenemos una buena noticia: como te inscribiste hasta el 31 de diciembre, <strong>tu matrícula es completamente gratuita</strong>. No necesitas pagar nada hoy — el pago anual se hace a partir de <strong>febrero 2027</strong> y, si eliges cuotas, la primera es en <strong>marzo</strong>, con tiempo de sobra para organizarte.</p>` : ""}
      <p>Mientras se acerca el inicio, queremos que estés cerca de nosotros. Síguenos en <a href="https://www.instagram.com/ibarkley.cl" style="color: #003366;">Instagram</a> y <a href="https://www.tiktok.com/@barkleyonline" style="color: #003366;">TikTok</a> — ahí vamos a ir compartiendo novedades, contenido y todo lo que necesitas saber antes de que arranque el año. Revísalas seguido, así no te pierdes nada.</p>
      <p>Si tienes cualquier duda o consulta en el camino, escríbenos directo a <a href="mailto:admisiones@barkleyinstituto.cl" style="color: #003366;">admisiones@barkleyinstituto.cl</a> — estamos para ayudarte.</p>
      <p><strong>Bienvenido a Barkley. Esto recién empieza.</strong></p>
      <p style="color: #5f6156; font-size: 14px;">— El equipo de Barkley Online</p>
    </div>
  `;

  try {
    const res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      signal: AbortSignal.timeout(8000),
      headers: { Authorization: `Bearer ${apiKey}`, "Content-Type": "application/json" },
      body: JSON.stringify({
        from: "Barkley Online <notificaciones@barkleyinstituto.cl>",
        to: [to],
        subject: "¡Bienvenido a Barkley! Tu inscripción está confirmada 🎉",
        html,
      }),
    });
    if (!res.ok) {
      console.error("Resend rechazó la confirmación al usuario:", res.status, await res.text());
    } else {
      console.log("Resend aceptó la confirmación al usuario");
    }
  } catch (err) {
    console.error("No se pudo enviar la confirmación al usuario:", err);
  }
}

// Plan 2027 que la familia armó en la portada, con la guía. Solo si lo pidió y aceptó recibirlo.
export async function sendPlanEmail(p: Plan): Promise<boolean> {
  const apiKey = process.env.RESEND_API_KEY?.trim();
  if (!apiKey) return false;
  const etapa = etapaDe(p.curso), S = "https://www.barkleyinstituto.cl";
  const titulo = p.apodo ? `El 2027 de ${esc(p.apodo)}` : "El plan 2027 de tu hijo";
  const boton = (href: string, texto: string) => `<p style="margin:24px 0"><a href="${href}" style="display:inline-block;background:#0369A1;color:#fff;text-decoration:none;font-weight:bold;padding:15px 26px;border-radius:12px">${texto}</a></p>`;
  const html = `<div style="font-family:sans-serif;max-width:600px;margin:0 auto;color:#324966;line-height:1.6;font-size:16px">
    <h1 style="color:#0A192F;font-family:Georgia,serif;font-weight:normal;font-size:32px">${titulo}</h1>
    <p>${nombreCurso(p.curso)}, desde las ${p.hora}:00. Estudia ${horasTexto(etapa.horas)} horas al día.</p>
    <table style="width:100%;border-collapse:collapse">${semanaDe(p.curso).map((d) => `<tr><td style="padding:10px 0;border-bottom:1px solid #CFDCEB;font-weight:bold;color:#0A192F">${d.dia}</td><td style="padding:10px 0;border-bottom:1px solid #CFDCEB">${d.ramos.join(" y ")}</td></tr>`).join("")}</table>
    <p>Es un ejemplo: no hay horario fijo ni clases en vivo.</p>
    <h2 style="color:#0A192F;font-size:19px">${PREOCUPACIONES[p.preocupacion].texto}</h2><p>${PREOCUPACIONES[p.preocupacion].respuesta}</p>
    <h2 style="color:#0A192F;font-size:19px">Valor</h2><p>${PRECIOS.escolar} al mes en ${PRECIOS.escolarPagos}, o ${PRECIOS.escolarAnual} en un solo pago.</p>
    ${boton(`${S}/guia-examenes-libres`, "Abrir la guía de Exámenes Libres 2027")}
    <p>También puedes <a href="${S}/#clase-de-prueba" style="color:#0369A1">probar una clase</a> o <a href="${S}/admision#inscripcion" style="color:#0369A1">postular a Admisión 2027</a>.</p>
    <p style="font-size:14px">Te escribimos porque pediste este plan en nuestro sitio. Es un solo correo. <a href="${S}/privacidad" style="color:#0369A1">Privacidad</a></p></div>`;
  try {
    const res = await fetch("https://api.resend.com/emails", {
      method: "POST", signal: AbortSignal.timeout(8000),
      headers: { Authorization: `Bearer ${apiKey}`, "Content-Type": "application/json" },
      body: JSON.stringify({ from: "Barkley Online <notificaciones@barkleyinstituto.cl>", to: [p.email], subject: p.apodo ? `El 2027 de ${p.apodo}` : "El plan 2027 de tu hijo", html }),
    });
    if (!res.ok) console.error("Resend rechazó el plan:", res.status);
    return res.ok;
  } catch (err) { console.error("No se pudo enviar el plan:", err); return false; }
}

// Transporte real de las notificaciones de aprendizaje (server/notificaciones.ts).
// A diferencia de los avisos de arriba, lanza si falla: el despacho libera el
// registro de envío para reintentar en la próxima ejecución del cron.
export async function sendLearningEmail(correo: { para: string; asunto: string; texto: string; html: string }) {
  const apiKey = process.env.RESEND_API_KEY?.trim();
  if (!apiKey) throw new Error("RESEND_API_KEY no configurada");
  const res = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: { Authorization: `Bearer ${apiKey}`, "Content-Type": "application/json" },
    body: JSON.stringify({
      from: "Barkley Online <notificaciones@barkleyinstituto.cl>",
      to: [correo.para],
      subject: correo.asunto,
      text: correo.texto,
      html: correo.html,
    }),
  });
  if (!res.ok) throw new Error(`Resend rechazó el envío (${res.status})`);
}
