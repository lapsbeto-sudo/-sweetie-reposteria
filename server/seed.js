import mongoose from 'mongoose'
import dotenv from 'dotenv'
import Producto from './models/Producto.js'
import Categoria from './models/Categoria.js'

dotenv.config()

const categorias = [
  { nombre: 'Pasteles', activa: true, orden: 0 },
  { nombre: 'Cupcakes', activa: true, orden: 1 },
  { nombre: 'Galletas', activa: true, orden: 2 },
  { nombre: 'Tartas', activa: true, orden: 3 },
  { nombre: 'Bebidas', activa: true, orden: 4 },
]

const productos = [
  {
    nombre: "Tres Leches Clásico",
    descripcion: "Bizcocho esponjoso bañado en tres leches con merengue italiano. Un clásico que nunca falla.",
    precio: 28.00,
    imagen: "https://images.unsplash.com/photo-1571115177098-24ec42ed204d?w=400&h=300&fit=crop",
    categoria: "Pasteles",
    disponible: true,
  },
  {
    nombre: "Red Velvet",
    descripcion: "Pastel de terciopelo rojo con frosting de queso crema. Decoración elegante y sabor inigualable.",
    precio: 35.00,
    imagen: "https://images.unsplash.com/photo-1616541823515-76e96f22f363?w=400&h=300&fit=crop",
    categoria: "Pasteles",
    disponible: true,
  },
  {
    nombre: "Cupcakes de Vainilla",
    descripcion: "Pack de 6 cupcakes de vainilla con buttercream de fresa. Perfectos para cualquier celebración.",
    precio: 18.00,
    imagen: "https://images.unsplash.com/photo-1576090161236-81f65d1bc1db?w=400&h=300&fit=crop",
    categoria: "Cupcakes",
    disponible: true,
  },
  {
    nombre: "Cupcakes de Chocolate",
    descripcion: "Pack de 6 cupcakes de chocolate belga con ganache. Para los amantes del chocolate.",
    precio: 20.00,
    imagen: "https://images.unsplash.com/photo-1607114910221-3b4b6c1d4b97?w=400&h=300&fit=crop",
    categoria: "Cupcakes",
    disponible: true,
  },
  {
    nombre: "Galletas de Mantequilla",
    descripcion: "Galletas crujientes de mantequilla con chispas de chocolate. Receta artesanal.",
    precio: 12.00,
    imagen: "https://images.unsplash.com/photo-1558961363-fa8fdf82db35?w=400&h=300&fit=crop",
    categoria: "Galletas",
    disponible: true,
  },
  {
    nombre: "Tiramisú",
    descripcion: "Clásico postre italiano con capas de bizcocho, café y crema de mascarpone.",
    precio: 32.00,
    imagen: "https://images.unsplash.com/photo-1571877227200-a0d98ea607e9?w=400&h=300&fit=crop",
    categoria: "Tartas",
    disponible: true,
  },
  {
    nombre: "Tarta de Fresa",
    descripcion: "Tarta fresca con crema pastelera y fresas naturales sobre base de galleta.",
    precio: 30.00,
    imagen: "https://images.unsplash.com/photo-1488477181946-6428a0291777?w=400&h=300&fit=crop",
    categoria: "Tartas",
    disponible: true,
  },
  {
    nombre: "Brownie de Chocolate",
    descripcion: "Brownie denso y húmedo con nuez pecana. Chocolate 70% cacao.",
    precio: 15.00,
    imagen: "https://images.unsplash.com/photo-1606313564200-e75d5e30476c?w=400&h=300&fit=crop",
    categoria: "Galletas",
    disponible: true,
  },
  {
    nombre: "Cheesecake de Frutos Rojos",
    descripcion: "Cheesecake cremoso con coulis de frutos rojos. Textura sedosa.",
    precio: 38.00,
    imagen: "https://images.unsplash.com/photo-1567171466295-4afa63d45416?w=400&h=300&fit=crop",
    categoria: "Tartas",
    disponible: true,
  },
  {
    nombre: "Pastel de Zanahoria",
    descripcion: "Pastel de zanahoria con nuez y frosting de queso crema. Sano y delicioso.",
    precio: 26.00,
    imagen: "https://images.unsplash.com/photo-1621303837174-89787a7d4729?w=400&h=300&fit=crop",
    categoria: "Pasteles",
    disponible: true,
  },
  {
    nombre: "Macarons Franceses",
    descripcion: "Caja de 12 macarons en sabores variados: pistache, chocolate, fresa, limón.",
    precio: 24.00,
    imagen: "https://images.unsplash.com/photo-1569864358642-9d1684040f43?w=400&h=300&fit=crop",
    categoria: "Galletas",
    disponible: true,
  },
  {
    nombre: "Malteada de Fresa",
    descripcion: "Malteada cremosa de fresa con crema batida y fresas frescas.",
    precio: 8.00,
    imagen: "https://images.unsplash.com/photo-1572490122747-3968b75cc699?w=400&h=300&fit=crop",
    categoria: "Bebidas",
    disponible: true,
  },
  {
    nombre: "Café Latte",
    descripcion: "Café espresso con leche vaporizada. Arte latte incluido.",
    precio: 6.00,
    imagen: "https://images.unsplash.com/photo-1572442388796-11668a67e53d?w=400&h=300&fit=crop",
    categoria: "Bebidas",
    disponible: true,
  },
  {
    nombre: "Pastel de Chocolate",
    descripcion: "Pastel de chocolate triple capa con ganache y decoración artesanal.",
    precio: 40.00,
    imagen: "https://images.unsplash.com/photo-1606890737304-57a1ca8a5b62?w=400&h=300&fit=crop",
    categoria: "Pasteles",
    disponible: true,
  },
  {
    nombre: "Smoothie de Mango",
    descripcion: "Batido natural de mango con yogur y miel. Refrescante y nutritivo.",
    precio: 7.00,
    imagen: "https://images.unsplash.com/photo-1623065422902-30a2d299bbe4?w=400&h=300&fit=crop",
    categoria: "Bebidas",
    disponible: true,
  },
]

const seedDB = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URI)
    console.log('MongoDB conectado')

    await Categoria.deleteMany({})
    console.log('Categorías anteriores eliminadas')
    await Categoria.insertMany(categorias)
    console.log(`${categorias.length} categorías insertadas`)

    await Producto.deleteMany({})
    console.log('Productos anteriores eliminados')
    await Producto.insertMany(productos)
    console.log(`${productos.length} productos insertados`)

    process.exit(0)
  } catch (error) {
    console.error('Error al insertar datos:', error.message)
    process.exit(1)
  }
}

seedDB()
