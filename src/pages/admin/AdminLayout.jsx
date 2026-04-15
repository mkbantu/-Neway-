import { useState } from 'react'
import { Link } from 'react-router-dom'
import { BrandName, usePlatform } from '../../context/PlatformContext'
import './admin.css'

const navItems = [
  { section: 'Overview' },
  { label: 'Dashboard',   icon: '📊', page: 'dashboard' },
  { section: 'Platform' },
  { label: 'Markets',     icon: '🏪', page: 'markets' },
  { label: 'Sellers',     icon: '👤', page: 'sellers' },
  { label: 'Products',    icon: '📦', page: 'products' },
  { section: 'Admin' },
  { label: 'Approvals',   icon: '✅', page: 'approvals', badge: 3 },
  { label: 'Settings',    icon: '⚙️', page: 'settings' },
]

export default function AdminLayout({ page, onNavigate, children }) {
  const { settings } = usePlatform()
  return (
    <div className="admin-shell">
      {/* ── Sidebar ── */}
      <aside className="admin-sidebar">
        <div className="admin-sidebar-logo">
          <Link to="/"><BrandName /></Link>
          <div className="admin-sidebar-role">Super Admin</div>
        </div>

        <nav className="admin-nav">
          {navItems.map((item, i) => {
            if (item.section) {
              return <div key={i} className="admin-nav-section">{item.section}</div>
            }
            return (
              <button
                key={item.page}
                className={`admin-nav-link ${page === item.page ? 'active' : ''}`}
                onClick={() => onNavigate(item.page)}
              >
                <span className="admin-nav-icon">{item.icon}</span>
                {item.label}
                {item.badge && (
                  <span style={{
                    marginLeft: 'auto', fontSize: 11, fontWeight: 700,
                    background: '#ef4444', color: '#fff',
                    padding: '1px 7px', borderRadius: 99
                  }}>{item.badge}</span>
                )}
              </button>
            )
          })}
        </nav>

        <div className="admin-sidebar-footer">
          <div className="admin-user-info">
            <div className="admin-user-avatar">S</div>
            <div>
              <div className="admin-user-name">Super Admin</div>
              <div className="admin-user-role">{settings.domain}</div>
            </div>
          </div>
        </div>
      </aside>

      {/* ── Main ── */}
      <main className="admin-main">
        {children}
      </main>
    </div>
  )
}
