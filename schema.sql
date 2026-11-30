CREATE TABLE IF NOT EXISTS vehiculos (
  placa TEXT PRIMARY KEY,
  propietario TEXT NOT NULL,
  marca TEXT NOT NULL,
  fabricacion INTEGER NOT NULL,
  valor_comercial REAL NOT NULL CHECK (valor_comercial >= 0),
  impuesto REAL NOT NULL CHECK (impuesto >= 0),
  codigo_revision TEXT NOT NULL
);
