import { Router } from 'express'

const router = Router()

router.post('/', (req, res) => {
  const { url } = req.body
  if (!url) return res.status(400).json({ message: 'Se proporciona una URL de imagen' })
  res.json({ url })
})

router.post('/multiple', (req, res) => {
  const { urls } = req.body
  if (!urls || !urls.length) return res.status(400).json({ message: 'Se proporcionan URLs de imagenes' })
  res.json(urls.map(url => ({ url })))
})

export default router
