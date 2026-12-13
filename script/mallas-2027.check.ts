import assert from "node:assert/strict";
import {readFileSync} from "node:fs";
import {PDFDocument} from "pdf-lib";
import datos from "../client/src/data/mallas/mallas-12-cursos.json";
import {MALLAS_CURRICULARES} from "../client/src/data/mallas/mallasCurriculares";

assert.equal(MALLAS_CURRICULARES.length,12);
let asignaturas=0, contenidos=0;
const meses: Record<string,number[]> = {
  "Marzo a junio":[3,4,5,6], "Marzo y abril":[3,4], "Mayo y junio":[5,6],
  "Julio y agosto":[7,8], Julio:[7], Agosto:[8],
};
for(const nivel of MALLAS_CURRICULARES){
  const fuente=datos[nivel.nivelId];
  assert.equal(nivel.asignaturas.length,fuente.length);
  const cierre=nivel.calendario.filter(b=>/repaso/i.test(b.etiqueta));
  assert.equal(cierre.length,1);
  assert.equal(cierre[0].fechas,nivel.nivelId==="4m"?"1 al 15 de septiembre":"1 de septiembre al 15 de octubre");
  for(const [i,asig] of nivel.asignaturas.entries()){
    asignaturas++;
    contenidos+=asig.oas.length;
    const identidad=({oaCodigo,unidad,titulo}:{oaCodigo:string;unidad:string;titulo:string})=>[oaCodigo,unidad,titulo];
    assert.deepEqual(asig.oas.map(identidad),fuente[i].oas.map(identidad));
    const bloques=new Map(asig.oas.map(o=>[o.unidad,o.periodo]));
    assert.deepEqual([...bloques.values()].flatMap(p=>meses[p]),[3,4,5,6,7,8],nivel.nombre+" · "+asig.nombre);
    for(const oa of asig.oas) {
      assert.equal(oa.periodo,bloques.get(oa.unidad));
      assert.equal(oa.semestre,meses[oa.periodo][0]<7?"S1":"S2");
    }
  }
  const slug=nivel.nivelId.replace("b","-basico").replace("m","-medio");
  const pdf=await PDFDocument.load(readFileSync("client/public/mallas-pdf/malla-"+slug+".pdf"));
  assert.equal(pdf.getPageCount(),1);
}
const general=await PDFDocument.load(readFileSync("client/public/docs/malla-curricular-barkley.pdf"));
assert.equal(general.getPageCount(),12);
console.log("Mallas 2027 verificadas", {asignaturas,contenidos});
