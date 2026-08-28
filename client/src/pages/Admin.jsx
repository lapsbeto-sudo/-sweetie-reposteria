import { useState, useEffect } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { api } from '../services/api'
import { useAuth } from '../context/AuthContext'

export default function Admin() {
  const [stats, setStats] = useState({ productos: 0, pedidos: 0, ingresos: 0 })
  const [pedidosRecientes, setPedidosRecientes] = useState([])
  const [cargando, setCargando] = useState(true)
  const { logout } = useAuth()
  const navigate = useNavigate()

  useEffect(() => {
    const cargarStats = async () => {
      try {
        const [productos, pedidos] = await Promise.all([
          api.productos.getAll(),
          api.pedidos.getAll(),
        ])

        const ingresos = pedidos
          .filter(p => p.estado !== 'cancelado')
          .reduce((sum, p) => sum + p.total, 0)

        setStats({
          productos: productos.length,
          pedidos: pedidos.length,
          ingresos,
        })
        setPedidosRecientes(pedidos.slice(0, 5))
      } catch (error) {
        console.error('Error al cargar estadísticas:', error)
      } finally {
        setCargando(false)
      }
    }
    cargarStats()
  }, [])

  const estadoColors = {
    pendiente: 'bg-yellow-100 text-yellow-800',
    confirmado: 'bg-blue-100 text-blue-800',
    preparando: 'bg-purple-100 text-purple-800',
    listo: 'bg-green-100 text-green-800',
    entregado: 'bg-gray-100 text-gray-800',
    cancelado: 'bg-red-100 text-red-800',
  }

  if (cargando) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-20 text-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-rosa mx-auto"></div>
        <p className="text-marron-claro mt-4">Cargando panel...</p>
      </div>
    )
  }

  return (
    <div className="max-w-7xl mx-auto px-4 py-12">
      <div className="flex items-center justify-between mb-8">
        <h1 className="text-3xl font-bold text-marron">Panel de Administración</h1>
        <button
          onClick={() => { logout(); navigate('/') }}
          className="px-4 py-2 bg-gray-200 text-marron rounded-full font-medium hover:bg-gray-300 transition-colors"
        >
          Cerrar Sesión
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
        <div className="bg-white rounded-2xl shadow-md p-6 hover-lift">
          <div className="flex items-center gap-4">
            <div className="w-14 h-14 bg-rosa-claro rounded-xl flex items-center justify-center">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-7 w-7 text-rosa" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" />
              </svg>
            </div>
            <div>
              <p className="text-marron-claro text-sm">Productos</p>
              <p className="text-3xl font-bold text-marron">{stats.productos}</p>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-2xl shadow-md p-6 hover-lift">
          <div className="flex items-center gap-4">
            <div className="w-14 h-14 bg-dorado-claro rounded-xl flex items-center justify-center">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-7 w-7 text-dorado" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
              </svg>
            </div>
            <div>
              <p className="text-marron-claro text-sm">Pedidos</p>
              <p className="text-3xl font-bold text-marron">{stats.pedidos}</p>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-2xl shadow-md p-6 hover-lift">
          <div className="flex items-center gap-4">
            <div className="w-14 h-14 bg-green-100 rounded-xl flex items-center justify-center">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-7 w-7 text-green-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            </div>
            <div>
              <p className="text-marron-claro text-sm">Ingresos</p>
              <p className="text-3xl font-bold text-marron">${stats.ingresos.toFixed(2)}</p>
            </div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div className="bg-white rounded-2xl shadow-md p-6">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-xl font-bold text-marron">Acciones Rápidas</h2>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <Link
              to="/admin/productos"
              className="flex items-center gap-3 p-4 bg-rosa-claro rounded-xl hover:bg-pink-100 transition-colors"
            >
              <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-rosa" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" />
              </svg>
              <span className="font-medium text-marron">Productos</span>
            </Link>
            <Link
              to="/admin/pedidos"
              className="flex items-center gap-3 p-4 bg-dorado-claro rounded-xl hover:bg-yellow-50 transition-colors"
            >
              <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-dorado" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
              </svg>
              <span className="font-medium text-marron">Pedidos</span>
            </Link>
            <Link
              to="/admin/banners"
              className="flex items-center gap-3 p-4 bg-purple-100 rounded-xl hover:bg-purple-200 transition-colors"
            >
              <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-purple-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
              </svg>
              <span className="font-medium text-marron">Banners</span>
            </Link>
            <Link
              to="/admin/categorias"
              className="flex items-center gap-3 p-4 bg-green-100 rounded-xl hover:bg-green-200 transition-colors"
            >
              <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-green-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 7h.01M7 3h5c.512 0 1.024.195 1.414.586l7 7a2 2 0 010 2.828l-7 7a2 2 0 01-2.828 0l-7-7A1.994 1.994 0 013 12V7a4 4 0 014-4z" />
              </svg>
              <span className="font-medium text-marron">Categorías</span>
            </Link>
            <Link
              to="/admin/configuracion"
              className="flex items-center gap-3 p-4 bg-gray-100 rounded-xl hover:bg-gray-200 transition-colors"
            >
              <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-gray-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
              </svg>
              <span className="font-medium text-marron">Configuración</span>
            </Link>
          </div>
        </div>

        <div className="bg-white rounded-2xl shadow-md p-6">
          <h2 className="text-xl font-bold text-marron mb-6">Pedidos Recientes</h2>
          {pedidosRecientes.length === 0 ? (
            <p className="text-marron-claro text-center py-4">No hay pedidos aún</p>
          ) : (
            <div className="space-y-3">
              {pedidosRecientes.map(pedido => (
                <div key={pedido._id} className="flex items-center justify-between p-3 bg-crema rounded-lg">
                  <div>
                    <p className="text-sm font-medium text-marron">#{pedido._id.slice(-6).toUpperCase()}</p>
                    <p className="text-xs text-marron-claro">{pedido.cliente.nombre}</p>
                  </div>
                  <div className="text-right">
                    <p className="text-sm font-bold text-dorado">${pedido.total.toFixed(2)}</p>
                    <span className={`text-xs px-2 py-1 rounded-full ${estadoColors[pedido.estado]}`}>
                      {pedido.estado}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
