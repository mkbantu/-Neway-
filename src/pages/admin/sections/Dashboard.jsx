export default function Dashboard({ onNavigate }) {
  const stats = [
    { icon: '🏪', label: 'Markets live',       value: 1,   trend: '+1 this month', trendType: 'up',   color: 'green'  },
    { icon: '👤', label: 'Total sellers',       value: 12,  trend: '+4 this week',  trendType: 'up',   color: 'blue'   },
    { icon: '📦', label: 'Products listed',     value: 36,  trend: '+12 this week', trendType: 'up',   color: 'purple' },
    { icon: '✅', label: 'Pending approvals',   value: 3,   trend: 'Needs review',  trendType: 'warn', color: 'amber'  },
    { icon: '🏢', label: 'Total stalls',        value: '1,500', trend: 'Rubavu market', trendType: 'up', color: 'green' },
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
                {[
                  { name: 'Rubavu Modern Market', status: 'Live',        color: 'green'  },
                  { name: 'Nyabugogo Market',      status: 'Coming soon', color: 'amber'  },
                  { name: 'Kimironko Market',      status: 'Coming soon', color: 'amber'  },
                ].map((m) => (
                  <div key={m.name} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontSize: 13 }}>
                    <span style={{ color: 'var(--text)', fontWeight: 500 }}>{m.name}</span>
                    <span className={`badge badge-${m.color}`}>{m.status}</span>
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
