import { Link } from 'react-router-dom'
import { useCarrito } from '../context/CarritoContext'

export default function Carrito({ abierto, onCerrar }) {
  const { carrito, eliminarDelCarrito, actualizarCantidad, totalPrecio, limpiarCarrito } = useCarrito()

  if (!abierto) return null

  return (
    <div className="fixed inset-0 z-50">
      <div className="absolute inset-0 bg-black/50" onClick={onCerrar} />

      <div className="absolute right-0 top-0 h-full w-full max-w-md bg-white shadow-xl flex flex-col">
        <div className="flex items-center justify-between p-4 border-b">
          <h2 className="text-xl font-bold text-marron">Mi Carrito</h2>
          <button onClick={onCerrar} className="p-2 hover:bg-gray-100 rounded-full">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-4">
          {carrito.length === 0 ? (
            <div className="text-center py-12">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-16 w-16 mx-auto text-gray-300" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" />
              </svg>
              <p className="text-gray-500 mt-4">Tu carrito está vacío</p>
            </div>
          ) : (
            <div className="space-y-4">
              {carrito.map(item => (
                <div key={item._id || item.id} className="flex gap-4 bg-crema rounded-xl p-3">
                  <img
                    src={item.imagen}
                    alt={item.nombre}
                    className="w-20 h-20 object-cover rounded-lg"
                  />
                  <div className="flex-1">
                    <h4 className="font-semibold text-marron text-sm">{item.nombre}</h4>
                    <p className="text-dorado font-bold">${item.precio.toFixed(2)}</p>
                    <div className="flex items-center gap-2 mt-2">
                      <button
                        onClick={() => actualizarCantidad(item._id || item.id, item.cantidad - 1)}
                        className="w-7 h-7 rounded-full bg-white border text-marron hover:bg-gray-100 flex items-center justify-center"
                      >
                        -
                      </button>
                      <span className="text-sm font-medium w-6 text-center">{item.cantidad}</span>
                      <button
                        onClick={() => actualizarCantidad(item._id || item.id, item.cantidad + 1)}
                        className="w-7 h-7 rounded-full bg-white border text-marron hover:bg-gray-100 flex items-center justify-center"
                      >
                        +
                      </button>
                      <button
                        onClick={() => eliminarDelCarrito(item._id || item.id)}
                        className="ml-auto text-red-500 hover:text-red-700"
                      >
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                        </svg>
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {carrito.length > 0 && (
          <div className="border-t p-4 space-y-3">
            <div className="flex justify-between text-lg font-bold">
              <span className="text-marron">Total:</span>
              <span className="text-dorado">${totalPrecio.toFixed(2)}</span>
            </div>
            <Link
              to="/checkout"
              onClick={onCerrar}
              className="block w-full bg-green-500 text-white py-3 rounded-full font-semibold hover:bg-green-600 transition-colors text-center"
            >
              Pedir por WhatsApp
            </Link>
            <Link
              to="/pedidos"
              onClick={onCerrar}
              className="block w-full text-marron-claro text-sm hover:text-rosa transition-colors text-center"
            >
              Ver mis pedidos
            </Link>
            <button
              onClick={limpiarCarrito}
              className="w-full text-marron-claro text-sm hover:text-red-500 transition-colors"
            >
              Vaciar carrito
            </button>
          </div>
        )}
      </div>
    </div>
  )
}
