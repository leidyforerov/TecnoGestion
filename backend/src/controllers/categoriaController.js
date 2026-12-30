// Controlador: recibe la petición, usa el modelo y responde.
const Categoria = require('../models/categoriaModel');

function listar(req, res) {
  res.json(Categoria.listar());
}

function obtener(req, res) {
  const categoria = Categoria.obtener(req.params.id);
  if (!categoria) return res.status(404).json({ error: 'Categoría no encontrada.' });
  res.json(categoria);
}

function crear(req, res) {
  if (Categoria.buscarPorNombre(req.body.nombre)) {
    return res.status(400).json({ error: 'Ya existe una categoría con ese nombre.' });
  }
  res.status(201).json(Categoria.crear(req.body));
}

function actualizar(req, res) {
  const categoria = Categoria.obtener(req.params.id);
  if (!categoria) return res.status(404).json({ error: 'Categoría no encontrada.' });
  const repetida = Categoria.buscarPorNombre(req.body.nombre);
  if (repetida && repetida.id !== categoria.id) {
    return res.status(400).json({ error: 'Ya existe una categoría con ese nombre.' });
  }
  res.json(Categoria.actualizar(categoria.id, req.body));
}

function eliminar(req, res) {
  if (!Categoria.obtener(req.params.id)) {
    return res.status(404).json({ error: 'Categoría no encontrada.' });
  }
  if (Categoria.contarProductos(req.params.id) > 0) {
    return res.status(400).json({ error: 'No se puede eliminar: la categoría tiene productos asociados.' });
  }
  Categoria.eliminar(req.params.id);
  res.json({ mensaje: 'Categoría eliminada.' });
}

module.exports = { listar, obtener, crear, actualizar, eliminar };
