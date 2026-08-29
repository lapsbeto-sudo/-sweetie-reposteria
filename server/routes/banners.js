import { Router } from 'express'
import multer from 'multer'
import storage from '../config/cloudinary.js'
import {
  obtenerBanners,
  obtenerBannerPorId,
  crearBanner,
  actualizarBanner,
  eliminarBanner,
  actualizarOrden,
} from '../controllers/bannerController.js'

const upload = multer({
  storage,
  limits: { fileSize: 10 * 1024 * 1024 },
})

const handleMulterError = (err, req, res, next) => {
  console.error('Multer error:', err.message || err)
  if (err.code === 'LIMIT_FILE_SIZE') {
    return res.status(400).json({ message: 'Archivo demasiado grande (max 10MB)' })
  }
  res.status(500).json({ message: 'Error al subir imagen', error: err.message || String(err) })
}

const router = Router()

router.get('/', obtenerBanners)
router.get('/:id', obtenerBannerPorId)
router.post('/', upload.single('imagen'), handleMulterError, crearBanner)
router.put('/:id', upload.single('imagen'), handleMulterError, actualizarBanner)
router.delete('/:id', eliminarBanner)
router.put('/orden/actualizar', actualizarOrden)

export default router
