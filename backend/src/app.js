const express = require('express');
const cors = require('cors');
const productoRoutes = require('./routes/productoRoutes');
const categoriaRoutes = require('./routes/categoriaRoutes');
const { rutaNoEncontrada, manejarErrores } = require('./middlewares/errores');

const app = express();
app.use(cors());
app.use(express.json());

app.get('/api/health', (req, res) => res.json({ estado: 'ok' }));
app.use('/api/productos', productoRoutes);
app.use('/api/categorias', categoriaRoutes);

app.use(rutaNoEncontrada);
app.use(manejarErrores);

module.exports = app;
