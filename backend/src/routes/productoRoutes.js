const express = require('express');
const controlador = require('../controllers/productoController');
const { validarId, validarNombre, validarProducto } = require('../middlewares/validaciones');

const router = express.Router();

router.get('/', controlador.listar);
router.get('/:id', validarId, controlador.obtener);
router.post('/', validarNombre, validarProducto, controlador.crear);
router.put('/:id', validarId, validarNombre, validarProducto, controlador.actualizar);
router.delete('/:id', validarId, controlador.eliminar);

module.exports = router;
