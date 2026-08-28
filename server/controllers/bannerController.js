import Banner from '../models/Banner.js'

export const obtenerBanners = async (req, res) => {
  try {
    const { soloActivos } = req.query
    let filtro = {}
    if (soloActivos === 'true') {
      filtro = { activo: true }
    }
    const banners = await Banner.find(filtro).sort({ orden: 1 })
    res.json(banners)
  } catch (error) {
    res.status(500).json({ message: 'Error del servidor', error: error.message })
  }
}

export const obtenerBannerPorId = async (req, res) => {
  try {
    const banner = await Banner.findById(req.params.id)
    if (!banner) {
      return res.status(404).json({ message: 'Banner no encontrado' })
    }
    res.json(banner)
  } catch (error) {
    res.status(500).json({ message: 'Error del servidor', error: error.message })
  }
}

export const crearBanner = async (req, res) => {
  try {
    const banner = await Banner.create(req.body)
    res.status(201).json(banner)
  } catch (error) {
    res.status(400).json({ message: 'Error al crear banner', error: error.message })
  }
}

export const actualizarBanner = async (req, res) => {
  try {
    const banner = await Banner.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true,
    })
    if (!banner) {
      return res.status(404).json({ message: 'Banner no encontrado' })
    }
    res.json(banner)
  } catch (error) {
    res.status(400).json({ message: 'Error al actualizar banner', error: error.message })
  }
}

export const eliminarBanner = async (req, res) => {
  try {
    const banner = await Banner.findByIdAndDelete(req.params.id)
    if (!banner) {
      return res.status(404).json({ message: 'Banner no encontrado' })
    }
    res.json({ message: 'Banner eliminado' })
  } catch (error) {
    res.status(500).json({ message: 'Error del servidor', error: error.message })
  }
}

export const actualizarOrden = async (req, res) => {
  try {
    const { banners } = req.body
    const operaciones = banners.map((item, index) =>
      Banner.findByIdAndUpdate(item._id, { orden: index })
    )
    await Promise.all(operaciones)
    res.json({ message: 'Orden actualizado' })
  } catch (error) {
    res.status(500).json({ message: 'Error al actualizar orden', error: error.message })
  }
}
