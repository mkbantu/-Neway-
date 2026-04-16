import { useState } from 'react'
import { useApp } from '../../../context/AppContext'

export default function Products() {
  const { products, sellers } = useApp()
  const [search, setSearch] = useState('')
  const [filterCat, setFilterCat] = useState('All')
  const sellerMap = Object.fromEntries(sellers.map(s => [s.id, s]))
  const categories = ['All', ...new Set(products.map(p => p.category))]

  const filtered = products.filter(p => {
    const matchCat = filterCat === 'All' || p.category === filterCat
    const q = search.toLowerCase()
    const matchSearch = !q || p.name.toLowerCase().includes(q) || p.category.toLowerCase().includes(q)
    return matchCat && matchSearch
  })

  return (
    <>
      <div className="admin-topbar">
        <span className="admin-topbar-title">Products</span>
        <div className="admin-topbar-right">
          <span className="admin-topbar-badge">{products.length} listed</span>
        </div>
      </div>

      <div className="admin-page">
        <div className="admin-card">
          <div className="admin-card-header" style={{ flexWrap: 'wrap', gap: 10 }}>
            <span className="admin-card-title">All products</span>
            <div style={{ display: 'flex', gap: 8, marginLeft: 'auto', flexWrap: 'wrap' }}>
              <input className="admin-input" style={{ padding: '6px 12px', width: 200 }} placeholder="Search products…" value={search} onChange={e => setSearch(e.target.value)} />
              <select className="admin-select" style={{ padding: '6px 10px' }} value={filterCat} onChange={e => setFilterCat(e.target.value)}>
                {categories.map(c => <option key={c}>{c}</option>)}
              </select>
            </div>
          </div>
          <div className="admin-table-wrap">
            <table className="admin-table">
              <thead>
                <tr><th>Product</th><th>Category</th><th>Price (RWF)</th><th>Seller</th><th>Floor · Stall</th><th>Status</th></tr>
              </thead>
              <tbody>
                {filtered.map(p => {
                  const seller = sellerMap[p.sellerId]
                  const sellerSuspended = seller?.status === 'suspended'
                  return (
                    <tr key={p.id}>
                      <td>
                        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                          <span style={{ fontSize: 22 }}>{p.emoji}</span>
                          <span style={{ fontWeight: 600 }}>{p.name}</span>
                        </div>
                      </td>
                      <td><span className="badge badge-purple">{p.category}</span></td>
                      <td style={{ fontWeight: 700 }}>{p.price.toLocaleString()}</td>
                      <td style={{ fontSize: 13, color: sellerSuspended ? '#ef4444' : 'var(--text-muted)' }}>
                        {seller?.shopName || '—'}
                        {sellerSuspended && <span style={{ fontSize: 10, marginLeft: 4 }}>(suspended)</span>}
                      </td>
                      <td style={{ fontSize: 12, color: 'var(--text-muted)' }}>
                        {seller ? `Floor ${seller.floor} · ${seller.stall}` : '—'}
                      </td>
                      <td>
                        <span className={`badge ${sellerSuspended ? 'badge-red' : 'badge-green'}`}>
                          {sellerSuspended ? '● Hidden' : '● In stock'}
                        </span>
                      </td>
                    </tr>
                  )
                })}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </>
  )
}
