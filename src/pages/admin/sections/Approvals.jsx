import { useApp } from '../../../context/AppContext'

export default function Approvals() {
  const { approvals, approveApplication, rejectApplication, markets } = useApp()
  const marketName = (id) => markets.find(m => m.id === id)?.name || id

  return (
    <>
      <div className="admin-topbar">
        <span className="admin-topbar-title">Approvals</span>
        <div className="admin-topbar-right">
          {approvals.length > 0 && (
            <span style={{ fontSize: 12, fontWeight: 700, background: '#ef4444', color: '#fff', padding: '3px 10px', borderRadius: 99 }}>
              {approvals.length} pending
            </span>
          )}
        </div>
      </div>

      <div className="admin-page">
        <div className="admin-card">
          <div className="admin-card-header">
            <span className="admin-card-title">Pending review ({approvals.length})</span>
          </div>
          {approvals.length === 0 ? (
            <div className="admin-empty">
              <div className="admin-empty-icon">✅</div>
              All caught up — no pending approvals.
            </div>
          ) : (
            <div style={{ display: 'flex', flexDirection: 'column' }}>
              {approvals.map(item => (
                <div key={item.id} style={{ display: 'flex', alignItems: 'center', gap: 16, padding: '16px 20px', borderBottom: '1px solid #f1f5f9', flexWrap: 'wrap' }}>
                  <div style={{ width: 44, height: 44, borderRadius: 12, background: 'var(--brand)', color: '#fff', fontSize: 18, fontWeight: 800, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                    {item.shopName.charAt(0)}
                  </div>
                  <div style={{ flex: 1, minWidth: 200 }}>
                    <div style={{ fontWeight: 700, fontSize: 14 }}>{item.shopName}</div>
                    <div style={{ fontSize: 12, color: 'var(--text-muted)', marginTop: 2 }}>{item.ownerName} · {item.phone}</div>
                    <div style={{ display: 'flex', gap: 6, marginTop: 6, flexWrap: 'wrap' }}>
                      <span className="badge badge-purple">{item.category}</span>
                      <span className="badge badge-gray">📍 {marketName(item.marketId)}</span>
                      <span className="badge badge-gray">Floor {item.floor} · {item.stall}</span>
                    </div>
                  </div>
                  <div style={{ fontSize: 11, color: 'var(--text-muted)', flexShrink: 0 }}>Submitted {item.submitted}</div>
                  <div style={{ display: 'flex', gap: 8, flexShrink: 0 }}>
                    <button className="admin-btn admin-btn-success" onClick={() => approveApplication(item.id)}>✔ Approve</button>
                    <button className="admin-btn admin-btn-danger" onClick={() => rejectApplication(item.id)}>✕ Reject</button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </>
  )
}
