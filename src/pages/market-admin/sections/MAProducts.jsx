import { useState } from 'react'
import { useApp } from '../../../context/AppContext'

export default function MAProducts({ market }) {
  const { products, sellers } = useApp()
  const [search, setSearch]     = useState('')
  const [filterCat, setFilterCat] = useState('All')

  const mySellers  = sellers.filter((s) => s.marketId === market.id)
  const sellerMap  = Object.fromEntries(mySellers.map((s) => [s.id, s]))
  const myProducts = products.filter((p) => p.marketId === market.id)

  const categories = ['All', ...new Set(myProducts.map((p) => p.category))]

  const filtered = myProducts.filter((p) => {
    const matchCat = filterCat === 'All' || p.category === filterCat
    const q = search.toLowerCase()
    const matchSearch = !q || p.name.toLowerCase().includes(q) || sellerMap[p.sellerId]?.shopName.toLowerCase().includes(q)
    return matchCat && matchSearch
  })

  return (
    <>
      <div className="admin-topbar">
        <span className="admin-topbar-title">Products — {market.name}</span>
        <div className="admin-topbar-right">
          <span className="admin-topbar-badge">{myProducts.length} listed</span>
        </div>
      </div>

      <div className="admin-page">
        <div className="admin-card">
          <div className="admin-card-header" style={{ flexWrap:'wrap', gap:10 }}>
            <span className="admin-card-title">All products in this market</span>
            <div style={{ display:'flex', gap:8, marginLeft:'auto', flexWrap:'wrap' }}>
              <input
                className="admin-input" style={{ padding:'6px 12px', width:200 }}
                placeholder="Search products or seller…"
                value={search} onChange={e => setSearch(e.target.value)}
              />
              <select className="admin-select" style={{ padding:'6px 10px' }} value={filterCat} onChange={e => setFilterCat(e.target.value)}>
                {categories.map(c => <option key={c}>{c}</option>)}
              </select>
            </div>
          </div>

          {filtered.length === 0 ? (
            <div className="admin-empty"><div className="admin-empty-icon">📦</div>No products found.</div>
          ) : (
            <div className="admin-table-wrap">
              <table className="admin-table">
                <thead>
                  <tr><th>Product</th><th>Category</th><th>Price (RWF)</th><th>Seller</th><th>Stall</th><th>Visible</th></tr>
                </thead>
                <tbody>
                  {filtered.map((p) => {
                    const seller = sellerMap[p.sellerId]
                    const visible = seller?.status === 'approved'
                    return (
                      <tr key={p.id}>
                        <td>
                          <div style={{ display:'flex', alignItems:'center', gap:10 }}>
                            <span style={{ fontSize:20 }}>{p.emoji}</span>
                            <span style={{ fontWeight:600 }}>{p.name}</span>
                          </div>
                        </td>
                        <td><span className="badge badge-purple">{p.category}</span></td>
                        <td style={{ fontWeight:700 }}>{p.price.toLocaleString()}</td>
                        <td style={{ fontSize:13, color: visible ? 'var(--text)' : '#ef4444' }}>
                          {seller?.shopName || '—'}
                          {!visible && seller && <span style={{ fontSize:10, marginLeft:4 }}>(suspended)</span>}
                        </td>
                        <td style={{ fontSize:12, color:'var(--text-muted)' }}>
                          {seller ? `Floor ${seller.floor} · ${seller.stall}` : '—'}
                        </td>
                        <td>
                          <span className={`badge ${visible ? 'badge-green' : 'badge-red'}`}>
                            {visible ? '● Visible' : '● Hidden'}
                          </span>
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
