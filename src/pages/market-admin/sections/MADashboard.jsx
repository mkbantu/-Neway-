import { useApp } from '../../../context/AppContext'

export default function MADashboard({ market, onNavigate }) {
  const { sellers, products, approvals } = useApp()

  const mySellers   = sellers.filter((s) => s.marketId === market.id)
  const myApproved  = mySellers.filter((s) => s.status === 'approved')
  const mySuspended = mySellers.filter((s) => s.status === 'suspended')
  const myProducts  = products.filter((p) => p.marketId === market.id && sellers.find(s => s.id === p.sellerId && s.status === 'approved'))
  const myApprovals = approvals.filter((a) => a.marketId === market.id)

  const stats = [
    { icon: '👤', label: 'Active sellers',    value: myApproved.length,  color: 'green',  trend: `${mySellers.length} total registered` },
    { icon: '📦', label: 'Products listed',   value: myProducts.length,  color: 'purple', trend: `across ${myApproved.length} sellers` },
    { icon: '✅', label: 'Pending approvals', value: myApprovals.length, color: 'amber',  trend: myApprovals.length > 0 ? 'Needs your review' : 'All clear' },
    { icon: '🚫', label: 'Suspended sellers', value: mySuspended.length, color: 'red',    trend: 'Click Sellers to manage' },
  ]

  // Categories breakdown
  const catCounts = myProducts.reduce((acc, p) => {
    acc[p.category] = (acc[p.category] || 0) + 1
    return acc
  }, {})
  const topCategories = Object.entries(catCounts).sort((a, b) => b[1] - a[1]).slice(0, 5)

  return (
    <>
      <div className="admin-topbar">
        <span className="admin-topbar-title">{market.name} — Dashboard</span>
        <div className="admin-topbar-right">
          <span className={`badge ${market.status === 'live' ? 'badge-green' : 'badge-amber'}`}>
            {market.status === 'live' ? '● Live' : '⏳ Coming soon'}
          </span>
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
                <div className={`admin-stat-trend ${s.color === 'amber' || s.color === 'red' ? 'warn' : 'up'}`}>{s.trend}</div>
              </div>
            </div>
          ))}
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 300px', gap: 20 }}>
          {/* Recent sellers */}
          <div className="admin-card">
            <div className="admin-card-header">
              <span className="admin-card-title">Active sellers</span>
              <button className="admin-btn admin-btn-ghost admin-btn-sm" onClick={() => onNavigate('sellers')}>View all</button>
            </div>
            {myApproved.length === 0 ? (
              <div className="admin-empty"><div className="admin-empty-icon">👤</div>No active sellers yet.</div>
            ) : (
              <div className="admin-table-wrap">
                <table className="admin-table">
                  <thead><tr><th>Shop</th><th>Category</th><th>Floor · Stall</th><th>Products</th></tr></thead>
                  <tbody>
                    {myApproved.slice(0, 8).map((s) => {
                      const pCount = products.filter((p) => p.sellerId === s.id).length
                      return (
                        <tr key={s.id}>
                          <td>
                            <div style={{ display:'flex', alignItems:'center', gap:8 }}>
                              <div style={{ width:28,height:28,borderRadius:7,background:'var(--brand)',color:'#fff',fontSize:12,fontWeight:700,display:'flex',alignItems:'center',justifyContent:'center',flexShrink:0 }}>
                                {s.shopName.charAt(0)}
                              </div>
                              <span style={{ fontWeight:600, fontSize:13 }}>{s.shopName}</span>
                            </div>
                          </td>
                          <td><span className="badge badge-purple" style={{ fontSize:10 }}>{s.category}</span></td>
                          <td style={{ fontSize:12, color:'var(--text-muted)' }}>Floor {s.floor} · {s.stall}</td>
                          <td style={{ fontSize:13, fontWeight:600 }}>{pCount}</td>
                        </tr>
                      )
                    })}
                  </tbody>
                </table>
              </div>
            )}
          </div>

          <div style={{ display:'flex', flexDirection:'column', gap:16 }}>
            {/* Market info */}
            <div className="admin-card">
              <div className="admin-card-header">
                <span className="admin-card-title">Market info</span>
              </div>
              <div style={{ padding:'12px 16px', display:'flex', flexDirection:'column', gap:10, fontSize:13 }}>
                {[
                  ['📍 Location', market.location],
                  ['🏢 Floors',   market.floors   || '—'],
                  ['🏪 Stalls',   market.totalStalls ? market.totalStalls.toLocaleString() : '—'],
                  ['🏛️ Manager',  market.managedBy || '—'],
                ].map(([k, v]) => (
                  <div key={k} style={{ display:'flex', justifyContent:'space-between', gap:8 }}>
                    <span style={{ color:'var(--text-muted)' }}>{k}</span>
                    <span style={{ fontWeight:600, textAlign:'right' }}>{v}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Top categories */}
            {topCategories.length > 0 && (
              <div className="admin-card">
                <div className="admin-card-header">
                  <span className="admin-card-title">Top categories</span>
                </div>
                <div style={{ padding:'12px 16px', display:'flex', flexDirection:'column', gap:8 }}>
                  {topCategories.map(([cat, count]) => (
                    <div key={cat} style={{ display:'flex', justifyContent:'space-between', alignItems:'center', fontSize:13 }}>
                      <span style={{ color:'var(--text)', fontWeight:500 }}>{cat}</span>
                      <span className="badge badge-purple">{count} products</span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Pending alert */}
            {myApprovals.length > 0 && (
              <div className="admin-card" style={{ borderColor:'#fde68a' }}>
                <div style={{ padding:'14px 16px' }}>
                  <div style={{ fontWeight:700, fontSize:14, marginBottom:6 }}>
                    ⚠️ {myApprovals.length} pending approval{myApprovals.length > 1 ? 's' : ''}
                  </div>
                  <p style={{ fontSize:12, color:'var(--text-muted)', marginBottom:10 }}>
                    New sellers are waiting for your review.
                  </p>
                  <button className="admin-btn admin-btn-primary admin-btn-sm" onClick={() => onNavigate('approvals')}>
                    Review now →
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </>
  )
}
