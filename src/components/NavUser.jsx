import { useState, useRef, useEffect } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { useCustomer } from '../context/CustomerContext'
import { useApp } from '../context/AppContext'
import './NavUser.css'

export default function NavUser() {
  const { customer, logout } = useCustomer()
  const { sellers, approvals } = useApp()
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

  // Detect seller status by phone matching
  const phone = customer.phone.replace(/[\s+]/g, '')
  const isSeller  = sellers.some((s) => s.phone.replace(/[\s+]/g, '') === phone && s.status === 'approved')
  const isPending = !isSeller && approvals.some((a) => a.phone.replace(/[\s+]/g, '') === phone)

  const initials  = customer.name.split(' ').map((w) => w[0]).join('').slice(0, 2).toUpperCase()
  const firstName = customer.name.split(' ')[0]

  return (
    <div className="nav-actions">
      <div className="nav-user" ref={ref}>
        <button className="nav-user-btn" onClick={() => setOpen((o) => !o)}>
          <div className="nav-user-avatar">{initials}</div>
          <span className="nav-user-name">{firstName}</span>
          {isSeller && <span className="nav-user-seller-dot" title="Verified seller" />}
          <span className="nav-user-chevron">{open ? '▲' : '▾'}</span>
        </button>

        {open && (
          <div className="nav-user-dropdown">
            {/* Identity */}
            <div className="nav-user-dropdown-header">
              <div className="nav-user-dropdown-name">{customer.name}</div>
              <div className="nav-user-dropdown-phone">{customer.phone}</div>
              {isSeller  && <div className="nav-user-seller-tag">✔ Verified seller</div>}
              {isPending && <div className="nav-user-pending-tag">⏳ Application pending</div>}
            </div>
            <div className="nav-user-dropdown-divider" />

            {/* Buyer section */}
            <div className="nav-user-dropdown-section">As a shopper</div>
            <Link to="/" className="nav-user-dropdown-item" onClick={() => setOpen(false)}>
              🏪 Browse markets
            </Link>

            {/* Seller section */}
            <div className="nav-user-dropdown-divider" />
            <div className="nav-user-dropdown-section">As a seller</div>

            {isSeller && (
              <Link to="/my-shop" className="nav-user-dropdown-item" onClick={() => setOpen(false)}>
                🛍️ My Shop
              </Link>
            )}
            {isPending && (
              <Link to="/my-shop" className="nav-user-dropdown-item" onClick={() => setOpen(false)}>
                ⏳ Track my application
              </Link>
            )}
            {!isSeller && !isPending && (
              <Link to="/seller-register" className="nav-user-dropdown-item accent" onClick={() => setOpen(false)}>
                📝 Register your shop
              </Link>
            )}

            {/* Sign out */}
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
