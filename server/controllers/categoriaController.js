import pool from '../config/db.js'

export const obtenerCategorias = async (req, res) => {
  try {
    const { soloActivas } = req.query
    let query = 'SELECT * FROM categorias'
    if (soloActivas === 'true') query += ' WHERE activa = true'
    query += ' ORDER BY orden ASC'
    const result = await pool.query(query)
    res.json(result.rows)
  } catch (error) {
    res.status(500).json({ message: 'Error del servidor', error: error.message })
  }
}

export const obtenerCategoriaPorId = async (req, res) => {
  try {
    const result = await pool.query('SELECT * FROM categorias WHERE id = $1', [req.params.id])
    if (!result.rows.length) return res.status(404).json({ message: 'Categoria no encontrada' })
    res.json(result.rows[0])
  } catch (error) {
    res.status(500).json({ message: 'Error del servidor', error: error.message })
  }
}

export const crearCategoria = async (req, res) => {
  try {
    const { nombre, imagen, activa, orden } = req.body
    const result = await pool.query(
      'INSERT INTO categorias (nombre, imagen, activa, orden) VALUES ($1,$2,$3,$4) RETURNING *',
      [nombre, imagen || '', activa !== undefined ? activa : true, orden || 0]
    )
    res.status(201).json(result.rows[0])
  } catch (error) {
    if (error.code === '23505') return res.status(400).json({ message: 'Ya existe una categoria con ese nombre' })
    res.status(400).json({ message: 'Error al crear categoria', error: error.message })
  }
}

export const actualizarCategoria = async (req, res) => {
  try {
    const { nombre, imagen, activa, orden } = req.body
    const result = await pool.query(
      'UPDATE categorias SET nombre=$1, imagen=$2, activa=$3, orden=$4, updated_at=NOW() WHERE id=$5 RETURNING *',
      [nombre, imagen, activa, orden, req.params.id]
    )
    if (!result.rows.length) return res.status(404).json({ message: 'Categoria no encontrada' })
    res.json(result.rows[0])
  } catch (error) {
    if (error.code === '23505') return res.status(400).json({ message: 'Ya existe una categoria con ese nombre' })
    res.status(400).json({ message: 'Error al actualizar categoria', error: error.message })
  }
}

export const eliminarCategoria = async (req, res) => {
  try {
    const result = await pool.query('DELETE FROM categorias WHERE id = $1 RETURNING *', [req.params.id])
    if (!result.rows.length) return res.status(404).json({ message: 'Categoria no encontrada' })
    res.json({ message: 'Categoria eliminada' })
  } catch (error) {
    res.status(500).json({ message: 'Error del servidor', error: error.message })
  }
}
