// La guía escrita del curso nunca puede ser la de otra asignatura.
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { leccionesGuiaModulo, type LeccionUniversalPiloto } from "@shared/aulaUniversal";

const l = (oaId: string, modulo: string) => ({ oaId, modulo }) as LeccionUniversalPiloto;
const ciencias = {
  asignatura: { levelSubjectId: "5b-ciencias" },
  lecciones: [l("a", "Módulo 1"), l("b", "Módulo 1"), l("c", "Módulo 2")],
};

assert.deepEqual(leccionesGuiaModulo(ciencias, "5b-matematica"), [], "guía de otra asignatura");
assert.deepEqual(leccionesGuiaModulo(ciencias, undefined), []);
assert.deepEqual(leccionesGuiaModulo(undefined, "5b-ciencias"), []);
assert.deepEqual(leccionesGuiaModulo({ lecciones: ciencias.lecciones, asignatura: null }, "5b-ciencias"), []);
assert.deepEqual(leccionesGuiaModulo({ ...ciencias, lecciones: [] }, "5b-ciencias"), []);
assert.deepEqual(leccionesGuiaModulo(ciencias, "5b-ciencias").map((x) => x.oaId), ["a", "b"]);

const player = readFileSync("client/src/pages/CoursePlayer.tsx", "utf8");
assert.match(player, /aula\/piloto\?levelSubjectId=/, "la consulta debe pedir la asignatura del curso");
assert.match(player, /leccionesGuiaModulo\(guiaPilotoQuery\.data, levelSubjectId\)/);
console.log("guia-asignatura: ok");
