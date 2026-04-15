import { useState } from 'react'
import { sellers as initialSellers } from '../../../data/markets'

export default function Sellers() {
  const [sellers, setSellers] = useState(
    initialSellers.map(s => ({ ...s, status: 'approved' }))
  )
  const [search, setSearch] = useState('')
  const [filterMarket, setFilterMarket] = useState('All')
  const [filterStatus, setFilterStatus] = useState('All')

  const markets = ['All', ...new Set(sellers.map(s => s.marketId))]

  const filtered = sellers.filter(s => {
    const matchMarket = filterMarket === 'All' || s.marketId === filterMarket
    const matchStatus = filterStatus === 'All' || s.status === filterStatus
    const q = search.toLowerCase()
    const matchSearch = !q || s.shopName.toLowerCase().includes(q) || s.ownerName.toLowerCase().includes(q)
    return matchMarket && matchStatus && matchSearch
  })

  function suspend(id) { setSellers(sellers.map(s => s.id === id ? { ...s, status: 'suspended' } : s)) }
  function reinstate(id) { setSellers(sellers.map(s => s.id === id ? { ...s, status: 'approved' } : s)) }
  function remove(id) { setSellers(sellers.filter(s => s.id !== id)) }

  const counts = {
    total: sellers.length,
    approved: sellers.filter(s => s.status === 'approved').length,
    suspended: sellers.filter(s => s.status === 'suspended').length,
  }

  return (
    <>
      <div className="admin-topbar">
        <span className="admin-topbar-title">Sellers</span>
        <div className="admin-topbar-right">
          <span className="admin-topbar-badge">{counts.total} total</span>
        </div>
      </div>

      <div className="admin-page">
        {/* Stats */}
        <div className="admin-stats-grid">
          <div className="admin-stat-card">
            <div className="admin-stat-icon blue">👤</div>
            <div><div className="admin-stat-val">{counts.total}</div><div className="admin-stat-lab">Total sellers</div></div>
          </div>
          <div className="admin-stat-card">
            <div className="admin-stat-icon green">✅</div>
            <div><div className="admin-stat-val">{counts.approved}</div><div className="admin-stat-lab">Approved</div></div>
          </div>
          <div className="admin-stat-card">
            <div className="admin-stat-icon red">🚫</div>
            <div><div className="admin-stat-val">{counts.suspended}</div><div className="admin-stat-lab">Suspended</div></div>
          </div>
        </div>

        <div className="admin-card">
          {/* Filters */}
          <div className="admin-card-header" style={{ flexWrap: 'wrap', gap: 10 }}>
            <span className="admin-card-title">All sellers</span>
            <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', marginLeft: 'auto' }}>
              <input
                className="admin-input"
                style={{ padding: '6px 12px', width: 200 }}
                placeholder="Search sellers…"
                value={search}
                onChange={e => setSearch(e.target.value)}
              />
              <select className="admin-select" style={{ padding: '6px 10px' }} value={filterMarket} onChange={e => setFilterMarket(e.target.value)}>
                {markets.map(m => <option key={m}>{m}</option>)}
              </select>
              <select className="admin-select" style={{ padding: '6px 10px' }} value={filterStatus} onChange={e => setFilterStatus(e.target.value)}>
                <option>All</option>
                <option value="approved">Approved</option>
                <option value="suspended">Suspended</option>
              </select>
            </div>
          </div>

          <div className="admin-table-wrap">
            <table className="admin-table">
              <thead>
                <tr>
                  <th>Shop</th>
                  <th>Owner</th>
                  <th>Category</th>
                  <th>Market</th>
                  <th>Stall</th>
                  <th>Phone</th>
                  <th>Status</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {filtered.length === 0 ? (
                  <tr><td colSpan={8} style={{ textAlign:'center', color:'var(--text-muted)', padding:40 }}>No sellers found</td></tr>
                ) : filtered.map(s => (
                  <tr key={s.id}>
                    <td>
                      <div style={{ display:'flex', alignItems:'center', gap:10 }}>
                        <div style={{
                          width:32, height:32, borderRadius:8, background:'var(--brand)',
                          color:'#fff', fontSize:13, fontWeight:700,
                          display:'flex', alignItems:'center', justifyContent:'center', flexShrink:0
                        }}>{s.shopName.charAt(0)}</div>
                        <span style={{ fontWeight:600 }}>{s.shopName}</span>
                      </div>
                    </td>
                    <td style={{ color:'var(--text-muted)' }}>{s.ownerName}</td>
                    <td><span className="badge badge-purple">{s.category}</span></td>
                    <td style={{ fontSize:12, color:'var(--text-muted)' }}>{s.marketId}</td>
                    <td style={{ fontSize:12 }}>Floor {s.floor} · {s.stall}</td>
                    <td style={{ fontSize:12, fontFamily:'monospace' }}>{s.phone}</td>
                    <td>
                      <span className={`badge ${s.status === 'approved' ? 'badge-green' : 'badge-red'}`}>
                        {s.status === 'approved' ? '✔ Approved' : '✕ Suspended'}
                      </span>
                    </td>
                    <td>
                      <div style={{ display:'flex', gap:6 }}>
                        {s.status === 'approved'
                          ? <button className="admin-btn admin-btn-danger admin-btn-sm" onClick={() => suspend(s.id)}>Suspend</button>
                          : <button className="admin-btn admin-btn-success admin-btn-sm" onClick={() => reinstate(s.id)}>Reinstate</button>
                        }
                        <button className="admin-btn admin-btn-ghost admin-btn-sm" onClick={() => remove(s.id)}>Remove</button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </>
  )
}
