import { useQuery } from "@tanstack/react-query";
import { ArrowLeft } from "lucide-react";
import { Link } from "wouter";
import { aulaStudyHref, validStudyObjective } from "@/lib/togetherStudy";

export function VolverALeccion({ userId, oaId }: { userId: string; oaId?: string }) {
  const ultima = useQuery({
    queryKey: ["/api/vortice/aula/retomar", userId],
    enabled: !oaId,
    retry: false,
    queryFn: async ({ signal }) => {
      const respuesta = await fetch("/api/vortice/aula/retomar", { signal });
      if (respuesta.status === 401 || respuesta.status === 403) return null;
      if (!respuesta.ok) throw new Error("No se pudo recuperar la última lección");
      const datos: { oaId: unknown } = await respuesta.json();
      return validStudyObjective(datos.oaId) ? datos.oaId : null;
    },
  });
  const objetivo = oaId ?? (ultima.isError ? null : ultima.data);
  if (!objetivo) return null;

  return (
    <Link className="vx-link gap-2 self-start" href={aulaStudyHref(objetivo)}>
      <ArrowLeft size={16} aria-hidden="true" /> Volver a mi lección
    </Link>
  );
}
