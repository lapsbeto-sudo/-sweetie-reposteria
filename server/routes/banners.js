import { Router } from 'express'
import multer from 'multer'
import {
  obtenerBanners,
  obtenerBannerPorId,
  crearBanner,
  actualizarBanner,
  eliminarBanner,
  actualizarOrden,
} from '../controllers/bannerController.js'

const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, 'uploads/')
  },
  filename: (req, file, cb) => {
    const ext = file.originalname.split('.').pop()
    const nombreArchivo = `img-${Date.now()}-${Math.round(Math.random() * 1E9)}.${ext}`
    cb(null, nombreArchivo)
  },
  fileFilter: (req, file, cb) => {
    const tiposPermitidos = ['image/jpeg', 'image/png', 'image/webp', 'image/gif']
    if (tiposPermitidos.includes(file.mimetype)) {
      cb(null, true)
    } else {
      cb(new Error('Solo se permiten imagenes (JPG, PNG, WebP, GIF)'), false)
    }
  },
})

const upload = multer({ storage })

const router = Router()

router.get('/', obtenerBanners)
router.get('/:id', obtenerBannerPorId)
router.post('/', upload.single('imagen'), crearBanner)
router.put('/:id', upload.single('imagen'), actualizarBanner)
router.delete('/:id', eliminarBanner)
router.put('/orden/actualizar', actualizarOrden)

export default router