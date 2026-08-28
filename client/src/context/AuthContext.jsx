import { useState, createContext, useContext } from 'react'

const AuthContext = createContext()

export function useAuth() {
  return useContext(AuthContext)
}

export function AuthProvider({ children }) {
  const [autenticado, setAutenticado] = useState(() => {
    return sessionStorage.getItem('admin_auth') === 'true'
  })

  const [token, setToken] = useState(() => {
    return sessionStorage.getItem('admin_token') || ''
  })

  const login = async (contraseña) => {
    try {
      const res = await fetch(`${import.meta.env.VITE_API_URL || 'http://localhost:5000/api'}/auth/login`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ contraseña }),
      })

      if (res.ok) {
        const data = await res.json()
        sessionStorage.setItem('admin_auth', 'true')
        sessionStorage.setItem('admin_token', data.token)
        setAutenticado(true)
        setToken(data.token)
        return true
      }
      return false
    } catch {
      return false
    }
  }

  const logout = () => {
    sessionStorage.removeItem('admin_auth')
    sessionStorage.removeItem('admin_token')
    setAutenticado(false)
    setToken('')
  }

  return (
    <AuthContext.Provider value={{ autenticado, token, login, logout }}>
      {children}
    </AuthContext.Provider>
  )
}
