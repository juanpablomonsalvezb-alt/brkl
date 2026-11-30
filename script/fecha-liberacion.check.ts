// Fecha de liberación y año académico iguales en cualquier zona del proceso o del navegador.
import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import { readFileSync } from "node:fs";
import { CHILE_TZ, midnightIn, ymdIn } from "../server/calendarUtils";
import { anioAcademico, CONFIG_POR_DEFECTO } from "../server/calendarConfig";
import { diaLiberacion } from "../shared/fechaLiberacion";

const ZONAS = ["America/Los_Angeles", "Asia/Tokyo"];
if (!process.env.FECHA_LIBERACION_HIJO) {
  for (const TZ of ZONAS) {
    const r = spawnSync(process.execPath, ["--import", "tsx", "script/fecha-liberacion.check.ts"],
      { encoding: "utf8", env: { ...process.env, TZ, FECHA_LIBERACION_HIJO: "1" } });
    assert.equal(r.status, 0, `${TZ}: ${r.stderr}`);
  }
  console.log("fecha-liberacion: ok");
} else {
  // Los mismos días que antes: módulo 1, módulo 8 (tras la semana general) y módulo 16.
  const casos: [number, number, string][] = [
    [1, 1, "2026-03-11"], [1, 2, "2026-03-13"], [1, 3, "2026-03-18"], [1, 4, "2026-03-20"],
    [8, 1, "2026-06-24"], [16, 1, "2026-10-21"],
  ];
  for (const [modulo, evaluacion, dia] of casos) {
    assert.equal(diaLiberacion(modulo, evaluacion), dia);
    assert.equal(ymdIn(CHILE_TZ, midnightIn(CHILE_TZ, dia)), dia, "el servidor guarda ese día en Chile");
    const [y, m, d] = dia.split("-").map(Number);
    assert.equal(new Date(y, m - 1, d).getDate(), d, "el navegador muestra el mismo día");
  }
  assert.equal(anioAcademico(CONFIG_POR_DEFECTO), 2026);
  assert.equal(anioAcademico({ ...CONFIG_POR_DEFECTO, programStartDate: midnightIn(CHILE_TZ, "2027-01-01") }), 2027);

  for (const a of ["server/evaluationLinksRoutes.ts", "client/src/pages/EvaluationLinksAdmin.tsx"]) {
    const s = readFileSync(a, "utf8");
    assert.match(s, /diaLiberacion\(/, a);
    assert.doesNotMatch(s, /new Date\(2026/, a);
  }
  assert.match(readFileSync("server/routes.ts", "utf8"), /academicYear: anioAcademico\(config\)/);
  assert.match(readFileSync("client/src/pages/CoursePlayer.tsx", "utf8"), /Programa \{calendarData\.academicYear\}/);
}
