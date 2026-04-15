import { Link } from 'react-router-dom'
import { BrandName, usePlatform } from '../context/PlatformContext'
import '../App.css'

export default function Home() {
  const { settings } = usePlatform()
  return (
    <div>
      {/* ── Navbar ── */}
      <header className="navbar">
        <div className="container">
          <Link to="/" className="nav-logo"><BrandName /></Link>
          <nav className="nav-links">
            <a href="#markets">Markets</a>
            <a href="#sellers">For Sellers</a>
            <a href="#how-it-works">How it works</a>
          </nav>
          <div className="nav-actions">
            <a href="#" className="nav-signin">Sign in</a>
            <a href="#" className="btn btn-primary">Get started</a>
          </div>
        </div>
      </header>

      {/* ── Hero ── */}
      <section className="hero">
        <div className="container">
          <div className="hero-inner">
            <div className="hero-badge">
              <span>📍</span>
              Pilot at Rubavu Modern Market, Gisenyi
            </div>
            <h1>Rwanda&apos;s Digital <span>Market Platform</span></h1>
            <p className="hero-sub">
              Every seller in every modern market gets a trusted online storefront.
              Browse products, contact sellers, and shop with confidence — all in one place.
            </p>
            <div className="hero-ctas">
              <a href="#markets" className="btn btn-primary">🔍 Browse Markets</a>
              <a href="#sellers" className="btn btn-outline">🏪 List Your Shop →</a>
            </div>
            <div className="hero-stats">
              <div>
                <div className="hero-stat-value">1,500+</div>
                <div className="hero-stat-label">Market stalls</div>
              </div>
              <div>
                <div className="hero-stat-value">1</div>
                <div className="hero-stat-label">Market live</div>
              </div>
              <div>
                <div className="hero-stat-value">Free</div>
                <div className="hero-stat-label">To get started</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── Trust bar ── */}
      <section className="trust-bar">
        <div className="container">
          {[
            ['✔', 'Verified sellers only'],
            ['📞', 'Direct seller contact'],
            ['📌', 'Physical stall location'],
            ['📈', 'Real-time listings'],
          ].map(([icon, label]) => (
            <div className="trust-item" key={label}>
              <span className="trust-icon">{icon}</span>
              {label}
            </div>
          ))}
        </div>
      </section>

      {/* ── Markets ── */}
      <section id="markets" className="section">
        <div className="container">
          <div className="section-header">
            <h2>Browse Markets</h2>
            <p>Explore verified sellers in Rwanda&apos;s modern markets.</p>
          </div>
          <div className="markets-grid">
            <div className="market-card">
              <div className="market-thumb live">
                <div>
                  <span className="market-badge live-badge">Live</span>
                  <div className="market-thumb-name">Rubavu Modern Market</div>
                </div>
              </div>
              <div className="market-body">
                <div className="market-location">📍 Gisenyi, Western Province</div>
                <div className="market-meta">
                  <span>🏪 1,500 stalls</span>
                  <span>🏢 4 floors</span>
                </div>
                <Link to="/markets/rubavu" className="btn btn-dark" style={{ width: '100%', borderRadius: 12 }}>
                  Browse sellers
                </Link>
              </div>
            </div>
            {[
              { name: 'Nyabugogo Market', loc: 'Kigali, Kigali City' },
              { name: 'Kimironko Market', loc: 'Kigali, Kigali City' },
            ].map((m) => (
              <div className="market-card dashed" key={m.name}>
                <div className="market-thumb soon">
                  <div>
                    <span className="market-badge soon-badge">Coming soon</span>
                    <div className="market-thumb-name">{m.name}</div>
                  </div>
                </div>
                <div className="market-body">
                  <div className="market-location">📍 {m.loc}</div>
                  <div className="market-meta">
                    <span style={{ color: '#d1d5db' }}>Not yet available</span>
                  </div>
                  <button className="btn btn-ghost" style={{ width: '100%', borderRadius: 12 }} disabled>
                    Not yet available
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── How it works ── */}
      <section id="how-it-works" className="section section-alt">
        <div className="container">
          <div className="section-header center">
            <h2>How it works</h2>
            <p>Simple for both buyers and sellers.</p>
          </div>
          <div className="steps-grid">
            {[
              { num: '01', icon: '🔍', title: 'Find a market', desc: "Browse Rwanda's modern markets and find exactly what you're looking for." },
              { num: '02', icon: '🏪', title: 'Discover sellers', desc: 'Every stall has a verified digital profile with products and their exact location.' },
              { num: '03', icon: '📞', title: 'Contact directly', desc: 'Reach sellers via phone or WhatsApp — no middleman, no hidden fees.' },
            ].map((s) => (
              <div className="step" key={s.num}>
                <div className="step-icon">{s.icon}</div>
                <div>
                  <div className="step-num">Step {s.num}</div>
                  <h3>{s.title}</h3>
                  <p>{s.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── For Sellers ── */}
      <section id="sellers" className="section">
        <div className="container">
          <div className="sellers-card">
            <div className="sellers-card-inner">
              <div className="sellers-label">
                <span className="sellers-label-dot"></span>
                For Sellers
              </div>
              <h2>Stop relying on WhatsApp status.<br />Get a real online presence.</h2>
              <p>
                Register your stall on Bantu Market and reach customers across Rwanda and beyond —
                no technical knowledge required. Your market admin will verify and approve you.
              </p>
              <div className="benefits-grid">
                {['Free seller profile', 'Product listings with photos', 'Direct customer contact', 'Visible stall location'].map((b) => (
                  <div className="benefit-item" key={b}>
                    <span className="benefit-check">✔</span>{b}
                  </div>
                ))}
              </div>
              <a href="#" className="btn btn-primary">Register your shop →</a>
            </div>
          </div>
        </div>
      </section>

      {/* ── Footer ── */}
      <footer className="footer">
        <div className="container">
          <div className="footer-top">
            <div className="footer-brand">
              <div className="footer-logo"><BrandName /></div>
              <p>{settings.tagline}. Connecting sellers with customers across the country.</p>
            </div>
            <div className="footer-links">
              <a href="#markets">Markets</a>
              <a href="#sellers">Sell with us</a>
              <a href="#">Sign in</a>
              <a href="#how-it-works">How it works</a>
            </div>
          </div>
          <div className="footer-bottom">
            <span>© 2025 Bantu Market. Pilot partner: RICO Ltd, Rubavu.</span>
            <span>Built for Rwanda&apos;s Vision 2050</span>
          </div>
        </div>
      </footer>
    </div>
  )
}
