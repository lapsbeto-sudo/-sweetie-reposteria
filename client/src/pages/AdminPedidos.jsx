import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { api } from '../services/api'

export default function AdminPedidos() {
  const [pedidos, setPedidos] = useState([])
  const [cargando, setCargando] = useState(true)
  const [filtroEstado, setFiltroEstado] = useState('todos')

  const estados = ['todos', 'pendiente', 'confirmado', 'preparando', 'listo', 'entregado', 'cancelado']

  const estadoColors = {
    pendiente: 'bg-yellow-100 text-yellow-800',
    confirmado: 'bg-blue-100 text-blue-800',
    preparando: 'bg-purple-100 text-purple-800',
    listo: 'bg-green-100 text-green-800',
    entregado: 'bg-gray-100 text-gray-800',
    cancelado: 'bg-red-100 text-red-800',
  }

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

  const actualizarEstado = async (pedidoId, nuevoEstado) => {
    try {
      await api.pedidos.updateEstado(pedidoId, nuevoEstado)
      setPedidos(prev =>
        prev.map(p => p._id === pedidoId ? { ...p, estado: nuevoEstado } : p)
      )
    } catch (error) {
      console.error('Error al actualizar estado:', error)
      alert('Error al actualizar el estado del pedido')
    }
  }

  const pedidosFiltrados = filtroEstado === 'todos'
    ? pedidos
    : pedidos.filter(p => p.estado === filtroEstado)

  if (cargando) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-20 text-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-rosa mx-auto"></div>
      </div>
    )
  }

  return (
    <div className="max-w-7xl mx-auto px-4 py-12">
      <div className="mb-8">
        <Link to="/admin" className="text-rosa hover:underline text-sm mb-2 inline-block">
          ← Volver al Panel
        </Link>
        <h1 className="text-3xl font-bold text-marron">Gestionar Pedidos</h1>
      </div>

      <div className="flex flex-wrap gap-2 mb-6">
        {estados.map(estado => (
          <button
            key={estado}
            onClick={() => setFiltroEstado(estado)}
            className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${
              filtroEstado === estado
                ? 'bg-rosa text-white'
                : 'bg-white text-marron border border-gray-200 hover:border-rosa'
            }`}
          >
            {estado.charAt(0).toUpperCase() + estado.slice(1)}
            {estado !== 'todos' && (
              <span className="ml-1">
                ({pedidos.filter(p => p.estado === estado).length})
              </span>
            )}
          </button>
        ))}
      </div>

      {pedidosFiltrados.length === 0 ? (
        <div className="text-center py-12 bg-white rounded-2xl shadow-md">
          <p className="text-marron-claro">No hay pedidos con este estado</p>
        </div>
      ) : (
        <div className="space-y-4">
          {pedidosFiltrados.map(pedido => (
            <div key={pedido._id} className="bg-white rounded-2xl shadow-md overflow-hidden">
              <div className="p-6">
                <div className="flex flex-wrap items-start justify-between gap-4 mb-4">
                  <div>
                    <p className="text-lg font-bold text-marron">
                      Pedido #{pedido._id.slice(-6).toUpperCase()}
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
                  <div className="flex items-center gap-3">
                    <span className={`px-3 py-1 rounded-full text-sm font-medium ${estadoColors[pedido.estado]}`}>
                      {pedido.estado.charAt(0).toUpperCase() + pedido.estado.slice(1)}
                    </span>
                    <select
                      value={pedido.estado}
                      onChange={(e) => actualizarEstado(pedido._id, e.target.value)}
                      className="px-3 py-1 rounded-lg border border-gray-200 text-sm focus:border-rosa focus:outline-none"
                    >
                      {estados.filter(e => e !== 'todos').map(estado => (
                        <option key={estado} value={estado}>
                          {estado.charAt(0).toUpperCase() + estado.slice(1)}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <h3 className="font-semibold text-marron mb-2">Productos</h3>
                    <div className="space-y-2">
                      {pedido.productos.map((item, idx) => (
                        <div key={idx} className="flex items-center gap-3 bg-crema rounded-lg p-2">
                          <img
                            src={item.producto?.imagen || item.imagen}
                            alt=""
                            className="w-10 h-10 object-cover rounded"
                          />
                          <div className="flex-1">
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

                  <div>
                    <h3 className="font-semibold text-marron mb-2">Cliente</h3>
                    <div className="bg-crema rounded-lg p-4 space-y-2">
                      <p className="text-sm"><span className="font-medium">Nombre:</span> {pedido.cliente.nombre}</p>
                      <p className="text-sm"><span className="font-medium">Email:</span> {pedido.cliente.email}</p>
                      <p className="text-sm"><span className="font-medium">Teléfono:</span> {pedido.cliente.telefono}</p>
                      {pedido.cliente.direccion && (
                        <p className="text-sm"><span className="font-medium">Dirección:</span> {pedido.cliente.direccion}</p>
                      )}
                      {pedido.notas && (
                        <p className="text-sm"><span className="font-medium">Notas:</span> {pedido.notas}</p>
                      )}
                    </div>
                    <div className="mt-4 text-right">
                      <p className="text-2xl font-bold text-dorado">Total: ${pedido.total.toFixed(2)}</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
