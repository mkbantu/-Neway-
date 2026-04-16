import { useState } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import { useApp } from '../../context/AppContext'
import { BrandName } from '../../context/PlatformContext'
import './MarketAdminLogin.css'

// ── Session helpers ────────────────────────────────────────────
const SESSION_KEY = 'ma_session'
const SESSION_HOURS = 8

export function setMarketSession(marketId) {
  const expires = Date.now() + SESSION_HOURS * 60 * 60 * 1000
  sessionStorage.setItem(SESSION_KEY, JSON.stringify({ marketId, expires }))
}

export function getMarketSession(marketId) {
  try {
    const raw = sessionStorage.getItem(SESSION_KEY)
    if (!raw) return false
    const { marketId: id, expires } = JSON.parse(raw)
    if (id !== marketId) return false
    if (Date.now() > expires) { sessionStorage.removeItem(SESSION_KEY); return false }
    return true
  } catch { return false }
}

export function clearMarketSession() {
  sessionStorage.removeItem(SESSION_KEY)
}

// ── Component ──────────────────────────────────────────────────
export default function MarketAdminLogin() {
  const { markets, marketPasswords } = useApp()
  const navigate = useNavigate()

  const [selected, setSelected]   = useState(null)
  const [password, setPassword]   = useState('')
  const [error,    setError]      = useState('')
  const [loading,  setLoading]    = useState(false)

  function selectMarket(m) {
    setSelected(m)
    setPassword('')
    setError('')
  }

  function handleLogin(e) {
    e.preventDefault()
    if (!selected || !password) return
    setLoading(true)
    setError('')

    // Small delay for better UX feel
    setTimeout(() => {
      const correct = (marketPasswords && marketPasswords[selected.id]) || 'admin123'
      if (password === correct) {
        setMarketSession(selected.id)
        navigate(`/market-admin/${selected.id}`)
      } else {
        setError('Incorrect password. Please try again.')
        setLoading(false)
      }
    }, 500)
  }

  return (
    <div className="mal-shell">

      {/* Header */}
      <header className="mal-header">
        <Link to="/"><BrandName /></Link>
        <div className="mal-header-divider" />
        <span className="mal-header-sub">Market Admin Portal</span>
      </header>

      {/* Body */}
      <div className="mal-body">
        <div className="mal-card">
          <h2 className="mal-title">Select your market</h2>
          <p className="mal-desc">Choose the market you manage, then enter your admin password to sign in.</p>

          {/* Market grid */}
          <div className="mal-markets-grid">
            {markets.map((m) => (
              <button
                key={m.id}
                className={`mal-market-card${selected?.id === m.id ? ' selected' : ''}`}
                onClick={() => selectMarket(m)}
                type="button"
              >
                <div className="mal-market-icon">🏪</div>
                <div className="mal-market-name">{m.name}</div>
                <div className="mal-market-loc">📍 {m.location}</div>
                <div className={`mal-market-badge ${m.status === 'live' ? 'live' : 'soon'}`}>
                  {m.status === 'live' ? '● Live' : '⏳ Soon'}
                </div>
              </button>
            ))}
          </div>

          {/* Password form — slides in when a market is selected */}
          {selected && (
            <form className="mal-form" onSubmit={handleLogin}>
              <div className="mal-form-divider">
                <span>Sign in to <strong>{selected.name}</strong></span>
              </div>

              <div className="mal-field">
                <label className="mal-label">Admin password</label>
                <input
                  className={`mal-input${error ? ' error' : ''}`}
                  type="password"
                  placeholder="Enter your admin password"
                  value={password}
                  onChange={(e) => { setPassword(e.target.value); setError('') }}
                  autoFocus
                />
                {error && <div className="mal-error-msg">🔒 {error}</div>}
              </div>

              <button
                className="mal-btn"
                type="submit"
                disabled={!password || loading}
              >
                {loading ? 'Signing in…' : `Sign in → ${selected.name}`}
              </button>

              <div className="mal-hint">
                Default password: <code>admin123</code>
              </div>
            </form>
          )}
        </div>

        {/* Footer links */}
        <div className="mal-footer">
          <Link to="/admin">← Super Admin</Link>
          <span className="mal-footer-sep">·</span>
          <Link to="/">Public site</Link>
        </div>
      </div>
    </div>
  )
}
