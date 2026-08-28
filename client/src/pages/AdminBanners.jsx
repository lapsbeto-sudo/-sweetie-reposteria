import { useState, useEffect, useRef } from 'react'
import { Link } from 'react-router-dom'
import { api } from '../services/api'

export default function AdminBanners() {
  const [banners, setBanners] = useState([])
  const [cargando, setCargando] = useState(true)
  const [modalAbierto, setModalAbierto] = useState(false)
  const [bannerEditando, setBannerEditando] = useState(null)
  const [subiendoImagen, setSubiendoImagen] = useState(false)
  const archivoInputRef = useRef(null)
  const [formulario, setFormulario] = useState({
    titulo: '',
    subtitulo: '',
    imagen: '',
    botonTexto: 'Ver Productos',
    botonEnlace: '/productos',
    activo: true,
    orden: 0,
  })

  useEffect(() => {
    cargarBanners()
  }, [])

  const cargarBanners = async () => {
    try {
      const data = await api.banners.getAll()
      setBanners(data)
    } catch (error) {
      console.error('Error al cargar banners:', error)
    } finally {
      setCargando(false)
    }
  }

  const abrirModal = (banner = null) => {
    if (banner) {
      setBannerEditando(banner)
      setFormulario({
        titulo: banner.titulo,
        subtitulo: banner.subtitulo,
        imagen: banner.imagen,
        botonTexto: banner.botonTexto,
        botonEnlace: banner.botonEnlace,
        activo: banner.activo,
        orden: banner.orden,
      })
    } else {
      setBannerEditando(null)
      setFormulario({
        titulo: '',
        subtitulo: '',
        imagen: '',
        botonTexto: 'Ver Productos',
        botonEnlace: '/productos',
        activo: true,
        orden: banners.length,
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
      if (bannerEditando) {
        await api.banners.update(bannerEditando._id, formulario)
      } else {
        await api.banners.create(formulario)
      }
      setModalAbierto(false)
      cargarBanners()
    } catch (error) {
      console.error('Error al guardar banner:', error)
      alert('Error al guardar el banner')
    }
  }

  const handleEliminar = async (id) => {
    if (!confirm('¿Estás seguro de eliminar este banner?')) return
    try {
      await api.banners.delete(id)
      cargarBanners()
    } catch (error) {
      console.error('Error al eliminar banner:', error)
      alert('Error al eliminar el banner')
    }
  }

  const toggleActivo = async (banner) => {
    try {
      await api.banners.update(banner._id, { activo: !banner.activo })
      cargarBanners()
    } catch (error) {
      console.error('Error al cambiar estado:', error)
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
          <h1 className="text-3xl font-bold text-marron">Gestionar Banners</h1>
        </div>
        <button
          onClick={() => abrirModal()}
          className="bg-rosa text-white px-6 py-3 rounded-full font-semibold hover:bg-pink-600 transition-colors flex items-center gap-2"
        >
          <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
          </svg>
          Nuevo Banner
        </button>
      </div>

      {banners.length === 0 ? (
        <div className="bg-white rounded-2xl shadow-md p-12 text-center">
          <svg xmlns="http://www.w3.org/2000/svg" className="h-16 w-16 mx-auto text-gray-300 mb-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
          </svg>
          <p className="text-marron-claro mb-4">No hay banners creados</p>
          <button
            onClick={() => abrirModal()}
            className="bg-rosa text-white px-6 py-3 rounded-full font-semibold hover:bg-pink-600"
          >
            Crear Primer Banner
          </button>
        </div>
      ) : (
        <div className="space-y-4">
          {banners.map((banner, index) => (
            <div
              key={banner._id}
              className={`bg-white rounded-2xl shadow-md overflow-hidden ${!banner.activo ? 'opacity-60' : ''}`}
            >
              <div className="flex flex-col md:flex-row">
                <div className="md:w-80 h-48 md:h-auto relative">
                  <img
                    src={banner.imagen}
                    alt={banner.titulo}
                    className="w-full h-full object-cover"
                    onError={(e) => {
                      e.target.src = 'data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIzMDAiIGhlaWdodD0iMjAwIj48cmVjdCBmaWxsPSIjZjNmOGYwIiB3aWR0aD0iMzAwIiBoZWlnaHQ9IjIwMCIvPjx0ZXh0IGZpbGw9IiM4YjZmNWUiIGZvbnQtZmFtaWx5PSJBcmlhbCIgZm9udC1zaXplPSIxNCIgeD0iNTAlIiB5PSI1MCUiIGRvbWluYW50LWJhc2VsaW5lPSJtaWRkbGUiIHRleHQtYW5jaG9yPSJtaWRkbGUiPkltYWdlbiBubyBkaXNwb25pYmxlPC90ZXh0Pjwvc3ZnPg=='
                    }}
                  />
                </div>
                <div className="flex-1 p-6">
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <div className="flex items-center gap-2 mb-2">
                        <span className="text-sm text-marron-claro">#{index + 1}</span>
                        <h3 className="text-xl font-bold text-marron">{banner.titulo}</h3>
                      </div>
                      <p className="text-marron-claro text-sm mb-3">{banner.subtitulo}</p>
                      <div className="flex items-center gap-4 text-sm">
                        <span className="bg-crema px-3 py-1 rounded-full text-marron">
                          Botón: {banner.botonTexto}
                        </span>
                        <span className="bg-crema px-3 py-1 rounded-full text-marron">
                          Enlace: {banner.botonEnlace}
                        </span>
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      <button
                        onClick={() => toggleActivo(banner)}
                        className={`p-2 rounded-lg transition-colors ${
                          banner.activo
                            ? 'bg-green-100 text-green-600 hover:bg-green-200'
                            : 'bg-gray-100 text-gray-500 hover:bg-gray-200'
                        }`}
                        title={banner.activo ? 'Desactivar' : 'Activar'}
                      >
                        {banner.activo ? (
                          <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                          </svg>
                        ) : (
                          <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13.875 18.825A10.05 10.05 0 0112 19c-4.478 0-8.268-2.943-9.543-7a9.97 9.97 0 011.563-3.029m5.858.908a3 3 0 114.243 4.243M9.878 9.878l4.242 4.242M9.88 9.88l-3.29-3.29m7.532 7.532l3.29 3.29M3 3l3.59 3.59m0 0A9.953 9.953 0 0112 5c4.478 0 8.268 2.943 9.543 7a10.025 10.025 0 01-4.132 5.411m0 0L21 21" />
                          </svg>
                        )}
                      </button>
                      <button
                        onClick={() => abrirModal(banner)}
                        className="p-2 text-blue-600 hover:bg-blue-50 rounded-lg transition-colors"
                      >
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                        </svg>
                      </button>
                      <button
                        onClick={() => handleEliminar(banner._id)}
                        className="p-2 text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                      >
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                        </svg>
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {modalAbierto && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-black/50" onClick={() => setModalAbierto(false)} />
          <div className="relative bg-white rounded-2xl shadow-xl w-full max-w-lg max-h-[90vh] overflow-y-auto animate-scale-in">
            <div className="p-6">
              <h2 className="text-xl font-bold text-marron mb-6">
                {bannerEditando ? 'Editar Banner' : 'Nuevo Banner'}
              </h2>
              <form onSubmit={handleSubmit} className="space-y-4">
                <input
                  type="text"
                  placeholder="Título del banner"
                  value={formulario.titulo}
                  onChange={(e) => setFormulario({...formulario, titulo: e.target.value})}
                  required
                  className="w-full px-4 py-3 rounded-xl border-2 border-gray-200 focus:border-rosa focus:outline-none"
                />
                <textarea
                  placeholder="Subtítulo"
                  value={formulario.subtitulo}
                  onChange={(e) => setFormulario({...formulario, subtitulo: e.target.value})}
                  required
                  rows="2"
                  className="w-full px-4 py-3 rounded-xl border-2 border-gray-200 focus:border-rosa focus:outline-none resize-none"
                />

                <div>
                  <label className="block text-sm font-medium text-marron mb-2">Imagen del Banner</label>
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
                        id="banner-image-upload"
                      />
                      <label
                        htmlFor="banner-image-upload"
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

                <div className="grid grid-cols-2 gap-4">
                  <input
                    type="text"
                    placeholder="Texto del botón"
                    value={formulario.botonTexto}
                    onChange={(e) => setFormulario({...formulario, botonTexto: e.target.value})}
                    className="w-full px-4 py-3 rounded-xl border-2 border-gray-200 focus:border-rosa focus:outline-none"
                  />
                  <input
                    type="text"
                    placeholder="Enlace del botón"
                    value={formulario.botonEnlace}
                    onChange={(e) => setFormulario({...formulario, botonEnlace: e.target.value})}
                    className="w-full px-4 py-3 rounded-xl border-2 border-gray-200 focus:border-rosa focus:outline-none"
                  />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm text-marron-claro mb-1">Orden</label>
                    <input
                      type="number"
                      value={formulario.orden}
                      onChange={(e) => setFormulario({...formulario, orden: parseInt(e.target.value) || 0})}
                      className="w-full px-4 py-3 rounded-xl border-2 border-gray-200 focus:border-rosa focus:outline-none"
                    />
                  </div>
                  <div className="flex items-end">
                    <label className="flex items-center gap-3 cursor-pointer py-3">
                      <input
                        type="checkbox"
                        checked={formulario.activo}
                        onChange={(e) => setFormulario({...formulario, activo: e.target.checked})}
                        className="w-5 h-5 rounded border-gray-300 text-rosa focus:ring-rosa"
                      />
                      <span className="text-marron">Activo</span>
                    </label>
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
                    {bannerEditando ? 'Guardar Cambios' : 'Crear Banner'}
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
