import { useEffect, useState } from "react";
import {
  CLAVE_LECTURA,
  LECTURA_POR_DEFECTO,
  leerLecturaGuardada,
  normalizarLectura,
  type PreferenciasLectura,
} from "@shared/lectura";

const EVENTO_LECTURA = "vx-lectura-change";

export function cargarLectura(): PreferenciasLectura {
  try {
    return leerLecturaGuardada(localStorage.getItem(CLAVE_LECTURA));
  } catch {
    return LECTURA_POR_DEFECTO;
  }
}

export function aplicarLectura(preferencias: PreferenciasLectura): void {
  const raiz = document.documentElement;
  raiz.setAttribute("data-vx-tam", preferencias.tamano);
  raiz.setAttribute("data-vx-fuente", preferencias.fuente);
  raiz.setAttribute("data-vx-contraste", preferencias.contraste);
}

export function guardarLectura(preferencias: PreferenciasLectura): void {
  try {
    localStorage.setItem(CLAVE_LECTURA, JSON.stringify(preferencias));
  } catch {
    // La preferencia se aplica aunque el almacenamiento no esté disponible.
  }
  aplicarLectura(preferencias);
  if (typeof window !== "undefined") {
    window.dispatchEvent(new CustomEvent<PreferenciasLectura>(EVENTO_LECTURA, { detail: preferencias }));
  }
}

export function useLectura(): [PreferenciasLectura, (parcial: Partial<PreferenciasLectura>) => void] {
  const [preferencias, setPreferencias] = useState(cargarLectura);

  useEffect(() => {
    if (typeof window === "undefined") return;
    const onCustom = (ev: Event) => {
      const detalle = (ev as CustomEvent<PreferenciasLectura>).detail;
      if (detalle) setPreferencias(normalizarLectura(detalle));
    };
    const onStorage = (ev: StorageEvent) => {
      if (ev.key === CLAVE_LECTURA) setPreferencias(cargarLectura());
    };
    window.addEventListener(EVENTO_LECTURA, onCustom);
    window.addEventListener("storage", onStorage);
    return () => {
      window.removeEventListener(EVENTO_LECTURA, onCustom);
      window.removeEventListener("storage", onStorage);
    };
  }, []);

  function cambiar(parcial: Partial<PreferenciasLectura>): void {
    setPreferencias((actuales) => {
      const siguientes = normalizarLectura({ ...actuales, ...parcial });
      guardarLectura(siguientes);
      return siguientes;
    });
  }

  return [preferencias, cambiar];
}