import { useState, type ReactNode } from "react";
import {
  ArrowLeft,
  BookOpen,
  BriefcaseBusiness,
  CalendarClock,
  CalendarDays,
  CalendarRange,
  ClipboardCheck,
  Compass,
  Home,
  LogOut,
  MessageCircle,
  MoreHorizontal,
  Target,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { Link } from "wouter";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { PreferenciasLectura } from "@/pages/vortice/PreferenciasLectura";
import { BARRA_ESTUDIANTE, GRUPOS_NAVEGACION_ESTUDIANTE, NAV_ESTUDIANTE, NAV_FAMILIA, type ItemNav } from "./navegacion";

interface VorticeShellProps {
  variante: "estudiante" | "familia";
  activo: string;
  nombre?: string | null;
  detalle?: string | null;
  tramo?: string | null;
  salirHref?: string;
  claseRaiz?: string;
  /** Menú superior flotante en vez de barra lateral (Inicio del estudiante). */
  flotante?: boolean;
  navegacion?: ItemNav[];
  children: ReactNode;
}

const ICONOS_NAV: Record<string, LucideIcon> = {
  inicio: Home,
  aula: BookOpen,
  simulador: ClipboardCheck,
  curriculo: BookOpen,
  saber: Target,
  semana: CalendarDays,
  calendario: CalendarClock,
  ano: CalendarRange,
  portafolio: BriefcaseBusiness,
  apoyo: MessageCircle,
  resumen: Compass,
  asignaturas: BookOpen,
  evaluaciones: CalendarDays,
};

function EnlaceNav({
  item,
  activo,
  alNavegar,
}: {
  item: ItemNav;
  activo: boolean;
  alNavegar?: () => void;
}) {
  const Icono = ICONOS_NAV[item.id];
  const contenido = <><Icono aria-hidden="true" size={20} /><span>{item.texto}</span></>;
  const props = {
    className: "vx-enlace-nav",
    "aria-current": activo ? "page" as const : undefined,
    onClick: alNavegar,
  };

  return item.href.includes("#")
    ? <a href={item.href} {...props}>{contenido}</a>
    : <Link href={item.href} {...props}>{contenido}</Link>;
}

export function VorticeNavegacionMovil({ variante, activo, salirHref }: Pick<VorticeShellProps, "variante" | "activo" | "salirHref">) {
  const [masAbierto, setMasAbierto] = useState(false);
  const esEstudiante = variante === "estudiante";
  const items = esEstudiante ? NAV_ESTUDIANTE : NAV_FAMILIA;
  const itemsBarra = esEstudiante ? items.filter(({ id }) => BARRA_ESTUDIANTE.includes(id)) : items;
  const itemsMas = esEstudiante ? items.filter(({ id }) => !BARRA_ESTUDIANTE.includes(id)) : [];
  const enlaceMas = (item: ItemNav) => (
    <EnlaceNav key={item.id} item={item} activo={item.id === activo} alNavegar={() => setMasAbierto(false)} />
  );
  return (
    <Sheet open={masAbierto} onOpenChange={setMasAbierto}>
      <nav className="vx-barra no-print" aria-label="Secciones" data-variante={variante}>
        {itemsBarra.map((item) => <EnlaceNav key={item.id} item={item} activo={item.id === activo} />)}
        <SheetTrigger asChild>
          <button className="vx-enlace-nav" type="button" aria-current={itemsMas.some((item) => item.id === activo) ? "page" : undefined}>
            <MoreHorizontal aria-hidden="true" size={20} />
            <span>Más</span>
          </button>
        </SheetTrigger>
      </nav>

      <SheetContent side="bottom" className="vx-editorial vx-hoja-mas" data-variante={variante} aria-describedby={undefined}>
        <SheetHeader>
          <SheetTitle>Más</SheetTitle>
        </SheetHeader>
        <nav className="vx-hoja-mas-nav" aria-label="Más secciones">
          {esEstudiante ? GRUPOS_NAVEGACION_ESTUDIANTE.map(({ titulo, secciones }) => (
            <section className="vx-mas-grupo" key={titulo}>
              <h3>{titulo}</h3>
              <div>{itemsMas.filter(({ id }) => secciones.includes(id)).map(enlaceMas)}</div>
            </section>
          )) : itemsMas.map(enlaceMas)}
          {salirHref && (
            <a className="vx-enlace-nav" href={salirHref} onClick={() => setMasAbierto(false)}>
              <LogOut aria-hidden="true" size={20} />
              <span>Salir</span>
            </a>
          )}
        </nav>
        {esEstudiante && <PreferenciasLectura />}
      </SheetContent>
    </Sheet>
  );
}

export function VorticeShell({
  variante,
  activo,
  nombre,
  detalle,
  tramo,
  salirHref,
  claseRaiz,
  flotante,
  navegacion,
  children,
}: VorticeShellProps) {
  const [cuentaAbierta, setCuentaAbierta] = useState(false);
  const esEstudiante = variante === "estudiante";
  const items = navegacion ?? (esEstudiante ? NAV_ESTUDIANTE : NAV_FAMILIA);
  const raiz = claseRaiz
    ? claseRaiz.split(/\s+/).includes("vx") ? claseRaiz : `vx ${claseRaiz}`
    : "vx";
  const inicial = nombre?.trim().charAt(0).toLocaleUpperCase() || (esEstudiante ? "E" : "A");
  const hrefMarca = navegacion?.[0]?.href ?? (esEstudiante ? "/vortice" : "/familia");

  return (
    <div className={flotante ? `${raiz} vx-flotante` : raiz} data-tramo={tramo ?? undefined}>
      <a className="vx-saltar" href="#contenido">Saltar al contenido</a>
      {flotante && (
        <header className="vx-flota">
          {navegacion && salirHref ? (
            <a className="vx-flota-marca vx-flota-volver" href={salirHref}>
              <ArrowLeft aria-hidden="true" size={18} />
              Volver al sitio web
            </a>
          ) : <Link className="vx-flota-marca" href={hrefMarca}>Barkley</Link>}
          <nav className="vx-flota-nav" aria-label="Secciones">
            {items.map((item) => <EnlaceNav key={item.id} item={item} activo={item.id === activo} />)}
          </nav>
          <Popover open={cuentaAbierta} onOpenChange={setCuentaAbierta}>
            <PopoverTrigger asChild>
              <button type="button" className="vx-flota-yo" aria-label={`Mi cuenta y preferencias${nombre ? `, ${nombre}` : ""}`}>{inicial}</button>
            </PopoverTrigger>
            <PopoverContent className="vx-editorial vx-cuenta" side="bottom" align="end" sideOffset={8} collisionPadding={12} aria-label="Mi cuenta">
              <b className="vx-cuenta-nombre">{nombre ?? (esEstudiante ? "Estudiante" : "Apoderado")}</b>
              {esEstudiante && <PreferenciasLectura />}
              {salirHref && (
                <a className="vx-cuenta-salir" href={salirHref}>
                  <LogOut aria-hidden="true" size={18} />
                  Salir
                </a>
              )}
            </PopoverContent>
          </Popover>
        </header>
      )}
      <aside className="vx-side" aria-label="Menú principal">
        <Link className="vx-brand" href={hrefMarca}>
          BARKLEY<span>{esEstudiante ? "COLEGIO ONLINE" : "FAMILIA"}</span>
        </Link>
        <nav className="vx-nav" aria-label="Secciones">
          {items.map((item) => (
            <EnlaceNav key={item.id} item={item} activo={item.id === activo} />
          ))}
        </nav>
        {esEstudiante && <PreferenciasLectura />}
        <div className="vx-me">
          <div className="vx-avatar" aria-hidden="true">{inicial}</div>
          <div><b>{nombre ?? (esEstudiante ? "Estudiante" : "Apoderado")}</b>{detalle && <small>{detalle}</small>}</div>
          {salirHref && <a href={salirHref}>Salir</a>}
        </div>
      </aside>

      {navegacion ? (
        <nav className="vx-barra no-print" aria-label="Secciones" data-variante={variante}>
          {items.map(item => <EnlaceNav key={item.id} item={item} activo={item.id === activo} />)}
          <a className="vx-enlace-nav" href={salirHref}><LogOut size={20} />Salir</a>
        </nav>
      ) : <VorticeNavegacionMovil variante={variante} activo={activo} salirHref={salirHref} />}
      <main id="contenido" tabIndex={-1} className="vx-main">{children}</main>
    </div>
  );
}
