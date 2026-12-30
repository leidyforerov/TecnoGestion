// Controlador: recibe la petición, usa el modelo y responde.
const Producto = require('../models/productoModel');
const Categoria = require('../models/categoriaModel');

function listar(req, res) {
  res.json(Producto.listar());
}

function obtener(req, res) {
  const producto = Producto.obtener(req.params.id);
  if (!producto) return res.status(404).json({ error: 'Producto no encontrado.' });
  res.json(producto);
}

function crear(req, res) {
  if (!Categoria.obtener(req.body.categoria_id)) {
    return res.status(400).json({ error: 'La categoría seleccionada no existe.' });
  }
  res.status(201).json(Producto.crear(req.body));
}

function actualizar(req, res) {
  if (!Producto.obtener(req.params.id)) {
    return res.status(404).json({ error: 'Producto no encontrado.' });
  }
  if (!Categoria.obtener(req.body.categoria_id)) {
    return res.status(400).json({ error: 'La categoría seleccionada no existe.' });
  }
  res.json(Producto.actualizar(req.params.id, req.body));
}

function eliminar(req, res) {
  if (!Producto.obtener(req.params.id)) {
    return res.status(404).json({ error: 'Producto no encontrado.' });
  }
  Producto.eliminar(req.params.id);
  res.json({ mensaje: 'Producto eliminado.' });
}

module.exports = { listar, obtener, crear, actualizar, eliminar };
