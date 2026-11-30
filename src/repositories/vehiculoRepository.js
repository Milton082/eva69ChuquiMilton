import Database from 'better-sqlite3';
import { readFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const currentDir = dirname(fileURLToPath(import.meta.url));
const backendDir = join(currentDir, '..', '..');
const databasePath = process.env.DATABASE_PATH || join(backendDir, 'vehiculos.db');
const database = new Database(databasePath);
const schema = readFileSync(join(backendDir, 'schema.sql'), 'utf8');
database.exec(schema);

const columns = 'placa, propietario, marca, fabricacion, valor_comercial, impuesto, codigo_revision';

export function findAll() {
  return database.prepare(`SELECT ${columns} FROM vehiculos ORDER BY rowid DESC`).all();
}

export function findByPlate(placa) {
  return database.prepare('SELECT placa FROM vehiculos WHERE placa = ?').get(placa);
}

export function create(vehiculo) {
  const statement = database.prepare(`
    INSERT INTO vehiculos (${columns}) VALUES (
      @placa, @propietario, @marca, @fabricacion,
      @valor_comercial, @impuesto, @codigo_revision
    )
  `);
  statement.run(vehiculo);
  return vehiculo;
}
