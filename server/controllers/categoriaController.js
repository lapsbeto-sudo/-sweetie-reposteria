import Categoria from '../models/Categoria.js'

export const obtenerCategorias = async (req, res) => {
  try {
    const { soloActivas } = req.query
    let filtro = {}
    if (soloActivas === 'true') {
      filtro = { activa: true }
    }
    const categorias = await Categoria.find(filtro).sort({ orden: 1 })
    res.json(categorias)
  } catch (error) {
    res.status(500).json({ message: 'Error del servidor', error: error.message })
  }
}

export const obtenerCategoriaPorId = async (req, res) => {
  try {
    const categoria = await Categoria.findById(req.params.id)
    if (!categoria) {
      return res.status(404).json({ message: 'Categoría no encontrada' })
    }
    res.json(categoria)
  } catch (error) {
    res.status(500).json({ message: 'Error del servidor', error: error.message })
  }
}

export const crearCategoria = async (req, res) => {
  try {
    const categoria = await Categoria.create(req.body)
    res.status(201).json(categoria)
  } catch (error) {
    if (error.code === 11000) {
      return res.status(400).json({ message: 'Ya existe una categoría con ese nombre' })
    }
    res.status(400).json({ message: 'Error al crear categoría', error: error.message })
  }
}

export const actualizarCategoria = async (req, res) => {
  try {
    const categoria = await Categoria.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true,
    })
    if (!categoria) {
      return res.status(404).json({ message: 'Categoría no encontrada' })
    }
    res.json(categoria)
  } catch (error) {
    if (error.code === 11000) {
      return res.status(400).json({ message: 'Ya existe una categoría con ese nombre' })
    }
    res.status(400).json({ message: 'Error al actualizar categoría', error: error.message })
  }
}

export const eliminarCategoria = async (req, res) => {
  try {
    const categoria = await Categoria.findByIdAndDelete(req.params.id)
    if (!categoria) {
      return res.status(404).json({ message: 'Categoría no encontrada' })
    }
    res.json({ message: 'Categoría eliminada' })
  } catch (error) {
    res.status(500).json({ message: 'Error del servidor', error: error.message })
  }
}
