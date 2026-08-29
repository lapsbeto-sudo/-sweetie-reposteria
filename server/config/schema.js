import pool from '../config/db.js'

const createTables = async () => {
  const client = await pool.connect()
  try {
    await client.query(`
      CREATE TABLE IF NOT EXISTS categorias (
        id SERIAL PRIMARY KEY,
        nombre VARCHAR(100) NOT NULL UNIQUE,
        imagen TEXT DEFAULT '',
        activa BOOLEAN DEFAULT true,
        orden INTEGER DEFAULT 0,
        created_at TIMESTAMP DEFAULT NOW(),
        updated_at TIMESTAMP DEFAULT NOW()
      );

      CREATE TABLE IF NOT EXISTS productos (
        id SERIAL PRIMARY KEY,
        nombre VARCHAR(200) NOT NULL,
        descripcion TEXT NOT NULL,
        precio NUMERIC(10,2) NOT NULL CHECK (precio >= 0),
        imagen TEXT NOT NULL,
        categoria VARCHAR(100) NOT NULL,
        disponible BOOLEAN DEFAULT true,
        created_at TIMESTAMP DEFAULT NOW(),
        updated_at TIMESTAMP DEFAULT NOW()
      );

      CREATE TABLE IF NOT EXISTS banners (
        id SERIAL PRIMARY KEY,
        titulo VARCHAR(200) NOT NULL,
        subtitulo TEXT NOT NULL DEFAULT '',
        imagen TEXT NOT NULL,
        boton_texto VARCHAR(100) DEFAULT 'Ver Productos',
        boton_enlace VARCHAR(255) DEFAULT '/productos',
        activo BOOLEAN DEFAULT true,
        orden INTEGER DEFAULT 0,
        created_at TIMESTAMP DEFAULT NOW(),
        updated_at TIMESTAMP DEFAULT NOW()
      );

      CREATE TABLE IF NOT EXISTS configuracion (
        id INTEGER PRIMARY KEY DEFAULT 1,
        logo_imagen TEXT DEFAULT '',
        logo_texto VARCHAR(100) DEFAULT 'Sweetie',
        logo_subtexto VARCHAR(100) DEFAULT 'Reposteria',
        tienda_nombre VARCHAR(200) DEFAULT 'Sweetie Reposteria',
        tienda_descripcion TEXT DEFAULT 'Postres artesanales hechos con amor',
        tienda_telefono VARCHAR(50) DEFAULT '+593 99 123 4567',
        tienda_email VARCHAR(200) DEFAULT 'info@sweetie.com',
        tienda_instagram VARCHAR(200) DEFAULT '@sweetie.reposteria',
        tienda_whatsapp VARCHAR(50) DEFAULT '593998676026',
        tienda_horario_lunes_sabado VARCHAR(100) DEFAULT '8:00 AM - 8:00 PM',
        tienda_horario_domingo VARCHAR(100) DEFAULT '9:00 AM - 5:00 PM',
        created_at TIMESTAMP DEFAULT NOW(),
        updated_at TIMESTAMP DEFAULT NOW()
      );

      CREATE TABLE IF NOT EXISTS pedidos (
        id SERIAL PRIMARY KEY,
        total NUMERIC(10,2) NOT NULL,
        estado VARCHAR(50) DEFAULT 'pendiente' CHECK (estado IN ('pendiente','confirmado','preparando','listo','entregado','cancelado')),
        cliente_nombre VARCHAR(200) NOT NULL,
        cliente_email VARCHAR(200) NOT NULL,
        cliente_telefono VARCHAR(50) NOT NULL,
        cliente_direccion TEXT DEFAULT '',
        notas TEXT DEFAULT '',
        metodo_pago VARCHAR(50) DEFAULT 'efectivo' CHECK (metodo_pago IN ('efectivo','transferencia')),
        created_at TIMESTAMP DEFAULT NOW(),
        updated_at TIMESTAMP DEFAULT NOW()
      );

      CREATE TABLE IF NOT EXISTS pedido_items (
        id SERIAL PRIMARY KEY,
        pedido_id INTEGER NOT NULL REFERENCES pedidos(id) ON DELETE CASCADE,
        producto_id INTEGER NOT NULL REFERENCES productos(id),
        cantidad INTEGER NOT NULL CHECK (cantidad >= 1),
        precio NUMERIC(10,2) NOT NULL
      );
    `)
    console.log('Tablas de PostgreSQL creadas correctamente')
  } finally {
    client.release()
  }
}

export default createTables
