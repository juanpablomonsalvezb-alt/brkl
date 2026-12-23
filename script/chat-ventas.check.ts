// Chat de ventas: respuestas de respaldo correctas, sin correos inventados y con otro modelo si el primero se agota.
import assert from "node:assert/strict";
process.env.GROQ_API_KEY = "prueba";
const { correoEscrito, registerSalesChatRoutes, respuestaSinModelo } = await import("../server/salesChatRoutes");
const { PRECIOS } = await import("../shared/precios");

const antes = Date.parse("2026-12-31T12:00:00-03:00"), despues = Date.parse("2027-01-02T12:00:00-03:00");
assert.ok(respuestaSinModelo("¿Cuánto cuesta?", antes).includes(PRECIOS.escolar));
assert.match(respuestaSinModelo("precio", antes), /gratis/);
assert.doesNotMatch(respuestaSinModelo("precio", despues), /gratis/);
assert.match(respuestaSinModelo("¿Son reconocidos por el Mineduc?"), /tampoco/);
assert.match(respuestaSinModelo("¿Qué pasa si reprueba?"), /no se repiten el mismo año/);
assert.match(respuestaSinModelo("Quiero ver la plataforma"), /vortice\/demo/);
assert.match(respuestaSinModelo("asdf"), /preguntas-frecuentes/);

assert.ok(correoEscrito("Ana@ejemplo.cl", ["soy Ana", "ana@ejemplo.cl"]));
assert.ok(!correoEscrito("inventado@ejemplo.cl", ["quiero inscribirme"]));
assert.ok(!correoEscrito("", ["x"]));

let manejador: any;
registerSalesChatRoutes({ post: (_r: string, _l: unknown, fn: unknown) => { manejador = fn; } } as any);
const preguntar = async (message: string) => {
  let salida: any;
  const res = { status: () => res, json: (b: unknown) => { salida = b; return res; } };
  await manejador({ body: { message } }, res);
  return salida.response as string;
};
const original = console.error;
console.error = () => {};
const usados: string[] = [];
globalThis.fetch = (async (_u: string, o: any) => {
  usados.push(JSON.parse(o.body).model);
  return usados.length === 1 ? new Response("límite", { status: 429 }) : Response.json({ choices: [{ message: { content: "Hola" } }] });
}) as any;
assert.equal(await preguntar("hola"), "Hola");
assert.equal(new Set(usados).size, 2);

globalThis.fetch = (async () => Response.json({ choices: [{ message: { content: "Puedo enviarte la guía" } }] })) as any;
assert.match(await preguntar("¿cómo inscribo?"), /guia-examenes-libres/);

globalThis.fetch = (async () => new Response("límite", { status: 429 })) as any;
assert.match(await preguntar("¿tienen demo?"), /vortice\/demo/);

globalThis.fetch = (async () => Response.json({ choices: [{ message: { tool_calls: [{ function: { name: "registrar_interesado", arguments: '{"nombre":"Ana","email":"inventado@ejemplo.cl"}' } }] } }] })) as any;
assert.match(await preguntar("quiero inscribirme"), /necesito tu nombre/);
console.error = original;
console.log("chat-ventas: ok");
process.exit(0);
