// «Arma el 2027»: todas las asignaturas salen en la semana y el correo no acepta texto arbitrario ni envíos sin permiso.
import assert from "node:assert/strict";
import { CURSOS, etapaDe, horasTexto, planSchema, semanaDe } from "../shared/planFamilia";
for (const c of CURSOS) assert.deepEqual(new Set(semanaDe(c).flatMap((d) => d.ramos)), new Set(etapaDe(c).ramos), c);
assert.equal(horasTexto(etapaDe("5° Básico").horas), "2 a 2,5");
assert.equal(horasTexto(etapaDe("4° Medio").horas, 5), "15");
const ok = { email: "a@b.cl", curso: "5° Básico", hora: 10, preocupacion: "ayuda", apodo: "Ñato José", acepta: true };
assert.ok(planSchema.safeParse(ok).success);
for (const malo of [{ acepta: false }, { apodo: "gana en www.x.cl" }, { apodo: "<b>" }, { hora: 3 }, { curso: "9° Básico" }, { email: "x" }]) assert.ok(!planSchema.safeParse({ ...ok, ...malo }).success, JSON.stringify(malo));
console.log("plan-familia: ok");
