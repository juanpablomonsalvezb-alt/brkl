// Defensas comunes de todas las respuestas del servidor propio (Render): cabeceras, rutas /api inexistentes y errores.
import type { ErrorRequestHandler, RequestHandler } from "express";

export const cabecerasSeguras: RequestHandler = (_req, res, next) => {
  res.set({
    "Strict-Transport-Security": "max-age=15552000",
    "X-Content-Type-Options": "nosniff",
    "X-Frame-Options": "SAMEORIGIN",
    "Referrer-Policy": "strict-origin-when-cross-origin", // YouTube necesita el origen para reproducir
  });
  next();
};

/** Va después de todas las rutas: sin esto, una ruta /api inexistente devolvía la portada con estado 200. */
export const apiNoEncontrada: RequestHandler = (_req, res) => {
  res.status(404).json({ message: "Ruta no encontrada" });
};

/** El detalle de un error interno queda en el registro del servidor, nunca en la respuesta. */
export const manejarError: ErrorRequestHandler = (err, _req, res, next) => {
  const status = Number(err?.status || err?.statusCode) || 500;
  console.error("Internal Server Error:", err);
  if (res.headersSent) return next(err);
  res.status(status).json({ message: status < 500 && err.message ? err.message : "Error interno del servidor" });
};
