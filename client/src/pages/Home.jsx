import { Link } from 'react-router-dom'
import { useState, useEffect } from 'react'
import { api } from '../services/api'
import ProductCard from '../components/ProductCard'

const bannersDefault = [
  {
    _id: 'default-1',
    imagen: 'https://images.unsplash.com/photo-1486427944544-d2c246c4df14?w=1600&h=600&fit=crop',
    titulo: 'Endulzamos tus momentos',
    subtitulo: 'Postres artesanales hechos con amor y los mejores ingredientes.',
    botonTexto: 'Ver Productos',
    botonEnlace: '/productos',
  },
]

export default function Home() {
  const [destacados, setDestacados] = useState([])
  const [banners, setBanners] = useState(bannersDefault)
  const [bannerActual, setBannerActual] = useState(0)

  useEffect(() => {
    const cargarDestacados = async () => {
      try {
        const productos = await api.productos.getAll()
        setDestacados(productos.slice(0, 4))
      } catch (error) {
        console.error('Error al cargar productos destacados:', error)
      }
    }
    cargarDestacados()
  }, [])

  useEffect(() => {
    const cargarBanners = async () => {
      try {
        const data = await api.banners.getAll(true)
        if (data.length > 0) {
          setBanners(data)
        }
      } catch (error) {
        console.error('Error al cargar banners:', error)
      }
    }
    cargarBanners()
  }, [])

  useEffect(() => {
    if (banners.length <= 1) return
    const intervalo = setInterval(() => {
      setBannerActual(prev => (prev + 1) % banners.length)
    }, 5000)
    return () => clearInterval(intervalo)
  }, [banners.length])

  return (
    <div>
      <section className="relative h-[600px] md:h-[700px] overflow-hidden">
        {banners.map((banner, index) => (
          <div
            key={banner._id}
            className={`absolute inset-0 transition-opacity duration-1000 ${
              index === bannerActual ? 'opacity-100' : 'opacity-0'
            }`}
          >
            <img
              src={banner.imagen}
              alt=""
              loading={index === 0 ? 'eager' : 'lazy'}
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-black/60 via-black/40 to-transparent" />
          </div>
        ))}

        <div className="relative h-full max-w-7xl mx-auto px-4 flex items-center">
          <div className="max-w-xl">
            <h1
              key={bannerActual}
              className="text-4xl md:text-6xl font-bold text-white mb-4 animate-slide-up"
            >
              {banners[bannerActual].titulo}
            </h1>
            <p
              key={`sub-${bannerActual}`}
              className="text-white/90 text-lg md:text-xl mb-8 animate-fade-in-up"
              style={{animationDelay: '0.15s'}}
            >
              {banners[bannerActual].subtitulo}
            </p>
            <Link
              to={banners[bannerActual].botonEnlace || '/productos'}
              className="inline-block bg-rosa text-white px-8 py-4 rounded-full font-semibold hover:bg-pink-600 transition-all duration-300 hover:scale-105 hover:shadow-lg animate-fade-in-up"
              style={{animationDelay: '0.3s'}}
            >
              {banners[bannerActual].botonTexto || 'Ver Productos'}
            </Link>
          </div>
        </div>

        {banners.length > 1 && (
          <>
            <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex gap-3">
              {banners.map((_, index) => (
                <button
                  key={index}
                  onClick={() => setBannerActual(index)}
                  className={`w-3 h-3 rounded-full transition-all duration-300 ${
                    index === bannerActual
                      ? 'bg-rosa w-8'
                      : 'bg-white/50 hover:bg-white/80'
                  }`}
                />
              ))}
            </div>

            <button
              onClick={() => setBannerActual(prev => (prev - 1 + banners.length) % banners.length)}
              className="absolute left-4 top-1/2 -translate-y-1/2 w-12 h-12 bg-white/20 hover:bg-white/40 backdrop-blur-sm rounded-full flex items-center justify-center text-white transition-colors"
            >
              <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
              </svg>
            </button>
            <button
              onClick={() => setBannerActual(prev => (prev + 1) % banners.length)}
              className="absolute right-4 top-1/2 -translate-y-1/2 w-12 h-12 bg-white/20 hover:bg-white/40 backdrop-blur-sm rounded-full flex items-center justify-center text-white transition-colors"
            >
              <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </button>
          </>
        )}
      </section>

      <section className="py-16 max-w-7xl mx-auto px-4">
        <h2 className="text-3xl font-bold text-marron text-center mb-12 animate-fade-in">
          Nuestros Productos Destacados
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {destacados.map((producto, index) => (
            <div key={producto._id || producto.id} className="animate-fade-in-up" style={{animationDelay: `${index * 0.1}s`}}>
              <ProductCard producto={producto} />
            </div>
          ))}
        </div>
        <div className="text-center mt-12">
          <Link
            to="/productos"
            className="inline-block border-2 border-rosa text-rosa px-8 py-3 rounded-full font-semibold hover:bg-rosa hover:text-white transition-colors"
          >
            Ver Todo el Menú
          </Link>
        </div>
      </section>

      <section className="bg-gradient-to-r from-rosa to-pink-600 py-16">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
            <div className="text-white">
              <div className="w-16 h-16 bg-white/20 rounded-full flex items-center justify-center mx-auto mb-4">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                </svg>
              </div>
              <h3 className="font-bold text-lg mb-2">100% Artesanal</h3>
              <p className="text-white/80 text-sm">Elaborados a mano con ingredientes frescos y de primera calidad.</p>
            </div>
            <div className="text-white">
              <div className="w-16 h-16 bg-white/20 rounded-full flex items-center justify-center mx-auto mb-4">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <h3 className="font-bold text-lg mb-2">Entrega Rápida</h3>
              <p className="text-white/80 text-sm">Recibe tus pedidos en menos de 2 horas en la zona urbana.</p>
            </div>
            <div className="text-white">
              <div className="w-16 h-16 bg-white/20 rounded-full flex items-center justify-center mx-auto mb-4">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                </svg>
              </div>
              <h3 className="font-bold text-lg mb-2">Hecho con Amor</h3>
              <p className="text-white/80 text-sm">Cada postre es una obra de arte elaborada con dedicación y cariño.</p>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 bg-crema">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold text-marron mb-4">¿Listo para endulzar tu día?</h2>
          <p className="text-marron-claro text-lg mb-8 max-w-2xl mx-auto">
            Haz tu pedido ahora y recibe los mejores postres artesanales en la puerta de tu casa.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              to="/productos"
              className="inline-block bg-rosa text-white px-8 py-4 rounded-full font-semibold hover:bg-pink-600 transition-all duration-300 hover:scale-105"
            >
              Ver Productos
            </Link>
            <a
              href="https://wa.me/593998676026?text=Hola!%20Me%20interesa%20hacer%20un%20pedido"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block bg-green-500 text-white px-8 py-4 rounded-full font-semibold hover:bg-green-600 transition-all duration-300 hover:scale-105"
            >
              Pedir por WhatsApp
            </a>
          </div>
        </div>
      </section>
    </div>
  )
}
