import { Router } from 'express'
import {
  obtenerBanners,
  obtenerBannerPorId,
  crearBanner,
  actualizarBanner,
  eliminarBanner,
  actualizarOrden,
} from '../controllers/bannerController.js'

const router = Router()

router.get('/', obtenerBanners)
router.get('/:id', obtenerBannerPorId)
router.post('/', crearBanner)
router.put('/:id', actualizarBanner)
router.delete('/:id', eliminarBanner)
router.put('/orden/actualizar', actualizarOrden)

export default router
