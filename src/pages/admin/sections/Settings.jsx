import { useState } from 'react'
import { usePlatform } from '../../../context/PlatformContext'

export default function Settings() {
  const { settings, updateSettings } = usePlatform()
  const [platform, setPlatform] = useState(settings)
  const [saved, setSaved] = useState(false)

  function save(e) {
    e.preventDefault()
    updateSettings(platform)
    setSaved(true)
    setTimeout(() => setSaved(false), 2500)
  }

  return (
    <>
      <div className="admin-topbar">
        <span className="admin-topbar-title">Settings</span>
      </div>

      <div className="admin-page">
        {/* Platform settings */}
        <div className="admin-card">
          <div className="admin-card-header">
            <span className="admin-card-title">Platform settings</span>
          </div>
          <form className="admin-form" onSubmit={save}>
            <div className="admin-form-row">
              <div className="admin-field">
                <label className="admin-label">Platform name</label>
                <input className="admin-input" value={platform.name} onChange={e => setPlatform({...platform, name: e.target.value})} />
              </div>
              <div className="admin-field">
                <label className="admin-label">Domain</label>
                <input className="admin-input" value={platform.domain} onChange={e => setPlatform({...platform, domain: e.target.value})} />
              </div>
            </div>
            <div className="admin-field">
              <label className="admin-label">Tagline</label>
              <input className="admin-input" value={platform.tagline} onChange={e => setPlatform({...platform, tagline: e.target.value})} />
            </div>
            <div className="admin-field">
              <label className="admin-label">Support phone</label>
              <input className="admin-input" value={platform.supportPhone} onChange={e => setPlatform({...platform, supportPhone: e.target.value})} />
            </div>
            <div style={{ display:'flex', alignItems:'center', gap:12 }}>
              <button type="submit" className="admin-btn admin-btn-primary">Save changes</button>
              {saved && <span style={{ fontSize:13, color:'#059669', fontWeight:600 }}>✔ Saved</span>}
            </div>
          </form>
        </div>

        {/* Admin account */}
        <div className="admin-card">
          <div className="admin-card-header">
            <span className="admin-card-title">Admin account</span>
          </div>
          <div className="admin-form">
            <div className="admin-form-row">
              <div className="admin-field">
                <label className="admin-label">Name</label>
                <input className="admin-input" defaultValue="Super Admin" />
              </div>
              <div className="admin-field">
                <label className="admin-label">Role</label>
                <input className="admin-input" value="Super Admin" disabled style={{ background:'#f8fafc', color:'var(--text-muted)' }} />
              </div>
            </div>
            <div className="admin-field">
              <label className="admin-label">New password</label>
              <input className="admin-input" type="password" placeholder="Leave blank to keep current" />
            </div>
            <div>
              <button className="admin-btn admin-btn-primary">Update account</button>
            </div>
          </div>
        </div>

        {/* Danger zone */}
        <div className="admin-card" style={{ borderColor:'#fecaca' }}>
          <div className="admin-card-header" style={{ borderColor:'#fef2f2' }}>
            <span className="admin-card-title" style={{ color:'#dc2626' }}>⚠️ Danger zone</span>
          </div>
          <div style={{ padding:'16px 20px', display:'flex', flexDirection:'column', gap:12 }}>
            <div style={{ display:'flex', alignItems:'center', justifyContent:'space-between', flexWrap:'wrap', gap:12 }}>
              <div>
                <div style={{ fontWeight:600, fontSize:14 }}>Reset all product listings</div>
                <div style={{ fontSize:12, color:'var(--text-muted)' }}>Remove all products from the platform. Sellers are kept.</div>
              </div>
              <button className="admin-btn admin-btn-danger">Reset products</button>
            </div>
            <hr style={{ border:'none', borderTop:'1px solid #fee2e2' }} />
            <div style={{ display:'flex', alignItems:'center', justifyContent:'space-between', flexWrap:'wrap', gap:12 }}>
              <div>
                <div style={{ fontWeight:600, fontSize:14 }}>Take platform offline</div>
                <div style={{ fontSize:12, color:'var(--text-muted)' }}>Temporarily hide all markets from the public.</div>
              </div>
              <button className="admin-btn admin-btn-danger">Take offline</button>
            </div>
          </div>
        </div>
      </div>
    </>
  )
}
