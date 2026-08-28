import express from 'express'
import cors from 'cors'
import dotenv from 'dotenv'
import path from 'path'
import { fileURLToPath } from 'url'
import connectDB from './config/db.js'
import productosRoutes from './routes/productos.js'
import pedidosRoutes from './routes/pedidos.js'
import authRoutes from './routes/auth.js'
import bannersRoutes from './routes/banners.js'
import uploadRoutes from './routes/upload.js'
import categoriasRoutes from './routes/categorias.js'
import configuracionRoutes from './routes/configuracion.js'
import authMiddleware from './middleware/auth.js'

const __filename = fileURLToPath(import.meta.url)
const __dirname = path.dirname(__filename)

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
app.use('/uploads', express.static(path.join(__dirname, 'uploads')))

app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', message: 'Sweetie API funcionando' })
})

const iniciarServidor = async () => {
  await connectDB()
  app.listen(PORT, () => {
    console.log(`Servidor corriendo en puerto ${PORT}`)
  })
}

iniciarServidor()
