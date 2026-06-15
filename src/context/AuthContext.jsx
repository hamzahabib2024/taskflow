import { createContext, useContext, useState, useEffect } from 'react'

const AuthContext = createContext(null)

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null)
  const [loading, setLoading] = useState(true)

  // Rehydrate user from localStorage on mount
  useEffect(() => {
    const stored = localStorage.getItem('taskflow_user')
    if (stored) setUser(JSON.parse(stored))
    setLoading(false)
  }, [])

  // --- Signup ---
  function signup(name, email, password) {
    const users = JSON.parse(localStorage.getItem('taskflow_users') || '[]')
    if (users.find(u => u.email === email)) {
      throw new Error('An account with this email already exists.')
    }
    const newUser = { id: crypto.randomUUID(), name, email, password, createdAt: new Date().toISOString() }
    users.push(newUser)
    localStorage.setItem('taskflow_users', JSON.stringify(users))

    const sessionUser = { id: newUser.id, name, email }
    localStorage.setItem('taskflow_user', JSON.stringify(sessionUser))
    setUser(sessionUser)
    return sessionUser
  }

  // --- Login ---
  function login(email, password) {
    const users = JSON.parse(localStorage.getItem('taskflow_users') || '[]')
    const found = users.find(u => u.email === email && u.password === password)
    if (!found) throw new Error('Invalid email or password.')

    const sessionUser = { id: found.id, name: found.name, email: found.email }
    localStorage.setItem('taskflow_user', JSON.stringify(sessionUser))
    setUser(sessionUser)
    return sessionUser
  }

  // --- Logout ---
  function logout() {
    localStorage.removeItem('taskflow_user')
    setUser(null)
  }

  return (
    <AuthContext.Provider value={{ user, loading, signup, login, logout }}>
      {children}
    </AuthContext.Provider>
  )
}

export function useAuth() {
  return useContext(AuthContext)
}
