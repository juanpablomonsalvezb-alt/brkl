// Punto único para buscar la clave de una pregunta escrita en el código de las lecciones (solo servidor).
import { buscarClaveInglesServidor } from "./catalogoIngles1a4";
import { buscarClave1bServidor } from "./claves1bServidor";
import { buscarClave1mServidor } from "./claves1mServidor";
import { buscarClave2bServidor } from "./claves2bServidor";
import { buscarClave2mServidor } from "./claves2mServidor";
import { buscarClave3bServidor } from "./claves3bServidor";
import { buscarClave3mServidor } from "./claves3mServidor";
import { buscarClave4bServidor } from "./claves4bServidor";
import { buscarClave4mServidor } from "./claves4mServidor";
import { buscarClave5bServidor } from "./claves5bServidor";
import { buscarClave6bServidor } from "./claves6bServidor";
import { buscarClave7bServidor } from "./claves7bServidor";
import { buscarClave8bServidor } from "./claves8bServidor";

const BUSCADORES = [
  buscarClave5bServidor, buscarClave6bServidor, buscarClave4bServidor, buscarClave3bServidor, buscarClave7bServidor,
  buscarClave8bServidor, buscarClave1mServidor, buscarClave2mServidor, buscarClave3mServidor, buscarClave4mServidor,
  buscarClave2bServidor, buscarClave1bServidor, buscarClaveInglesServidor,
];

export function buscarClaveServidor(preguntaId: string): { correcta: string; explicacion: string } | null {
  for (const buscar of BUSCADORES) {
    const clave = buscar(preguntaId);
    if (clave) return clave;
  }
  return null;
}
