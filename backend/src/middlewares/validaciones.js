// Revisan los datos antes de llegar al controlador.
function validarId(req, res, next) {
  const id = Number(req.params.id);
  if (!Number.isInteger(id) || id <= 0) {
    return res.status(400).json({ error: 'El id debe ser un número entero positivo.' });
  }
  next();
}

function validarNombre(req, res, next) {
  const { nombre, descripcion = '' } = req.body;
  if (typeof nombre !== 'string' || nombre.trim().length < 2) {
    return res.status(400).json({ error: 'El nombre es obligatorio y debe tener al menos 2 caracteres.' });
  }
  if (typeof descripcion !== 'string') {
    return res.status(400).json({ error: 'La descripción debe ser texto.' });
  }
  req.body.nombre = nombre.trim();
  req.body.descripcion = descripcion.trim();
  next();
}

function validarProducto(req, res, next) {
  const { precio, stock, categoria_id } = req.body;
  if (!Number.isFinite(precio) || precio < 0) {
    return res.status(400).json({ error: 'El precio debe ser un número mayor o igual a 0.' });
  }
  if (!Number.isInteger(stock) || stock < 0) {
    return res.status(400).json({ error: 'El stock debe ser un entero mayor o igual a 0.' });
  }
  if (!Number.isInteger(categoria_id)) {
    return res.status(400).json({ error: 'Debe seleccionar una categoría.' });
  }
  next();
}

module.exports = { validarId, validarNombre, validarProducto };
