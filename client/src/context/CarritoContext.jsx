import { createContext, useContext, useState, useEffect } from 'react'

const CarritoContext = createContext()

export function useCarrito() {
  return useContext(CarritoContext)
}

export function CarritoProvider({ children }) {
  const [carrito, setCarrito] = useState(() => {
    const guardado = localStorage.getItem('carrito')
    return guardado ? JSON.parse(guardado) : []
  })

  useEffect(() => {
    localStorage.setItem('carrito', JSON.stringify(carrito))
  }, [carrito])

  const agregarAlCarrito = (producto, cantidad = 1) => {
    setCarrito(prev => {
      const productoId = producto._id || producto.id
      const existente = prev.find(item => (item._id || item.id) === productoId)
      if (existente) {
        return prev.map(item =>
          (item._id || item.id) === productoId
            ? { ...item, cantidad: item.cantidad + cantidad }
            : item
        )
      }
      return [...prev, { ...producto, cantidad }]
    })
  }

  const eliminarDelCarrito = (productoId) => {
    setCarrito(prev => prev.filter(item => (item._id || item.id) !== productoId))
  }

  const actualizarCantidad = (productoId, cantidad) => {
    if (cantidad <= 0) {
      eliminarDelCarrito(productoId)
      return
    }
    setCarrito(prev =>
      prev.map(item =>
        (item._id || item.id) === productoId ? { ...item, cantidad } : item
      )
    )
  }

  const limpiarCarrito = () => {
    setCarrito([])
  }

  const totalItems = carrito.reduce((sum, item) => sum + item.cantidad, 0)
  const totalPrecio = carrito.reduce((sum, item) => sum + item.precio * item.cantidad, 0)

  return (
    <CarritoContext.Provider
      value={{
        carrito,
        agregarAlCarrito,
        eliminarDelCarrito,
        actualizarCantidad,
        limpiarCarrito,
        totalItems,
        totalPrecio,
      }}
    >
      {children}
    </CarritoContext.Provider>
  )
}
