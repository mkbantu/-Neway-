import { Link, useParams } from 'react-router-dom'
import { markets, sellers, products } from '../data/markets'
import { BrandName } from '../context/PlatformContext'
import '../App.css'
import './SellerPage.css'

const categoryEmoji = {
  'Clothes & Fashion':  '👗',
  'Electronics':        '💻',
  'Food & Groceries':   '🥦',
  'Home & Kitchen':     '🏠',
  'Beauty & Health':    '💄',
  'Shoes & Bags':       '👟',
  'Fabrics & Tailoring':'🧵',
  'Phone Accessories':  '📱',
  'Other':              '🛍️',
}

export default function SellerPage() {
  const { marketId, sellerId } = useParams()
  const market  = markets[marketId]
  const seller  = sellers.find((s) => s.id === Number(sellerId) && s.marketId === marketId)
  const sellerProducts = products.filter((p) => p.sellerId === Number(sellerId))

  if (!market || !seller) {
    return (
      <div className="feed-not-found">
        <p>Seller not found.</p>
        <Link to={`/markets/${marketId}`} className="btn btn-primary">Back to market</Link>
      </div>
    )
  }

  return (
    <div className="seller-page">
      {/* ── Navbar ── */}
      <header className="navbar">
        <div className="container">
          <Link to="/" className="nav-logo"><BrandName /></Link>
          <nav className="nav-links">
            <Link to={`/markets/${marketId}`}>{market.name}</Link>
          </nav>
          <div className="nav-actions">
            <a href="#" className="nav-signin">Sign in</a>
            <a href="#" className="btn btn-primary">Get started</a>
          </div>
        </div>
      </header>

      {/* ── Seller hero ── */}
      <div className="sp-hero">
        <div className="container">
          <Link to={`/markets/${marketId}`} className="feed-back">
            ← Back to {market.name}
          </Link>

          <div className="sp-hero-inner">
            {/* Avatar */}
            <div className="sp-avatar">
              {seller.shopName.charAt(0)}
            </div>

            {/* Info */}
            <div className="sp-info">
              <div className="sp-badges">
                {seller.verified && (
                  <span className="sp-badge verified">✔ Verified seller</span>
                )}
                <span className="sp-badge category">
                  {categoryEmoji[seller.category] || '🛍️'} {seller.category}
                </span>
              </div>

              <h1 className="sp-shop-name">{seller.shopName}</h1>
              <p className="sp-owner">Owned by {seller.ownerName}</p>

              <div className="sp-location">
                <span>📍 {market.name}</span>
                <span>·</span>
                <span>🏢 Floor {seller.floor}</span>
                <span>·</span>
                <span>🏪 Stall {seller.stall}</span>
              </div>
            </div>

            {/* Contact card */}
            <div className="sp-contact-card">
              <p className="sp-contact-label">Contact seller</p>
              <a
                href={`tel:${seller.phone.replace(/\s/g, '')}`}
                className="sp-contact-btn call"
              >
                📞 {seller.phone}
              </a>
              <a
                href={`https://wa.me/${seller.whatsapp}`}
                target="_blank"
                rel="noopener noreferrer"
                className="sp-contact-btn whatsapp"
              >
                💬 Chat on WhatsApp
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* ── Stats bar ── */}
      <div className="sp-stats-bar">
        <div className="container">
          <div className="sp-stat">
            <span className="sp-stat-val">{sellerProducts.length}</span>
            <span className="sp-stat-lab">Products listed</span>
          </div>
          <div className="sp-stat-divider" />
          <div className="sp-stat">
            <span className="sp-stat-val">Floor {seller.floor}</span>
            <span className="sp-stat-lab">Location</span>
          </div>
          <div className="sp-stat-divider" />
          <div className="sp-stat">
            <span className="sp-stat-val">Stall {seller.stall}</span>
            <span className="sp-stat-lab">Stall number</span>
          </div>
          <div className="sp-stat-divider" />
          <div className="sp-stat">
            <span className="sp-stat-val">✔</span>
            <span className="sp-stat-lab">Verified by {market.managedBy}</span>
          </div>
        </div>
      </div>

      {/* ── Products ── */}
      <div className="sp-body">
        <div className="container">
          <h2 className="sp-section-title">
            All products <span>({sellerProducts.length})</span>
          </h2>

          {sellerProducts.length === 0 ? (
            <div className="feed-empty">
              <p>📦</p>
              <p>No products listed yet.</p>
            </div>
          ) : (
            <div className="product-grid">
              {sellerProducts.map((product) => (
                <SellerProductCard key={product.id} product={product} seller={seller} />
              ))}
            </div>
          )}
        </div>
      </div>

      {/* ── Footer ── */}
      <footer className="footer" style={{ marginTop: 'auto' }}>
        <div className="container">
          <div className="footer-bottom" style={{ paddingTop: 0, borderTop: 'none' }}>
            <span>{seller.shopName} · {market.name}</span>
            <Link to={`/markets/${marketId}`} style={{ color: 'rgba(255,255,255,.45)' }}>
              ← Back to market
            </Link>
          </div>
        </div>
      </footer>
    </div>
  )
}

function SellerProductCard({ product, seller }) {
  return (
    <div className="product-card">
      <div className="product-thumb">
        <span className="product-emoji">{product.emoji}</span>
      </div>
      <div className="product-body">
        <div className="product-cat-badge">{product.category}</div>
        <h3 className="product-name">{product.name}</h3>
        <p className="product-price">
          {product.price.toLocaleString()} <span className="product-currency">RWF</span>
        </p>
        <div className="product-actions" style={{ marginTop: 'auto', paddingTop: 8 }}>
          <a href={`tel:${seller.phone.replace(/\s/g, '')}`} className="seller-btn call">
            📞 Call
          </a>
          <a
            href={`https://wa.me/${seller.whatsapp}`}
            target="_blank"
            rel="noopener noreferrer"
            className="seller-btn whatsapp"
          >
            💬 WhatsApp
          </a>
        </div>
      </div>
    </div>
  )
}
