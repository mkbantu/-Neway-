import { Link, useNavigate } from 'react-router-dom'
import { BrandName } from '../../context/PlatformContext'
import { useApp } from '../../context/AppContext'
import { clearMarketSession } from './MarketAdminLogin'
import '../admin/admin.css'
import './market-admin.css'

const navItems = [
  { section: 'Overview' },
  { label: 'Dashboard', icon: '📊', page: 'dashboard' },
  { section: 'My Market' },
  { label: 'Sellers',   icon: '👤', page: 'sellers'   },
  { label: 'Products',  icon: '📦', page: 'products'  },
  { label: 'Approvals', icon: '✅', page: 'approvals', badgeKey: 'approvals' },
]

export default function MarketAdminLayout({ market, page, onNavigate, children }) {
  const { approvals } = useApp()
  const navigate = useNavigate()
  const marketApprovals = approvals.filter((a) => a.marketId === market.id)

  function handleLogout() {
    clearMarketSession()
    navigate('/market-admin')
  }

  return (
    <div className="admin-shell">
      {/* ── Sidebar ── */}
      <aside className="admin-sidebar">
        <div className="admin-sidebar-logo">
          <Link to="/"><BrandName /></Link>
          <div className="admin-sidebar-role">Market Admin</div>
        </div>

        {/* Market identity */}
        <div className="ma-market-tag">
          <div className="ma-market-dot" />
          <div>
            <div className="ma-market-name">{market.name}</div>
            <div className="ma-market-loc">📍 {market.location}</div>
          </div>
        </div>

        <nav className="admin-nav">
          {navItems.map((item, i) => {
            if (item.section) return <div key={i} className="admin-nav-section">{item.section}</div>
            const badge = item.badgeKey === 'approvals' ? marketApprovals.length : 0
            return (
              <button
                key={item.page}
                className={`admin-nav-link ${page === item.page ? 'active' : ''}`}
                onClick={() => onNavigate(item.page)}
              >
                <span className="admin-nav-icon">{item.icon}</span>
                {item.label}
                {badge > 0 && (
                  <span style={{ marginLeft:'auto', fontSize:11, fontWeight:700, background:'#ef4444', color:'#fff', padding:'1px 7px', borderRadius:99 }}>
                    {badge}
                  </span>
                )}
              </button>
            )
          })}
        </nav>

        <div className="admin-sidebar-footer">
          <Link to="/admin" className="ma-back-super">
            ← Super Admin
          </Link>
          <div className="admin-user-info" style={{ marginTop: 8 }}>
            <div className="admin-user-avatar">{market.name.charAt(0)}</div>
            <div>
              <div className="admin-user-name">{market.managedBy || 'Market Admin'}</div>
              <div className="admin-user-role">{market.name}</div>
            </div>
          </div>
          <button
            onClick={handleLogout}
            style={{
              marginTop: 10,
              width: '100%',
              padding: '8px 12px',
              background: 'rgba(239,68,68,.15)',
              border: '1px solid rgba(239,68,68,.25)',
              borderRadius: 8,
              color: '#fca5a5',
              fontSize: 12,
              fontWeight: 600,
              cursor: 'pointer',
              textAlign: 'left',
              fontFamily: 'inherit',
              transition: 'background .2s',
            }}
            onMouseEnter={e => e.currentTarget.style.background = 'rgba(239,68,68,.25)'}
            onMouseLeave={e => e.currentTarget.style.background = 'rgba(239,68,68,.15)'}
          >
            🚪 Sign out
          </button>
        </div>
      </aside>

      {/* ── Main ── */}
      <main className="admin-main">
        {children}
      </main>
    </div>
  )
}
