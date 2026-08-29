import { Router } from 'express'
import multer from 'multer'
import {
  obtenerProductos,
  obtenerProductoPorId,
  crearProducto,
  actualizarProducto,
  eliminarProducto,
  obtenerCategorias,
} from '../controllers/productoController.js'

const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, 'uploads/')
  },
  filename: (req, file, cb) => {
    const ext = file.originalname.split('.').pop()
    const nombreArchivo = `img-${Date.now()}-${Math.round(Math.random() * 1E9)}.${ext}`
    cb(null, nombreArchivo)
  },
})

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