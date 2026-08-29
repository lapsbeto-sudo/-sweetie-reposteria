import { Router } from 'express'
import multer from 'multer'
import storage from '../config/cloudinary.js'
import { obtenerConfiguracion, actualizarConfiguracion } from '../controllers/configuracionController.js'
import authMiddleware from '../middleware/auth.js'

const upload = multer({
  storage,
  limits: { fileSize: 5 * 1024 * 1024 },
  fileFilter: (req, file, cb) => {
    if (file.mimetype.startsWith('image/')) {
      cb(null, true)
    } else {
      cb(new Error('Solo se permiten imágenes'), false)
    }
  },
})

const router = Router()

router.get('/', obtenerConfiguracion)
router.put('/', authMiddleware, actualizarConfiguracion)
router.post('/logo', authMiddleware, upload.single('logo'), (req, res) => {
  if (!req.file) return res.status(400).json({ message: 'No se proporcionó imagen' })
  res.json({ url: req.file.path })
})

export default router
