import Producto from '../models/Producto.js'

export const obtenerProductos = async (req, res) => {
  try {
    const { categoria, busqueda } = req.query
    let filtro = {}

    if (categoria && categoria !== 'Todos') {
      filtro.categoria = categoria
    }

    if (busqueda) {
      filtro.nombre = { $regex: busqueda, $options: 'i' }
    }

    const productos = await Producto.find(filtro)
    res.json(productos)
  } catch (error) {
    res.status(500).json({ message: 'Error del servidor', error: error.message })
  }
}

export const obtenerProductoPorId = async (req, res) => {
  try {
    const producto = await Producto.findById(req.params.id)
    if (!producto) {
      return res.status(404).json({ message: 'Producto no encontrado' })
    }
    res.json(producto)
  } catch (error) {
    res.status(500).json({ message: 'Error del servidor', error: error.message })
  }
}

export const crearProducto = async (req, res) => {
  try {
    const producto = await Producto.create(req.body)
    res.status(201).json(producto)
  } catch (error) {
    res.status(400).json({ message: 'Error al crear producto', error: error.message })
  }
}

export const actualizarProducto = async (req, res) => {
  try {
    const producto = await Producto.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true,
    })
    if (!producto) {
      return res.status(404).json({ message: 'Producto no encontrado' })
    }
    res.json(producto)
  } catch (error) {
    res.status(400).json({ message: 'Error al actualizar producto', error: error.message })
  }
}

export const eliminarProducto = async (req, res) => {
  try {
    const producto = await Producto.findByIdAndDelete(req.params.id)
    if (!producto) {
      return res.status(404).json({ message: 'Producto no encontrado' })
    }
    res.json({ message: 'Producto eliminado' })
  } catch (error) {
    res.status(500).json({ message: 'Error del servidor', error: error.message })
  }
}

export const obtenerCategorias = async (req, res) => {
  try {
    const categorias = await Producto.distinct('categoria')
    res.json(['Todos', ...categorias])
  } catch (error) {
    res.status(500).json({ message: 'Error del servidor', error: error.message })
  }
}
