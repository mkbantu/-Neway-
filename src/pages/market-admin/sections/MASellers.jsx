import { useState } from 'react'
import { useApp } from '../../../context/AppContext'

export default function MASellers({ market }) {
  const { sellers, products, suspendSeller, reinstateSeller } = useApp()
  const [search, setSearch]         = useState('')
  const [filterStatus, setFilterStatus] = useState('All')

  const mySellers = sellers.filter((s) => s.marketId === market.id)

  const filtered = mySellers.filter((s) => {
    const matchStatus = filterStatus === 'All' || s.status === filterStatus
    const q = search.toLowerCase()
    const matchSearch = !q || s.shopName.toLowerCase().includes(q) || s.ownerName.toLowerCase().includes(q) || s.stall.toLowerCase().includes(q)
    return matchStatus && matchSearch
  })

  return (
    <>
      <div className="admin-topbar">
        <span className="admin-topbar-title">Sellers — {market.name}</span>
        <div className="admin-topbar-right">
          <span className="admin-topbar-badge">{mySellers.filter(s => s.status === 'approved').length} active</span>
        </div>
      </div>

      <div className="admin-page">
        {/* Stats */}
        <div className="admin-stats-grid">
          <div className="admin-stat-card">
            <div className="admin-stat-icon blue">👤</div>
            <div><div className="admin-stat-val">{mySellers.length}</div><div className="admin-stat-lab">Total sellers</div></div>
          </div>
          <div className="admin-stat-card">
            <div className="admin-stat-icon green">✅</div>
            <div><div className="admin-stat-val">{mySellers.filter(s => s.status === 'approved').length}</div><div className="admin-stat-lab">Active</div></div>
          </div>
          <div className="admin-stat-card">
            <div className="admin-stat-icon red">🚫</div>
            <div><div className="admin-stat-val">{mySellers.filter(s => s.status === 'suspended').length}</div><div className="admin-stat-lab">Suspended</div></div>
          </div>
        </div>

        <div className="admin-card">
          <div className="admin-card-header" style={{ flexWrap:'wrap', gap:10 }}>
            <span className="admin-card-title">All sellers in this market</span>
            <div style={{ display:'flex', gap:8, marginLeft:'auto', flexWrap:'wrap' }}>
              <input
                className="admin-input" style={{ padding:'6px 12px', width:200 }}
                placeholder="Search by name or stall…"
                value={search} onChange={e => setSearch(e.target.value)}
              />
              <select className="admin-select" style={{ padding:'6px 10px' }} value={filterStatus} onChange={e => setFilterStatus(e.target.value)}>
                <option value="All">All statuses</option>
                <option value="approved">Active</option>
                <option value="suspended">Suspended</option>
              </select>
            </div>
          </div>

          {filtered.length === 0 ? (
            <div className="admin-empty"><div className="admin-empty-icon">👤</div>No sellers found.</div>
          ) : (
            <div className="admin-table-wrap">
              <table className="admin-table">
                <thead>
                  <tr><th>Shop</th><th>Owner</th><th>Category</th><th>Floor · Stall</th><th>Phone</th><th>Products</th><th>Status</th><th>Actions</th></tr>
                </thead>
                <tbody>
                  {filtered.map((s) => {
                    const pCount = products.filter(p => p.sellerId === s.id).length
                    return (
                      <tr key={s.id}>
                        <td>
                          <div style={{ display:'flex', alignItems:'center', gap:8 }}>
                            <div style={{ width:32,height:32,borderRadius:8,background: s.status === 'suspended' ? '#e5e7eb' : 'var(--brand)',color: s.status === 'suspended' ? 'var(--text-muted)' : '#fff',fontSize:13,fontWeight:700,display:'flex',alignItems:'center',justifyContent:'center',flexShrink:0 }}>
                              {s.shopName.charAt(0)}
                            </div>
                            <span style={{ fontWeight:600 }}>{s.shopName}</span>
                          </div>
                        </td>
                        <td style={{ color:'var(--text-muted)', fontSize:13 }}>{s.ownerName}</td>
                        <td><span className="badge badge-purple">{s.category}</span></td>
                        <td style={{ fontSize:12, color:'var(--text-muted)' }}>Floor {s.floor} · {s.stall}</td>
                        <td style={{ fontSize:12, fontFamily:'monospace' }}>{s.phone}</td>
                        <td style={{ fontWeight:700 }}>{pCount}</td>
                        <td>
                          <span className={`badge ${s.status === 'approved' ? 'badge-green' : 'badge-red'}`}>
                            {s.status === 'approved' ? '✔ Active' : '✕ Suspended'}
                          </span>
                        </td>
                        <td>
                          {s.status === 'approved'
                            ? <button className="admin-btn admin-btn-danger admin-btn-sm" onClick={() => suspendSeller(s.id)}>Suspend</button>
                            : <button className="admin-btn admin-btn-success admin-btn-sm" onClick={() => reinstateSeller(s.id)}>Reinstate</button>
                          }
                        </td>
                      </tr>
                    )
                  })}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>
    </>
  )
}
