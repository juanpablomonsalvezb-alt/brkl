-- Resultados de la comprobación de autonomía. El umbral queda fijado al entregar cada intento.
CREATE TABLE aula_autonomia_intentos (
  user_id TEXT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  oa_id TEXT NOT NULL,
  envio_id TEXT NOT NULL,
  respuestas_hash TEXT NOT NULL CHECK (length(respuestas_hash) = 64),
  aciertos INTEGER NOT NULL CHECK (aciertos BETWEEN 0 AND 10),
  minimo INTEGER NOT NULL CHECK (minimo IN (6, 7)),
  enviado_en INTEGER NOT NULL,
  PRIMARY KEY (user_id, oa_id, envio_id)
);
