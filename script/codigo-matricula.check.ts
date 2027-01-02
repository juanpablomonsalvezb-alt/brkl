// Código de matrícula: fecha, cupos, marca no falsificable y que el código no viaje en la página.
import assert from "node:assert/strict";
import { execSync } from "node:child_process";
process.env.DATABASE_URL ||= "file::memory:";
const { CAMPANAS, conMarca, estadoCodigo, marca, normalizarCodigo, sinMarca } = await import("../server/codigoMatricula");
const antes = new Date("2027-01-16T02:59:59Z"), despues = new Date("2027-01-16T03:00:00Z");
assert.equal(normalizarCodigo(" br kl "), "BRKL");
assert.equal(normalizarCodigo({}), "");
assert.equal(estadoCodigo("BRKL", 0, antes), "vigente");
assert.equal(estadoCodigo("BRKL", 0, despues), "vencido");
assert.equal(estadoCodigo("BRKL", CAMPANAS.BRKL.cupos, antes), "agotado");
for (const malo of ["", "OTRO", "CONSTRUCTOR", "constructor", "%"]) assert.equal(estadoCodigo(malo, 0, antes), "invalido", malo);
assert.equal(sinMarca(`hola ${marca("BRKL")}`), "hola");
assert.equal(sinMarca("[CÓDIGO BRKL: matrícula $0"), "");
assert.ok(conMarca(null, "BRKL") === marca("BRKL"));
assert.equal(execSync("grep -rlw BRKL client/src shared || true").toString().trim(), "", "el código no debe estar en la página");
console.log("codigo-matricula: ok");
