import express from 'express'
import cors from 'cors'
import dotenv from 'dotenv'
import rateLimit from 'express-rate-limit'
import pool from './config/db.js'
import createTables from './config/schema.js'
import productosRoutes from './routes/productos.js'
import pedidosRoutes from './routes/pedidos.js'
import authRoutes from './routes/auth.js'
import bannersRoutes from './routes/banners.js'
import uploadRoutes from './routes/upload.js'
import categoriasRoutes from './routes/categorias.js'
import configuracionRoutes from './routes/configuracion.js'
import authMiddleware from './middleware/auth.js'

dotenv.config()

const app = express()
const PORT = process.env.PORT || 5000

const allowedOrigins = [
  process.env.CLIENT_URL,
  'https://sweetie-reposteria.vercel.app',
  'http://localhost:5173',
].filter(Boolean)

app.use(cors({
  origin: (origin, callback) => {
    if (!origin || allowedOrigins.includes(origin)) {
      callback(null, true)
    } else {
      callback(null, true)
    }
  },
  credentials: true,
}))
app.use(express.json())
app.use('/uploads', express.static('uploads'))

const limiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 100,
  message: { message: 'Demasiadas peticiones, intenta de nuevo en 15 minutos' },
  standardHeaders: true,
  legacyHeaders: false,
})

const catalogLimiter = rateLimit({
  windowMs: 60 * 1000,
  max: 300,
  message: { message: 'El catálogo está recibiendo muchas consultas. Intenta de nuevo en un minuto.' },
  standardHeaders: true,
  legacyHeaders: false,
})

const authLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 10,
  message: { message: 'Demasiados intentos de login, intenta de nuevo en 15 minutos' },
  standardHeaders: true,
  legacyHeaders: false,
})

app.use('/api/', (req, res, next) => {
  const publicRead = (req.method === 'GET' || req.method === 'HEAD') &&
    /^\/(productos|banners|categorias|configuracion)(\/|$)/i.test(req.path)
  if (publicRead) return catalogLimiter(req, res, next)
  return limiter(req, res, next)
})
app.use('/api/auth', authLimiter)

app.use('/api/productos', productosRoutes)
app.use('/api/pedidos', pedidosRoutes)
app.use('/api/auth', authRoutes)
app.use('/api/banners', bannersRoutes)
app.use('/api/upload', authMiddleware, uploadRoutes)
app.use('/api/categorias', categoriasRoutes)
app.use('/api/configuracion', configuracionRoutes)

app.get('/api/health', async (req, res) => {
  try {
    await pool.query('SELECT 1')
    res.json({ status: 'ok', message: 'Sweetie API funcionando', db: 'conectada' })
  } catch (error) {
    res.status(500).json({ status: 'error', message: 'DB desconectada', error: error.message })
  }
})

app.get('/api/debug/cloudinary', (req, res) => {
  res.json({
    cloud_name: process.env.CLOUDINARY_CLOUD_NAME ? 'configurado' : 'FALTA',
    api_key: process.env.CLOUDINARY_API_KEY ? 'configurado' : 'FALTA',
    api_secret: process.env.CLOUDINARY_API_SECRET ? 'configurado' : 'FALTA',
  })
})

app.get('/', (req, res) => {
  res.json({ status: 'ok', message: 'Sweetie Reposteria API' })
})

const iniciarServidor = async () => {
  if (!process.env.DATABASE_URL) {
    console.error('ERROR: DATABASE_URL no esta configurada')
    process.exit(1)
  }
  await pool.connect()
  console.log('PostgreSQL conectado')
  await createTables()
  app.listen(PORT, () => {
    console.log(`Servidor corriendo en puerto ${PORT}`)
  })
}

iniciarServidor()
