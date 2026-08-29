import { Link } from 'react-router-dom'
import { useCarrito } from '../context/CarritoContext'
import { useState, useEffect } from 'react'
import { api } from '../services/api'

export default function Navbar({ onAbrirCarrito }) {
  const { totalItems } = useCarrito()
  const [menuAbierto, setMenuAbierto] = useState(false)
  const [contactoAbierto, setContactoAbierto] = useState(false)
  const [config, setConfig] = useState({
    logo: { imagen: '', texto: 'Sweetie', subtexto: 'Repostería' },
    tienda: { whatsapp: '593998676026', telefono: '+593 99 867 6026', email: 'info@sweetie.com', instagram: '@sweetie.reposteria', horario: { lunesSabado: '8:00 AM - 8:00 PM', domingo: '9:00 AM - 5:00 PM' } }
  })

  useEffect(() => {
    const cargarConfig = async () => {
      try {
        const data = await api.configuracion.get()
        setConfig(data)
      } catch (error) {
        console.error('Error al cargar configuración:', error)
      }
    }
    cargarConfig()
  }, [])

  return (
    <nav className="bg-white shadow-md sticky top-0 z-40">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          <Link to="/" className="flex items-center gap-3">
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
          </Link>

          <div className="hidden md:flex items-center gap-8">
            <Link to="/" className="text-marron hover:text-rosa transition-colors font-medium">
              Inicio
            </Link>
            <Link to="/productos" className="text-marron hover:text-rosa transition-colors font-medium">
              Productos
            </Link>
            <Link to="/pedidos" className="text-marron hover:text-rosa transition-colors font-medium">
              Mis Pedidos
            </Link>
            <button
              onClick={() => setContactoAbierto(true)}
              className="text-marron hover:text-rosa transition-colors font-medium"
            >
              Contacto
            </button>
          </div>

          <div className="flex items-center gap-4">
            <button
              onClick={onAbrirCarrito}
              className="relative p-2 text-marron hover:text-rosa transition-colors"
            >
              <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" />
              </svg>
              {totalItems > 0 && (
                <span className="absolute -top-1 -right-1 bg-rosa text-white text-xs w-5 h-5 rounded-full flex items-center justify-center">
                  {totalItems}
                </span>
              )}
            </button>

            <button
              onClick={() => setMenuAbierto(!menuAbierto)}
              className="md:hidden p-2 text-marron"
            >
              <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              </svg>
            </button>
          </div>
        </div>

        {menuAbierto && (
          <div className="md:hidden pb-4 border-t">
            <Link to="/" className="block py-2 text-marron hover:text-rosa" onClick={() => setMenuAbierto(false)}>
              Inicio
            </Link>
            <Link to="/productos" className="block py-2 text-marron hover:text-rosa" onClick={() => setMenuAbierto(false)}>
              Productos
            </Link>
            <Link to="/pedidos" className="block py-2 text-marron hover:text-rosa" onClick={() => setMenuAbierto(false)}>
              Mis Pedidos
            </Link>
            <button
              onClick={() => { setContactoAbierto(true); setMenuAbierto(false) }}
              className="block py-2 text-marron hover:text-rosa text-left w-full"
            >
              Contacto
            </button>
          </div>
        )}
      </div>

      {contactoAbierto && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-black/50" onClick={() => setContactoAbierto(false)} />
          <div className="relative bg-white rounded-2xl shadow-xl w-full max-w-md animate-scale-in">
            <div className="p-6">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-2xl font-bold text-marron">Contacto</h2>
                <button
                  onClick={() => setContactoAbierto(false)}
                  className="p-2 hover:bg-gray-100 rounded-full"
                >
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                  </svg>
                </button>
              </div>

              <div className="space-y-4">
                <a
                  href={`https://wa.me/${config.tienda.whatsapp}?text=Hola!%20Me%20interesa%20hacer%20un%20pedido`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-4 p-4 bg-green-50 rounded-xl hover:bg-green-100 transition-colors"
                >
                  <div className="w-12 h-12 bg-green-500 rounded-full flex items-center justify-center">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-white" viewBox="0 0 24 24" fill="currentColor">
                      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
                    </svg>
                  </div>
                  <div>
                    <p className="font-semibold text-marron">WhatsApp</p>
                    <p className="text-sm text-marron-claro">{config.tienda.telefono}</p>
                  </div>
                </a>

                <a
                  href={`https://instagram.com/${config.tienda.instagram?.replace('@', '')}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-4 p-4 bg-pink-50 rounded-xl hover:bg-pink-100 transition-colors"
                >
                  <div className="w-12 h-12 bg-gradient-to-br from-purple-500 via-pink-500 to-orange-400 rounded-full flex items-center justify-center">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <rect x="2" y="2" width="20" height="20" rx="5" strokeWidth="2"/>
                      <circle cx="12" cy="12" r="5" strokeWidth="2"/>
                      <circle cx="17.5" cy="6.5" r="1.5" fill="currentColor"/>
                    </svg>
                  </div>
                  <div>
                    <p className="font-semibold text-marron">Instagram</p>
                    <p className="text-sm text-marron-claro">{config.tienda.instagram}</p>
                  </div>
                </a>

                <a
                  href={`mailto:${config.tienda.email}`}
                  className="flex items-center gap-4 p-4 bg-rosa-claro rounded-xl hover:bg-pink-100 transition-colors"
                >
                  <div className="w-12 h-12 bg-rosa rounded-full flex items-center justify-center">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                    </svg>
                  </div>
                  <div>
                    <p className="font-semibold text-marron">Email</p>
                    <p className="text-sm text-marron-claro">{config.tienda.email}</p>
                  </div>
                </a>

                <div className="p-4 bg-dorado-claro rounded-xl">
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 bg-dorado rounded-full flex items-center justify-center">
                      <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                      </svg>
                    </div>
                    <div>
                      <p className="font-semibold text-marron">Horario</p>
                      <p className="text-sm text-marron-claro">Lun-Sáb: {config.tienda.horario?.lunesSabado}</p>
                      <p className="text-sm text-marron-claro">Dom: {config.tienda.horario?.domingo}</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </nav>
  )
}
