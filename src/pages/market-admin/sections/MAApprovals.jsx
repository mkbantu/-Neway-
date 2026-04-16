import { useState } from 'react'
import { useApp } from '../../../context/AppContext'

export default function MAApprovals({ market }) {
  const { approvals, approveApplication, rejectApplication } = useApp()
  const [done, setDone] = useState([])

  const myApprovals = approvals.filter((a) => a.marketId === market.id)

  function approve(item) {
    approveApplication(item.id)
    setDone((d) => [{ ...item, verdict: 'approved' }, ...d])
  }
  function reject(item) {
    rejectApplication(item.id)
    setDone((d) => [{ ...item, verdict: 'rejected' }, ...d])
  }

  return (
    <>
      <div className="admin-topbar">
        <span className="admin-topbar-title">Approvals — {market.name}</span>
        <div className="admin-topbar-right">
          {myApprovals.length > 0 && (
            <span style={{ fontSize:12, fontWeight:700, background:'#ef4444', color:'#fff', padding:'3px 10px', borderRadius:99 }}>
              {myApprovals.length} pending
            </span>
          )}
        </div>
      </div>

      <div className="admin-page">
        {/* Pending */}
        <div className="admin-card">
          <div className="admin-card-header">
            <span className="admin-card-title">Pending review ({myApprovals.length})</span>
          </div>

          {myApprovals.length === 0 ? (
            <div className="admin-empty">
              <div className="admin-empty-icon">✅</div>
              No pending approvals for {market.name}.
            </div>
          ) : (
            myApprovals.map((item) => (
              <div className="ma-approval-row" key={item.id}>
                <div style={{ width:44, height:44, borderRadius:12, background:'var(--brand)', color:'#fff', fontSize:18, fontWeight:800, display:'flex', alignItems:'center', justifyContent:'center', flexShrink:0 }}>
                  {item.shopName.charAt(0)}
                </div>

                <div style={{ flex:1, minWidth:200 }}>
                  <div style={{ fontWeight:700, fontSize:14 }}>{item.shopName}</div>
                  <div style={{ fontSize:12, color:'var(--text-muted)', marginTop:2 }}>{item.ownerName} · {item.phone}</div>
                  <div style={{ display:'flex', gap:6, marginTop:8, flexWrap:'wrap' }}>
                    <span className="badge badge-purple">{item.category}</span>
                    <span className="badge badge-gray">🏢 Floor {item.floor}</span>
                    <span className="badge badge-gray">🏪 Stall {item.stall}</span>
                  </div>
                </div>

                <div style={{ fontSize:11, color:'var(--text-muted)', flexShrink:0 }}>
                  {item.submitted}
                </div>

                <div style={{ display:'flex', gap:8, flexShrink:0 }}>
                  <button className="admin-btn admin-btn-success" onClick={() => approve(item)}>✔ Approve</button>
                  <button className="admin-btn admin-btn-danger"  onClick={() => reject(item)}>✕ Reject</button>
                </div>
              </div>
            ))
          )}
        </div>

        {/* Reviewed this session */}
        {done.length > 0 && (
          <div className="admin-card">
            <div className="admin-card-header">
              <span className="admin-card-title">Reviewed this session ({done.length})</span>
            </div>
            <div className="admin-table-wrap">
              <table className="admin-table">
                <thead><tr><th>Shop</th><th>Owner</th><th>Stall</th><th>Verdict</th></tr></thead>
                <tbody>
                  {done.map((item) => (
                    <tr key={item.id}>
                      <td style={{ fontWeight:600 }}>{item.shopName}</td>
                      <td style={{ color:'var(--text-muted)' }}>{item.ownerName}</td>
                      <td style={{ fontSize:12 }}>Floor {item.floor} · {item.stall}</td>
                      <td>
                        <span className={`badge ${item.verdict === 'approved' ? 'badge-green' : 'badge-red'}`}>
                          {item.verdict === 'approved' ? '✔ Approved' : '✕ Rejected'}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}
      </div>
    </>
  )
}
