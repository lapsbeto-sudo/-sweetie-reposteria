const authMiddleware = (req, res, next) => {
  const authHeader = req.headers.authorization

  if (!authHeader || !authHeader.startsWith('Bearer ')) {
    return res.status(401).json({ message: 'No autorizado. Token requerido.' })
  }

  const token = authHeader.split(' ')[1]
  const adminPassword = process.env.ADMIN_PASSWORD || 'sweetie2024'

  if (token !== adminPassword) {
    return res.status(401).json({ message: 'Token invalido.' })
  }

  next()
}

export default authMiddleware
