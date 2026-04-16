import { useApp } from '../../../context/AppContext'

export default function Dashboard({ onNavigate }) {
  const { markets, sellers, products, approvals } = useApp()
  const totalStalls = markets.reduce((s, m) => s + (m.totalStalls || 0), 0)

  const stats = [
    { icon: '🏪', label: 'Markets live',     value: markets.filter(m => m.status === 'live').length, trend: `${markets.length} total`, trendType: 'up', color: 'green' },
    { icon: '👤', label: 'Total sellers',    value: sellers.filter(s => s.status === 'approved').length, trend: `${sellers.length} registered`, trendType: 'up', color: 'blue' },
    { icon: '📦', label: 'Products listed',  value: products.length, trend: `across ${markets.filter(m => m.status === 'live').length} markets`, trendType: 'up', color: 'purple' },
    { icon: '✅', label: 'Pending approvals',value: approvals.length, trend: approvals.length > 0 ? 'Needs review' : 'All clear', trendType: approvals.length > 0 ? 'warn' : 'up', color: 'amber' },
    { icon: '🏢', label: 'Total stalls',     value: totalStalls.toLocaleString(), trend: `${markets.length} market(s)`, trendType: 'up', color: 'green' },
  ]

  const activity = [
    { color: 'green',  text: 'New seller registered — Grace Fashion House at Rubavu Modern Market',  time: '2 min ago'  },
    { color: 'blue',   text: 'Product added — Samsung Galaxy A15 by TechZone Rubavu',                time: '14 min ago' },
    { color: 'amber',  text: 'Seller pending approval — Uwase Crafts, Stall C-112',                  time: '1 hr ago'   },
    { color: 'green',  text: 'Market Rubavu Modern Market set to Live status',                        time: '2 hrs ago'  },
    { color: 'amber',  text: 'Seller pending approval — Kigali Spices, Stall A-201',                 time: '3 hrs ago'  },
    { color: 'blue',   text: '3 new products listed by Glam Beauty Studio',                          time: '5 hrs ago'  },
    { color: 'amber',  text: 'Seller pending approval — TechFix Pro, Stall B-077',                   time: '6 hrs ago'  },
    { color: 'green',  text: 'Seller Bella Shoes & Bags approved by market admin',                    time: 'Yesterday'  },
  ]

  return (
    <>
      <div className="admin-topbar">
        <span className="admin-topbar-title">Dashboard</span>
        <div className="admin-topbar-right">
          <span className="admin-topbar-badge">⚡ Pilot — Rubavu</span>
        </div>
      </div>

      <div className="admin-page">
        {/* Stats */}
        <div className="admin-stats-grid">
          {stats.map((s) => (
            <div className="admin-stat-card" key={s.label}>
              <div className={`admin-stat-icon ${s.color}`}>{s.icon}</div>
              <div>
                <div className="admin-stat-val">{s.value}</div>
                <div className="admin-stat-lab">{s.label}</div>
                <div className={`admin-stat-trend ${s.trendType}`}>{s.trend}</div>
              </div>
            </div>
          ))}
        </div>

        {/* Two-col layout */}
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 340px', gap: 20 }}>

          {/* Activity feed */}
          <div className="admin-card">
            <div className="admin-card-header">
              <span className="admin-card-title">Recent activity</span>
            </div>
            <div className="activity-list">
              {activity.map((a, i) => (
                <div className="activity-item" key={i}>
                  <div className={`activity-dot ${a.color}`} />
                  <div>
                    <div className="activity-text">{a.text}</div>
                    <div className="activity-time">{a.time}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Quick actions */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
            <div className="admin-card">
              <div className="admin-card-header">
                <span className="admin-card-title">Quick actions</span>
              </div>
              <div style={{ padding: '12px 16px', display: 'flex', flexDirection: 'column', gap: 8 }}>
                {[
                  { icon: '➕', label: 'Add new market',      page: 'markets'   },
                  { icon: '✅', label: 'Review approvals (3)', page: 'approvals' },
                  { icon: '👤', label: 'Manage sellers',       page: 'sellers'   },
                  { icon: '📦', label: 'View all products',    page: 'products'  },
                ].map((a) => (
                  <button
                    key={a.label}
                    className="admin-nav-link"
                    style={{ color: 'var(--text)', background: '#f8fafc', borderRadius: 10 }}
                    onClick={() => onNavigate(a.page)}
                  >
                    <span className="admin-nav-icon">{a.icon}</span>
                    {a.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Markets status */}
            <div className="admin-card">
              <div className="admin-card-header">
                <span className="admin-card-title">Markets status</span>
              </div>
              <div style={{ padding: '12px 16px', display: 'flex', flexDirection: 'column', gap: 10 }}>
                {markets.map((m) => (
                  <div key={m.id} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontSize: 13 }}>
                    <span style={{ color: 'var(--text)', fontWeight: 500 }}>{m.name}</span>
                    <span className={`badge ${m.status === 'live' ? 'badge-green' : 'badge-amber'}`}>
                      {m.status === 'live' ? 'Live' : 'Coming soon'}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  )
}
