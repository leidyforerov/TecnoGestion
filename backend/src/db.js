const Database = require('better-sqlite3');
const fs = require('fs');
const path = require('path');

const carpetaSql = path.join(__dirname, '..', '..', 'database');

function abrirBase(archivo) {
  const esNueva = !fs.existsSync(archivo);
  const db = new Database(archivo);
  db.pragma('foreign_keys = ON');
  db.exec(fs.readFileSync(path.join(carpetaSql, 'schema.sql'), 'utf8'));
  // Los datos de ejemplo solo se cargan cuando la base se crea.
  if (esNueva) db.exec(fs.readFileSync(path.join(carpetaSql, 'seed.sql'), 'utf8'));
  return db;
}

// Las pruebas usan una base en memoria para no cambiar los datos reales.
const archivo = process.env.NODE_ENV === 'test' ? ':memory:' : path.join(__dirname, '..', 'database.sqlite');
const db = abrirBase(archivo);

module.exports = { db, abrirBase };
