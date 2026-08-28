import express from 'express'
import cors from 'cors'
import dotenv from 'dotenv'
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

app.use(cors({
  origin: process.env.CLIENT_URL || 'http://localhost:5173',
  credentials: true,
}))
app.use(express.json())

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

const iniciarServidor = async () => {
  if (!process.env.DATABASE_URL) {
    console.error('ERROR: DATABASE_URL no está configurada')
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
