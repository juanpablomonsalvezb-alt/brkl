import { useEffect, useRef, useState } from "react";
import { Pause, Play } from "lucide-react";

type Pilar = "asincrono" | "brujula" | "together" | "vortice" | "umbral";
type Punto = [number, number, number];
type Cara = { puntos: Punto[]; color: string; fondo: number };
const TAU = Math.PI * 2;
const tinta = "#224962", niquel = "#a7bdc8", papel = "#d9e7e7", cobre = "#4caeae";
const secuencias: Record<Pilar, string[]> = {
  asincrono: ["Estudiar por la mañana", "Hacer una pausa", "Retomar por la tarde"],
  brujula: ["Organizar la semana", "Mover un bloque de estudio", "Retomar el plan"],
  together: ["Entrar a la sala", "Compartir un momento de silencio", "Estudiar en compañía"],
  vortice: ["Abrir el módulo", "Explorar sus recursos", "Volver al contenido"],
  umbral: ["Practicar", "Alcanzar el 70 %", "Abrir el siguiente módulo"],
};
function pintar(ctx: CanvasRenderingContext2D, id: Pilar, tiempo: number, ancho: number, alto: number) {
  const fase = tiempo % 12;
  const suave = (x: number) => { const n = Math.min(1, Math.max(0, x)); return n*n*(3-2*n); };
  const avance = suave((fase-3)/3) * (1-suave((fase-10)/2));
  const angulo = -.48 + .055*Math.sin(tiempo*TAU/12);
  const cos = Math.cos(angulo), sin = Math.sin(angulo);
  const escala = Math.min(ancho/6.5, alto/4.7);
  const proyectar = ([x,y,z]: Punto) => {
    const cerca = sin*x + cos*z;
    return [ancho*.5 + escala*(cos*x-sin*z), alto*.56 + escala*(.49*cerca-.87*y), .87*cerca+.49*y];
  };
  const caras: Cara[] = [];
  function cara(vertices: Punto[], base: string) {
    const [a,b,c] = vertices;
    const u = b.map((v,i)=>v-a[i]), v = c.map((n,i)=>n-a[i]);
    const nx=u[1]*v[2]-u[2]*v[1], ny=u[2]*v[0]-u[0]*v[2], nz=u[0]*v[1]-u[1]*v[0];
    const l=Math.hypot(nx,ny,nz)||1;
    const luz=.61+.44*Math.max(0,(-.37*nx+.85*ny+.37*nz)/l);
    const canales=[1,3,5].map(i=>Math.min(255,Math.round(parseInt(base.slice(i,i+2),16)*luz)));
    const puntos=vertices.map(p=>proyectar(p) as Punto);
    caras.push({puntos, color:'rgb('+canales.join(',')+')', fondo:puntos.reduce((sum,p)=>sum+p[2],0)/puntos.length});
  }
  function prisma(pol: number[][], y: number, h: number, color: string) {
    const inicio=caras.length;
    const superior=pol.map(([x,z])=>[x,y+h,z] as Punto);
    for(let i=0;i<pol.length;i++){const j=(i+1)%pol.length;
      cara([[pol[i][0],y,pol[i][1]],[pol[j][0],y,pol[j][1]],superior[j],superior[i]],color);}
    const lados=caras.splice(inicio).sort((a,b)=>a.fondo-b.fondo);
    caras.push(...lados);
    cara(superior.slice().reverse(),color);
  }
  function bloque(x:number,y:number,z:number,w:number,h:number,d:number,color:string) {
    prisma([[x-w/2,z-d/2],[x+w/2,z-d/2],[x+w/2,z+d/2],[x-w/2,z+d/2]],y,h,color);
  }
  function circulo(x:number,y:number,z:number,r:number,h:number,color:string,n=64) {
    prisma(Array.from({length:n},(_,i)=>[x+r*Math.cos(i*TAU/n),z+r*Math.sin(i*TAU/n)]),y,h,color);
  }
  function barra(x:number,z:number,y:number,largo:number,grosor:number,rot:number,color:string,h=.03) {
    const c=Math.cos(rot), s=Math.sin(rot);
    prisma([[0,-grosor/2],[largo,-grosor/2],[largo,grosor/2],[0,grosor/2]].map(([a,b])=>[x+a*c-b*s,z+a*s+b*c]),y,h,color);
  }
  ctx.clearRect(0,0,ancho,alto);
  const sombra=ctx.createRadialGradient(ancho*.51,alto*.68,0,ancho*.51,alto*.68,escala*3);
  sombra.addColorStop(0,"rgba(0,9,18,.79)");sombra.addColorStop(1,"rgba(0,9,18,0)");
  ctx.save();ctx.translate(0,alto*.34);ctx.scale(1,.5);ctx.fillStyle=sombra;ctx.fillRect(0,0,ancho,alto*2);ctx.restore();
  if(id==="asincrono"){
    circulo(0,-.42,0,2.10,.24,tinta);circulo(0,-.18,0,2.04,.09,niquel);circulo(0,-.08,0,1.94,.06,"#224257");
    for(let i=0;i<60;i++){const a=i*TAU/60;barra(1.80*Math.cos(a),1.80*Math.sin(a),0,i%5?.08:.20,i%5?.015:.038,a+Math.PI,i%5?niquel:papel);}
    const a=-2.2+suave(fase/3)*.83+suave((fase-7)/4)*2.5;
    barra(0,0,.1,1.50,.057,a,cobre,.05);barra(0,0,.17,.95,.10,a*.35-1.3,papel,.05);
    circulo(0,.23,0,.13,.09,niquel);
  }else if(id==="brujula"){
    bloque(0,-.34,0,4.6,.23,2.7,tinta);
    for(let i=0;i<5;i++){
      const x=-1.76+i*.88;bloque(x,-.09,0,.79,.04,2.37,"#35546a");
      for(let j=0;j<3;j++)bloque(x,.01,-.82+j*.57,.62,.09,.12,niquel);
    }
    bloque(-.88+avance*1.76,.13+.45*Math.sin(avance*Math.PI),.83,.68,.24,.42,cobre);
    circulo(-1.65,.15,-.95,.52,.12,niquel);circulo(-1.65,.28,-.95,.46,.035,tinta);
    const a=-.8+avance*1.35;barra(-1.65,-.95,.32,.36,.062,a,cobre);barra(-1.65,-.95,.32,.29,.062,a+Math.PI,papel);
  }else if(id==="together"){
    for(let i=0;i<4;i++){
      const x=i%2?1.10:-1.10,z=i<2?-.83:.83;
      bloque(x,-.3,z,1.92,.14,1.38,tinta);
      const on=suave((fase-i*.72)/1.4)*(1-suave((fase-10.5)/1.5));
      bloque(x,-.12,z,1.78,.07,1.24,on>.5?"#79979d":"#466375");
      bloque(x-.26,0,z,.43,.055,.62,papel);bloque(x+.20,.015,z,.43,.055,.62,"#d4e2dc");
      for(let j=0;j<4;j++)bloque(x-.26,.06,z-.19+j*.10,.3,.006,.016,niquel);
      circulo(x+.66,-.01,z-.4,.12,.08,tinta);circulo(x+.66,.08,z-.4,.08,.28,niquel);
      circulo(x+.66,.36,z-.4,.22,.08,on>.5?"#93ede5":tinta);
    }
  }else if(id==="vortice"){
    for(let i=0;i<4;i++){
      const x=(i-1.5)*.57*avance,y=-.52+i*(.14+.25*avance),z=(i-1.5)*.18*avance;
      bloque(x,y,z,2.55,.10,1.86,[tinta,"#509798",niquel,papel][i]);
      if(i===3){bloque(x-.65,y+.11,z,.76,.025,1.37,tinta);
        for(let j=0;j<5;j++)bloque(x+.48,y+.11,z-.53+j*.23,j===4?.62:1.02,.012,.045,niquel);
        prisma([[x-.78,z-.17],[x-.78,z+.17],[x-.50,z]],y+.15,.02,papel);}
    }
  }else{
    bloque(0,-.38,0,4.9,.22,2.3,tinta);
    for(let i=0;i<10;i++)bloque(-2.08+i*.24,-.13,.82,.17,.05,.22,i<Math.floor(7*suave(fase/4))?cobre:niquel);
    for(const x of [-1.5,.1,1.7]){
      for(const z of [-.68,.68])bloque(x,-.14,z,.18,1.72,.16,niquel);
      bloque(x,1.55,0,.18,.14,1.52,papel);
    }
    bloque(.1,-.06+1.50*avance,0,.09,1.48*(1-avance)+.04,1.17,"#488a91");
    circulo(-1.88+3.85*suave((fase-5)/4),-.12,0,.19,.13,"#a2e6dc");
  }

  ctx.lineWidth=.65;ctx.lineJoin="round";
  for(const f of caras){ctx.beginPath();f.puntos.forEach(([x,y],i)=>i?ctx.lineTo(x,y):ctx.moveTo(x,y));ctx.closePath();ctx.fillStyle=f.color;ctx.fill();ctx.strokeStyle=f.color;ctx.stroke();}
}

export function EsculturaMetodo({id}:{id:Pilar}){
  const lienzo=useRef<HTMLCanvasElement>(null);
  const [pausa,setPausa]=useState(false),[paso,setPaso]=useState(0);
  const reloj=useRef(0);
  useEffect(()=>{
    const canvas=lienzo.current,ctx=canvas?.getContext("2d");
    if(!canvas||!ctx)return;
    const movimiento=window.matchMedia("(prefers-reduced-motion: reduce)");
    let frame=0,anterior=0,visible=false,ultimoPaso=-1;
    function dibujar(ahora:number){
      frame=0;
      if(!canvas||!ctx)return;
      const {width,height}=canvas.getBoundingClientRect();
      const dpr=Math.min(window.devicePixelRatio||1,2);
      if(width<=0||height<=0)return;
      if(canvas.width!==Math.round(width*dpr)||canvas.height!==Math.round(height*dpr)){
        canvas.width=Math.round(width*dpr);canvas.height=Math.round(height*dpr);
      }
      ctx.setTransform(dpr,0,0,dpr,0,0);
      if(anterior && !pausa && !movimiento.matches)reloj.current+=Math.min(100,ahora-anterior)/1000;
      anterior=ahora;
      const tiempo=movimiento.matches?8:reloj.current;
      pintar(ctx,id,tiempo,width,height);
      const actual=Math.floor((tiempo%12)/4);
      if(actual!==ultimoPaso){ultimoPaso=actual;setPaso(actual);}
      if(visible&&!pausa&&!movimiento.matches)frame=requestAnimationFrame(dibujar);
    }
    function actualizar(){cancelAnimationFrame(frame);anterior=0;if(visible)frame=requestAnimationFrame(dibujar);}
    const observer=new IntersectionObserver(([entry])=>{visible=entry.isIntersecting;actualizar();});
    observer.observe(canvas);
    const resize=new ResizeObserver(actualizar);resize.observe(canvas);movimiento.addEventListener("change",actualizar);
    return ()=>{cancelAnimationFrame(frame);observer.disconnect();resize.disconnect();movimiento.removeEventListener("change",actualizar);};
  },[id,pausa]);
  return <figure className="bk-escultura"><canvas ref={lienzo} aria-hidden="true"/>
    <figcaption><span>{secuencias[id][paso]}</span><span className="bk-fases" aria-hidden="true">{[0,1,2].map(i=><i key={i} data-activa={i===paso}/>)}</span>
    <button type="button" aria-label={pausa?"Reanudar animación":"Pausar animación"} onClick={()=>setPausa(!pausa)}>{pausa?<Play size={16}/>:<Pause size={16}/>}</button></figcaption>
  </figure>;
}
