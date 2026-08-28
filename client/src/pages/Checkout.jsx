import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useCarrito } from '../context/CarritoContext'
import { api } from '../services/api'

export default function Checkout() {
  const { carrito, totalPrecio, limpiarCarrito } = useCarrito()
  const navigate = useNavigate()
  const [cargando, setCargando] = useState(false)
  const [formulario, setFormulario] = useState({
    nombre: '',
    email: '',
    telefono: '',
    direccion: '',
    notas: '',
  })

  const handleChange = (e) => {
    setFormulario({ ...formulario, [e.target.name]: e.target.value })
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setCargando(true)

    try {
      const pedido = {
        productos: carrito.map(item => ({
          producto: item._id || item.id,
          nombre: item.nombre,
          imagen: item.imagen,
          cantidad: item.cantidad,
          precio: item.precio,
        })),
        cliente: formulario,
        notas: formulario.notas,
        metodoPago: 'efectivo',
      }

      const pedidoCreado = await api.pedidos.create(pedido)

      const items = carrito.map(item => 
        `${item.nombre} x${item.cantidad} - $${(item.precio * item.cantidad).toFixed(2)}`
      ).join('\n')

      const mensaje = encodeURIComponent(
        `Hola! Me gustaria hacer un pedido:\n\n${items}\n\n*Total: $${totalPrecio.toFixed(2)}*\n\n` +
        `Nombre: ${formulario.nombre}\n` +
        `Telefono: ${formulario.telefono}\n` +
        `Direccion: ${formulario.direccion}\n` +
        (formulario.notas ? `Notas: ${formulario.notas}\n` : '') +
        `\nPedido #${pedidoCreado._id.slice(-8).toUpperCase()}`
      )

      limpiarCarrito()

      window.open(`https://wa.me/593991234567?text=${mensaje}`, '_blank')

      navigate('/pedidos')
    } catch (error) {
      console.error('Error al crear pedido:', error)
      alert('Error al procesar el pedido. Intenta de nuevo.')
    } finally {
      setCargando(false)
    }
  }

  if (carrito.length === 0) {
    return (
      <div className="max-w-4xl mx-auto px-4 py-20 text-center">
        <h2 className="text-2xl font-bold text-marron mb-4">Tu carrito esta vacio</h2>
        <button
          onClick={() => navigate('/productos')}
          className="bg-rosa text-white px-6 py-3 rounded-full font-semibold hover:bg-pink-600"
        >
          Ver Productos
        </button>
      </div>
    )
  }

  return (
    <div className="max-w-4xl mx-auto px-4 py-12">
      <h1 className="text-3xl font-bold text-marron mb-8">Finalizar Pedido</h1>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <form onSubmit={handleSubmit} className="space-y-6">
          <div>
            <h2 className="text-xl font-bold text-marron mb-4">Datos de Contacto</h2>
            <div className="space-y-4">
              <input
                type="text"
                name="nombre"
                placeholder="Nombre completo"
                value={formulario.nombre}
                onChange={handleChange}
                required
                className="w-full px-4 py-3 rounded-xl border-2 border-gray-200 focus:border-rosa focus:outline-none"
              />
              <input
                type="email"
                name="email"
                placeholder="Correo electronico"
                value={formulario.email}
                onChange={handleChange}
                required
                className="w-full px-4 py-3 rounded-xl border-2 border-gray-200 focus:border-rosa focus:outline-none"
              />
              <input
                type="tel"
                name="telefono"
                placeholder="Telefono"
                value={formulario.telefono}
                onChange={handleChange}
                required
                className="w-full px-4 py-3 rounded-xl border-2 border-gray-200 focus:border-rosa focus:outline-none"
              />
              <input
                type="text"
                name="direccion"
                placeholder="Direccion de entrega"
                value={formulario.direccion}
                onChange={handleChange}
                required
                className="w-full px-4 py-3 rounded-xl border-2 border-gray-200 focus:border-rosa focus:outline-none"
              />
              <textarea
                name="notas"
                placeholder="Notas adicionales (opcional)"
                value={formulario.notas}
                onChange={handleChange}
                rows="3"
                className="w-full px-4 py-3 rounded-xl border-2 border-gray-200 focus:border-rosa focus:outline-none resize-none"
              />
            </div>
          </div>

          <div className="p-4 bg-green-50 rounded-xl">
            <div className="flex items-center gap-3">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-green-600" viewBox="0 0 24 24" fill="currentColor">
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
              </svg>
              <div>
                <p className="font-semibold text-green-800">Pedido por WhatsApp</p>
                <p className="text-sm text-green-600">Tu pedido se enviara por WhatsApp para confirmacion directa.</p>
              </div>
            </div>
          </div>

          <button
            type="submit"
            disabled={cargando}
            className="w-full bg-green-500 text-white py-4 rounded-full font-semibold hover:bg-green-600 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
          >
            {cargando ? (
              <>
                <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white"></div>
                Procesando...
              </>
            ) : (
              <>
                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
                </svg>
                Enviar Pedido por WhatsApp
              </>
            )}
          </button>
        </form>

        <div className="bg-crema rounded-2xl p-6 h-fit">
          <h2 className="text-xl font-bold text-marron mb-4">Resumen del Pedido</h2>
          <div className="space-y-4">
            {carrito.map(item => (
              <div key={item._id || item.id} className="flex gap-3">
                <img
                  src={item.imagen}
                  alt={item.nombre}
                  className="w-16 h-16 object-cover rounded-lg"
                />
                <div className="flex-1">
                  <p className="font-medium text-marron">{item.nombre}</p>
                  <p className="text-sm text-marron-claro">Cantidad: {item.cantidad}</p>
                  <p className="text-dorado font-bold">${(item.precio * item.cantidad).toFixed(2)}</p>
                </div>
              </div>
            ))}
          </div>

          <div className="border-t border-gray-300 mt-4 pt-4">
            <div className="flex justify-between text-lg font-bold">
              <span className="text-marron">Total:</span>
              <span className="text-dorado">${totalPrecio.toFixed(2)}</span>
            </div>
          </div>

          <div className="mt-6 p-4 bg-white rounded-xl">
            <h3 className="font-bold text-marron mb-2"> Metodo de Pago</h3>
            <div className="flex items-center gap-2 text-marron-claro">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 9V7a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2m2 4h10a2 2 0 002-2v-6a2 2 0 00-2-2H9a2 2 0 00-2 2v6a2 2 0 002 2zm7-5a2 2 0 11-4 0 2 2 0 014 0z" />
              </svg>
              <span>Efectivo contra entrega</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
