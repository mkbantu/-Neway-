import { useState } from 'react'
import { Link } from 'react-router-dom'
import { useApp } from '../../../context/AppContext'

const blank = { name: '', location: '', floors: '', totalStalls: '', managedBy: '', status: 'soon' }

export default function Markets() {
  const { markets, sellers, addMarket, updateMarket, removeMarket, setMarketStatus } = useApp()
  const [showModal, setShowModal] = useState(false)
  const [form, setForm] = useState(blank)
  const [editId, setEditId] = useState(null)

  function openAdd() { setForm(blank); setEditId(null); setShowModal(true) }
  function openEdit(m) {
    setForm({ name: m.name, location: m.location, floors: m.floors || '', totalStalls: m.totalStalls || '', managedBy: m.managedBy || '', status: m.status })
    setEditId(m.id); setShowModal(true)
  }
  function save() {
    if (!form.name || !form.location) return
    const data = { ...form, floors: Number(form.floors) || 0, totalStalls: Number(form.totalStalls) || 0 }
    if (editId) updateMarket(editId, data)
    else addMarket(data)
    setShowModal(false)
  }

  return (
    <>
      <div className="admin-topbar">
        <span className="admin-topbar-title">Markets</span>
        <div className="admin-topbar-right">
          <button className="admin-btn admin-btn-primary" onClick={openAdd}>➕ Add market</button>
        </div>
      </div>

      <div className="admin-page">
        <div className="admin-stats-grid">
          <div className="admin-stat-card">
            <div className="admin-stat-icon green">🏪</div>
            <div><div className="admin-stat-val">{markets.filter(m => m.status === 'live').length}</div><div className="admin-stat-lab">Live markets</div></div>
          </div>
          <div className="admin-stat-card">
            <div className="admin-stat-icon amber">⏳</div>
            <div><div className="admin-stat-val">{markets.filter(m => m.status !== 'live').length}</div><div className="admin-stat-lab">Coming soon</div></div>
          </div>
          <div className="admin-stat-card">
            <div className="admin-stat-icon blue">🏢</div>
            <div><div className="admin-stat-val">{markets.reduce((s, m) => s + (m.totalStalls || 0), 0).toLocaleString()}</div><div className="admin-stat-lab">Total stalls</div></div>
          </div>
          <div className="admin-stat-card">
            <div className="admin-stat-icon purple">👤</div>
            <div><div className="admin-stat-val">{sellers.filter(s => s.status === 'approved').length}</div><div className="admin-stat-lab">Approved sellers</div></div>
          </div>
        </div>

        <div className="admin-card">
          <div className="admin-card-header">
            <span className="admin-card-title">All markets ({markets.length})</span>
          </div>
          <div className="admin-table-wrap">
            <table className="admin-table">
              <thead>
                <tr>
                  <th>Market</th><th>Location</th><th>Floors</th><th>Stalls</th>
                  <th>Sellers</th><th>Manager</th><th>Status</th><th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {markets.map(m => {
                  const sellerCount = sellers.filter(s => s.marketId === m.id && s.status === 'approved').length
                  return (
                    <tr key={m.id}>
                      <td style={{ fontWeight: 600 }}>{m.name}</td>
                      <td style={{ color: 'var(--text-muted)' }}>📍 {m.location}</td>
                      <td>{m.floors || '—'}</td>
                      <td>{m.totalStalls ? m.totalStalls.toLocaleString() : '—'}</td>
                      <td>{sellerCount}</td>
                      <td>{m.managedBy || '—'}</td>
                      <td>
                        <span className={`badge ${m.status === 'live' ? 'badge-green' : 'badge-amber'}`}>
                          {m.status === 'live' ? '● Live' : '⏳ Soon'}
                        </span>
                      </td>
                      <td>
                        <div style={{ display: 'flex', gap: 6 }}>
                          <button className="admin-btn admin-btn-ghost admin-btn-sm" onClick={() => openEdit(m)}>Edit</button>
                          <button
                            className={`admin-btn admin-btn-sm ${m.status === 'live' ? 'admin-btn-danger' : 'admin-btn-success'}`}
                            onClick={() => setMarketStatus(m.id, m.status === 'live' ? 'soon' : 'live')}
                          >
                            {m.status === 'live' ? 'Set offline' : 'Go live'}
                          </button>
                          <Link to={`/market-admin/${m.id}`} className="admin-btn admin-btn-primary admin-btn-sm">Manage →</Link>
                          <button className="admin-btn admin-btn-danger admin-btn-sm" onClick={() => removeMarket(m.id)}>✕</button>
                        </div>
                      </td>
                    </tr>
                  )
                })}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      {showModal && (
        <div className="admin-modal-overlay" onClick={() => setShowModal(false)}>
          <div className="admin-modal" onClick={e => e.stopPropagation()}>
            <div className="admin-modal-header">
              <span className="admin-modal-title">{editId ? 'Edit market' : 'Add new market'}</span>
              <button className="admin-modal-close" onClick={() => setShowModal(false)}>✕</button>
            </div>
            <div className="admin-form">
              <div className="admin-form-row">
                <div className="admin-field">
                  <label className="admin-label">Market name *</label>
                  <input className="admin-input" value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} placeholder="e.g. Rubavu Modern Market" />
                </div>
                <div className="admin-field">
                  <label className="admin-label">Location *</label>
                  <input className="admin-input" value={form.location} onChange={e => setForm({ ...form, location: e.target.value })} placeholder="City, Province" />
                </div>
              </div>
              <div className="admin-form-row">
                <div className="admin-field">
                  <label className="admin-label">Number of floors</label>
                  <input className="admin-input" type="number" min="1" value={form.floors} onChange={e => setForm({ ...form, floors: e.target.value })} placeholder="4" />
                </div>
                <div className="admin-field">
                  <label className="admin-label">Total stalls</label>
                  <input className="admin-input" type="number" min="1" value={form.totalStalls} onChange={e => setForm({ ...form, totalStalls: e.target.value })} placeholder="1500" />
                </div>
              </div>
              <div className="admin-form-row">
                <div className="admin-field">
                  <label className="admin-label">Market manager / Authority</label>
                  <input className="admin-input" value={form.managedBy} onChange={e => setForm({ ...form, managedBy: e.target.value })} placeholder="e.g. RICO Ltd" />
                </div>
                <div className="admin-field">
                  <label className="admin-label">Status</label>
                  <select className="admin-select" value={form.status} onChange={e => setForm({ ...form, status: e.target.value })}>
                    <option value="soon">Coming soon</option>
                    <option value="live">Live</option>
                  </select>
                </div>
              </div>
            </div>
            <div className="admin-modal-footer">
              <button className="admin-btn admin-btn-ghost" onClick={() => setShowModal(false)}>Cancel</button>
              <button className="admin-btn admin-btn-primary" onClick={save}>{editId ? 'Save changes' : 'Create market'}</button>
            </div>
          </div>
        </div>
      )}
    </>
  )
}
