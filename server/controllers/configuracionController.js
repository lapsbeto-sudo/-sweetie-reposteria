import pool from '../config/db.js'

export const obtenerConfiguracion = async (req, res) => {
  try {
    let result = await pool.query('SELECT * FROM configuracion WHERE id = 1')
    if (!result.rows.length) {
      await pool.query('INSERT INTO configuracion (id) VALUES (1)')
      result = await pool.query('SELECT * FROM configuracion WHERE id = 1')
    }
    const c = result.rows[0]
    res.json({
      logo: { imagen: c.logo_imagen, texto: c.logo_texto, subtexto: c.logo_subtexto },
      tienda: {
        nombre: c.tienda_nombre, descripcion: c.tienda_descripcion,
        telefono: c.tienda_telefono, email: c.tienda_email,
        instagram: c.tienda_instagram, whatsapp: c.tienda_whatsapp,
        horario: { lunesSabado: c.tienda_horario_lunes_sabado, domingo: c.tienda_horario_domingo },
      },
    })
  } catch (error) {
    res.status(500).json({ message: 'Error del servidor', error: error.message })
  }
}

export const actualizarConfiguracion = async (req, res) => {
  try {
    const { logo, tienda } = req.body
    const fields = []
    const values = []
    let idx = 1

    if (logo) {
      if (logo.imagen !== undefined) { fields.push(`logo_imagen = $${idx++}`); values.push(logo.imagen) }
      if (logo.texto !== undefined) { fields.push(`logo_texto = $${idx++}`); values.push(logo.texto) }
      if (logo.subtexto !== undefined) { fields.push(`logo_subtexto = $${idx++}`); values.push(logo.subtexto) }
    }
    if (tienda) {
      if (tienda.nombre !== undefined) { fields.push(`tienda_nombre = $${idx++}`); values.push(tienda.nombre) }
      if (tienda.descripcion !== undefined) { fields.push(`tienda_descripcion = $${idx++}`); values.push(tienda.descripcion) }
      if (tienda.telefono !== undefined) { fields.push(`tienda_telefono = $${idx++}`); values.push(tienda.telefono) }
      if (tienda.email !== undefined) { fields.push(`tienda_email = $${idx++}`); values.push(tienda.email) }
      if (tienda.instagram !== undefined) { fields.push(`tienda_instagram = $${idx++}`); values.push(tienda.instagram) }
      if (tienda.whatsapp !== undefined) { fields.push(`tienda_whatsapp = $${idx++}`); values.push(tienda.whatsapp) }
      if (tienda.horario) {
        if (tienda.horario.lunesSabado !== undefined) { fields.push(`tienda_horario_lunes_sabado = $${idx++}`); values.push(tienda.horario.lunesSabado) }
        if (tienda.horario.domingo !== undefined) { fields.push(`tienda_horario_domingo = $${idx++}`); values.push(tienda.horario.domingo) }
      }
    }

    if (fields.length) {
      fields.push(`updated_at = NOW()`)
      values.push(1)
      await pool.query(`UPDATE configuracion SET ${fields.join(', ')} WHERE id = $${idx}`, values)
    }

    const result = await pool.query('SELECT * FROM configuracion WHERE id = 1')
    const c = result.rows[0]
    res.json({
      logo: { imagen: c.logo_imagen, texto: c.logo_texto, subtexto: c.logo_subtexto },
      tienda: {
        nombre: c.tienda_nombre, descripcion: c.tienda_descripcion,
        telefono: c.tienda_telefono, email: c.tienda_email,
        instagram: c.tienda_instagram, whatsapp: c.tienda_whatsapp,
        horario: { lunesSabado: c.tienda_horario_lunes_sabado, domingo: c.tienda_horario_domingo },
      },
    })
  } catch (error) {
    res.status(400).json({ message: 'Error al actualizar configuracion', error: error.message })
  }
}
