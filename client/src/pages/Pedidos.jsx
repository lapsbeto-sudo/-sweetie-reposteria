import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { api } from '../services/api'

const estadoColors = {
  pendiente: 'bg-yellow-100 text-yellow-800',
  confirmado: 'bg-blue-100 text-blue-800',
  preparando: 'bg-purple-100 text-purple-800',
  listo: 'bg-green-100 text-green-800',
  entregado: 'bg-gray-100 text-gray-800',
  cancelado: 'bg-red-100 text-red-800',
}

export default function Pedidos() {
  const [pedidos, setPedidos] = useState([])
  const [cargando, setCargando] = useState(true)

  useEffect(() => {
    cargarPedidos()
  }, [])

  const cargarPedidos = async () => {
    try {
      const data = await api.pedidos.getAll()
      setPedidos(data)
    } catch (error) {
      console.error('Error al cargar pedidos:', error)
    } finally {
      setCargando(false)
    }
  }

  if (cargando) {
    return (
      <div className="max-w-4xl mx-auto px-4 py-20 text-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-rosa mx-auto"></div>
        <p className="text-marron-claro mt-4">Cargando pedidos...</p>
      </div>
    )
  }

  return (
    <div className="max-w-4xl mx-auto px-4 py-12">
      <h1 className="text-3xl font-bold text-marron mb-8">Mis Pedidos</h1>

      {pedidos.length === 0 ? (
        <div className="text-center py-12">
          <svg xmlns="http://www.w3.org/2000/svg" className="h-16 w-16 mx-auto text-gray-300" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
          </svg>
          <h2 className="text-xl font-bold text-marron mt-4">No tienes pedidos aun</h2>
          <p className="text-marron-claro mt-2">Explora nuestros productos y haz tu primer pedido!</p>
          <Link
            to="/productos"
            className="inline-block mt-6 bg-rosa text-white px-6 py-3 rounded-full font-semibold hover:bg-pink-600"
          >
            Ver Productos
          </Link>
        </div>
      ) : (
        <div className="space-y-6">
          {pedidos.map(pedido => (
            <div key={pedido._id} className="bg-white rounded-2xl shadow-md overflow-hidden">
              <div className="p-6">
                <div className="flex flex-wrap items-start justify-between gap-4 mb-4">
                  <div>
                    <p className="text-sm text-marron-claro">
                      Pedido #{pedido._id.slice(-8).toUpperCase()}
                    </p>
                    <p className="text-sm text-marron-claro">
                      {new Date(pedido.createdAt).toLocaleDateString('es-EC', {
                        year: 'numeric',
                        month: 'long',
                        day: 'numeric',
                        hour: '2-digit',
                        minute: '2-digit',
                      })}
                    </p>
                  </div>
                  <span className={`px-3 py-1 rounded-full text-sm font-medium ${estadoColors[pedido.estado]}`}>
                    {pedido.estado.charAt(0).toUpperCase() + pedido.estado.slice(1)}
                  </span>
                </div>

                <div className="border-t pt-4">
                  <div className="flex flex-wrap gap-3">
                    {pedido.productos.map((item, idx) => (
                      <div key={idx} className="flex items-center gap-2 bg-crema rounded-lg px-3 py-2">
                        <img
                          src={item.producto?.imagen || item.imagen}
                          alt={item.producto?.nombre || item.nombre}
                          className="w-10 h-10 object-cover rounded"
                        />
                        <div>
                          <p className="text-sm font-medium text-marron">
                            {item.producto?.nombre || item.nombre}
                          </p>
                          <p className="text-xs text-marron-claro">
                            x{item.cantidad} - ${(item.precio * item.cantidad).toFixed(2)}
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="flex justify-between items-center mt-4 pt-4 border-t">
                  <div>
                    <p className="text-sm text-marron-claro">Cliente: {pedido.cliente.nombre}</p>
                    <p className="text-sm text-marron-claro">Tel: {pedido.cliente.telefono}</p>
                  </div>
                  <p className="text-xl font-bold text-dorado">
                    Total: ${pedido.total.toFixed(2)}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
