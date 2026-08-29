import { Link } from 'react-router-dom'
import { useCarrito } from '../context/CarritoContext'

export default function ProductCard({ producto }) {
  const { agregarAlCarrito } = useCarrito()

  return (
    <div className="bg-white rounded-2xl shadow-md overflow-hidden hover-lift group">
      <Link to={`/producto/${producto._id}`}>
        <div className="overflow-hidden">
          <img
            src={producto.imagen}
            alt={producto.nombre}
            loading="lazy"
            className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300"
          />
        </div>
      </Link>

      <div className="p-4">
        <span className="text-xs text-rosa font-semibold uppercase tracking-wide">
          {producto.categoria}
        </span>
        <Link to={`/producto/${producto._id}`}>
          <h3 className="text-lg font-bold text-marron mt-1 hover:text-rosa transition-colors">
            {producto.nombre}
          </h3>
        </Link>
        <p className="text-marron-claro text-sm mt-1 line-clamp-2">
          {producto.descripcion}
        </p>

        <div className="flex items-center justify-between mt-4">
          <span className="text-xl font-bold text-dorado">
            ${producto.precio.toFixed(2)}
          </span>
          <button
            onClick={() => agregarAlCarrito(producto)}
            className="bg-rosa text-white px-4 py-2 rounded-full text-sm font-medium hover:bg-pink-600 transition-colors"
          >
            Agregar
          </button>
        </div>
      </div>
    </div>
  )
}
