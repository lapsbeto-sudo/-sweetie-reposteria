import pool from '../config/db.js'

const buildCliente = (row) => ({
  nombre: row.cliente_nombre,
  email: row.cliente_email,
  telefono: row.cliente_telefono,
  direccion: row.cliente_direccion,
})

export const crearPedido = async (req, res) => {
  const client = await pool.connect()
  try {
    await client.query('BEGIN')
    const { productos, cliente, notas, metodoPago } = req.body
    const total = productos.reduce((sum, item) => sum + item.precio * item.cantidad, 0)

    const pedidoResult = await client.query(
      'INSERT INTO pedidos (total, cliente_nombre, cliente_email, cliente_telefono, cliente_direccion, notas, metodo_pago) VALUES ($1,$2,$3,$4,$5,$6,$7) RETURNING *',
      [total, cliente.nombre, cliente.email, cliente.telefono, cliente.direccion || '', notas || '', metodoPago || 'efectivo']
    )
    const pedido = pedidoResult.rows[0]

    for (const item of productos) {
      await client.query(
        'INSERT INTO pedido_items (pedido_id, producto_id, cantidad, precio) VALUES ($1,$2,$3,$4)',
        [pedido.id, item.producto, item.cantidad, item.precio]
      )
    }

    await client.query('COMMIT')

    const fullPedido = await pool.query(`
      SELECT p.*, p.id::text AS _id, json_agg(json_build_object(
        'id', pi.id, 'cantidad', pi.cantidad, 'precio', pi.precio,
        'producto', json_build_object('id', pr.id, 'nombre', pr.nombre, 'imagen', pr.imagen)
      )) as productos
      FROM pedidos p
      LEFT JOIN pedido_items pi ON p.id = pi.pedido_id
      LEFT JOIN productos pr ON pi.producto_id = pr.id
      WHERE p.id = $1
      GROUP BY p.id
    `, [pedido.id])

    const row = fullPedido.rows[0]
    row.cliente = buildCliente(row)
    res.status(201).json(row)
  } catch (error) {
    await client.query('ROLLBACK')
    res.status(400).json({ message: 'Error al crear pedido', error: error.message })
  } finally {
    client.release()
  }
}

export const obtenerPedidos = async (req, res) => {
  try {
    const { estado } = req.query
    let query = `
      SELECT p.*, p.id::text AS _id, json_agg(json_build_object(
        'id', pi.id, 'cantidad', pi.cantidad, 'precio', pi.precio,
        'producto', json_build_object('id', pr.id, 'nombre', pr.nombre, 'imagen', pr.imagen)
      )) as productos
      FROM pedidos p
      LEFT JOIN pedido_items pi ON p.id = pi.pedido_id
      LEFT JOIN productos pr ON pi.producto_id = pr.id
    `
    const params = []
    if (estado) {
      params.push(estado)
      query += ` WHERE p.estado = $${params.length}`
    }
    query += ' GROUP BY p.id ORDER BY p.created_at DESC'

    const result = await pool.query(query, params)
    res.json(result.rows.map(row => ({ ...row, cliente: buildCliente(row) })))
  } catch (error) {
    res.status(500).json({ message: 'Error del servidor', error: error.message })
  }
}

export const obtenerPedidoPorId = async (req, res) => {
  try {
    const result = await pool.query(`
      SELECT p.*, p.id::text AS _id, json_agg(json_build_object(
        'id', pi.id, 'cantidad', pi.cantidad, 'precio', pi.precio,
        'producto', json_build_object('id', pr.id, 'nombre', pr.nombre, 'imagen', pr.imagen)
      )) as productos
      FROM pedidos p
      LEFT JOIN pedido_items pi ON p.id = pi.pedido_id
      LEFT JOIN productos pr ON pi.producto_id = pr.id
      WHERE p.id = $1
      GROUP BY p.id
    `, [req.params.id])
    if (!result.rows.length) return res.status(404).json({ message: 'Pedido no encontrado' })
    const row = result.rows[0]
    row.cliente = buildCliente(row)
    res.json(row)
  } catch (error) {
    res.status(500).json({ message: 'Error del servidor', error: error.message })
  }
}

export const actualizarEstadoPedido = async (req, res) => {
  try {
    const { estado } = req.body
    const result = await pool.query(
      'UPDATE pedidos SET estado = $1, updated_at = NOW() WHERE id = $2 RETURNING *',
      [estado, req.params.id]
    )
    if (!result.rows.length) return res.status(404).json({ message: 'Pedido no encontrado' })

    const fullPedido = await pool.query(`
      SELECT p.*, p.id::text AS _id, json_agg(json_build_object(
        'id', pi.id, 'cantidad', pi.cantidad, 'precio', pi.precio,
        'producto', json_build_object('id', pr.id, 'nombre', pr.nombre, 'imagen', pr.imagen)
      )) as productos
      FROM pedidos p
      LEFT JOIN pedido_items pi ON p.id = pi.pedido_id
      LEFT JOIN productos pr ON pi.producto_id = pr.id
      WHERE p.id = $1
      GROUP BY p.id
    `, [req.params.id])

    const row = fullPedido.rows[0]
    row.cliente = buildCliente(row)
    res.json(row)
  } catch (error) {
    res.status(400).json({ message: 'Error al actualizar pedido', error: error.message })
  }
}

export const eliminarPedido = async (req, res) => {
  try {
    const result = await pool.query('DELETE FROM pedidos WHERE id = $1 RETURNING *', [req.params.id])
    if (!result.rows.length) return res.status(404).json({ message: 'Pedido no encontrado' })
    res.json({ message: 'Pedido eliminado' })
  } catch (error) {
    res.status(500).json({ message: 'Error del servidor', error: error.message })
  }
}
