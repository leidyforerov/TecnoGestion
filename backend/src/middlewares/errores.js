function rutaNoEncontrada(req, res) {
  res.status(404).json({ error: 'La ruta no existe.' });
}

function manejarErrores(err, req, res, next) {
  if (err.status === 400) {
    return res.status(400).json({ error: 'La petición está mal escrita.' });
  }
  res.status(500).json({ error: 'Error interno del servidor.' });
}

module.exports = { rutaNoEncontrada, manejarErrores };
