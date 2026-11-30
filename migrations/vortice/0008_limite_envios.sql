-- Límite de envíos de formularios públicos. La clave es un HMAC que rota cada día: no guarda IP ni correo.
-- Aditiva. El sitio funciona sin ella (no limita y lo avisa en el log).
CREATE TABLE limite_envios (
  clave TEXT PRIMARY KEY NOT NULL,
  conteo INTEGER NOT NULL,
  vence_en INTEGER NOT NULL
);
--> statement-breakpoint
CREATE INDEX limite_envios_vence ON limite_envios (vence_en);
