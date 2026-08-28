import { useParams, Link } from 'react-router-dom'
import { useState, useEffect } from 'react'
import { api } from '../services/api'
import { useCarrito } from '../context/CarritoContext'

export default function ProductoDetalle() {
  const { id } = useParams()
  const { agregarAlCarrito } = useCarrito()
  const [producto, setProducto] = useState(null)
  const [cantidad, setCantidad] = useState(1)
  const [agregado, setAgregado] = useState(false)
  const [cargando, setCargando] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    const cargarProducto = async () => {
      try {
        const data = await api.productos.getById(id)
        setProducto(data)
      } catch (_err) {
        setError('Producto no encontrado')
      } finally {
        setCargando(false)
      }
    }
    cargarProducto()
  }, [id])

  const handleAgregar = () => {
    agregarAlCarrito(producto, cantidad)
    setAgregado(true)
    setTimeout(() => setAgregado(false), 2000)
  }

  if (cargando) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-20 text-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-rosa mx-auto"></div>
        <p className="text-marron-claro mt-4">Cargando producto...</p>
      </div>
    )
  }

  if (error || !producto) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-20 text-center">
        <h2 className="text-2xl font-bold text-marron mb-4">{error || 'Producto no encontrado'}</h2>
        <Link to="/productos" className="text-rosa hover:underline">
          Volver al catálogo
        </Link>
      </div>
    )
  }

  return (
    <div className="max-w-7xl mx-auto px-4 py-12">
      <Link to="/productos" className="inline-flex items-center text-rosa hover:underline mb-6">
        <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
        </svg>
        Volver al catálogo
      </Link>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
        <div>
          <img
            src={producto.imagen}
            alt={producto.nombre}
            className="w-full h-96 object-cover rounded-2xl shadow-lg"
          />
        </div>

        <div>
          <span className="text-sm text-rosa font-semibold uppercase tracking-wide">
            {producto.categoria}
          </span>
          <h1 className="text-3xl md:text-4xl font-bold text-marron mt-2">
            {producto.nombre}
          </h1>
          <p className="text-marron-claro mt-4 leading-relaxed">
            {producto.descripcion}
          </p>

          <div className="mt-6">
            <span className="text-4xl font-bold text-dorado">
              ${producto.precio.toFixed(2)}
            </span>
          </div>

          <div className="mt-8 flex items-center gap-4">
            <div className="flex items-center border-2 border-gray-200 rounded-full">
              <button
                onClick={() => setCantidad(Math.max(1, cantidad - 1))}
                className="px-4 py-2 text-marron hover:bg-gray-100 rounded-l-full"
              >
                -
              </button>
              <span className="px-4 py-2 font-semibold text-marron">{cantidad}</span>
              <button
                onClick={() => setCantidad(cantidad + 1)}
                className="px-4 py-2 text-marron hover:bg-gray-100 rounded-r-full"
              >
                +
              </button>
            </div>

            <button
              onClick={handleAgregar}
              className={`flex-1 py-3 rounded-full font-semibold transition-colors ${
                agregado
                  ? 'bg-green-500 text-white'
                  : 'bg-rosa text-white hover:bg-pink-600'
              }`}
            >
              {agregado ? '¡Agregado!' : 'Agregar al Carrito'}
            </button>
          </div>

          <div className="mt-8 p-4 bg-crema rounded-xl">
            <h3 className="font-bold text-marron mb-2">Información</h3>
            <ul className="text-marron-claro text-sm space-y-1">
              <li>✓ Preparado artesanalmente</li>
              <li>✓ Ingredientes frescos</li>
              <li>✓ Pedidos con 24h de anticipación</li>
              <li>✓ Entrega a domicilio disponible</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  )
}
