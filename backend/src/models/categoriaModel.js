// Modelo: consultas a la tabla categorias.
const { db } = require('../db');

function listar() {
  return db.prepare(`
    SELECT categorias.*, COUNT(productos.id) AS total_productos
    FROM categorias LEFT JOIN productos ON productos.categoria_id = categorias.id
    GROUP BY categorias.id ORDER BY categorias.nombre
  `).all();
}

function obtener(id) {
  return db.prepare('SELECT * FROM categorias WHERE id = ?').get(id);
}

// COLLATE NOCASE hace que no importen las mayúsculas.
function buscarPorNombre(nombre) {
  return db.prepare('SELECT * FROM categorias WHERE nombre = ? COLLATE NOCASE').get(nombre);
}

function contarProductos(id) {
  return db.prepare('SELECT COUNT(*) AS total FROM productos WHERE categoria_id = ?').get(id).total;
}

function crear(c) {
  const resultado = db.prepare('INSERT INTO categorias (nombre, descripcion) VALUES (?, ?)')
    .run(c.nombre, c.descripcion);
  return obtener(resultado.lastInsertRowid);
}

function actualizar(id, c) {
  db.prepare('UPDATE categorias SET nombre = ?, descripcion = ? WHERE id = ?').run(c.nombre, c.descripcion, id);
  return obtener(id);
}

function eliminar(id) {
  db.prepare('DELETE FROM categorias WHERE id = ?').run(id);
}

module.exports = { listar, obtener, buscarPorNombre, contarProductos, crear, actualizar, eliminar };
