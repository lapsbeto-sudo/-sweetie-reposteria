import mongoose from 'mongoose'

const bannerSchema = new mongoose.Schema({
  titulo: {
    type: String,
    required: true,
    trim: true,
  },
  subtitulo: {
    type: String,
    required: true,
  },
  imagen: {
    type: String,
    required: true,
  },
  botonTexto: {
    type: String,
    default: 'Ver Productos',
  },
  botonEnlace: {
    type: String,
    default: '/productos',
  },
  activo: {
    type: Boolean,
    default: true,
  },
  orden: {
    type: Number,
    default: 0,
  },
}, {
  timestamps: true,
})

export default mongoose.model('Banner', bannerSchema)
