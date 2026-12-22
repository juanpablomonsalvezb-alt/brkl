// Las luces navideñas encienden y apagan, sin pasar de 3 destellos por segundo (WCAG 2.3.1).
import assert from "node:assert/strict";
import { encendido } from "../client/src/components/guirnaldaViva";

for (let i = 0; i < 64; i++) {
  const subidas: number[] = [];
  let previa = encendido(i, 0) > 0.5;
  for (let t = 0.01; t < 40; t += 0.01) {
    const ahora = encendido(i, t) > 0.5;
    if (ahora && !previa) subidas.push(t);
    previa = ahora;
  }
  assert.ok(subidas.length >= 8, `la luz ${i} casi no cambia`);
  subidas.forEach((t, n) => assert.ok(!(subidas[n + 3] - t < 1), `la luz ${i} destella demasiado rápido`));
}
console.log("guirnalda-destellos: ok");
