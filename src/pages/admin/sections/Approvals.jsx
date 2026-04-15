import { useState } from 'react'

const initial = [
  { id: 1, shopName: 'Uwase Crafts',    ownerName: 'Uwase Clarisse',    category: 'Clothes & Fashion',  market: 'Rubavu Modern Market', floor: 3, stall: 'C-112', phone: '+250 788 001 002', submitted: '2 hrs ago'  },
  { id: 2, shopName: 'Kigali Spices',   ownerName: 'Omar Nshimiyimana', category: 'Food & Groceries',   market: 'Rubavu Modern Market', floor: 1, stall: 'A-201', phone: '+250 722 003 004', submitted: '3 hrs ago'  },
  { id: 3, shopName: 'TechFix Pro',     ownerName: 'Thierry Gatabazi',  category: 'Phone Accessories',  market: 'Rubavu Modern Market', floor: 2, stall: 'B-077', phone: '+250 733 005 006', submitted: '6 hrs ago'  },
]

export default function Approvals() {
  const [pending, setPending] = useState(initial)
  const [done, setDone] = useState([])

  function approve(item) {
    setPending(pending.filter(p => p.id !== item.id))
    setDone([{ ...item, verdict: 'approved' }, ...done])
  }
  function reject(item) {
    setPending(pending.filter(p => p.id !== item.id))
    setDone([{ ...item, verdict: 'rejected' }, ...done])
  }

  return (
    <>
      <div className="admin-topbar">
        <span className="admin-topbar-title">Approvals</span>
        <div className="admin-topbar-right">
          {pending.length > 0 && (
            <span style={{ fontSize:12, fontWeight:700, background:'#ef4444', color:'#fff', padding:'3px 10px', borderRadius:99 }}>
              {pending.length} pending
            </span>
          )}
        </div>
      </div>

      <div className="admin-page">
        {/* Pending */}
        <div className="admin-card">
          <div className="admin-card-header">
            <span className="admin-card-title">Pending review ({pending.length})</span>
          </div>
          {pending.length === 0 ? (
            <div className="admin-empty">
              <div className="admin-empty-icon">✅</div>
              All caught up — no pending approvals.
            </div>
          ) : (
            <div style={{ display:'flex', flexDirection:'column', gap:0 }}>
              {pending.map(item => (
                <div key={item.id} style={{
                  display:'flex', alignItems:'center', gap:16, padding:'16px 20px',
                  borderBottom:'1px solid #f1f5f9', flexWrap:'wrap'
                }}>
                  <div style={{
                    width:44, height:44, borderRadius:12, background:'var(--brand)',
                    color:'#fff', fontSize:18, fontWeight:800,
                    display:'flex', alignItems:'center', justifyContent:'center', flexShrink:0
                  }}>{item.shopName.charAt(0)}</div>

                  <div style={{ flex:1, minWidth:200 }}>
                    <div style={{ fontWeight:700, fontSize:14 }}>{item.shopName}</div>
                    <div style={{ fontSize:12, color:'var(--text-muted)', marginTop:2 }}>
                      {item.ownerName} · {item.phone}
                    </div>
                    <div style={{ display:'flex', gap:6, marginTop:6, flexWrap:'wrap' }}>
                      <span className="badge badge-purple">{item.category}</span>
                      <span className="badge badge-gray">📍 {item.market}</span>
                      <span className="badge badge-gray">Floor {item.floor} · {item.stall}</span>
                    </div>
                  </div>

                  <div style={{ fontSize:11, color:'var(--text-muted)', flexShrink:0 }}>
                    Submitted {item.submitted}
                  </div>

                  <div style={{ display:'flex', gap:8, flexShrink:0 }}>
                    <button className="admin-btn admin-btn-success" onClick={() => approve(item)}>✔ Approve</button>
                    <button className="admin-btn admin-btn-danger"  onClick={() => reject(item)}>✕ Reject</button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Reviewed */}
        {done.length > 0 && (
          <div className="admin-card">
            <div className="admin-card-header">
              <span className="admin-card-title">Reviewed ({done.length})</span>
            </div>
            <div className="admin-table-wrap">
              <table className="admin-table">
                <thead>
                  <tr>
                    <th>Shop</th>
                    <th>Owner</th>
                    <th>Category</th>
                    <th>Market</th>
                    <th>Verdict</th>
                  </tr>
                </thead>
                <tbody>
                  {done.map(item => (
                    <tr key={item.id}>
                      <td style={{ fontWeight:600 }}>{item.shopName}</td>
                      <td style={{ color:'var(--text-muted)' }}>{item.ownerName}</td>
                      <td><span className="badge badge-purple">{item.category}</span></td>
                      <td style={{ fontSize:12, color:'var(--text-muted)' }}>{item.market}</td>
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
