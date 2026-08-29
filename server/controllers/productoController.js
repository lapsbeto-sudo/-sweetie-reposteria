import pool from '../config/db.js'

export const obtenerProductos = async (req, res) => {
  try {
    const { categoria, busqueda } = req.query
    let query = 'SELECT id AS _id, nombre, descripcion, precio, imagen, categoria, disponible, created_at FROM productos'
    const params = []
    const conditions = []

    if (categoria && categoria !== 'Todos') {
      params.push(categoria)
      conditions.push(`categoria = $${params.length}`)
    }
    if (busqueda) {
      params.push(`%${busqueda}%`)
      conditions.push(`nombre ILIKE $${params.length}`)
    }
    if (conditions.length) query += ' WHERE ' + conditions.join(' AND ')
    query += ' ORDER BY created_at DESC'

    const result = await pool.query(query, params)
    res.json(result.rows)
  } catch (error) {
    res.status(500).json({ message: 'Error del servidor', error: error.message })
  }
}

export const obtenerProductoPorId = async (req, res) => {
  try {
    const result = await pool.query('SELECT id AS _id, nombre, descripcion, precio, imagen, categoria, disponible, created_at FROM productos WHERE id = $1', [req.params.id])
    if (!result.rows.length) return res.status(404).json({ message: 'Producto no encontrado' })
    res.json(result.rows[0])
  } catch (error) {
    res.status(500).json({ message: 'Error del servidor', error: error.message })
  }
}

export const crearProducto = async (req, res) => {
  try {
    const { nombre, descripcion, precio, categoria, disponible } = req.body
    const imagen = req.file ? req.file.path : req.body.imagen
    const result = await pool.query(
      'INSERT INTO productos (nombre, descripcion, precio, imagen, categoria, disponible) VALUES ($1,$2,$3,$4,$5,$6) RETURNING id as _id, nombre, descripcion, precio, imagen, categoria, disponible, created_at',
      [nombre, descripcion, precio, imagen, categoria, disponible !== undefined ? disponible : true]
    )
    res.status(201).json(result.rows[0])
  } catch (error) {
    res.status(400).json({ message: 'Error al crear producto', error: error.message })
  }
}

export const actualizarProducto = async (req, res) => {
  try {
    const { nombre, descripcion, precio, categoria, disponible } = req.body
    let imagen = req.file ? req.file.path : req.body.imagen
    if (!imagen) {
      const actual = await pool.query('SELECT imagen FROM productos WHERE id = $1', [req.params.id])
      if (!actual.rows.length) return res.status(404).json({ message: 'Producto no encontrado' })
      imagen = actual.rows[0].imagen
    }
    const result = await pool.query(
      'UPDATE productos SET nombre=$1, descripcion=$2, precio=$3, imagen=$4, categoria=$5, disponible=$6, updated_at=NOW() WHERE id=$7 RETURNING id as _id, nombre, descripcion, precio, imagen, categoria, disponible, created_at',
      [nombre, descripcion, precio, imagen, categoria, disponible, req.params.id]
    )
    if (!result.rows.length) return res.status(404).json({ message: 'Producto no encontrado' })
    res.json(result.rows[0])
  } catch (error) {
    res.status(400).json({ message: 'Error al actualizar producto', error: error.message })
  }
}

export const eliminarProducto = async (req, res) => {
  try {
    const result = await pool.query('DELETE FROM productos WHERE id = $1 RETURNING id as _id, nombre, descripcion, precio, imagen, categoria, disponible, created_at', [req.params.id])
    if (!result.rows.length) return res.status(404).json({ message: 'Producto no encontrado' })
    res.json({ message: 'Producto eliminado', producto: result.rows[0] })
  } catch (error) {
    res.status(500).json({ message: 'Error del servidor', error: error.message })
  }
}

export const obtenerCategorias = async (req, res) => {
  try {
    const result = await pool.query('SELECT DISTINCT categoria FROM productos ORDER BY categoria')
    res.json(['Todos', ...result.rows.map(r => r.categoria)])
  } catch (error) {
    res.status(500).json({ message: 'Error del servidor', error: error.message })
  }
}