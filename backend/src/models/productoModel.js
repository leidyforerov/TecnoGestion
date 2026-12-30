// Modelo: consultas a la tabla productos.
const { db } = require('../db');

const consulta = `
  SELECT productos.*, categorias.nombre AS categoria
  FROM productos JOIN categorias ON categorias.id = productos.categoria_id
`;

function listar() {
  return db.prepare(consulta + ' ORDER BY productos.id DESC').all();
}

function obtener(id) {
  return db.prepare(consulta + ' WHERE productos.id = ?').get(id);
}

function crear(p) {
  const resultado = db.prepare(
    'INSERT INTO productos (nombre, descripcion, precio, stock, categoria_id) VALUES (?, ?, ?, ?, ?)'
  ).run(p.nombre, p.descripcion, p.precio, p.stock, p.categoria_id);
  return obtener(resultado.lastInsertRowid);
}

function actualizar(id, p) {
  db.prepare(
    'UPDATE productos SET nombre = ?, descripcion = ?, precio = ?, stock = ?, categoria_id = ? WHERE id = ?'
  ).run(p.nombre, p.descripcion, p.precio, p.stock, p.categoria_id, id);
  return obtener(id);
}

function eliminar(id) {
  db.prepare('DELETE FROM productos WHERE id = ?').run(id);
}

module.exports = { listar, obtener, crear, actualizar, eliminar };
