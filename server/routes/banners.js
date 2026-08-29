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

const router = Router()

router.get('/', obtenerBanners)
router.get('/:id', obtenerBannerPorId)
router.post('/', upload.single('imagen'), crearBanner)
router.put('/:id', upload.single('imagen'), actualizarBanner)
router.delete('/:id', eliminarBanner)
router.put('/orden/actualizar', actualizarOrden)

export default router
