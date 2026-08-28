import { Router } from 'express'

const router = Router()

router.post('/login', (req, res) => {
  const { contraseña } = req.body
  const adminPassword = process.env.ADMIN_PASSWORD || 'sweetie2024'

  if (contraseña === adminPassword) {
    res.json({ success: true, token: adminPassword, message: 'Autenticado correctamente' })
  } else {
    res.status(401).json({ success: false, message: 'Contrasena incorrecta' })
  }
})

export default router
