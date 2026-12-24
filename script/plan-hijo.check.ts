// El plan por curso debe calzar con las asignaturas que el MINEDUC examina y con las fechas de cierre.
import assert from "node:assert/strict";
import { CURSOS_PLAN, planDe } from "../shared/planHijo";

assert.equal(CURSOS_PLAN.length, 12);
assert.ok(!planDe("4-basico")!.asignaturas.includes("Inglés"));
assert.ok(planDe("5-basico")!.asignaturas.includes("Inglés"), "desde 5.º básico se rinde Inglés");
assert.equal(planDe("2-medio")!.asignaturas.length, 5);
assert.equal(planDe("3-medio")!.asignaturas.length, 6);
assert.ok(planDe("1-basico")!.unaSolaPrueba && !planDe("5-basico")!.unaSolaPrueba);
assert.match(planDe("4-medio")!.etapas.at(-1)!.cuando, /15 de septiembre/);
assert.match(planDe("3-medio")!.etapas.at(-1)!.cuando, /15 de octubre/);
assert.equal(planDe("13-medio"), null);
console.log("plan-hijo: ok");
