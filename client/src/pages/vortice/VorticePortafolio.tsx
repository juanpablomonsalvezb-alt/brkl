import { useState } from "react";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Empty, EmptyDescription, EmptyHeader, EmptyMedia, EmptyTitle } from "@/components/ui/empty";
import { Item, ItemActions, ItemContent, ItemDescription, ItemGroup, ItemMedia, ItemTitle } from "@/components/ui/item";
import { Skeleton } from "@/components/ui/skeleton";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { ClipboardCheck, ExternalLink, FileText, Link2, Plus, Trash2 } from "lucide-react";
import StateBlock from "@/components/vortice/StateBlock";
import { VorticeShell } from "@/components/vortice/VorticeShell";
import { EntregaTutor } from "@/components/vortice/EntregaTutor";
import { SinSesion } from "./SinSesion";
import { useInicioDatos } from "./useInicioDatos";
import "./vortice.css";

const VISIBILIDAD = {
  privada: ["Privada", "var(--vx-surface)", "var(--vx-ink-soft)"],
  tutor: ["Tutor", "var(--vx-primary-soft)", "var(--vx-primary)"],
  familia: ["Familia", "var(--vx-acento-soft)", "var(--vx-primary)"],
} as const;

type Visibilidad = keyof typeof VISIBILIDAD;

export default function VorticePortafolio() {
  const queryClient = useQueryClient();
  const [pestana, setPestana] = useState<"producciones" | "evaluaciones">("producciones");
  const [expandidaId, setExpandidaId] = useState<string | null>(null);
  const [verForm, setVerForm] = useState(false);
  const [tipoNuevo, setTipoNuevo] = useState<"texto" | "enlace">("texto");
  const [objetivoId, setObjetivoId] = useState("");
  const [tituloNuevo, setTituloNuevo] = useState("");
  const [contenidoNuevo, setContenidoNuevo] = useState("");
  const [urlNueva, setUrlNueva] = useState("");
  const [reflexionNueva, setReflexionNueva] = useState("");
  const [visibilidadNueva, setVisibilidadNueva] = useState<Visibilidad>("privada");
  const [errorForm, setErrorForm] = useState<string | null>(null);

  const datos = useInicioDatos({ portafolio: true });

  const crearMutation = useMutation({
    mutationFn: async () => {
      const base = {
        learningObjectiveId: objetivoId,
        title: tituloNuevo.trim(),
        reflection: reflexionNueva.trim(),
        visibility: visibilidadNueva,
      };
      const payload = tipoNuevo === "texto"
        ? { ...base, kind: "texto" as const, content: contenidoNuevo.trim() }
        : { ...base, kind: "enlace" as const, url: urlNueva.trim() };
      const res = await fetch("/api/vortice/portafolio", {
        method: "POST",
        credentials: "include",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const json = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error(json?.message ?? "No pudimos guardar tu evidencia.");
      return json;
    },
    onSuccess: async () => {
      setErrorForm(null);
      setTituloNuevo("");
      setContenidoNuevo("");
      setUrlNueva("");
      setReflexionNueva("");
      setVerForm(false);
      await queryClient.invalidateQueries({ queryKey: ["/api/vortice/portafolio"] });
    },
    onError: (err) => setErrorForm((err as Error).message),
  });

  const eliminarMutation = useMutation({
    mutationFn: async (id: string) => {
      const res = await fetch(`/api/vortice/portafolio/${encodeURIComponent(id)}`, {
        method: "DELETE",
        credentials: "include",
      });
      if (!res.ok) throw new Error("No pudimos eliminar esta evidencia.");
    },
    onSuccess: async () => {
      setExpandidaId(null);
      await queryClient.invalidateQueries({ queryKey: ["/api/vortice/portafolio"] });
    },
    onError: (err) => setErrorForm((err as Error).message),
  });

  if (!datos.sesion) return <SinSesion cargando={datos.usuario.isLoading} />;

  const nombre = datos.usuario.data?.firstName || datos.usuario.data?.name?.split(" ")[0] || null;
  const ov = datos.overview.data;
  const nivel = ov?.level;
  const objetivosDisponibles = (ov?.subjects ?? []).filter((s) => s.currentObjective != null);
  const evidencias = (datos.portafolio.data ?? []).filter((e) =>
    pestana === "evaluaciones" ? e.kind === "evaluacion" : e.kind !== "evaluacion",
  );

  const puedeGuardar =
    objetivoId !== "" &&
    tituloNuevo.trim().length > 0 &&
    (tipoNuevo === "texto" ? contenidoNuevo.trim().length > 0 : urlNueva.trim().startsWith("https://")) &&
    !crearMutation.isPending;

  return (
    <VorticeShell
      variante="estudiante"
      activo="portafolio"
      nombre={nombre}
      detalle={nivel?.name ?? "Sin curso asignado"}
      tramo={ov?.track}
      salirHref={datos.salir}
    >
      <div className="vx-pagina">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h1 className="vx-titulo">Portafolio</h1>
          {objetivosDisponibles.length > 0 && (
            <Button type="button" size="sm" onClick={() => { setVerForm((v) => !v); setErrorForm(null); }}>
              <Plus className="w-4 h-4 mr-1" aria-hidden="true" />
              {verForm ? "Cancelar" : "Agregar producción"}
            </Button>
          )}
        </div>

        {verForm && (
          <section className="vx-card space-y-3" aria-label="Nueva producción de portafolio">
            <h2>Nueva producción</h2>
            <form
              className="space-y-3"
              onSubmit={(e) => {
                e.preventDefault();
                if (puedeGuardar) crearMutation.mutate();
              }}
            >
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <label className="text-sm space-y-1 block">
                  <span className="font-medium text-(--vx-ink)">Asignatura / Objetivo</span>
                  <select
                    value={objetivoId}
                    onChange={(e) => setObjetivoId(e.target.value)}
                    className="w-full rounded-xl border border-(--vx-line) bg-(--vx-bg) px-3 py-2 text-sm text-(--vx-ink)"
                    required
                  >
                    <option value="">Selecciona un objetivo</option>
                    {objetivosDisponibles.map((s) => (
                      <option key={s.currentObjective!.id} value={s.currentObjective!.id}>
                        {s.subjectName} · {s.currentObjective!.code}
                      </option>
                    ))}
                  </select>
                </label>

                <label className="text-sm space-y-1 block">
                  <span className="font-medium text-(--vx-ink)">Quién puede verla</span>
                  <select
                    value={visibilidadNueva}
                    onChange={(e) => setVisibilidadNueva(e.target.value as Visibilidad)}
                    className="w-full rounded-xl border border-(--vx-line) bg-(--vx-bg) px-3 py-2 text-sm text-(--vx-ink)"
                  >
                    <option value="privada">Solo yo (Privada)</option>
                    <option value="tutor">Mi tutor</option>
                    <option value="familia">Mi familia y tutor</option>
                  </select>
                </label>
              </div>

              <div className="flex gap-2">
                <Button type="button" size="sm" variant={tipoNuevo === "texto" ? "default" : "outline"} onClick={() => setTipoNuevo("texto")}>
                  Texto
                </Button>
                <Button type="button" size="sm" variant={tipoNuevo === "enlace" ? "default" : "outline"} onClick={() => setTipoNuevo("enlace")}>
                  Enlace https
                </Button>
              </div>

              <label className="text-sm space-y-1 block">
                <span className="font-medium text-(--vx-ink)">Título</span>
                <input
                  type="text"
                  maxLength={120}
                  value={tituloNuevo}
                  onChange={(e) => setTituloNuevo(e.target.value)}
                  placeholder="Ej: Resumen Unidad 1 o mapa conceptual"
                  className="w-full rounded-xl border border-(--vx-line) bg-(--vx-bg) px-3 py-2 text-sm text-(--vx-ink)"
                  required
                />
              </label>

              {tipoNuevo === "texto" ? (
                <label className="text-sm space-y-1 block">
                  <span className="font-medium text-(--vx-ink)">Contenido</span>
                  <textarea
                    rows={8}
                    maxLength={5000}
                    value={contenidoNuevo}
                    onChange={(e) => setContenidoNuevo(e.target.value)}
                    placeholder="Escribe tus apuntes, desarrollo o respuesta…"
                    className="w-full rounded-xl border border-(--vx-line) bg-(--vx-bg) px-3 py-2 text-sm text-(--vx-ink)"
                    required
                  />
                </label>
              ) : (
                <label className="text-sm space-y-1 block">
                  <span className="font-medium text-(--vx-ink)">Enlace (https://)</span>
                  <input
                    type="url"
                    value={urlNueva}
                    onChange={(e) => setUrlNueva(e.target.value)}
                    placeholder="https://…"
                    className="w-full rounded-xl border border-(--vx-line) bg-(--vx-bg) px-3 py-2 text-sm text-(--vx-ink)"
                    required
                  />
                </label>
              )}

              <label className="text-sm space-y-1 block">
                <span className="font-medium text-(--vx-ink)">Reflexión breve (opcional)</span>
                <input
                  type="text"
                  maxLength={600}
                  value={reflexionNueva}
                  onChange={(e) => setReflexionNueva(e.target.value)}
                  placeholder="¿Qué aprendiste o qué te costó más?"
                  className="w-full rounded-xl border border-(--vx-line) bg-(--vx-bg) px-3 py-2 text-sm text-(--vx-ink)"
                />
              </label>

              {errorForm && <p role="alert" className="text-xs font-medium text-(--vx-rojo)">{errorForm}</p>}

              <Button type="submit" disabled={!puedeGuardar}>
                {crearMutation.isPending ? "Guardando…" : "Guardar en mi portafolio"}
              </Button>
            </form>
          </section>
        )}

        <section className="vx-card" id="portafolio" aria-labelledby="vx-port">
          <header><h2 id="vx-port"><FileText aria-hidden="true" />Mi portafolio</h2></header>
          <Tabs value={pestana} onValueChange={(value) => setPestana(value as "producciones" | "evaluaciones")}>
            <TabsList className="grid h-auto w-full grid-cols-2 rounded-xl bg-(--vx-surface) border border-(--vx-line) p-1">
              <TabsTrigger
                value="producciones"
                className="rounded-lg py-1.5 text-sm text-(--vx-ink-soft) data-[state=active]:bg-white data-[state=active]:text-(--vx-ink) data-[state=active]:shadow-sm"
              >
                Producciones
              </TabsTrigger>
              <TabsTrigger
                value="evaluaciones"
                className="rounded-lg py-1.5 text-sm text-(--vx-ink-soft) data-[state=active]:bg-white data-[state=active]:text-(--vx-ink) data-[state=active]:shadow-sm"
              >
                Evaluaciones
              </TabsTrigger>
            </TabsList>
            {(["producciones", "evaluaciones"] as const).map((tab) => (
              <TabsContent key={tab} value={tab} className="mt-3">
                {datos.portafolio.isLoading ? (
                  <div className="space-y-2">
                    <Skeleton className="h-14 w-full rounded-xl bg-(--vx-surface)" />
                    <Skeleton className="h-14 w-full rounded-xl bg-(--vx-surface)" />
                  </div>
                ) : datos.portafolio.isError ? (
                  <StateBlock
                    tipo="error"
                    texto="No pudimos cargar tu portafolio."
                    onReintentar={() => datos.portafolio.refetch()}
                  />
                ) : evidencias.length === 0 ? (
                  <Empty className="border border-dashed border-(--vx-line-strong) bg-(--vx-bg) py-6 px-4 md:py-7">
                    <EmptyHeader>
                      <EmptyMedia variant="icon"><FileText className="text-(--vx-primary)" /></EmptyMedia>
                      <EmptyTitle className="text-base">
                        {tab === "producciones" ? "Sin producciones todavía" : "Sin evaluaciones registradas"}
                      </EmptyTitle>
                      <EmptyDescription>
                        {tab === "producciones"
                          ? "Aún no hay producciones en tu portafolio."
                          : "Aún no hay evaluaciones en tu portafolio."}
                      </EmptyDescription>
                    </EmptyHeader>
                  </Empty>
                ) : (
                  <ItemGroup className="gap-2">
                    {evidencias.map((evidencia) => {
                      const [texto, fondo, color] = VISIBILIDAD[evidencia.visibility];
                      const Icono = evidencia.kind === "enlace" ? Link2 : evidencia.kind === "evaluacion" ? ClipboardCheck : FileText;
                      const abierta = expandidaId === evidencia.id;
                      return (
                        <div key={evidencia.id} className="rounded-xl border border-(--vx-line) bg-(--vx-bg) overflow-hidden">
                          <Item variant="outline" size="sm" className="border-0 bg-transparent px-3.5 py-2.5">
                            <ItemMedia
                              variant="icon"
                              className="rounded-lg border-transparent"
                              style={{
                                background: evidencia.kind === "enlace" ? "var(--vx-naranja-soft)" : "var(--vx-primary-soft)",
                                color: evidencia.kind === "enlace" ? "var(--vx-naranja-text)" : "var(--vx-primary)",
                              }}
                            >
                              <Icono aria-hidden="true" />
                            </ItemMedia>
                            <ItemContent>
                              <ItemTitle className="text-(--vx-ink)">
                                <button
                                  type="button"
                                  className="text-left hover:underline"
                                  aria-expanded={abierta}
                                  onClick={() => setExpandidaId(abierta ? null : evidencia.id)}
                                >
                                  {evidencia.title}
                                </button>
                              </ItemTitle>
                              <ItemDescription className="vx-portafolio-metadatos text-(--vx-ink-soft)">
                                {evidencia.evaluationTitle ?? (evidencia.kind === "enlace" ? "Enlace" : "Texto")} ·{" "}
                                {new Date(evidencia.createdAt).toLocaleDateString("es-CL", {
                                  day: "numeric",
                                  month: "short",
                                  year: "numeric",
                                })}
                              </ItemDescription>
                            </ItemContent>
                            <ItemActions>
                              <Badge
                                variant="outline"
                                className="vx-portafolio-etiqueta rounded-full border-transparent font-medium"
                                style={{ background: fondo, color }}
                                title="Quién puede verla"
                              >
                                {texto}
                              </Badge>
                              {evidencia.entregas[0] && (
                                <Badge variant="outline" className="vx-portafolio-etiqueta rounded-full border-transparent bg-(--vx-primary-soft) font-medium text-(--vx-primary)">
                                  {evidencia.entregas[0].response ? "Corregida" : "En corrección"}
                                </Badge>
                              )}
                            </ItemActions>
                          </Item>
                          {abierta && (
                            <div className="border-t border-(--vx-line) px-4 py-3 space-y-2 text-sm text-(--vx-ink)">
                              {evidencia.content && <p className="whitespace-pre-line">{evidencia.content}</p>}
                              {evidencia.url && (
                                <a
                                  href={evidencia.url}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  className="inline-flex items-center gap-1.5 text-(--vx-primary) underline"
                                >
                                  Abrir enlace <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                                </a>
                              )}
                              {evidencia.reflection && (
                                <p className="text-xs text-(--vx-ink-soft)">Reflexión: {evidencia.reflection}</p>
                              )}
                              {evidencia.kind === "texto" && <EntregaTutor evidencia={evidencia} />}
                              <div className="pt-1">
                                <Button
                                  type="button"
                                  variant="ghost"
                                  size="sm"
                                  disabled={eliminarMutation.isPending}
                                  onClick={() => eliminarMutation.mutate(evidencia.id)}
                                >
                                  <Trash2 className="w-3.5 h-3.5 mr-1" aria-hidden="true" />
                                  Eliminar
                                </Button>
                              </div>
                            </div>
                          )}
                        </div>
                      );
                    })}
                  </ItemGroup>
                )}
              </TabsContent>
            ))}
          </Tabs>
        </section>
      </div>
    </VorticeShell>
  );
}
