import { useState } from 'react'
import { Link, Navigate } from 'react-router-dom'
import { BrandName } from '../context/PlatformContext'
import { useCustomer } from '../context/CustomerContext'
import { useApp } from '../context/AppContext'
import { categories } from '../data/markets'
import './SellerRegister.css'

const SHOP_CATEGORIES = categories.filter((c) => c !== 'All')

export default function SellerRegister() {
  const { customer } = useCustomer()
  const { markets, approvals, sellers, submitSellerApplication } = useApp()

  // Must be signed in
  if (!customer) return <Navigate to="/signin?from=/seller-register" replace />

  // Phone-based checks
  const phone = customer.phone.replace(/[\s+]/g, '')
  const alreadySeller  = sellers.find((s)   => s.phone.replace(/[\s+]/g, '') === phone)
  const pendingApp     = approvals.find((a) => a.phone.replace(/[\s+]/g, '') === phone)

  // Steps: 'market' → 'details' → 'done'
  const [step,    setStep]    = useState('market')
  const [market,  setMarket]  = useState(null)
  const [form,    setForm]    = useState({
    shopName: '', category: '', floor: '', stall: '',
    phone: customer.phone,
  })
  const [error,   setError]   = useState('')
  const [loading, setLoading] = useState(false)

  function f(key) {
    return (e) => { setForm((prev) => ({ ...prev, [key]: e.target.value })); setError('') }
  }

  function handleSubmit(e) {
    e.preventDefault()
    setError('')
    if (!form.shopName.trim()) return setError('Please enter your shop name.')
    if (!form.category)        return setError('Please select a product category.')
    if (!form.stall.trim())    return setError('Please enter your stall number.')
    if (!form.phone.trim())    return setError('Please enter a phone number.')

    setLoading(true)
    setTimeout(() => {
      submitSellerApplication({
        shopName:  form.shopName.trim(),
        ownerName: customer.name,
        category:  form.category,
        marketId:  market.id,
        floor:     form.floor || 1,
        stall:     form.stall.trim(),
        phone:     form.phone.trim(),
      })
      setStep('done')
      setLoading(false)
    }, 500)
  }

  // ── Already registered ──────────────────────────────────────
  if (alreadySeller) {
    return (
      <div className="sr-shell">
        <header className="sr-header">
          <Link to="/"><BrandName /></Link>
          <div className="sr-header-divider" />
          <span className="sr-header-sub">Seller Registration</span>
          <Link to="/" className="sr-header-back">← Home</Link>
        </header>
        <div className="sr-body">
          <div className="sr-card">
            <div className="sr-success">
              <div className="sr-success-icon">✅</div>
              <h2 className="sr-success-title">You're already a seller!</h2>
              <p className="sr-success-sub">
                Your shop <strong>{alreadySeller.shopName}</strong> is active at{' '}
                {alreadySeller.stall && `stall ${alreadySeller.stall}`}.
              </p>
              <div className="sr-success-actions">
                <Link to="/my-shop" className="sr-success-btn-primary">View My Shop →</Link>
                <Link to="/" className="sr-success-btn-ghost">Browse markets</Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    )
  }

  // ── Pending application ─────────────────────────────────────
  if (pendingApp && step !== 'done') {
    return (
      <div className="sr-shell">
        <header className="sr-header">
          <Link to="/"><BrandName /></Link>
          <div className="sr-header-divider" />
          <span className="sr-header-sub">Seller Registration</span>
          <Link to="/" className="sr-header-back">← Home</Link>
        </header>
        <div className="sr-body">
          <div className="sr-card">
            <div className="sr-success">
              <div className="sr-success-icon">⏳</div>
              <h2 className="sr-success-title">Application under review</h2>
              <p className="sr-success-sub">
                Your application for <strong>{pendingApp.shopName}</strong> is being reviewed
                by the market admin. You'll be notified once it's approved.
              </p>
              <div className="sr-success-actions">
                <Link to="/my-shop" className="sr-success-btn-primary">Track status →</Link>
                <Link to="/" className="sr-success-btn-ghost">Browse markets</Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    )
  }

  // ── Step: done ───────────────────────────────────────────────
  if (step === 'done') {
    return (
      <div className="sr-shell">
        <header className="sr-header">
          <Link to="/"><BrandName /></Link>
          <div className="sr-header-divider" />
          <span className="sr-header-sub">Seller Registration</span>
        </header>
        <div className="sr-body">
          <div className="sr-card">
            <div className="sr-success">
              <div className="sr-success-icon">🎉</div>
              <h2 className="sr-success-title">Application submitted!</h2>
              <p className="sr-success-sub">
                Your shop <strong>{form.shopName}</strong> has been submitted to{' '}
                <strong>{market?.name}</strong>. The market admin will review it shortly.
              </p>

              <div className="sr-next-steps">
                <div className="sr-next-steps-title">What happens next</div>
                {[
                  ['Your application is sent to the market admin for review.', '24–48 hours'],
                  ['The admin verifies your stall and shop details.', null],
                  ['Once approved, your shop goes live on Bantu Market.', null],
                  ['Customers can browse your products and contact you directly.', null],
                ].map(([text, note], i) => (
                  <div className="sr-next-step" key={i}>
                    <div className="sr-next-step-num">{i + 1}</div>
                    <div className="sr-next-step-text">
                      {text}{note && <> <strong>({note})</strong></>}
                    </div>
                  </div>
                ))}
              </div>

              <div className="sr-success-actions">
                <Link to="/my-shop" className="sr-success-btn-primary">Track my application →</Link>
                <Link to="/" className="sr-success-btn-ghost">Browse markets</Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    )
  }

  // ── Step indicator ───────────────────────────────────────────
  const steps = [
    { label: 'Choose market', key: 'market' },
    { label: 'Shop details',  key: 'details' },
  ]

  return (
    <div className="sr-shell">
      <header className="sr-header">
        <Link to="/"><BrandName /></Link>
        <div className="sr-header-divider" />
        <span className="sr-header-sub">Register Your Shop</span>
        <Link to="/" className="sr-header-back">← Back</Link>
      </header>

      <div className="sr-body">
        {/* Progress */}
        <div className="sr-steps">
          {steps.map((s, i) => {
            const isDone   = (step === 'details' && s.key === 'market')
            const isActive = step === s.key
            return (
              <div key={s.key} style={{ display: 'flex', alignItems: 'center', flex: i < steps.length - 1 ? 1 : 0 }}>
                <div className={`sr-step${isDone ? ' done' : isActive ? ' active' : ''}`}>
                  <div className="sr-step-num">{isDone ? '✓' : i + 1}</div>
                  {s.label}
                </div>
                {i < steps.length - 1 && (
                  <div className={`sr-step-line${isDone ? ' done' : ''}`} />
                )}
              </div>
            )
          })}
        </div>

        <div className="sr-card">
          {/* ── Step 1: Choose market ── */}
          {step === 'market' && (
            <>
              <div className="sr-card-top">
                <p className="sr-card-top-title">Which market are you in?</p>
                <p className="sr-card-top-sub">Select the market where your stall is located</p>
              </div>
              <div className="sr-card-body">
                <div className="sr-market-grid">
                  {markets.map((m) => {
                    const isLive = m.status === 'live'
                    return (
                      <button
                        key={m.id}
                        type="button"
                        className={`sr-market-card${market?.id === m.id ? ' selected' : ''}${!isLive ? ' offline' : ''}`}
                        onClick={() => isLive && setMarket(m)}
                        title={!isLive ? 'Not available yet' : undefined}
                      >
                        <div className="sr-market-icon">🏪</div>
                        <div className="sr-market-name">{m.name}</div>
                        <div className="sr-market-loc">📍 {m.location}</div>
                        <div className={`sr-market-badge ${isLive ? 'live' : 'soon'}`}>
                          {isLive ? '● Live' : '⏳ Soon'}
                        </div>
                      </button>
                    )
                  })}
                </div>

                <div className="sr-actions" style={{ marginTop: 24 }}>
                  <button
                    className="sr-btn-primary"
                    type="button"
                    disabled={!market}
                    onClick={() => setStep('details')}
                  >
                    Continue → Shop details
                  </button>
                </div>
              </div>
            </>
          )}

          {/* ── Step 2: Shop details ── */}
          {step === 'details' && (
            <>
              <div className="sr-card-top">
                <p className="sr-card-top-title">Tell us about your shop</p>
                <p className="sr-card-top-sub">Registering at {market?.name}</p>
              </div>
              <div className="sr-card-body">
                <form className="sr-form" onSubmit={handleSubmit}>

                  <div className="sr-field">
                    <label className="sr-label">Shop / Business name *</label>
                    <input
                      className={`sr-input${error && !form.shopName ? ' error' : ''}`}
                      type="text"
                      placeholder="e.g. Grace Fashion House"
                      value={form.shopName}
                      onChange={f('shopName')}
                    />
                  </div>

                  <div className="sr-field">
                    <label className="sr-label">Product category *</label>
                    <select className="sr-select" value={form.category} onChange={f('category')}>
                      <option value="">— Select a category —</option>
                      {SHOP_CATEGORIES.map((c) => (
                        <option key={c} value={c}>{c}</option>
                      ))}
                    </select>
                  </div>

                  <div className="sr-form-row">
                    <div className="sr-field">
                      <label className="sr-label">Floor number</label>
                      <input
                        className="sr-input"
                        type="number"
                        min="1"
                        max={market?.floors || 10}
                        placeholder={`1 – ${market?.floors || '?'}`}
                        value={form.floor}
                        onChange={f('floor')}
                      />
                    </div>
                    <div className="sr-field">
                      <label className="sr-label">Stall number *</label>
                      <input
                        className={`sr-input${error && !form.stall ? ' error' : ''}`}
                        type="text"
                        placeholder="e.g. A-012"
                        value={form.stall}
                        onChange={f('stall')}
                      />
                    </div>
                  </div>

                  <div className="sr-field">
                    <label className="sr-label">Contact phone number *</label>
                    <input
                      className="sr-input"
                      type="tel"
                      placeholder="+250 7XX XXX XXX"
                      value={form.phone}
                      onChange={f('phone')}
                    />
                    <div className="sr-hint">Customers will use this number to contact you</div>
                  </div>

                  {error && <div className="sr-error">⚠️ {error}</div>}

                  <div className="sr-actions">
                    <button type="button" className="sr-btn-ghost" onClick={() => setStep('market')}>
                      ← Back
                    </button>
                    <button type="submit" className="sr-btn-primary" disabled={loading}>
                      {loading ? 'Submitting…' : '🚀 Submit application'}
                    </button>
                  </div>
                </form>
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  )
}
