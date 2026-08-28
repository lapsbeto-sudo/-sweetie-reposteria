import mongoose from 'mongoose'

const categoriaSchema = new mongoose.Schema({
  nombre: {
    type: String,
    required: true,
    unique: true,
    trim: true,
  },
  imagen: {
    type: String,
    default: '',
  },
  activa: {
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

export default mongoose.model('Categoria', categoriaSchema)
