import pool from '../config/db.js'

export const obtenerBanners = async (req, res) => {
  try {
    const { soloActivos } = req.query
    let query = 'SELECT id as _id, * FROM banners'
    if (soloActivos === 'true') query += ' WHERE activo = true'
    query += ' ORDER BY orden ASC'
    const result = await pool.query(query)
    res.json(result.rows)
  } catch (error) {
    res.status(500).json({ message: 'Error del servidor', error: error.message })
  }
}

export const obtenerBannerPorId = async (req, res) => {
  try {
    const result = await pool.query('SELECT id as _id, titulo, subtitulo, imagen, boton_texto, boton_enlace, activo, orden, created_at, updated_at FROM banners WHERE id = $1', [req.params.id])
    if (!result.rows.length) return res.status(404).json({ message: 'Banner no encontrado' })
    res.json(result.rows[0])
  } catch (error) {
    res.status(500).json({ message: 'Error del servidor', error: error.message })
  }
}

export const crearBanner = async (req, res) => {
  try {
    const { titulo, subtitulo, botonTexto, botonEnlace, activo, orden } = req.body
    const imagen = req.file ? req.file.path : req.body.imagen
    const result = await pool.query(
      'INSERT INTO banners (titulo, subtitulo, imagen, boton_texto, boton_enlace, activo, orden) VALUES ($1,$2,$3,$4,$5,$6,$7) RETURNING id as _id, titulo, subtitulo, imagen, boton_texto, boton_enlace, activo, orden, created_at, updated_at',
      [titulo, subtitulo || '', imagen, botonTexto || 'Ver Productos', botonEnlace || '/productos', activo !== undefined ? activo : true, orden || 0]
    )
    res.status(201).json(result.rows[0])
  } catch (error) {
    res.status(400).json({ message: 'Error al crear banner', error: error.message })
  }
}

export const actualizarBanner = async (req, res) => {
  try {
    const { titulo, subtitulo, botonTexto, botonEnlace, activo, orden } = req.body
    let imagen = req.file ? req.file.path : req.body.imagen
    if (!imagen) {
      const actual = await pool.query('SELECT imagen FROM banners WHERE id = $1', [req.params.id])
      if (!actual.rows.length) return res.status(404).json({ message: 'Banner no encontrado' })
      imagen = actual.rows[0].imagen
    }
    const result = await pool.query(
      'UPDATE banners SET titulo=$1, subtitulo=$2, imagen=$3, boton_texto=$4, boton_enlace=$5, activo=$6, orden=$7, updated_at=NOW() WHERE id=$8 RETURNING id as _id, titulo, subtitulo, imagen, boton_texto, boton_enlace, activo, orden, created_at, updated_at',
      [titulo, subtitulo, imagen, botonTexto, botonEnlace, activo, orden, req.params.id]
    )
    if (!result.rows.length) return res.status(404).json({ message: 'Banner no encontrado' })
    res.json(result.rows[0])
  } catch (error) {
    res.status(400).json({ message: 'Error al actualizar banner', error: error.message })
  }
}

export const eliminarBanner = async (req, res) => {
  try {
    const result = await pool.query('DELETE FROM banners WHERE id = $1 RETURNING id as _id, titulo, subtitulo, imagen, boton_texto, boton_enlace, activo, orden, created_at, updated_at', [req.params.id])
    if (!result.rows.length) return res.status(404).json({ message: 'Banner no encontrado' })
    res.json({ message: 'Banner eliminado' })
  } catch (error) {
    res.status(500).json({ message: 'Error del servidor', error: error.message })
  }
}

export const actualizarOrden = async (req, res) => {
  const client = await pool.connect()
  try {
    await client.query('BEGIN')
    const { banners } = req.body
    for (let i = 0; i < banners.length; i++) {
      await client.query('UPDATE banners SET orden = $1, updated_at = NOW() WHERE id = $2', [i, banners[i].id || banners[i]._id])
    }
    await client.query('COMMIT')
    res.json({ message: 'Orden actualizado' })
  } catch (error) {
    await client.query('ROLLBACK')
    res.status(500).json({ message: 'Error al actualizar orden', error: error.message })
  } finally {
    client.release()
  }
}