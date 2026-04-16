import { useState } from 'react'
import { Link, useNavigate, useSearchParams } from 'react-router-dom'
import { BrandName } from '../context/PlatformContext'
import { useCustomer } from '../context/CustomerContext'
import './SignIn.css'

export default function SignIn() {
  const { login, register } = useCustomer()
  const navigate = useNavigate()
  const [params] = useSearchParams()
  const returnTo = params.get('from') || '/'

  const [mode, setMode] = useState('login') // 'login' | 'register'
  const [form, setForm] = useState({ name: '', phone: '', password: '', confirm: '' })
  const [error, setError]   = useState('')
  const [loading, setLoading] = useState(false)

  function field(key) {
    return (e) => { setForm((f) => ({ ...f, [key]: e.target.value })); setError('') }
  }

  function switchMode(next) {
    setMode(next)
    setError('')
    setForm({ name: '', phone: '', password: '', confirm: '' })
  }

  function handleSubmit(e) {
    e.preventDefault()
    setError('')

    // Validation
    if (!form.phone.trim()) return setError('Please enter your phone number.')
    if (!form.password) return setError('Please enter your password.')

    if (mode === 'register') {
      if (!form.name.trim()) return setError('Please enter your full name.')
      if (form.password.length < 6) return setError('Password must be at least 6 characters.')
      if (form.password !== form.confirm) return setError('Passwords do not match.')
    }

    setLoading(true)
    setTimeout(() => {
      const result =
        mode === 'login'
          ? login(form.phone.trim(), form.password)
          : register(form.name.trim(), form.phone.trim(), form.password)

      if (result.error) {
        setError(result.error)
        setLoading(false)
      } else {
        navigate(returnTo, { replace: true })
      }
    }, 450)
  }

  const titles = {
    login:    { title: 'Welcome back',     sub: 'Sign in to your Bantu Market account' },
    register: { title: 'Create account',   sub: 'Join thousands of shoppers on Bantu Market' },
  }

  return (
    <div className="si-shell">

      {/* Header */}
      <header className="si-header">
        <Link to="/"><BrandName /></Link>
        <Link to="/" className="si-header-back">← Back to home</Link>
      </header>

      {/* Body */}
      <div className="si-body">
        <div className="si-card">

          {/* Card top strip */}
          <div className="si-card-top">
            <p className="si-card-top-title">{titles[mode].title}</p>
            <p className="si-card-top-sub">{titles[mode].sub}</p>
          </div>

          {/* Tabs */}
          <div className="si-tabs">
            <button className={`si-tab${mode === 'login' ? ' active' : ''}`} type="button" onClick={() => switchMode('login')}>
              Sign in
            </button>
            <button className={`si-tab${mode === 'register' ? ' active' : ''}`} type="button" onClick={() => switchMode('register')}>
              Create account
            </button>
          </div>

          {/* Form */}
          <form className="si-form" onSubmit={handleSubmit}>
            {mode === 'register' && (
              <div className="si-field">
                <label className="si-label">Full name</label>
                <input
                  className="si-input"
                  type="text"
                  placeholder="e.g. Grace Uwimana"
                  value={form.name}
                  onChange={field('name')}
                  autoComplete="name"
                />
              </div>
            )}

            <div className="si-field">
              <label className="si-label">Phone number</label>
              <input
                className="si-input"
                type="tel"
                placeholder="+250 7XX XXX XXX"
                value={form.phone}
                onChange={field('phone')}
                autoComplete="tel"
              />
            </div>

            <div className="si-field">
              <label className="si-label">Password</label>
              <input
                className={`si-input${error ? ' error' : ''}`}
                type="password"
                placeholder={mode === 'register' ? 'At least 6 characters' : 'Your password'}
                value={form.password}
                onChange={field('password')}
                autoComplete={mode === 'login' ? 'current-password' : 'new-password'}
              />
            </div>

            {mode === 'register' && (
              <div className="si-field">
                <label className="si-label">Confirm password</label>
                <input
                  className={`si-input${error ? ' error' : ''}`}
                  type="password"
                  placeholder="Repeat your password"
                  value={form.confirm}
                  onChange={field('confirm')}
                  autoComplete="new-password"
                />
              </div>
            )}

            {error && <div className="si-error">⚠️ {error}</div>}

            <button className="si-btn" type="submit" disabled={loading}>
              {loading
                ? 'Please wait…'
                : mode === 'login'
                ? '→ Sign in'
                : '→ Create my account'}
            </button>
          </form>

          {/* Switch mode */}
          <p className="si-switch">
            {mode === 'login' ? (
              <>Don&apos;t have an account?{' '}
                <button className="si-switch-btn" type="button" onClick={() => switchMode('register')}>
                  Create one →
                </button>
              </>
            ) : (
              <>Already have an account?{' '}
                <button className="si-switch-btn" type="button" onClick={() => switchMode('login')}>
                  Sign in →
                </button>
              </>
            )}
          </p>
        </div>

        {/* Seller CTA */}
        <div className="si-seller-cta">
          <div className="si-seller-cta-inner">
            <span className="si-seller-cta-icon">🏪</span>
            <div>
              <div className="si-seller-cta-title">Are you a market seller?</div>
              <div className="si-seller-cta-sub">Sign in to your seller dashboard or register your stall</div>
            </div>
            <Link to="/seller-portal" className="si-seller-cta-btn">
              Seller portal →
            </Link>
          </div>
        </div>

        {/* Footer */}
        <div className="si-footer">
          <Link to="/">← Continue browsing without an account</Link>
        </div>
      </div>
    </div>
  )
}
