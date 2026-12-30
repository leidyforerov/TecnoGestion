const express = require('express');
const controlador = require('../controllers/categoriaController');
const { validarId, validarNombre } = require('../middlewares/validaciones');

const router = express.Router();

router.get('/', controlador.listar);
router.get('/:id', validarId, controlador.obtener);
router.post('/', validarNombre, controlador.crear);
router.put('/:id', validarId, validarNombre, controlador.actualizar);
router.delete('/:id', validarId, controlador.eliminar);

module.exports = router;
