import { useState, useEffect } from 'react'
import { api } from '../services/api'
import ProductCard from '../components/ProductCard'

export default function Productos() {
  const [productos, setProductos] = useState([])
  const [categorias, setCategorias] = useState(['Todos'])
  const [categoriaActiva, setCategoriaActiva] = useState('Todos')
  const [busqueda, setBusqueda] = useState('')
  const [cargando, setCargando] = useState(true)

  useEffect(() => {
    const cargarCategorias = async () => {
      try {
        const cats = await api.categorias.getAll(true)
        const nombresCategorias = cats.map(c => c.nombre)
        setCategorias(['Todos', ...nombresCategorias])
      } catch (error) {
        console.error('Error al cargar categorías:', error)
      }
    }
    cargarCategorias()
  }, [])

  useEffect(() => {
    const cargarProductos = async () => {
      setCargando(true)
      try {
        const data = await api.productos.getAll(categoriaActiva, busqueda)
        setProductos(data)
      } catch (error) {
        console.error('Error al cargar productos:', error)
      } finally {
        setCargando(false)
      }
    }
    cargarProductos()
  }, [categoriaActiva, busqueda])

  return (
    <div className="max-w-7xl mx-auto px-4 py-12">
      <h1 className="text-4xl font-bold text-marron text-center mb-8">
        Nuestros Productos
      </h1>

      <div className="max-w-md mx-auto mb-8">
        <input
          type="text"
          placeholder="Buscar productos..."
          value={busqueda}
          onChange={(e) => setBusqueda(e.target.value)}
          className="w-full px-4 py-3 rounded-full border-2 border-gray-200 focus:border-rosa focus:outline-none text-marron"
        />
      </div>

      <div className="flex flex-wrap justify-center gap-3 mb-10">
        {categorias.map(categoria => (
          <button
            key={categoria}
            onClick={() => setCategoriaActiva(categoria)}
            className={`px-5 py-2 rounded-full font-medium transition-colors ${
              categoriaActiva === categoria
                ? 'bg-rosa text-white'
                : 'bg-white text-marron border border-gray-200 hover:border-rosa hover:text-rosa'
            }`}
          >
            {categoria}
          </button>
        ))}
      </div>

      {cargando ? (
        <div className="text-center py-12">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-rosa mx-auto"></div>
          <p className="text-marron-claro mt-4">Cargando productos...</p>
        </div>
      ) : productos.length === 0 ? (
        <p className="text-center text-marron-claro py-12">
          No se encontraron productos con esos criterios.
        </p>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {productos.map(producto => (
            <ProductCard key={producto._id} producto={producto} />
          ))}
        </div>
      )}
    </div>
  )
}
