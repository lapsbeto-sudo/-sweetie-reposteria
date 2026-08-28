import mongoose from 'mongoose'

const configuracionSchema = new mongoose.Schema({
  logo: {
    imagen: {
      type: String,
      default: '',
    },
    texto: {
      type: String,
      default: 'Sweetie',
    },
    subtexto: {
      type: String,
      default: 'Repostería',
    },
  },
  tienda: {
    nombre: {
      type: String,
      default: 'Sweetie Repostería',
    },
    descripcion: {
      type: String,
      default: 'Postres artesanales hechos con amor',
    },
    telefono: {
      type: String,
      default: '+593 99 123 4567',
    },
    email: {
      type: String,
      default: 'info@sweetie.com',
    },
    instagram: {
      type: String,
      default: '@sweetie.reposteria',
    },
    whatsapp: {
      type: String,
      default: '593991234567',
    },
    horario: {
      lunesSabado: { type: String, default: '8:00 AM - 8:00 PM' },
      domingo: { type: String, default: '9:00 AM - 5:00 PM' },
    },
  },
}, {
  timestamps: true,
})

export default mongoose.model('Configuracion', configuracionSchema)
