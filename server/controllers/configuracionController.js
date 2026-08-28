import Configuracion from '../models/Configuracion.js'

export const obtenerConfiguracion = async (req, res) => {
  try {
    let config = await Configuracion.findOne()
    if (!config) {
      config = await Configuracion.create({})
    }
    res.json(config)
  } catch (error) {
    res.status(500).json({ message: 'Error del servidor', error: error.message })
  }
}

export const actualizarConfiguracion = async (req, res) => {
  try {
    let config = await Configuracion.findOne()
    if (!config) {
      config = await Configuracion.create(req.body)
    } else {
      config = await Configuracion.findByIdAndUpdate(config._id, req.body, {
        new: true,
        runValidators: true,
      })
    }
    res.json(config)
  } catch (error) {
    res.status(400).json({ message: 'Error al actualizar configuración', error: error.message })
  }
}
