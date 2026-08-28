import { Router } from 'express'
import {
  obtenerProductos,
  obtenerProductoPorId,
  crearProducto,
  actualizarProducto,
  eliminarProducto,
  obtenerCategorias,
} from '../controllers/productoController.js'

const router = Router()

router.get('/', obtenerProductos)
router.get('/categorias', obtenerCategorias)
router.get('/:id', obtenerProductoPorId)
router.post('/', crearProducto)
router.put('/:id', actualizarProducto)
router.delete('/:id', eliminarProducto)

export default router
