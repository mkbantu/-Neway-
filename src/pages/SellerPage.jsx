import { useState } from 'react'
import { Link, useParams, Navigate } from 'react-router-dom'
import { useApp } from '../context/AppContext'
import NavUser from '../components/NavUser'
import './SellerPage.css'

function waLink(whatsapp, message) {
  const num = String(whatsapp || '').replace(/\D/g, '')
  return message
    ? `https://wa.me/${num}?text=${encodeURIComponent(message)}`
    : `https://wa.me/${num}`
}

export default function SellerPage() {
  const { marketId, sellerId } = useParams()
  const { markets, sellers, products } = useApp()
  const [search, setSearch] = useState('')

  const market = markets.find((m) => m.id === marketId)
  const seller = sellers.find((s) => String(s.id) === String(sellerId) && s.marketId === marketId)
  const sellerProducts = products.filter((p) => String(p.sellerId) === String(sellerId))

  const catCounts = sellerProducts.reduce((acc, p) => {
    acc[p.category] = (acc[p.category] || 0) + 1; return acc
  }, {})

  const filtered = search
    ? sellerProducts.filter((p) =>
        p.name.toLowerCase().includes(search.toLowerCase()) ||
        p.category.toLowerCase().includes(search.toLowerCase())
      )
    : sellerProducts

  if (!market || !seller) {
    return (
      <div style={{ minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', flexDirection: 'column', gap: 16, fontFamily: 'Poppins, sans-serif' }}>
        <p style={{ fontSize: 18, color: '#555' }}>Seller not found.</p>
        <Link to={`/markets/${marketId}`} style={{ background: '#2e7d32', color: '#fff', padding: '10px 24px', borderRadius: 8, textDecoration: 'none', fontWeight: 600 }}>← Back to market</Link>
      </div>
    )
  }

  if (seller.status === 'suspended') {
    return (
      <div style={{ minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', flexDirection: 'column', gap: 16, fontFamily: 'Poppins, sans-serif' }}>
        <p style={{ fontSize: 18, color: '#555' }}>This seller is currently unavailable.</p>
        <Link to={`/markets/${marketId}`} style={{ background: '#2e7d32', color: '#fff', padding: '10px 24px', borderRadius: 8, textDecoration: 'none', fontWeight: 600 }}>← Back to market</Link>
      </div>
    )
  }

  return (
    <div className="stp-shell">

      {/* ── Fixed Header ── */}
      <header className="stp-header">
        <h1 className="stp-brand">{seller.shopName}</h1>
        <nav className="stp-nav">
          <a href="#products" className="stp-nav-link">Products</a>
          <a href="#about" className="stp-nav-link">About</a>
          <a href="#contact" className="stp-nav-link">Contact</a>
          <Link to={`/markets/${marketId}`} className="stp-nav-link">← {market.name}</Link>
        </nav>
        <div className="stp-header-right">
          <div className="stp-search-box">
            <input
              type="text"
              placeholder="Search products..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
            <button type="button">🔍</button>
          </div>
          <a href={waLink(seller.whatsapp)} target="_blank" rel="noopener noreferrer" className="stp-header-wa">
            💬 WhatsApp
          </a>
        </div>
      </header>

      {/* ── Hero ── */}
      <section
        id="home"
        className={`stp-hero${seller.shopPhoto ? ' stp-hero-photo' : ''}`}
        style={seller.shopPhoto ? { backgroundImage: `url(${seller.shopPhoto})` } : {}}
      >
        <div className="stp-hero-content">
          <div className="stp-hero-meta">
            📍 {market.name} &nbsp;·&nbsp; Floor {seller.floor} · Stall {seller.stall}
          </div>
          <h2>{seller.shopName}</h2>
          <p>Quality {seller.category.toLowerCase()} from {seller.ownerName}. Browse our full collection and reach us directly — no middlemen.</p>
          {seller.verified && (
            <div className="stp-hero-verified">✔ Verified Seller</div>
          )}
          <a href="#products" className="stp-hero-btn">Shop Now</a>
        </div>
      </section>

      {/* ── Products + Sidebar ── */}
      <div id="products" className="stp-body">
        <aside className="stp-aside">
          <h2>Categories</h2>
          <ul className="stp-cat-list">
            <li>
              <button
                className={`stp-cat-btn${!search ? ' active' : ''}`}
                onClick={() => setSearch('')}
              >
                All Products <span className="stp-cat-count">{sellerProducts.length}</span>
              </button>
            </li>
            {Object.entries(catCounts).map(([cat, count]) => (
              <li key={cat}>
                <button
                  className={`stp-cat-btn`}
                  onClick={() => setSearch(cat)}
                >
                  {cat} <span className="stp-cat-count">{count}</span>
                </button>
              </li>
            ))}
          </ul>
        </aside>

        <main className="stp-main">
          {search && (
            <p className="stp-results-note">
              {filtered.length} result{filtered.length !== 1 ? 's' : ''} for "<strong>{search}</strong>"
              <button onClick={() => setSearch('')} className="stp-clear-btn">✕ Clear</button>
            </p>
          )}

          {filtered.length === 0 ? (
            <div className="stp-empty">
              <p style={{ fontSize: 32 }}>🔍</p>
              <p>No products found.</p>
              <button onClick={() => setSearch('')} className="stp-hero-btn" style={{ marginTop: 14 }}>Show all</button>
            </div>
          ) : (
            <div className="stp-product-grid">
              {filtered.map((product) => (
                <ProductCard key={product.id} product={product} seller={seller} />
              ))}
            </div>
          )}
        </main>
      </div>

      {/* ── About ── */}
      <section id="about" className="stp-info-section">
        <h2>About {seller.shopName}</h2>
        <div className="stp-about-grid">
          <div className="stp-about-text">
            <p>Welcome to <strong>{seller.shopName}</strong> — your trusted source for {seller.category.toLowerCase()} in {market.name}, {market.location}.</p>
            <p>Owned and run by <strong>{seller.ownerName}</strong>, we stock {sellerProducts.length} product{sellerProducts.length !== 1 ? 's' : ''} and are easy to find inside the market.</p>
            <ul className="stp-about-list">
              {seller.verified && <li>✅ Verified and approved by {market.managedBy || 'market admin'}</li>}
              <li>📦 {sellerProducts.length} products available right now</li>
              <li>📍 Floor {seller.floor}, Stall {seller.stall} — {market.name}</li>
              <li>📞 Call or WhatsApp us for instant response</li>
            </ul>
          </div>
        </div>
      </section>

      {/* ── Contact ── */}
      <section id="contact" className="stp-info-section">
        <h2>Contact Us</h2>
        <div className="stp-contact-grid">
          <div className="stp-contact-info">
            <p>📍 <strong>Location:</strong> {market.name}, Floor {seller.floor}, Stall {seller.stall}</p>
            <p>📞 <strong>Phone / WhatsApp:</strong> <a href={`tel:${seller.phone.replace(/\s/g, '')}`}>{seller.phone}</a></p>
            <p>🏷️ <strong>Category:</strong> {seller.category}</p>
            {market.managedBy && <p>🏛️ <strong>Market manager:</strong> {market.managedBy}</p>}
          </div>
          <div className="stp-contact-actions">
            <a href={`tel:${seller.phone.replace(/\s/g, '')}`} className="stp-btn-call">
              📞 Call {seller.phone}
            </a>
            <a
              href={waLink(seller.whatsapp, `Hi ${seller.shopName}! I found you on Bantu Market and I'm interested in your products.`)}
              target="_blank" rel="noopener noreferrer"
              className="stp-btn-wa"
            >
              💬 Chat on WhatsApp
            </a>
            <Link to={`/markets/${marketId}`} className="stp-btn-back">
              ← Back to {market.name}
            </Link>
          </div>
        </div>
      </section>

      {/* ── Footer ── */}
      <footer className="stp-footer">
        <p>© 2025 {seller.shopName} · <Link to={`/markets/${marketId}`}>{market.name}</Link> · <Link to="/">Bantu Market</Link></p>
      </footer>

      {/* ── Floating WhatsApp ── */}
      <a href={waLink(seller.whatsapp)} target="_blank" rel="noopener noreferrer" className="stp-wa-float" title="Chat on WhatsApp">
        💬
      </a>
    </div>
  )
}

function ProductCard({ product, seller }) {
  const msg = `Hi! I'm interested in "${product.name}" (${product.price.toLocaleString()} RWF) from ${seller.shopName}. Is it available?`
  return (
    <div className="stp-product-card">
      <div className="stp-product-img-wrap">
        {product.photo
          ? <img src={product.photo} alt={product.name} className="stp-product-img" />
          : <span className="stp-product-emoji">{product.emoji}</span>
        }
        <span className="stp-zoom-hint">🔍</span>
      </div>
      <div className="stp-product-info">
        <div className="stp-product-cat-badge">{product.category}</div>
        <h3 className="stp-product-name">{product.name}</h3>
        <p className="stp-product-price">{product.price.toLocaleString()} <span>RWF</span></p>
        <a
          href={`https://wa.me/${String(seller.whatsapp).replace(/\D/g, '')}?text=${encodeURIComponent(msg)}`}
          target="_blank" rel="noopener noreferrer"
          className="stp-add-to-cart-btn"
        >
          💬 Order via WhatsApp
        </a>
      </div>
    </div>
  )
}
