import { useState, useEffect } from 'react'
import { api } from '../services/api'

export default function Footer() {
  const [config, setConfig] = useState({
    logo: { imagen: '', texto: 'Sweetie', subtexto: 'Repostería' },
    tienda: { nombre: 'Sweetie Repostería', telefono: '+593 99 123 4567', email: 'info@sweetie.com', instagram: '@sweetie.reposteria', horario: { lunesSabado: '8:00 AM - 8:00 PM', domingo: '9:00 AM - 5:00 PM' } }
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
    <footer className="bg-marron text-white mt-auto">
      <div className="max-w-7xl mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div>
            <div className="flex items-center gap-3 mb-4">
              {config.logo.imagen ? (
                <img src={config.logo.imagen} alt="Logo" className="w-10 h-10 object-contain rounded-full" />
              ) : (
                <div className="w-10 h-10 bg-rosa rounded-full flex items-center justify-center">
                  <span className="text-white font-bold">{config.logo.texto?.charAt(0) || 'S'}</span>
                </div>
              )}
              <div>
                <h3 className="font-bold">{config.logo.texto || 'Sweetie'}</h3>
                <p className="text-sm text-gray-300">{config.logo.subtexto || 'Repostería'}</p>
              </div>
            </div>
            <p className="text-gray-300 text-sm">
              {config.tienda.descripcion || 'Endulzando tus momentos especiales con los mejores postres artesanales.'}
            </p>
          </div>

          <div>
            <h4 className="font-bold mb-4">Horario</h4>
            <p className="text-gray-300 text-sm">Lunes - Sábado</p>
            <p className="text-white font-semibold">{config.tienda.horario?.lunesSabado || '8:00 AM - 8:00 PM'}</p>
            <p className="text-gray-300 text-sm mt-2">Domingos</p>
            <p className="text-white font-semibold">{config.tienda.horario?.domingo || '9:00 AM - 5:00 PM'}</p>
          </div>

          <div>
            <h4 className="font-bold mb-4">Contacto</h4>
            <p className="text-gray-300 text-sm">
              WhatsApp: {config.tienda.telefono}
            </p>
            <p className="text-gray-300 text-sm">
              Instagram: {config.tienda.instagram}
            </p>
            <p className="text-gray-300 text-sm">
              Email: {config.tienda.email}
            </p>
          </div>
        </div>

        <div className="border-t border-gray-600 mt-8 pt-8 text-center text-gray-400 text-sm">
          <p>&copy; {new Date().getFullYear()} {config.tienda.nombre}. Todos los derechos reservados.</p>
        </div>
      </div>
    </footer>
  )
}
