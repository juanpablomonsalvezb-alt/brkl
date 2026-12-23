// Una entrega escrita es un caso de tutoría cuyo id apunta a la evidencia del portafolio y su versión.
export const ENTREGA = "entrega-";
export const entregaId = (evidenciaId: string, version: number | "") => `${ENTREGA}${evidenciaId}-v${version}`;
