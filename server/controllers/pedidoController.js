import Pedido from '../models/Pedido.js'

export const crearPedido = async (req, res) => {
  try {
    const { productos, cliente, notas, metodoPago } = req.body

    const total = productos.reduce((sum, item) => sum + item.precio * item.cantidad, 0)

    const pedido = await Pedido.create({
      productos,
      total,
      cliente,
      notas,
      metodoPago,
    })

    await pedido.populate('productos.producto')

    res.status(201).json(pedido)
  } catch (error) {
    res.status(400).json({ message: 'Error al crear pedido', error: error.message })
  }
}

export const obtenerPedidos = async (req, res) => {
  try {
    const { estado } = req.query
    let filtro = {}

    if (estado) {
      filtro.estado = estado
    }

    const pedidos = await Pedido.find(filtro)
      .populate('productos.producto')
      .sort({ createdAt: -1 })

    res.json(pedidos)
  } catch (error) {
    res.status(500).json({ message: 'Error del servidor', error: error.message })
  }
}

export const obtenerPedidoPorId = async (req, res) => {
  try {
    const pedido = await Pedido.findById(req.params.id).populate('productos.producto')
    if (!pedido) {
      return res.status(404).json({ message: 'Pedido no encontrado' })
    }
    res.json(pedido)
  } catch (error) {
    res.status(500).json({ message: 'Error del servidor', error: error.message })
  }
}

export const actualizarEstadoPedido = async (req, res) => {
  try {
    const { estado } = req.body
    const pedido = await Pedido.findByIdAndUpdate(
      req.params.id,
      { estado },
      { new: true, runValidators: true }
    ).populate('productos.producto')

    if (!pedido) {
      return res.status(404).json({ message: 'Pedido no encontrado' })
    }

    res.json(pedido)
  } catch (error) {
    res.status(400).json({ message: 'Error al actualizar pedido', error: error.message })
  }
}

export const eliminarPedido = async (req, res) => {
  try {
    const pedido = await Pedido.findByIdAndDelete(req.params.id)
    if (!pedido) {
      return res.status(404).json({ message: 'Pedido no encontrado' })
    }
    res.json({ message: 'Pedido eliminado' })
  } catch (error) {
    res.status(500).json({ message: 'Error del servidor', error: error.message })
  }
}
