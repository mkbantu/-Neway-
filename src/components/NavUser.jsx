import { useState, useRef, useEffect } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { useCustomer } from '../context/CustomerContext'
import './NavUser.css'

export default function NavUser() {
  const { customer, logout } = useCustomer()
  const location = useLocation()
  const [open, setOpen] = useState(false)
  const ref = useRef(null)

  // Close dropdown when clicking outside
  useEffect(() => {
    function handle(e) { if (ref.current && !ref.current.contains(e.target)) setOpen(false) }
    document.addEventListener('mousedown', handle)
    return () => document.removeEventListener('mousedown', handle)
  }, [])

  const returnPath = encodeURIComponent(location.pathname + location.search)

  if (!customer) {
    return (
      <div className="nav-actions">
        <Link to={`/signin?from=${returnPath}`} className="nav-signin">Sign in</Link>
        <Link to={`/signin?from=${returnPath}`} className="btn btn-primary">Get started</Link>
      </div>
    )
  }

  const initials = customer.name.split(' ').map((w) => w[0]).join('').slice(0, 2).toUpperCase()
  const firstName = customer.name.split(' ')[0]

  return (
    <div className="nav-actions">
      <div className="nav-user" ref={ref}>
        <button className="nav-user-btn" onClick={() => setOpen((o) => !o)}>
          <div className="nav-user-avatar">{initials}</div>
          <span className="nav-user-name">{firstName}</span>
          <span className="nav-user-chevron">{open ? '▲' : '▾'}</span>
        </button>

        {open && (
          <div className="nav-user-dropdown">
            <div className="nav-user-dropdown-header">
              <div className="nav-user-dropdown-name">{customer.name}</div>
              <div className="nav-user-dropdown-phone">{customer.phone}</div>
            </div>
            <div className="nav-user-dropdown-divider" />
            <Link to="/" className="nav-user-dropdown-item" onClick={() => setOpen(false)}>
              🏪 Browse markets
            </Link>
            <div className="nav-user-dropdown-divider" />
            <button
              className="nav-user-dropdown-item danger"
              onClick={() => { logout(); setOpen(false) }}
            >
              🚪 Sign out
            </button>
          </div>
        )}
      </div>
    </div>
  )
}
