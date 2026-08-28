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

app.get('/', (req, res) => {
  res.json({ status: 'ok', message: 'Sweetie Reposteria API' })
})

app.get('/api/seed', authMiddleware, async (req, res) => {
  try {
    const categorias = [
      { nombre: 'Pasteles', activa: true, orden: 0 },
      { nombre: 'Cupcakes', activa: true, orden: 1 },
      { nombre: 'Galletas', activa: true, orden: 2 },
      { nombre: 'Tartas', activa: true, orden: 3 },
      { nombre: 'Bebidas', activa: true, orden: 4 },
    ]
    const productos = [
      { nombre: 'Torta de Chocolate', descripcion: 'Deliciosa torta de chocolate con ganache.', precio: 35.00, imagen: 'https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=800', categoria: 'Pasteles', disponible: true },
      { nombre: 'Torta de Vainilla', descripcion: 'Torta clasica de vainilla con crema.', precio: 30.00, imagen: 'https://images.unsplash.com/photo-1464349095431-e9a21285b5f3?w=800', categoria: 'Pasteles', disponible: true },
      { nombre: 'Torta Red Velvet', descripcion: 'Torta red velvet con frosting de queso crema.', precio: 38.00, imagen: 'https://images.unsplash.com/photo-1586788680434-30d324b2d46f?w=800', categoria: 'Pasteles', disponible: true },
      { nombre: 'Cupcake de Vainilla', descripcion: 'Cupcake esponjoso con buttercream.', precio: 6.00, imagen: 'https://images.unsplash.com/photo-1576618148400-f54bed99fcfd?w=800', categoria: 'Cupcakes', disponible: true },
      { nombre: 'Cupcake de Chocolate', descripcion: 'Cupcake de chocolate con cobertura.', precio: 6.50, imagen: 'https://images.unsplash.com/photo-1606312619070-d48b4c652a52?w=800', categoria: 'Cupcakes', disponible: true },
      { nombre: 'Cupcake de Fresa', descripcion: 'Cupcake de fresa con merengue.', precio: 7.00, imagen: 'https://images.unsplash.com/photo-1587668178277-295251f900ce?w=800', categoria: 'Cupcakes', disponible: true },
      { nombre: 'Galletas de Avena', descripcion: 'Galletas crujientes de avena y miel.', precio: 8.00, imagen: 'https://images.unsplash.com/photo-1558961363-fa8fdf82db35?w=800', categoria: 'Galletas', disponible: true },
      { nombre: 'Galletas de Chocolate', descripcion: 'Galletas con chips de chocolate.', precio: 9.00, imagen: 'https://images.unsplash.com/photo-1499636136210-6f4ee915583e?w=800', categoria: 'Galletas', disponible: true },
      { nombre: 'Galletas Decoradas', descripcion: 'Galletas artisticas decoradas a mano.', precio: 12.00, imagen: 'https://images.unsplash.com/photo-1558961363-fa8fdf82db35?w=800', categoria: 'Galletas', disponible: true },
      { nombre: 'Tarta de Limon', descripcion: 'Tarta fresca de limon con merengue.', precio: 28.00, imagen: 'https://images.unsplash.com/photo-1519915028121-7d3463d20b13?w=800', categoria: 'Tartas', disponible: true },
      { nombre: 'Tarta de Frutas', descripcion: 'Tarta con frutas frescas de temporada.', precio: 32.00, imagen: 'https://images.unsplash.com/photo-1488477181946-6428a0291777?w=800', categoria: 'Tartas', disponible: true },
      { nombre: 'Tarta de Manzana', descripcion: 'Tarta tradicional de manzana y canela.', precio: 26.00, imagen: 'https://images.unsplash.com/photo-1568571780765-9276ac8b75a2?w=800', categoria: 'Tartas', disponible: true },
      { nombre: 'Smoothie de Fresa', descripcion: 'Batido natural de fresa y yogur.', precio: 8.00, imagen: 'https://images.unsplash.com/photo-1553530666-ba11a7da3888?w=800', categoria: 'Bebidas', disponible: true },
      { nombre: 'Chocolate Caliente', descripcion: 'Chocolate caliente artesanal.', precio: 7.00, imagen: 'https://images.unsplash.com/photo-1542990253-0d0f5be5f0ed?w=800', categoria: 'Bebidas', disponible: true },
      { nombre: 'Cafe Latte', descripcion: 'Cafe latte con leche espumosa.', precio: 6.00, imagen: 'https://images.unsplash.com/photo-1461023058943-07fcbe16d735?w=800', categoria: 'Bebidas', disponible: true },
    ]
    await pool.query('DELETE FROM pedido_items')
    await pool.query('DELETE FROM pedidos')
    await pool.query('DELETE FROM productos')
    await pool.query('DELETE FROM categorias')
    for (const cat of categorias) {
      await pool.query('INSERT INTO categorias (nombre, activa, orden) VALUES ($1, $2, $3)', [cat.nombre, cat.activa, cat.orden])
    }
    for (const prod of productos) {
      await pool.query('INSERT INTO productos (nombre, descripcion, precio, imagen, categoria, disponible) VALUES ($1,$2,$3,$4,$5,$6)', [prod.nombre, prod.descripcion, prod.precio, prod.imagen, prod.categoria, prod.disponible])
    }
    res.json({ ok: true, message: 'Base de datos poblada correctamente', categorias: categorias.length, productos: productos.length })
  } catch (error) {
    res.status(500).json({ ok: false, error: error.message })
  }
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