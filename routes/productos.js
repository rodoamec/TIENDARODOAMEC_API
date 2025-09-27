const express = require('express');
const router = express.Router();
const {
  listarProductos,
  crearProducto,
  actualizarProducto,
  eliminarProducto
} = require('../controllers/productosController');
const { validarProducto } = require('../validations/productoValidator');
const verificarToken = require('../middlewares/verificarToken');

router.get('/', listarProductos);
router.post('/', verificarToken, validarProducto, crearProducto);
router.put('/:id', verificarToken, validarProducto, actualizarProducto);
router.delete('/:id', verificarToken, eliminarProducto);

module.exports = router;