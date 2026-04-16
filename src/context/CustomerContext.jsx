import { createContext, useContext, useState } from 'react'

const CustomerContext = createContext(null)

// ── Simple password encoding (demo-level, no backend) ──────────
function encodePw(p) { return btoa(encodeURIComponent(p)) }
function checkPw(p, encoded) { return btoa(encodeURIComponent(p)) === encoded }

// ── localStorage helpers ───────────────────────────────────────
function loadCustomers() {
  try { return JSON.parse(localStorage.getItem('bm_customers') || '[]') } catch { return [] }
}
function saveCustomers(list) {
  try { localStorage.setItem('bm_customers', JSON.stringify(list)) } catch {}
}
function loadSession() {
  try { return JSON.parse(localStorage.getItem('bm_customer_session') || 'null') } catch { return null }
}
function saveSession(user) {
  try { localStorage.setItem('bm_customer_session', user ? JSON.stringify(user) : 'null') } catch {}
}
function loadSaved(userId) {
  try { return JSON.parse(localStorage.getItem(`bm_saved_${userId}`) || '[]') } catch { return [] }
}
function persistSaved(userId, list) {
  try { localStorage.setItem(`bm_saved_${userId}`, JSON.stringify(list)) } catch {}
}

// ── Provider ───────────────────────────────────────────────────
export function CustomerProvider({ children }) {
  const [customer, setCustomer] = useState(loadSession)
  const [savedSellers, setSavedSellers] = useState(() =>
    customer ? loadSaved(customer.id) : []
  )

  // Register new account
  function register(name, phone, password) {
    const list = loadCustomers()
    if (list.find((c) => c.phone === phone)) {
      return { error: 'This phone number is already registered.' }
    }
    const newUser = {
      id: Date.now(),
      name,
      phone,
      password: encodePw(password),
      createdAt: new Date().toISOString(),
    }
    saveCustomers([...list, newUser])
    const session = { id: newUser.id, name: newUser.name, phone: newUser.phone }
    setCustomer(session)
    saveSession(session)
    setSavedSellers([])
    return { success: true }
  }

  // Sign in
  function login(phone, password) {
    const list = loadCustomers()
    const user = list.find((c) => c.phone === phone)
    if (!user) return { error: 'No account found with this phone number.' }
    if (!checkPw(password, user.password)) return { error: 'Incorrect password. Please try again.' }
    const session = { id: user.id, name: user.name, phone: user.phone }
    setCustomer(session)
    saveSession(session)
    setSavedSellers(loadSaved(user.id))
    return { success: true }
  }

  // Sign out
  function logout() {
    setCustomer(null)
    saveSession(null)
    setSavedSellers([])
  }

  // Save / unsave a seller
  function toggleSave(sellerId) {
    if (!customer) return
    const next = savedSellers.includes(sellerId)
      ? savedSellers.filter((id) => id !== sellerId)
      : [...savedSellers, sellerId]
    setSavedSellers(next)
    persistSaved(customer.id, next)
  }

  function isSaved(sellerId) {
    return savedSellers.includes(sellerId)
  }

  return (
    <CustomerContext.Provider value={{ customer, savedSellers, register, login, logout, toggleSave, isSaved }}>
      {children}
    </CustomerContext.Provider>
  )
}

export function useCustomer() {
  return useContext(CustomerContext)
}
