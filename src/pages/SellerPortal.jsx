import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { BrandName } from '../context/PlatformContext'
import { useCustomer } from '../context/CustomerContext'
import { useApp } from '../context/AppContext'
import './SellerPortal.css'

const BENEFITS = [
  { icon: '🛍️', title: 'Your own online storefront',   desc: 'Every product you sell gets a digital listing visible to customers across Rwanda.' },
  { icon: '📞', title: 'Customers contact you directly', desc: 'Phone and WhatsApp buttons on your profile — no middlemen, no commissions.' },
  { icon: '📍', title: 'Your exact stall location',      desc: 'Customers know your floor and stall number before they even arrive at the market.' },
  { icon: '✅', title: 'Verified seller badge',          desc: 'Build trust with a verified badge once your market admin approves your shop.' },
]

export default function SellerPortal() {
  const { customer, login, register } = useCustomer()
  const { sellers, approvals } = useApp()
  const navigate = useNavigate()

  const [mode,    setMode]    = useState('login')   // 'login' | 'register'
  const [form,    setForm]    = useState({ name: '', phone: '', password: '', confirm: '' })
  const [error,   setError]   = useState('')
  const [loading, setLoading] = useState(false)

  // If already signed in — detect status and redirect
  if (customer) {
    const phone = customer.phone.replace(/[\s+]/g, '')
    const isSeller  = sellers.some((s) => s.phone.replace(/[\s+]/g, '') === phone && s.status === 'approved')
    const isPending = approvals.some((a) => a.phone.replace(/[\s+]/g, '') === phone)

    return (
      <div className="sp-shell">
        <header className="sp-header">
          <Link to="/" className="sp-header-logo"><BrandName /></Link>
          <div className="sp-header-divider" />
          <span className="sp-header-sub">Seller Portal</span>
          <Link to="/" className="sp-header-back">← Home</Link>
        </header>

        <div className="sp-body" style={{ display: 'flex', justifyContent: 'center', alignItems: 'center' }}>
          <div className="sp-card" style={{ width: '100%', maxWidth: 420 }}>
            <div className="sp-card-top">
              <div className="sp-card-top-icon">👋</div>
              <div className="sp-card-top-title">Welcome back, {customer.name.split(' ')[0]}!</div>
              <div className="sp-card-top-sub">{customer.phone}</div>
            </div>

            <div style={{ padding: '24px 28px', display: 'flex', flexDirection: 'column', gap: 12 }}>
              {isSeller && (
                <>
                  <p style={{ margin: 0, fontSize: 14, color: 'var(--text-muted)' }}>
                    Your shop is <strong style={{ color: '#16a34a' }}>live ✅</strong> — go to your seller dashboard to manage it.
                  </p>
                  <Link to="/my-shop" style={{ display:'block', padding:'13px', background:'var(--accent)', color:'#fff', borderRadius:10, textDecoration:'none', fontWeight:700, fontSize:14, textAlign:'center' }}>
                    🛍️ Go to My Shop →
                  </Link>
                </>
              )}
              {isPending && !isSeller && (
                <>
                  <p style={{ margin: 0, fontSize: 14, color: 'var(--text-muted)' }}>
                    Your application is <strong style={{ color: '#d97706' }}>under review ⏳</strong>. Check its status below.
                  </p>
                  <Link to="/my-shop" style={{ display:'block', padding:'13px', background:'var(--accent)', color:'#fff', borderRadius:10, textDecoration:'none', fontWeight:700, fontSize:14, textAlign:'center' }}>
                    ⏳ Track my application →
                  </Link>
                </>
              )}
              {!isSeller && !isPending && (
                <>
                  <p style={{ margin: 0, fontSize: 14, color: 'var(--text-muted)' }}>
                    You don't have a shop yet. Register your stall and get your free seller profile.
                  </p>
                  <Link to="/seller-register" style={{ display:'block', padding:'13px', background:'var(--accent)', color:'#fff', borderRadius:10, textDecoration:'none', fontWeight:700, fontSize:14, textAlign:'center' }}>
                    🚀 Register my shop →
                  </Link>
                </>
              )}
              <Link to="/" style={{ display:'block', padding:'11px', background:'none', color:'var(--text-muted)', border:'1.5px solid #e2e8f0', borderRadius:10, textDecoration:'none', fontWeight:600, fontSize:13, textAlign:'center' }}>
                ← Back to home
              </Link>
            </div>
          </div>
        </div>
      </div>
    )
  }

  // ── Not signed in — show sign-in / register form ──────────────
  function field(key) {
    return (e) => { setForm((f) => ({ ...f, [key]: e.target.value })); setError('') }
  }

  function switchMode(next) {
    setMode(next); setError('')
    setForm({ name: '', phone: '', password: '', confirm: '' })
  }

  function handleSubmit(e) {
    e.preventDefault()
    setError('')
    if (!form.phone.trim()) return setError('Please enter your phone number.')
    if (!form.password)     return setError('Please enter your password.')
    if (mode === 'register') {
      if (!form.name.trim())                   return setError('Please enter your full name.')
      if (form.password.length < 6)            return setError('Password must be at least 6 characters.')
      if (form.password !== form.confirm)      return setError('Passwords do not match.')
    }
    setLoading(true)
    setTimeout(() => {
      const result = mode === 'login'
        ? login(form.phone.trim(), form.password)
        : register(form.name.trim(), form.phone.trim(), form.password)
      if (result.error) { setError(result.error); setLoading(false) }
      else navigate('/my-shop')   // ← sellers always land on My Shop
    }, 450)
  }

  return (
    <div className="sp-shell">
      <header className="sp-header">
        <Link to="/" className="sp-header-logo"><BrandName /></Link>
        <div className="sp-header-divider" />
        <span className="sp-header-sub">Seller Portal</span>
        <Link to="/" className="sp-header-back">← Home</Link>
      </header>

      <div className="sp-body">

        {/* Left — pitch */}
        <div className="sp-pitch">
          <div className="sp-pitch-badge">🏪 For Market Sellers</div>
          <h1 className="sp-pitch-title">
            Your stall,<br />
            <span>online in minutes.</span>
          </h1>
          <p className="sp-pitch-sub">
            Sign in to your seller account to manage your shop, track your
            products, and reach customers all across Rwanda — completely free.
          </p>
          <div className="sp-benefits">
            {BENEFITS.map((b) => (
              <div className="sp-benefit" key={b.title}>
                <div className="sp-benefit-icon">{b.icon}</div>
                <div className="sp-benefit-text">
                  <strong>{b.title}</strong>
                  <span>{b.desc}</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Right — form card */}
        <div className="sp-card">
          <div className="sp-card-top">
            <div className="sp-card-top-icon">🏪</div>
            <div className="sp-card-top-title">
              {mode === 'login' ? 'Seller sign in' : 'Create seller account'}
            </div>
            <div className="sp-card-top-sub">
              {mode === 'login'
                ? 'Sign in to access your shop dashboard'
                : 'Create an account, then register your stall'}
            </div>
          </div>

          {/* Tabs */}
          <div className="sp-tabs">
            <button className={`sp-tab${mode === 'login'    ? ' active' : ''}`} type="button" onClick={() => switchMode('login')}>
              Sign in
            </button>
            <button className={`sp-tab${mode === 'register' ? ' active' : ''}`} type="button" onClick={() => switchMode('register')}>
              New seller
            </button>
          </div>

          {/* Form */}
          <form className="sp-form" onSubmit={handleSubmit}>
            {mode === 'register' && (
              <div className="sp-field">
                <label className="sp-label">Full name</label>
                <input className="sp-input" type="text" placeholder="e.g. Grace Uwimana"
                  value={form.name} onChange={field('name')} autoComplete="name" />
              </div>
            )}
            <div className="sp-field">
              <label className="sp-label">Phone number</label>
              <input className="sp-input" type="tel" placeholder="+250 7XX XXX XXX"
                value={form.phone} onChange={field('phone')} autoComplete="tel" />
            </div>
            <div className="sp-field">
              <label className="sp-label">Password</label>
              <input className={`sp-input${error ? ' error' : ''}`} type="password"
                placeholder={mode === 'register' ? 'At least 6 characters' : 'Your password'}
                value={form.password} onChange={field('password')}
                autoComplete={mode === 'login' ? 'current-password' : 'new-password'} />
            </div>
            {mode === 'register' && (
              <div className="sp-field">
                <label className="sp-label">Confirm password</label>
                <input className={`sp-input${error ? ' error' : ''}`} type="password"
                  placeholder="Repeat your password" value={form.confirm} onChange={field('confirm')}
                  autoComplete="new-password" />
              </div>
            )}
            {error && <div className="sp-error">⚠️ {error}</div>}
            <button className="sp-btn" type="submit" disabled={loading}>
              {loading
                ? 'Please wait…'
                : mode === 'login'
                ? '→ Sign in to my shop'
                : '→ Create account'}
            </button>
          </form>

          <p className="sp-switch">
            {mode === 'login' ? (
              <>New to Bantu Market?{' '}
                <button className="sp-switch-btn" type="button" onClick={() => switchMode('register')}>Create an account →</button>
              </>
            ) : (
              <>Already have an account?{' '}
                <button className="sp-switch-btn" type="button" onClick={() => switchMode('login')}>Sign in →</button>
              </>
            )}
          </p>

          {/* Register new shop prompt */}
          <div className="sp-new-seller">
            <span className="sp-new-seller-icon">📝</span>
            <div className="sp-new-seller-text">
              <div className="sp-new-seller-title">First time? Register your stall</div>
              <div className="sp-new-seller-sub">Apply to list your shop in your market</div>
            </div>
            <Link to="/seller-register" className="sp-new-seller-link">Register →</Link>
          </div>
        </div>
      </div>
    </div>
  )
}
