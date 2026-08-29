import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { api } from '../services/api'

export default function AdminConfig() {
  const [config, setConfig] = useState(null)
  const [cargando, setCargando] = useState(true)
  const [guardando, setGuardando] = useState(false)
  const [exito, setExito] = useState(false)
  const [subiendoLogo, setSubiendoLogo] = useState(false)

  useEffect(() => {
    cargarConfig()
  }, [])

  const cargarConfig = async () => {
    try {
      const data = await api.configuracion.get()
      setConfig(data)
    } catch (error) {
      console.error('Error al cargar configuración:', error)
    } finally {
      setCargando(false)
    }
  }

  const handleChangeLogo = (campo, valor) => {
    setConfig(prev => ({
      ...prev,
      logo: { ...prev.logo, [campo]: valor }
    }))
  }

  const handleSubirLogo = async (e) => {
    const file = e.target.files[0]
    if (!file) return
    setSubiendoLogo(true)
    try {
      const token = sessionStorage.getItem('admin_token')
      const formData = new FormData()
      formData.append('logo', file)
      const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api'
      const res = await fetch(`${API_URL}/configuracion/logo`, {
        method: 'POST',
        headers: { Authorization: `Bearer ${token}` },
        body: formData,
      })
      if (!res.ok) throw new Error('Error al subir logo')
      const { url } = await res.json()
      setConfig(prev => ({ ...prev, logo: { ...prev.logo, imagen: url } }))
    } catch (error) {
      console.error('Error al subir logo:', error)
      alert('Error al subir el logo')
    } finally {
      setSubiendoLogo(false)
    }
  }

  const handleChangeTienda = (campo, valor) => {
    setConfig(prev => ({
      ...prev,
      tienda: { ...prev.tienda, [campo]: valor }
    }))
  }

  const handleGuardar = async () => {
    setGuardando(true)
    setExito(false)
    try {
      await api.configuracion.update(config)
      setExito(true)
      setTimeout(() => setExito(false), 3000)
    } catch (error) {
      console.error('Error al guardar:', error)
      alert('Error al guardar la configuración')
    } finally {
      setGuardando(false)
    }
  }

  if (cargando) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-20 text-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-rosa mx-auto"></div>
      </div>
    )
  }

  if (!config) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-20 text-center">
        <p className="text-marron-claro">Error al cargar la configuración</p>
      </div>
    )
  }

  return (
    <div className="max-w-4xl mx-auto px-4 py-12">
      <div className="flex items-center justify-between mb-8">
        <div>
          <Link to="/admin" className="text-rosa hover:underline text-sm mb-2 inline-block">
            ← Volver al Panel
          </Link>
          <h1 className="text-3xl font-bold text-marron">Configuración de la Tienda</h1>
        </div>
        <button
          onClick={handleGuardar}
          disabled={guardando}
          className="bg-rosa text-white px-6 py-3 rounded-full font-semibold hover:bg-pink-600 disabled:opacity-50 transition-colors flex items-center gap-2"
        >
          {guardando ? (
            <>
              <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white"></div>
              Guardando...
            </>
          ) : exito ? (
            <>
              <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
              </svg>
              Guardado
            </>
          ) : (
            'Guardar Cambios'
          )}
        </button>
      </div>

      <div className="space-y-6">
        <div className="bg-white rounded-2xl shadow-md p-6">
          <h2 className="text-xl font-bold text-marron mb-6 flex items-center gap-2">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-rosa" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
            </svg>
            Logo y Branding
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div>
              <div className="mb-6">
                <label className="block text-sm font-medium text-marron mb-2">Logo de la Tienda</label>
                <div className="flex items-center gap-4">
                  <div className="w-24 h-24 rounded-2xl border-2 border-dashed border-gray-300 flex items-center justify-center overflow-hidden bg-crema">
                    {config.logo.imagen ? (
                      <img src={config.logo.imagen} alt="Logo" className="w-full h-full object-contain" />
                    ) : (
                      <div className="text-center">
                        <div className="w-12 h-12 bg-rosa rounded-full flex items-center justify-center mx-auto">
                          <span className="text-white text-xl font-bold">{config.logo.texto?.charAt(0) || 'S'}</span>
                        </div>
                      </div>
                    )}
                  </div>
                  <div className="flex-1 space-y-3">
                    <label className="block">
                      <span className="bg-rosa text-white px-4 py-2 rounded-xl font-medium hover:bg-pink-600 transition-colors cursor-pointer inline-flex items-center gap-2">
                        {subiendoLogo ? (
                          <>
                            <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white"></div>
                            Subiendo...
                          </>
                        ) : (
                          <>
                            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-8l-4-4m0 0L8 8m4-4v12" />
                            </svg>
                            Subir Logo
                          </>
                        )}
                      </span>
                      <input
                        type="file"
                        accept="image/*"
                        onChange={handleSubirLogo}
                        className="hidden"
                        disabled={subiendoLogo}
                      />
                    </label>
                    <input
                      type="url"
                      placeholder="O pega una URL de imagen"
                      value={config.logo.imagen}
                      onChange={(e) => handleChangeLogo('imagen', e.target.value)}
                      className="w-full px-4 py-3 rounded-xl border-2 border-gray-200 focus:border-rosa focus:outline-none text-sm"
                    />
                  </div>
                </div>
              </div>

              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-marron mb-1">Texto del Logo</label>
                  <input
                    type="text"
                    value={config.logo.texto}
                    onChange={(e) => handleChangeLogo('texto', e.target.value)}
                    className="w-full px-4 py-3 rounded-xl border-2 border-gray-200 focus:border-rosa focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-marron mb-1">Subtexto</label>
                  <input
                    type="text"
                    value={config.logo.subtexto}
                    onChange={(e) => handleChangeLogo('subtexto', e.target.value)}
                    className="w-full px-4 py-3 rounded-xl border-2 border-gray-200 focus:border-rosa focus:outline-none"
                  />
                </div>
              </div>
            </div>

            <div className="bg-crema rounded-xl p-6">
              <p className="text-sm text-marron-claro mb-4">Vista Previa del Navbar:</p>
              <div className="bg-white rounded-xl p-4 shadow-sm">
                <div className="flex items-center gap-3">
                  {config.logo.imagen ? (
                    <img src={config.logo.imagen} alt="Logo" className="w-12 h-12 object-contain rounded-full" />
                  ) : (
                    <div className="w-12 h-12 bg-rosa rounded-full flex items-center justify-center">
                      <span className="text-white text-xl font-bold">{config.logo.texto?.charAt(0) || 'S'}</span>
                    </div>
                  )}
                  <div>
                    <h1 className="text-xl font-bold text-marron">{config.logo.texto || 'Sweetie'}</h1>
                    <p className="text-xs text-marron-claro -mt-1">{config.logo.subtexto || 'Repostería'}</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-2xl shadow-md p-6">
          <h2 className="text-xl font-bold text-marron mb-6 flex items-center gap-2">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-dorado" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
            Datos de la Tienda
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-marron mb-1">Nombre de la Tienda</label>
              <input
                type="text"
                value={config.tienda.nombre}
                onChange={(e) => handleChangeTienda('nombre', e.target.value)}
                className="w-full px-4 py-3 rounded-xl border-2 border-gray-200 focus:border-rosa focus:outline-none"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-marron mb-1">Descripción</label>
              <input
                type="text"
                value={config.tienda.descripcion}
                onChange={(e) => handleChangeTienda('descripcion', e.target.value)}
                className="w-full px-4 py-3 rounded-xl border-2 border-gray-200 focus:border-rosa focus:outline-none"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-marron mb-1">Teléfono</label>
              <input
                type="text"
                value={config.tienda.telefono}
                onChange={(e) => handleChangeTienda('telefono', e.target.value)}
                className="w-full px-4 py-3 rounded-xl border-2 border-gray-200 focus:border-rosa focus:outline-none"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-marron mb-1">Email</label>
              <input
                type="email"
                value={config.tienda.email}
                onChange={(e) => handleChangeTienda('email', e.target.value)}
                className="w-full px-4 py-3 rounded-xl border-2 border-gray-200 focus:border-rosa focus:outline-none"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-marron mb-1">Instagram</label>
              <input
                type="text"
                value={config.tienda.instagram}
                onChange={(e) => handleChangeTienda('instagram', e.target.value)}
                className="w-full px-4 py-3 rounded-xl border-2 border-gray-200 focus:border-rosa focus:outline-none"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-marron mb-1">WhatsApp (número)</label>
              <input
                type="text"
                value={config.tienda.whatsapp}
                onChange={(e) => handleChangeTienda('whatsapp', e.target.value)}
                placeholder="593998676026"
                className="w-full px-4 py-3 rounded-xl border-2 border-gray-200 focus:border-rosa focus:outline-none"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-marron mb-1">Horario Lun-Sáb</label>
              <input
                type="text"
                value={config.tienda.horario.lunesSabado}
                onChange={(e) => handleChangeTienda('horario', { ...config.tienda.horario, lunesSabado: e.target.value })}
                className="w-full px-4 py-3 rounded-xl border-2 border-gray-200 focus:border-rosa focus:outline-none"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-marron mb-1">Horario Domingo</label>
              <input
                type="text"
                value={config.tienda.horario.domingo}
                onChange={(e) => handleChangeTienda('horario', { ...config.tienda.horario, domingo: e.target.value })}
                className="w-full px-4 py-3 rounded-xl border-2 border-gray-200 focus:border-rosa focus:outline-none"
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
