import { useState } from 'react'
import { Link, Navigate } from 'react-router-dom'
import { useCustomer } from '../context/CustomerContext'
import { useApp } from '../context/AppContext'
import { BrandName } from '../context/PlatformContext'
import { categories } from '../data/markets'
import './MyShop.css'

const PRODUCT_CATEGORIES = categories.filter((c) => c !== 'All')
const EMOJI_SUGGESTIONS = ['👗','👟','🥦','💻','💄','🏠','🧵','📱','🛍️','👔','👜','🧴','🍎','⌚','📚','🎒']

// ── Simple toast ─────────────────────────────────────────────────
function Toast({ msg }) {
  if (!msg) return null
  return (
    <div style={{
      position: 'fixed', bottom: 24, left: '50%', transform: 'translateX(-50%)',
      background: '#2e7d32', color: '#fff', padding: '11px 24px', borderRadius: 25,
      fontSize: 14, fontWeight: 500, zIndex: 999, boxShadow: '0 4px 16px rgba(0,0,0,.2)',
      animation: 'fadeIn .25s ease',
    }}>
      {msg}
    </div>
  )
}

export default function MyShop() {
  const { customer, logout } = useCustomer()
  const { sellers, products, approvals, markets, addSellerProduct, removeSellerProduct, updateSellerProfile } = useApp()

  const [page, setPage] = useState('overview')
  const [toast, setToast] = useState('')
  const [showModal, setShowModal] = useState(false)
  const [form, setForm] = useState({ name: '', category: '', price: '', emoji: '🛍️', photo: null })
  const [formError, setFormError] = useState('')

  // ── Profile editing state ──
  const [profileEditing, setProfileEditing] = useState(false)
  const [profileDraft, setProfileDraft] = useState({ shopName: '', ownerName: '', category: '', phone: '', floor: '', stall: '' })
  const [profileError, setProfileError] = useState('')

  if (!customer) return <Navigate to="/signin?from=/my-shop" replace />

  const phone = customer.phone.replace(/[\s+]/g, '')
  const sellerProfile = sellers.find((s) => s.phone.replace(/[\s+]/g, '') === phone && s.status === 'approved')
  const suspended     = sellers.find((s) => s.phone.replace(/[\s+]/g, '') === phone && s.status === 'suspended')
  const pendingApp    = approvals.find((a) => a.phone.replace(/[\s+]/g, '') === phone)
  const myMarket      = sellerProfile ? markets.find((m) => m.id === sellerProfile.marketId) : null
  const myProducts    = sellerProfile ? products.filter((p) => String(p.sellerId) === String(sellerProfile.id)) : []

  function showToast(msg) {
    setToast(msg)
    setTimeout(() => setToast(''), 2800)
  }

  function openAddProduct() {
    setForm({ name: '', category: '', price: '', emoji: '🛍️', photo: null })
    setFormError('')
    setShowModal(true)
  }

  function handlePhotoChange(e) {
    const file = e.target.files[0]
    if (!file) return
    const reader = new FileReader()
    reader.onload = (evt) => {
      const img = new Image()
      img.onload = () => {
        const MAX = 600
        let w = img.width, h = img.height
        if (w > h) { if (w > MAX) { h = Math.round(h * MAX / w); w = MAX } }
        else        { if (h > MAX) { w = Math.round(w * MAX / h); h = MAX } }
        const canvas = document.createElement('canvas')
        canvas.width = w; canvas.height = h
        canvas.getContext('2d').drawImage(img, 0, 0, w, h)
        setForm(f => ({ ...f, photo: canvas.toDataURL('image/jpeg', 0.78) }))
      }
      img.src = evt.target.result
    }
    reader.readAsDataURL(file)
  }

  function handleAddProduct(e) {
    e.preventDefault()
    if (!form.name.trim()) return setFormError('Product name is required.')
    if (!form.category)    return setFormError('Please select a category.')
    if (!form.price || Number(form.price) <= 0) return setFormError('Enter a valid price.')
    addSellerProduct({
      sellerId: sellerProfile.id,
      marketId: sellerProfile.marketId,
      name:     form.name.trim(),
      category: form.category,
      price:    form.price,
      emoji:    form.emoji,
      photo:    form.photo || null,
    })
    setShowModal(false)
    showToast('✅ Product added successfully!')
  }

  function handleCoverPhotoChange(e) {
    const file = e.target.files[0]
    if (!file) return
    const reader = new FileReader()
    reader.onload = (evt) => {
      const img = new Image()
      img.onload = () => {
        const W = 1200, H = 400
        const canvas = document.createElement('canvas')
        canvas.width = W; canvas.height = H
        const ctx = canvas.getContext('2d')
        // Fill with fallback color first
        ctx.fillStyle = '#1b5e20'
        ctx.fillRect(0, 0, W, H)
        // Center-crop the image into banner dimensions
        const srcRatio = img.width / img.height
        const dstRatio = W / H
        let sx = 0, sy = 0, sw = img.width, sh = img.height
        if (srcRatio > dstRatio) { sw = img.height * dstRatio; sx = (img.width - sw) / 2 }
        else                     { sh = img.width / dstRatio;  sy = (img.height - sh) / 2 }
        ctx.drawImage(img, sx, sy, sw, sh, 0, 0, W, H)
        updateSellerProfile(sellerProfile.id, { shopPhoto: canvas.toDataURL('image/jpeg', 0.80) })
        showToast('✅ Cover photo updated!')
      }
      img.src = evt.target.result
    }
    reader.readAsDataURL(file)
  }

  function handleRemoveProduct(productId, name) {
    if (!window.confirm(`Remove "${name}"?`)) return
    removeSellerProduct(productId)
    showToast('🗑️ Product removed.')
  }

  function startEditProfile() {
    setProfileDraft({
      shopName:  sellerProfile.shopName  || '',
      ownerName: sellerProfile.ownerName || '',
      category:  sellerProfile.category  || '',
      phone:     sellerProfile.phone     || '',
      floor:     String(sellerProfile.floor || ''),
      stall:     sellerProfile.stall     || '',
    })
    setProfileError('')
    setProfileEditing(true)
  }

  function saveProfile(e) {
    e.preventDefault()
    if (!profileDraft.shopName.trim())  return setProfileError('Shop name is required.')
    if (!profileDraft.category)         return setProfileError('Please select a category.')
    if (!profileDraft.phone.trim())     return setProfileError('Phone number is required.')
    if (!profileDraft.stall.trim())     return setProfileError('Stall number is required.')
    updateSellerProfile(sellerProfile.id, {
      shopName:  profileDraft.shopName.trim(),
      ownerName: profileDraft.ownerName.trim(),
      category:  profileDraft.category,
      phone:     profileDraft.phone.trim(),
      floor:     Number(profileDraft.floor) || sellerProfile.floor,
      stall:     profileDraft.stall.trim(),
    })
    setProfileEditing(false)
    showToast('✅ Shop profile updated!')
  }

  // ── Status screens for non-approved sellers ─────────────────────
  if (suspended) {
    return <StatusScreen icon="🚫" title="Shop Suspended" sub={`Your shop "${suspended.shopName}" has been suspended. Contact your market admin.`} customer={customer} logout={logout} />
  }
  if (pendingApp && !sellerProfile) {
    const m = markets.find((x) => x.id === pendingApp.marketId)
    return <StatusScreen icon="⏳" title="Application Under Review" sub={`"${pendingApp.shopName}" at ${m?.name || 'your market'} — submitted ${pendingApp.submitted}. Review takes 24–48 hours.`} customer={customer} logout={logout} />
  }
  if (!sellerProfile) {
    return <StatusScreen icon="🏪" title="No Shop Yet" sub="Register your stall on Bantu Market to get a free online seller profile." customer={customer} logout={logout} isNew />
  }

  // ── Category counts ───────────────────────────────────────────
  const catCounts = myProducts.reduce((acc, p) => { acc[p.category] = (acc[p.category] || 0) + 1; return acc }, {})
  const stats = [
    { icon: '📦', label: 'Products listed',  value: myProducts.length,           color: 'green'  },
    { icon: '🏷️', label: 'Categories',       value: Object.keys(catCounts).length, color: 'blue'   },
    { icon: '🏢', label: 'Floor',            value: `Floor ${sellerProfile.floor}`, color: 'orange' },
    { icon: '📍', label: 'Stall',            value: sellerProfile.stall,           color: 'purple' },
  ]

  const navItems = [
    { page: 'overview', icon: '📊', label: 'Dashboard' },
    { page: 'products', icon: '📦', label: 'Products' },
    { page: 'settings', icon: '⚙️', label: 'Settings'  },
  ]

  return (
    <div className="ms2-shell">

      {/* ── Sidebar ── */}
      <aside className="ms2-sidebar" id="ms2-sidebar">
        <div className="ms2-sidebar-logo">
          <span className="ms2-sidebar-logo-icon">{sellerProfile.shopName.charAt(0)}</span>
          <span>{sellerProfile.shopName}</span>
        </div>
        <nav className="ms2-sidebar-nav">
          {navItems.map((n) => (
            <button
              key={n.page}
              className={`ms2-nav-item${page === n.page ? ' active' : ''}`}
              onClick={() => setPage(n.page)}
            >
              <span className="ms2-nav-icon">{n.icon}</span> {n.label}
            </button>
          ))}
        </nav>
        <div className="ms2-sidebar-bottom">
          <Link
            to={`/markets/${sellerProfile.marketId}/sellers/${sellerProfile.id}`}
            className="ms2-view-shop-btn"
          >
            🔗 View My Shop
          </Link>
          <button className="ms2-logout-btn" onClick={logout}>🚪 Sign out</button>
        </div>
      </aside>

      {/* ── Main area ── */}
      <div className="ms2-main">

        {/* Top bar */}
        <div className="ms2-topbar">
          <div className="ms2-topbar-title">
            {page === 'overview' ? 'Dashboard' : page === 'products' ? 'Products' : 'Settings'}
          </div>
          <div className="ms2-topbar-right">
            <span className={`ms2-market-status ${myMarket?.status === 'live' ? 'live' : 'soon'}`}>
              {myMarket?.status === 'live' ? '● Live' : '⏳ Coming soon'}
            </span>
            <span className="ms2-admin-name">👤 {customer.name.split(' ')[0]}</span>
          </div>
        </div>

        {/* ── PAGE: OVERVIEW ── */}
        {page === 'overview' && (
          <div className="ms2-page">
            <h2 className="ms2-page-title">Dashboard Overview</h2>

            {/* ── Shop cover photo banner ── */}
            <div className="ms2-cover-wrap" style={sellerProfile.shopPhoto ? { backgroundImage: `url(${sellerProfile.shopPhoto})` } : {}}>
              {!sellerProfile.shopPhoto && (
                <div className="ms2-cover-default">
                  <span className="ms2-cover-initial">{sellerProfile.shopName.charAt(0)}</span>
                  <span className="ms2-cover-name">{sellerProfile.shopName}</span>
                </div>
              )}
              <label className="ms2-cover-upload-btn" htmlFor="ms2-cover-input" title="Upload cover photo">
                📷 {sellerProfile.shopPhoto ? 'Change cover' : 'Add cover photo'}
              </label>
              <input
                id="ms2-cover-input"
                type="file"
                accept="image/*"
                style={{ display: 'none' }}
                onChange={handleCoverPhotoChange}
              />
              {sellerProfile.shopPhoto && (
                <button
                  className="ms2-cover-remove-btn"
                  onClick={() => { updateSellerProfile(sellerProfile.id, { shopPhoto: null }); showToast('Cover photo removed.') }}
                >✕ Remove</button>
              )}
            </div>

            <div className="ms2-stats-grid">
              {stats.map((s) => (
                <div className={`ms2-stat-card ${s.color}`} key={s.label}>
                  <div className="ms2-stat-icon">{s.icon}</div>
                  <div className="ms2-stat-info">
                    <p className="ms2-stat-label">{s.label}</p>
                    <p className="ms2-stat-value">{s.value}</p>
                  </div>
                </div>
              ))}
            </div>

            {/* Category breakdown */}
            {Object.keys(catCounts).length > 0 && (
              <div className="ms2-table-card" style={{ marginBottom: 20 }}>
                <div className="ms2-table-header">
                  <h3>Products by Category</h3>
                </div>
                <div style={{ padding: '16px 20px', display: 'flex', flexDirection: 'column', gap: 10 }}>
                  {Object.entries(catCounts).map(([cat, count]) => (
                    <div key={cat} style={{ display: 'flex', alignItems: 'center', gap: 12, fontSize: 14 }}>
                      <span style={{ flex: 1, color: '#333', fontWeight: 500 }}>{cat}</span>
                      <div style={{ width: 120, background: '#f0f0f0', borderRadius: 4, height: 8, overflow: 'hidden' }}>
                        <div style={{ width: `${(count / myProducts.length) * 100}%`, height: '100%', background: 'linear-gradient(to right, #4CAF50, #81c784)', borderRadius: 4 }} />
                      </div>
                      <span style={{ fontWeight: 700, color: '#2e7d32', minWidth: 20, textAlign: 'right' }}>{count}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Recent products */}
            <div className="ms2-table-card">
              <div className="ms2-table-header">
                <h3>Recent Products</h3>
                <button className="ms2-see-all" onClick={() => setPage('products')}>See All →</button>
              </div>
              {myProducts.length === 0 ? (
                <div className="ms2-empty-row">No products yet. <button style={{ color: '#4CAF50', fontWeight: 700, background: 'none', border: 'none', cursor: 'pointer', fontFamily: 'inherit' }} onClick={() => { setPage('products'); openAddProduct() }}>Add your first product →</button></div>
              ) : (
                <table className="ms2-table">
                  <thead>
                    <tr><th>Product</th><th>Category</th><th>Price</th></tr>
                  </thead>
                  <tbody>
                    {myProducts.slice(0, 5).map((p) => (
                      <tr key={p.id}>
                        <td>
                          <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                            <div className="ms2-product-thumb">
                              {p.photo
                                ? <img src={p.photo} alt={p.name} />
                                : <span>{p.emoji}</span>}
                            </div>
                            <span style={{ fontWeight: 600 }}>{p.name}</span>
                          </div>
                        </td>
                        <td><span className="ms2-status-badge ms2-status-active">{p.category}</span></td>
                        <td style={{ fontWeight: 700, color: '#2e7d32' }}>{p.price.toLocaleString()} RWF</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              )}
            </div>
          </div>
        )}

        {/* ── PAGE: PRODUCTS ── */}
        {page === 'products' && (
          <div className="ms2-page">
            <div className="ms2-page-header">
              <h2 className="ms2-page-title">My Products</h2>
              <button className="ms2-btn-primary" onClick={openAddProduct}>+ Add Product</button>
            </div>
            <div className="ms2-table-card">
              {myProducts.length === 0 ? (
                <div className="ms2-empty-row">
                  No products yet.{' '}
                  <button style={{ color: '#4CAF50', fontWeight: 700, background: 'none', border: 'none', cursor: 'pointer', fontFamily: 'inherit' }} onClick={openAddProduct}>Add your first product →</button>
                </div>
              ) : (
                <table className="ms2-table">
                  <thead>
                    <tr><th>Emoji</th><th>Name</th><th>Category</th><th>Price (RWF)</th><th>Actions</th></tr>
                  </thead>
                  <tbody>
                    {myProducts.map((p) => (
                      <tr key={p.id}>
                        <td>
                          <div className="ms2-product-thumb">
                            {p.photo
                              ? <img src={p.photo} alt={p.name} />
                              : <span style={{ fontSize: 22 }}>{p.emoji}</span>}
                          </div>
                        </td>
                        <td style={{ fontWeight: 600 }}>{p.name}</td>
                        <td><span className="ms2-status-badge ms2-status-active">{p.category}</span></td>
                        <td style={{ fontWeight: 700, color: '#2e7d32' }}>{p.price.toLocaleString()}</td>
                        <td>
                          <div className="ms2-actions-cell">
                            <button className="ms2-btn-icon delete" onClick={() => handleRemoveProduct(p.id, p.name)}>🗑</button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              )}
            </div>
          </div>
        )}

        {/* ── PAGE: SETTINGS ── */}
        {page === 'settings' && (
          <div className="ms2-page">
            <div className="ms2-page-header">
              <h2 className="ms2-page-title">Settings</h2>
              {!profileEditing && (
                <button className="ms2-btn-primary" onClick={startEditProfile}>✏️ Edit Profile</button>
              )}
            </div>

            <div className="ms2-settings-grid">

              {/* ── Shop Information card ── */}
              <div className="ms2-settings-card" style={{ gridColumn: 'span 2' }}>
                <h3>Shop Information</h3>

                {!profileEditing ? (
                  /* View mode */
                  <>
                    <div className="ms2-profile-view-grid">
                      {[
                        ['🏪', 'Shop name',  sellerProfile.shopName],
                        ['👤', 'Owner name', sellerProfile.ownerName],
                        ['🏷️', 'Category',   sellerProfile.category],
                        ['📞', 'Phone',      sellerProfile.phone],
                        ['🏢', 'Floor',      `Floor ${sellerProfile.floor}`],
                        ['📍', 'Stall',      sellerProfile.stall],
                        ['🏛️', 'Market',     myMarket?.name || sellerProfile.marketId],
                        ['📌', 'Location',   myMarket?.location || '—'],
                      ].map(([icon, label, value]) => (
                        <div key={label} className="ms2-profile-view-item">
                          <div className="ms2-profile-view-label">{icon} {label}</div>
                          <div className="ms2-profile-view-value">{value}</div>
                        </div>
                      ))}
                    </div>
                    <button className="ms2-btn-primary" style={{ marginTop: 18 }} onClick={startEditProfile}>
                      ✏️ Edit shop details
                    </button>
                  </>
                ) : (
                  /* Edit mode */
                  <form onSubmit={saveProfile} className="ms2-profile-edit-form">
                    <div className="ms2-form-row">
                      <div className="ms2-form-group">
                        <label>🏪 Shop Name *</label>
                        <input
                          type="text"
                          value={profileDraft.shopName}
                          placeholder="e.g. Uwase Crafts"
                          onChange={(e) => { setProfileDraft(d => ({ ...d, shopName: e.target.value })); setProfileError('') }}
                        />
                      </div>
                      <div className="ms2-form-group">
                        <label>👤 Owner Name</label>
                        <input
                          type="text"
                          value={profileDraft.ownerName}
                          placeholder="e.g. Uwase Clarisse"
                          onChange={(e) => setProfileDraft(d => ({ ...d, ownerName: e.target.value }))}
                        />
                      </div>
                    </div>

                    <div className="ms2-form-row">
                      <div className="ms2-form-group">
                        <label>🏷️ Category *</label>
                        <select
                          value={profileDraft.category}
                          onChange={(e) => { setProfileDraft(d => ({ ...d, category: e.target.value })); setProfileError('') }}
                        >
                          <option value="">— Select category —</option>
                          {PRODUCT_CATEGORIES.map((c) => (
                            <option key={c} value={c}>{c}</option>
                          ))}
                        </select>
                      </div>
                      <div className="ms2-form-group">
                        <label>📞 Phone *</label>
                        <input
                          type="tel"
                          value={profileDraft.phone}
                          placeholder="+250 7XX XXX XXX"
                          onChange={(e) => { setProfileDraft(d => ({ ...d, phone: e.target.value })); setProfileError('') }}
                        />
                      </div>
                    </div>

                    <div className="ms2-form-row">
                      <div className="ms2-form-group">
                        <label>🏢 Floor</label>
                        <input
                          type="number"
                          min="1"
                          value={profileDraft.floor}
                          placeholder="e.g. 2"
                          onChange={(e) => setProfileDraft(d => ({ ...d, floor: e.target.value }))}
                        />
                      </div>
                      <div className="ms2-form-group">
                        <label>📍 Stall *</label>
                        <input
                          type="text"
                          value={profileDraft.stall}
                          placeholder="e.g. B-042"
                          onChange={(e) => { setProfileDraft(d => ({ ...d, stall: e.target.value })); setProfileError('') }}
                        />
                      </div>
                    </div>

                    <div className="ms2-settings-readonly-row">
                      <span>🏛️ Market</span>
                      <span>{myMarket?.name || sellerProfile.marketId}</span>
                    </div>
                    <div className="ms2-settings-readonly-row" style={{ marginBottom: 16 }}>
                      <span>📌 Location</span>
                      <span>{myMarket?.location || '—'}</span>
                    </div>

                    {profileError && (
                      <div className="ms2-profile-error">⚠️ {profileError}</div>
                    )}

                    <div className="ms2-modal-footer" style={{ paddingTop: 6 }}>
                      <button type="button" className="ms2-btn-secondary" onClick={() => setProfileEditing(false)}>
                        Cancel
                      </button>
                      <button type="submit" className="ms2-btn-primary">
                        💾 Save changes
                      </button>
                    </div>
                  </form>
                )}
              </div>

              {/* ── Shop Cover Photo card ── */}
              <div className="ms2-settings-card">
                <h3>Shop Cover Photo</h3>
                <div
                  className="ms2-cover-wrap ms2-cover-wrap-sm"
                  style={sellerProfile.shopPhoto ? { backgroundImage: `url(${sellerProfile.shopPhoto})` } : {}}
                >
                  {!sellerProfile.shopPhoto && (
                    <div className="ms2-cover-default">
                      <span className="ms2-cover-initial" style={{ fontSize: 28 }}>{sellerProfile.shopName.charAt(0)}</span>
                    </div>
                  )}
                  <label className="ms2-cover-upload-btn" htmlFor="ms2-cover-input-settings" title="Upload cover photo">
                    📷 {sellerProfile.shopPhoto ? 'Change' : 'Add photo'}
                  </label>
                  <input id="ms2-cover-input-settings" type="file" accept="image/*" style={{ display: 'none' }} onChange={handleCoverPhotoChange} />
                  {sellerProfile.shopPhoto && (
                    <button className="ms2-cover-remove-btn" onClick={() => { updateSellerProfile(sellerProfile.id, { shopPhoto: null }); showToast('Cover photo removed.') }}>✕ Remove</button>
                  )}
                </div>
                <p style={{ fontSize: 12, color: '#aaa', marginTop: 12 }}>This photo appears as the hero banner on your public shop page.</p>
              </div>

              {/* ── Quick Actions card ── */}
              <div className="ms2-settings-card">
                <h3>Quick Actions</h3>
                <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
                  <Link
                    to={`/markets/${sellerProfile.marketId}/sellers/${sellerProfile.id}`}
                    className="ms2-btn-primary"
                    style={{ textDecoration: 'none', display: 'block', textAlign: 'center', padding: '10px 18px' }}
                  >
                    🔗 View public shop page
                  </Link>
                  <button
                    className="ms2-btn-primary"
                    style={{ background: 'none', color: '#4CAF50', border: '1px solid #4CAF50' }}
                    onClick={() => setPage('products')}
                  >
                    📦 Manage products
                  </button>
                  <button className="ms2-logout-btn" style={{ width: '100%', padding: '10px', borderRadius: 8 }} onClick={logout}>
                    🚪 Sign out
                  </button>
                </div>
              </div>

            </div>
          </div>
        )}
      </div>

      {/* ── Add Product Modal ── */}
      {showModal && (
        <div className="ms2-modal-overlay" onClick={(e) => e.target === e.currentTarget && setShowModal(false)}>
          <div className="ms2-modal">
            <div className="ms2-modal-header">
              <h3>Add Product</h3>
              <button className="ms2-modal-close" onClick={() => setShowModal(false)}>✕</button>
            </div>
            <form onSubmit={handleAddProduct} style={{ padding: 20 }}>

              {/* ── Photo upload ── */}
              <div className="ms2-form-group" style={{ marginBottom: 16 }}>
                <label>Product Photo <span style={{ fontWeight: 400, color: '#aaa' }}>(recommended)</span></label>
                <label className="ms2-photo-upload-area" htmlFor="ms2-photo-input">
                  {form.photo ? (
                    <img src={form.photo} alt="preview" className="ms2-photo-preview" />
                  ) : (
                    <div className="ms2-photo-placeholder">
                      <span className="ms2-photo-placeholder-icon">📷</span>
                      <span className="ms2-photo-placeholder-text">Click to upload photo</span>
                      <span className="ms2-photo-placeholder-sub">JPG, PNG · auto-resized</span>
                    </div>
                  )}
                  {form.photo && (
                    <button
                      type="button"
                      className="ms2-photo-remove"
                      onClick={(e) => { e.preventDefault(); setForm(f => ({ ...f, photo: null })) }}
                    >✕ Remove</button>
                  )}
                </label>
                <input
                  id="ms2-photo-input"
                  type="file"
                  accept="image/*"
                  style={{ display: 'none' }}
                  onChange={handlePhotoChange}
                />
              </div>

              <div className="ms2-form-row">
                <div className="ms2-form-group">
                  <label>Product Name *</label>
                  <input type="text" placeholder="e.g. Kitenge Print Dress" value={form.name}
                    onChange={(e) => { setForm(f => ({...f, name: e.target.value})); setFormError('') }} />
                </div>
                <div className="ms2-form-group">
                  <label>Category *</label>
                  <select value={form.category} onChange={(e) => { setForm(f => ({...f, category: e.target.value})); setFormError('') }}>
                    <option value="">— Select —</option>
                    {PRODUCT_CATEGORIES.map((c) => <option key={c} value={c}>{c}</option>)}
                  </select>
                </div>
              </div>
              <div className="ms2-form-row">
                <div className="ms2-form-group">
                  <label>Price (RWF) *</label>
                  <input type="number" min="1" placeholder="e.g. 15000" value={form.price}
                    onChange={(e) => { setForm(f => ({...f, price: e.target.value})); setFormError('') }} />
                </div>
                <div className="ms2-form-group">
                  <label>Emoji <span style={{ fontWeight: 400, color: '#aaa' }}>(fallback if no photo)</span></label>
                  <input type="text" placeholder="🛍️" value={form.emoji}
                    onChange={(e) => setForm(f => ({...f, emoji: e.target.value}))} style={{ fontSize: 20 }} />
                </div>
              </div>
              {/* Emoji suggestions */}
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, marginBottom: 14 }}>
                {EMOJI_SUGGESTIONS.map((em) => (
                  <button type="button" key={em} onClick={() => setForm(f => ({...f, emoji: em}))}
                    style={{ fontSize: 20, background: form.emoji === em ? '#e8f5e9' : '#f5f5f5', border: form.emoji === em ? '2px solid #4CAF50' : '2px solid transparent', borderRadius: 8, padding: '4px 8px', cursor: 'pointer' }}>
                    {em}
                  </button>
                ))}
              </div>
              {formError && <div style={{ background: '#fef2f2', border: '1px solid #fecaca', color: '#c62828', padding: '8px 12px', borderRadius: 8, fontSize: 13, marginBottom: 12 }}>⚠️ {formError}</div>}
              <div className="ms2-modal-footer">
                <button type="button" className="ms2-btn-secondary" onClick={() => setShowModal(false)}>Cancel</button>
                <button type="submit" className="ms2-btn-primary">Save Product</button>
              </div>
            </form>
          </div>
        </div>
      )}

      <Toast msg={toast} />
    </div>
  )
}

function StatusScreen({ icon, title, sub, customer, logout, isNew }) {
  return (
    <div className="ms2-status-screen">
      <div className="ms2-status-card">
        <div className="ms2-status-icon">{icon}</div>
        <h2>{title}</h2>
        <p>{sub}</p>
        <div className="ms2-status-actions">
          {isNew && <Link to="/seller-register" className="ms2-btn-primary" style={{ textDecoration: 'none', padding: '12px 24px', display: 'inline-block', borderRadius: 8 }}>🚀 Register my shop</Link>}
          <Link to="/" className="ms2-btn-secondary" style={{ textDecoration: 'none', padding: '10px 20px', display: 'inline-block', borderRadius: 8 }}>← Home</Link>
          <button className="ms2-logout-btn" style={{ borderRadius: 8, padding: '10px 16px' }} onClick={logout}>🚪 Sign out</button>
        </div>
      </div>
    </div>
  )
}
