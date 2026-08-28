import { useState, useEffect, useRef } from 'react'
import { Link } from 'react-router-dom'
import { api } from '../services/api'

export default function AdminProductos() {
  const [productos, setProductos] = useState([])
  const [categorias, setCategorias] = useState([])
  const [cargando, setCargando] = useState(true)
  const [modalAbierto, setModalAbierto] = useState(false)
  const [productoEditando, setProductoEditando] = useState(null)
  const [subiendoImagen, setSubiendoImagen] = useState(false)
  const archivoInputRef = useRef(null)
  const [formulario, setFormulario] = useState({
    nombre: '',
    descripcion: '',
    precio: '',
    imagen: '',
    categoria: '',
    disponible: true,
  })

  useEffect(() => {
    cargarDatos()
  }, [])

  const cargarDatos = async () => {
    try {
      const [productosData, categoriasData] = await Promise.all([
        api.productos.getAll(),
        api.categorias.getAll(),
      ])
      setProductos(productosData)
      setCategorias(categoriasData)
    } catch (error) {
      console.error('Error al cargar datos:', error)
    } finally {
      setCargando(false)
    }
  }

  const abrirModal = (producto = null) => {
    if (producto) {
      setProductoEditando(producto)
      setFormulario({
        nombre: producto.nombre,
        descripcion: producto.descripcion,
        precio: producto.precio.toString(),
        imagen: producto.imagen,
        categoria: producto.categoria,
        disponible: producto.disponible,
      })
    } else {
      setProductoEditando(null)
      setFormulario({
        nombre: '',
        descripcion: '',
        precio: '',
        imagen: '',
        categoria: categorias.length > 0 ? categorias[0].nombre : '',
        disponible: true,
      })
    }
    setModalAbierto(true)
  }

  const handleSubirImagen = async (e) => {
    const archivo = e.target.files[0]
    if (!archivo) return

    setSubiendoImagen(true)
    try {
      const resultado = await api.upload.imagen(archivo)
      setFormulario(prev => ({ ...prev, imagen: resultado.url }))
    } catch (error) {
      console.error('Error al subir imagen:', error)
      alert('Error al subir la imagen')
    } finally {
      setSubiendoImagen(false)
      if (archivoInputRef.current) {
        archivoInputRef.current.value = ''
      }
    }
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    try {
      const datos = {
        ...formulario,
        precio: parseFloat(formulario.precio),
      }

      if (productoEditando) {
        await api.productos.update(productoEditando._id, datos)
      } else {
        await api.productos.create(datos)
      }

      setModalAbierto(false)
      cargarDatos()
    } catch (error) {
      console.error('Error al guardar producto:', error)
      alert('Error al guardar el producto')
    }
  }

  const handleEliminar = async (id) => {
    if (!confirm('¿Estás seguro de eliminar este producto?')) return
    try {
      await api.productos.delete(id)
      cargarDatos()
    } catch (error) {
      console.error('Error al eliminar producto:', error)
      alert('Error al eliminar el producto')
    }
  }

  if (cargando) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-20 text-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-rosa mx-auto"></div>
      </div>
    )
  }

  return (
    <div className="max-w-7xl mx-auto px-4 py-12">
      <div className="flex items-center justify-between mb-8">
        <div>
          <Link to="/admin" className="text-rosa hover:underline text-sm mb-2 inline-block">
            ← Volver al Panel
          </Link>
          <h1 className="text-3xl font-bold text-marron">Gestionar Productos</h1>
        </div>
        <button
          onClick={() => abrirModal()}
          className="bg-rosa text-white px-6 py-3 rounded-full font-semibold hover:bg-pink-600 transition-colors flex items-center gap-2"
        >
          <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
          </svg>
          Nuevo Producto
        </button>
      </div>

      <div className="bg-white rounded-2xl shadow-md overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-crema">
              <tr>
                <th className="text-left px-6 py-4 text-sm font-semibold text-marron">Producto</th>
                <th className="text-left px-6 py-4 text-sm font-semibold text-marron">Categoría</th>
                <th className="text-left px-6 py-4 text-sm font-semibold text-marron">Precio</th>
                <th className="text-left px-6 py-4 text-sm font-semibold text-marron">Estado</th>
                <th className="text-right px-6 py-4 text-sm font-semibold text-marron">Acciones</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {productos.map(producto => (
                <tr key={producto._id} className="hover:bg-gray-50">
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-3">
                      <img src={producto.imagen} alt="" className="w-12 h-12 object-cover rounded-lg" />
                      <div>
                        <p className="font-medium text-marron">{producto.nombre}</p>
                        <p className="text-sm text-marron-claro line-clamp-1">{producto.descripcion}</p>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <span className="px-3 py-1 bg-rosa-claro text-rosa rounded-full text-sm">
                      {producto.categoria}
                    </span>
                  </td>
                  <td className="px-6 py-4 font-bold text-dorado">${producto.precio.toFixed(2)}</td>
                  <td className="px-6 py-4">
                    <span className={`px-3 py-1 rounded-full text-sm ${producto.disponible ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'}`}>
                      {producto.disponible ? 'Disponible' : 'Agotado'}
                    </span>
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex justify-end gap-2">
                      <button
                        onClick={() => abrirModal(producto)}
                        className="p-2 text-blue-600 hover:bg-blue-50 rounded-lg transition-colors"
                      >
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                        </svg>
                      </button>
                      <button
                        onClick={() => handleEliminar(producto._id)}
                        className="p-2 text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                      >
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                        </svg>
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {modalAbierto && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-black/50" onClick={() => setModalAbierto(false)} />
          <div className="relative bg-white rounded-2xl shadow-xl w-full max-w-lg max-h-[90vh] overflow-y-auto animate-scale-in">
            <div className="p-6">
              <h2 className="text-xl font-bold text-marron mb-6">
                {productoEditando ? 'Editar Producto' : 'Nuevo Producto'}
              </h2>
              <form onSubmit={handleSubmit} className="space-y-4">
                <input
                  type="text"
                  placeholder="Nombre del producto"
                  value={formulario.nombre}
                  onChange={(e) => setFormulario({...formulario, nombre: e.target.value})}
                  required
                  className="w-full px-4 py-3 rounded-xl border-2 border-gray-200 focus:border-rosa focus:outline-none"
                />
                <textarea
                  placeholder="Descripción"
                  value={formulario.descripcion}
                  onChange={(e) => setFormulario({...formulario, descripcion: e.target.value})}
                  required
                  rows="3"
                  className="w-full px-4 py-3 rounded-xl border-2 border-gray-200 focus:border-rosa focus:outline-none resize-none"
                />
                <div className="grid grid-cols-2 gap-4">
                  <input
                    type="number"
                    step="0.01"
                    placeholder="Precio"
                    value={formulario.precio}
                    onChange={(e) => setFormulario({...formulario, precio: e.target.value})}
                    required
                    className="w-full px-4 py-3 rounded-xl border-2 border-gray-200 focus:border-rosa focus:outline-none"
                  />
                  <select
                    value={formulario.categoria}
                    onChange={(e) => setFormulario({...formulario, categoria: e.target.value})}
                    className="w-full px-4 py-3 rounded-xl border-2 border-gray-200 focus:border-rosa focus:outline-none"
                  >
                    {categorias.map(cat => (
                      <option key={cat._id} value={cat.nombre}>{cat.nombre}</option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium text-marron mb-2">Imagen del Producto</label>
                  <div className="space-y-3">
                    <div className="flex gap-2">
                      <input
                        type="url"
                        placeholder="URL de la imagen"
                        value={formulario.imagen}
                        onChange={(e) => setFormulario({...formulario, imagen: e.target.value})}
                        className="flex-1 px-4 py-3 rounded-xl border-2 border-gray-200 focus:border-rosa focus:outline-none"
                      />
                      <input
                        type="file"
                        ref={archivoInputRef}
                        onChange={handleSubirImagen}
                        accept="image/*"
                        className="hidden"
                        id="producto-image-upload"
                      />
                      <label
                        htmlFor="producto-image-upload"
                        className={`px-4 py-3 rounded-xl border-2 border-dashed border-rosa text-rosa font-medium cursor-pointer hover:bg-rosa-claro transition-colors flex items-center gap-2 ${subiendoImagen ? 'opacity-50 pointer-events-none' : ''}`}
                      >
                        {subiendoImagen ? (
                          <>
                            <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-rosa"></div>
                            Subiendo...
                          </>
                        ) : (
                          <>
                            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                            </svg>
                            Subir
                          </>
                        )}
                      </label>
                    </div>
                    <p className="text-xs text-marron-claro">O pega una URL de imagen (Unsplash, etc.)</p>
                  </div>
                </div>

                {formulario.imagen && (
                  <div>
                    <p className="text-sm text-marron-claro mb-2">Vista previa:</p>
                    <img
                      src={formulario.imagen}
                      alt="Vista previa"
                      className="w-full h-40 object-cover rounded-xl"
                      onError={(e) => {
                        e.target.src = 'data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIzMDAiIGhlaWdodD0iMjAwIj48cmVjdCBmaWxsPSIjZjNmOGYwIiB3aWR0aD0iMzAwIiBoZWlnaHQ9IjIwMCIvPjx0ZXh0IGZpbGw9IiM4YjZmNWUiIGZvbnQtZmFtaWx5PSJBcmlhbCIgZm9udC1zaXplPSIxNCIgeD0iNTAlIiB5PSI1MCUiIGRvbWluYW50LWJhc2VsaW5lPSJtaWRkbGUiIHRleHQtYW5jaG9yPSJtaWRkbGUiPkltYWdlbiBubyBkaXNwb25pYmxlPC90ZXh0Pjwvc3ZnPg=='
                      }}
                    />
                  </div>
                )}

                <label className="flex items-center gap-3 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={formulario.disponible}
                    onChange={(e) => setFormulario({...formulario, disponible: e.target.checked})}
                    className="w-5 h-5 rounded border-gray-300 text-rosa focus:ring-rosa"
                  />
                  <span className="text-marron">Disponible</span>
                </label>
                <div className="flex gap-3 pt-4">
                  <button
                    type="button"
                    onClick={() => setModalAbierto(false)}
                    className="flex-1 py-3 rounded-full border-2 border-gray-200 text-marron font-semibold hover:bg-gray-50"
                  >
                    Cancelar
                  </button>
                  <button
                    type="submit"
                    className="flex-1 py-3 rounded-full bg-rosa text-white font-semibold hover:bg-pink-600"
                  >
                    {productoEditando ? 'Guardar Cambios' : 'Crear Producto'}
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
