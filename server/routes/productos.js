import { Router } from 'express'
import multer from 'multer'
import storage from '../config/cloudinary.js'
import {
  obtenerProductos,
  obtenerProductoPorId,
  crearProducto,
  actualizarProducto,
  eliminarProducto,
  obtenerCategorias,
} from '../controllers/productoController.js'

const upload = multer({
  storage,
  limits: { fileSize: 10 * 1024 * 1024 },
})

const router = Router()

router.get('/', obtenerProductos)
router.get('/categorias', obtenerCategorias)
router.get('/:id', obtenerProductoPorId)
router.post('/', upload.single('imagen'), crearProducto)
router.put('/:id', upload.single('imagen'), actualizarProducto)
router.delete('/:id', eliminarProducto)

export default router
