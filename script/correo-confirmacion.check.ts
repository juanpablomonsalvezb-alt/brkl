// El correo de confirmación no deja pasar HTML escrito en el formulario público.
import assert from "node:assert/strict";

process.env.RESEND_API_KEY = "clave-de-prueba";
let html = "";
globalThis.fetch = (async (_url: unknown, init: { body: string }) => {
  html = JSON.parse(init.body).html;
  return { ok: true, status: 200, text: async () => "", json: async () => ({}) };
}) as unknown as typeof fetch;

const { sendConfirmationEmail } = await import("../server/notify");
await sendConfirmationEmail("destino@example.test", '<a href="//ejemplo.test">Paga aquí</a>');
assert.ok(html.includes("&lt;a href=&quot;//ejemplo.test&quot;&gt;"), "el nombre llega escapado");
assert.ok(!html.includes('<a href="//ejemplo.test"'), "sin enlace inyectado");
console.log("correo-confirmacion: ok");
