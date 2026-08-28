import mongoose from 'mongoose'

const pedidoSchema = new mongoose.Schema({
  productos: [{
    producto: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Producto',
      required: true,
    },
    cantidad: {
      type: Number,
      required: true,
      min: 1,
    },
    precio: {
      type: Number,
      required: true,
    },
  }],
  total: {
    type: Number,
    required: true,
  },
  estado: {
    type: String,
    enum: ['pendiente', 'confirmado', 'preparando', 'listo', 'entregado', 'cancelado'],
    default: 'pendiente',
  },
  cliente: {
    nombre: { type: String, required: true },
    email: { type: String, required: true },
    telefono: { type: String, required: true },
    direccion: { type: String },
  },
  notas: {
    type: String,
    default: '',
  },
  metodoPago: {
    type: String,
    enum: ['efectivo', 'transferencia'],
    default: 'efectivo',
  },
}, {
  timestamps: true,
})

export default mongoose.model('Pedido', pedidoSchema)
