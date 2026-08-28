import pool from './config/db.js'
import createTables from './config/schema.js'
import dotenv from 'dotenv'

dotenv.config()

const categorias = [
  { nombre: 'Pasteles', activa: true, orden: 0 },
  { nombre: 'Cupcakes', activa: true, orden: 1 },
  { nombre: 'Galletas', activa: true, orden: 2 },
  { nombre: 'Tartas', activa: true, orden: 3 },
  { nombre: 'Bebidas', activa: true, orden: 4 },
]

const productos = [
  { nombre: 'Torta de Chocolate', descripcion: 'Deliciosa torta de chocolate con ganache.', precio: 35.00, imagen: 'https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=800', categoria: 'Pasteles', disponible: true },
  { nombre: 'Torta de Vainilla', descripcion: 'Torta clásica de vainilla con crema.', precio: 30.00, imagen: 'https://images.unsplash.com/photo-1464349095431-e9a21285b5f3?w=800', categoria: 'Pasteles', disponible: true },
  { nombre: 'Torta Red Velvet', descripcion: 'Torta red velvet con frosting de queso crema.', precio: 38.00, imagen: 'https://images.unsplash.com/photo-1586788680434-30d324b2d46f?w=800', categoria: 'Pasteles', disponible: true },
  { nombre: 'Cupcake de Vainilla', descripcion: 'Cupcake esponjoso con buttercream.', precio: 6.00, imagen: 'https://images.unsplash.com/photo-1576618148400-f54bed99fcfd?w=800', categoria: 'Cupcakes', disponible: true },
  { nombre: 'Cupcake de Chocolate', descripcion: 'Cupcake de chocolate con cobertura.', precio: 6.50, imagen: 'https://images.unsplash.com/photo-1606312619070-d48b4c652a52?w=800', categoria: 'Cupcakes', disponible: true },
  { nombre: 'Cupcake de Fresa', descripcion: 'Cupcake de fresa con merengue.', precio: 7.00, imagen: 'https://images.unsplash.com/photo-1587668178277-295251f900ce?w=800', categoria: 'Cupcakes', disponible: true },
  { nombre: 'Galletas de Avena', descripcion: 'Galletas crujientes de avena y miel.', precio: 8.00, imagen: 'https://images.unsplash.com/photo-1558961363-fa8fdf82db35?w=800', categoria: 'Galletas', disponible: true },
  { nombre: 'Galletas de Chocolate', descripcion: 'Galletas con chips de chocolate.', precio: 9.00, imagen: 'https://images.unsplash.com/photo-1499636136210-6f4ee915583e?w=800', categoria: 'Galletas', disponible: true },
  { nombre: 'Galletas Decoradas', descripcion: 'Galletas artísticas decoradas a mano.', precio: 12.00, imagen: 'https://images.unsplash.com/photo-1558961363-fa8fdf82db35?w=800', categoria: 'Galletas', disponible: true },
  { nombre: 'Tarta de Limón', descripcion: 'Tarta fresca de limón con merengue.', precio: 28.00, imagen: 'https://images.unsplash.com/photo-1519915028121-7d3463d20b13?w=800', categoria: 'Tartas', disponible: true },
  { nombre: 'Tarta de Frutas', descripcion: 'Tarta con frutas frescas de temporada.', precio: 32.00, imagen: 'https://images.unsplash.com/photo-1488477181946-6428a0291777?w=800', categoria: 'Tartas', disponible: true },
  { nombre: 'Tarta de Manzana', descripcion: 'Tarta tradicional de manzana y canela.', precio: 26.00, imagen: 'https://images.unsplash.com/photo-1568571780765-9276ac8b75a2?w=800', categoria: 'Tartas', disponible: true },
  { nombre: 'Smoothie de Fresa', descripcion: 'Batido natural de fresa y yogur.', precio: 8.00, imagen: 'https://images.unsplash.com/photo-1553530666-ba11a7da3888?w=800', categoria: 'Bebidas', disponible: true },
  { nombre: 'Chocolate Caliente', descripcion: 'Chocolate caliente artesanal.', precio: 7.00, imagen: 'https://images.unsplash.com/photo-1542990253-0d0f5be5f0ed?w=800', categoria: 'Bebidas', disponible: true },
  { nombre: 'Café Latte', descripcion: 'Café latte con leche espumosa.', precio: 6.00, imagen: 'https://images.unsplash.com/photo-1461023058943-07fcbe16d735?w=800', categoria: 'Bebidas', disponible: true },
]

const seedDB = async () => {
  await pool.connect()
  await createTables()

  await pool.query('DELETE FROM pedido_items')
  await pool.query('DELETE FROM pedidos')
  await pool.query('DELETE FROM productos')
  await pool.query('DELETE FROM categorias')

  for (const cat of categorias) {
    await pool.query(
      'INSERT INTO categorias (nombre, activa, orden) VALUES ($1, $2, $3)',
      [cat.nombre, cat.activa, cat.orden]
    )
  }

  for (const prod of productos) {
    await pool.query(
      'INSERT INTO productos (nombre, descripcion, precio, imagen, categoria, disponible) VALUES ($1,$2,$3,$4,$5,$6)',
      [prod.nombre, prod.descripcion, prod.precio, prod.imagen, prod.categoria, prod.disponible]
    )
  }

  console.log('Base de datos poblada correctamente')
  process.exit(0)
}

seedDB()
