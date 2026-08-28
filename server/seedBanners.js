import mongoose from 'mongoose'
import dotenv from 'dotenv'
import Banner from './models/Banner.js'

dotenv.config()

const banners = [
  {
    titulo: 'Endulzamos tus momentos',
    subtitulo: 'Postres artesanales hechos con amor y los mejores ingredientes.',
    imagen: 'https://images.unsplash.com/photo-1486427944544-d2c246c4df14?w=1600&h=600&fit=crop',
    botonTexto: 'Ver Productos',
    botonEnlace: '/productos',
    activo: true,
    orden: 0,
  },
  {
    titulo: 'Nuevos sabores cada semana',
    subtitulo: 'Descubre nuestros postres estacionales y sorprende tu paladar.',
    imagen: 'https://images.unsplash.com/photo-1558961363-fa8fdf82db35?w=1600&h=600&fit=crop',
    botonTexto: 'Explorar Menú',
    botonEnlace: '/productos',
    activo: true,
    orden: 1,
  },
  {
    titulo: 'Pedidos a domicilio',
    subtitulo: 'Recibe tus postres favoritos en la puerta de tu casa.',
    imagen: 'https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=1600&h=600&fit=crop',
    botonTexto: 'Hacer Pedido',
    botonEnlace: '/productos',
    activo: true,
    orden: 2,
  },
]

const seedBanners = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URI)
    console.log('MongoDB conectado')

    await Banner.deleteMany({})
    console.log('Banners anteriores eliminados')

    await Banner.insertMany(banners)
    console.log(`${banners.length} banners insertados`)

    process.exit(0)
  } catch (error) {
    console.error('Error al insertar banners:', error.message)
    process.exit(1)
  }
}

seedBanners()
