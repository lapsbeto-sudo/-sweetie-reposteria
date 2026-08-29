const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api'

const getAuthHeaders = () => {
  const token = sessionStorage.getItem('admin_token')
  return token ? { Authorization: `Bearer ${token}` } : {}
}

const parseProducto = (p) => ({ ...p, precio: Number(p.precio) })
const parseProductos = (arr) => arr.map(parseProducto)
const parsePedido = (p) => ({ ...p, total: Number(p.total), productos: p.productos?.map(i => ({ ...i, precio: Number(i.precio) })) || [] })
const parsePedidos = (arr) => arr.map(parsePedido)

const enviarConArchivo = async (url, method, data, file) => {
  if (file) {
    const formData = new FormData()
    Object.entries(data).forEach(([key, value]) => {
      if (value !== undefined && value !== null) formData.append(key, value)
    })
    formData.append('imagen', file)
    const res = await fetch(url, {
      method,
      headers: getAuthHeaders(),
      body: formData,
    })
    if (!res.ok) throw new Error('Error al enviar')
    return res.json()
  } else {
    const res = await fetch(url, {
      method,
      headers: { 'Content-Type': 'application/json', ...getAuthHeaders() },
      body: JSON.stringify(data),
    })
    if (!res.ok) throw new Error('Error al enviar')
    return res.json()
  }
}

export const api = {
  productos: {
    getAll: async (categoria, busqueda) => {
      const params = new URLSearchParams()
      if (categoria && categoria !== 'Todos') params.append('categoria', categoria)
      if (busqueda) params.append('busqueda', busqueda)

      const query = params.toString()
      const res = await fetch(`${API_URL}/productos${query ? `?${query}` : ''}`)
      if (!res.ok) throw new Error('Error al obtener productos')
      return parseProductos(await res.json())
    },

    getById: async (id) => {
      const res = await fetch(`${API_URL}/productos/${id}`)
      if (!res.ok) throw new Error('Producto no encontrado')
      return parseProducto(await res.json())
    },

    getCategorias: async () => {
      const res = await fetch(`${API_URL}/productos/categorias`)
      if (!res.ok) throw new Error('Error al obtener categorías')
      return res.json()
    },

    create: async (producto, file) => {
      return enviarConArchivo(`${API_URL}/productos`, 'POST', producto, file)
    },

    update: async (id, producto, file) => {
      return enviarConArchivo(`${API_URL}/productos/${id}`, 'PUT', producto, file)
    },

    delete: async (id) => {
      const res = await fetch(`${API_URL}/productos/${id}`, {
        method: 'DELETE',
        headers: getAuthHeaders(),
      })
      if (!res.ok) throw new Error('Error al eliminar producto')
      return res.json()
    },
  },

  pedidos: {
    create: async (pedido) => {
      const res = await fetch(`${API_URL}/pedidos`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(pedido),
      })
      if (!res.ok) throw new Error('Error al crear pedido')
      return parsePedido(await res.json())
    },

    getAll: async () => {
      const res = await fetch(`${API_URL}/pedidos`)
      if (!res.ok) throw new Error('Error al obtener pedidos')
      return parsePedidos(await res.json())
    },

    getById: async (id) => {
      const res = await fetch(`${API_URL}/pedidos/${id}`)
      if (!res.ok) throw new Error('Pedido no encontrado')
      return parsePedido(await res.json())
    },

    updateEstado: async (id, estado) => {
      const res = await fetch(`${API_URL}/pedidos/${id}/estado`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json', ...getAuthHeaders() },
        body: JSON.stringify({ estado }),
      })
      if (!res.ok) throw new Error('Error al actualizar estado')
      return res.json()
    },
  },

  banners: {
    getAll: async (soloActivos = false) => {
      const params = soloActivos ? '?soloActivos=true' : ''
      const res = await fetch(`${API_URL}/banners${params}`)
      if (!res.ok) throw new Error('Error al obtener banners')
      return res.json()
    },

    getById: async (id) => {
      const res = await fetch(`${API_URL}/banners/${id}`)
      if (!res.ok) throw new Error('Banner no encontrado')
      return res.json()
    },

    create: async (banner, file) => {
      return enviarConArchivo(`${API_URL}/banners`, 'POST', banner, file)
    },

    update: async (id, banner, file) => {
      return enviarConArchivo(`${API_URL}/banners/${id}`, 'PUT', banner, file)
    },

    delete: async (id) => {
      const res = await fetch(`${API_URL}/banners/${id}`, {
        method: 'DELETE',
        headers: getAuthHeaders(),
      })
      if (!res.ok) throw new Error('Error al eliminar banner')
      return res.json()
    },

    updateOrder: async (banners) => {
      const res = await fetch(`${API_URL}/banners/orden/actualizar`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json', ...getAuthHeaders() },
        body: JSON.stringify({ banners }),
      })
      if (!res.ok) throw new Error('Error al actualizar orden')
      return res.json()
    },
  },

  upload: {
    imagen: async (url) => {
      if (typeof url === 'string') return { url }
      const formData = new FormData()
      formData.append('imagen', url)
      const res = await fetch(`${API_URL}/upload`, {
        method: 'POST',
        headers: getAuthHeaders(),
        body: formData,
      })
      if (!res.ok) throw new Error('Error al subir imagen')
      return res.json()
    },
  },

  categorias: {
    getAll: async (soloActivas = false) => {
      const params = soloActivas ? '?soloActivas=true' : ''
      const res = await fetch(`${API_URL}/categorias${params}`)
      if (!res.ok) throw new Error('Error al obtener categorías')
      return res.json()
    },

    getById: async (id) => {
      const res = await fetch(`${API_URL}/categorias/${id}`)
      if (!res.ok) throw new Error('Categoría no encontrada')
      return res.json()
    },

    create: async (categoria) => {
      const res = await fetch(`${API_URL}/categorias`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', ...getAuthHeaders() },
        body: JSON.stringify(categoria),
      })
      if (!res.ok) {
        const data = await res.json()
        throw new Error(data.message || 'Error al crear categoría')
      }
      return res.json()
    },

    update: async (id, categoria) => {
      const res = await fetch(`${API_URL}/categorias/${id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json', ...getAuthHeaders() },
        body: JSON.stringify(categoria),
      })
      if (!res.ok) {
        const data = await res.json()
        throw new Error(data.message || 'Error al actualizar categoría')
      }
      return res.json()
    },

    delete: async (id) => {
      const res = await fetch(`${API_URL}/categorias/${id}`, {
        method: 'DELETE',
        headers: getAuthHeaders(),
      })
      if (!res.ok) throw new Error('Error al eliminar categoría')
      return res.json()
    },
  },

  configuracion: {
    get: async () => {
      const res = await fetch(`${API_URL}/configuracion`)
      if (!res.ok) throw new Error('Error al obtener configuración')
      return res.json()
    },

    update: async (config) => {
      const res = await fetch(`${API_URL}/configuracion`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json', ...getAuthHeaders() },
        body: JSON.stringify(config),
      })
      if (!res.ok) throw new Error('Error al actualizar configuración')
      return res.json()
    },
  },
}