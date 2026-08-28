import mongoose from 'mongoose'

const productoSchema = new mongoose.Schema({
  nombre: {
    type: String,
    required: true,
    trim: true,
  },
  descripcion: {
    type: String,
    required: true,
  },
  precio: {
    type: Number,
    required: true,
    min: 0,
  },
  imagen: {
    type: String,
    required: true,
  },
  categoria: {
    type: String,
    required: true,
    trim: true,
  },
  disponible: {
    type: Boolean,
    default: true,
  },
}, {
  timestamps: true,
})

export default mongoose.model('Producto', productoSchema)
