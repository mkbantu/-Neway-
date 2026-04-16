import { useState, useMemo } from 'react'
import { Link, useParams } from 'react-router-dom'
import { categories } from '../data/markets'
import { useApp } from '../context/AppContext'
import { BrandName } from '../context/PlatformContext'
import NavUser from '../components/NavUser'
import '../App.css'
import './MarketFeed.css'

export default function MarketFeed() {
  const { marketId } = useParams()
  const { markets: allMarkets, sellers, products } = useApp()
  const market = allMarkets.find((m) => m.id === marketId)

  const [search, setSearch] = useState('')
  const [activeCategory, setActiveCategory] = useState('All')
  const [activeFloor, setActiveFloor] = useState('All')

  // Only show approved sellers and their products
  // — use String() keys so numeric IDs (seed data: 1-12) and
  //   Date.now() IDs (newly approved sellers) both look up correctly
  const marketSellers = sellers.filter((s) => s.marketId === marketId && s.status === 'approved')
  const sellerMap = Object.fromEntries(marketSellers.map((s) => [String(s.id), s]))
  const marketProducts = products.filter(
    (p) => p.marketId === marketId && sellerMap[String(p.sellerId)]
  )

  const filtered = useMemo(() => {
    return marketProducts.filter((p) => {
      const seller = sellerMap[String(p.sellerId)]
      const matchCategory = activeCategory === 'All' || p.category === activeCategory
      const matchFloor = activeFloor === 'All' || seller?.floor === Number(activeFloor)
      const q = search.toLowerCase()
      const matchSearch =
        !q ||
        p.name.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q) ||
        (p.tags || []).some((t) => t.toLowerCase().includes(q)) ||
        seller?.shopName.toLowerCase().includes(q)
      return matchCategory && matchFloor && matchSearch
    })
  }, [marketProducts, activeCategory, activeFloor, search, sellerMap])

  if (!market) {
    return (
      <div className="feed-not-found">
        <p>Market not found.</p>
        <Link to="/" className="btn btn-primary">Go home</Link>
      </div>
    )
  }

  const floors = ['All', ...Array.from({ length: market.floors }, (_, i) => String(i + 1))]
  const usedCategories = ['All', ...categories.filter(
    (c) => c !== 'All' && marketProducts.some((p) => p.category === c)
  )]

  return (
    <div className="feed-page">
      {/* ── Navbar ── */}
      <header className="navbar">
        <div className="container">
          <Link to="/" className="nav-logo"><BrandName /></Link>
          <nav className="nav-links">
            <Link to="/#markets">Markets</Link>
            <Link to="/#sellers">For Sellers</Link>
          </nav>
          <NavUser />
        </div>
      </header>

      {/* ── Market Header ── */}
      <div className="feed-header">
        <div className="container">
          <Link to="/" className="feed-back">← All markets</Link>
          <div className="feed-header-main">
            <div>
              <div className="feed-header-badge">Live</div>
              <h1 className="feed-title">{market.name}</h1>
              <p className="feed-subtitle">
                📍 {market.location}&nbsp;·&nbsp;
                🏢 {market.floors} floors&nbsp;·&nbsp;
                🏪 {market.totalStalls.toLocaleString()} stalls&nbsp;·&nbsp;
                Managed by {market.managedBy}
              </p>
            </div>
            <div className="feed-header-stats">
              <div className="feed-stat">
                <span className="feed-stat-val">{marketProducts.length}</span>
                <span className="feed-stat-lab">Products listed</span>
              </div>
              <div className="feed-stat">
                <span className="feed-stat-val">{marketSellers.length}</span>
                <span className="feed-stat-lab">Sellers online</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* ── Search & Floor filter ── */}
      <div className="feed-filters-bar">
        <div className="container">
          <div className="feed-search-wrap">
            <span className="feed-search-icon">🔍</span>
            <input
              type="text"
              placeholder="Search products, sellers…"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="feed-search"
            />
            {search && (
              <button className="feed-search-clear" onClick={() => setSearch('')}>✕</button>
            )}
          </div>
          <div className="feed-floor-tabs">
            {floors.map((f) => (
              <button
                key={f}
                className={`feed-floor-tab ${activeFloor === f ? 'active' : ''}`}
                onClick={() => setActiveFloor(f)}
              >
                {f === 'All' ? 'All floors' : `Floor ${f}`}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* ── Category chips ── */}
      <div className="feed-category-bar">
        <div className="container">
          <div className="feed-category-scroll">
            {usedCategories.map((cat) => (
              <button
                key={cat}
                className={`feed-cat-chip ${activeCategory === cat ? 'active' : ''}`}
                onClick={() => setActiveCategory(cat)}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* ── Products feed ── */}
      <div className="feed-body">
        <div className="container">
          <p className="feed-count">
            {filtered.length === 0
              ? 'No products found'
              : `${filtered.length} product${filtered.length !== 1 ? 's' : ''} found`}
            {(search || activeCategory !== 'All' || activeFloor !== 'All') && (
              <button
                className="feed-clear-filters"
                onClick={() => { setSearch(''); setActiveCategory('All'); setActiveFloor('All') }}
              >
                Clear filters
              </button>
            )}
          </p>

          {filtered.length === 0 ? (
            <div className="feed-empty">
              <p>🔍</p>
              <p>No products match your search.</p>
              <button
                className="btn btn-primary"
                style={{ marginTop: 16 }}
                onClick={() => { setSearch(''); setActiveCategory('All'); setActiveFloor('All') }}
              >
                Clear filters
              </button>
            </div>
          ) : (
            <div className="product-grid">
              {filtered.map((product) => (
                <ProductCard
                  key={product.id}
                  product={product}
                  seller={sellerMap[String(product.sellerId)]}
                />
              ))}
            </div>
          )}
        </div>
      </div>

      {/* ── Footer ── */}
      <footer className="footer" style={{ marginTop: 'auto' }}>
        <div className="container">
          <div className="footer-bottom" style={{ paddingTop: 0, borderTop: 'none' }}>
            <span>© 2025 Bantu Market · {market.name}</span>
            <Link to="/" style={{ color: 'rgba(255,255,255,.45)' }}>← Back to all markets</Link>
          </div>
        </div>
      </footer>
    </div>
  )
}

function ProductCard({ product, seller }) {
  const { marketId } = useParams()
  if (!seller) return null

  // whatsapp fallback: derive from phone if field missing
  const waNumber = seller.whatsapp
    || (seller.phone || '').replace(/[\s+]/g, '')

  return (
    <div className="product-card">
      {/* Product image area — real photo if uploaded, emoji otherwise */}
      <div className="product-thumb">
        {product.photo
          ? <img src={product.photo} alt={product.name} className="product-thumb-img" />
          : <span className="product-emoji">{product.emoji || '🛍️'}</span>
        }
      </div>

      {/* Content */}
      <div className="product-body">
        <div className="product-cat-badge">{product.category}</div>
        <h3 className="product-name">{product.name}</h3>
        <p className="product-price">
          {product.price.toLocaleString()} <span className="product-currency">RWF</span>
        </p>

        {/* Seller info — clickable */}
        <Link
          to={`/markets/${marketId}/sellers/${seller.id}`}
          className="product-seller product-seller-link"
        >
          <div className="product-seller-avatar">{seller.shopName.charAt(0)}</div>
          <div>
            <p className="product-seller-name">{seller.shopName}</p>
            <p className="product-seller-loc">Floor {seller.floor} · Stall {seller.stall} · View shop →</p>
          </div>
        </Link>

        {/* Actions */}
        <div className="product-actions">
          <a href={`tel:${(seller.phone || '').replace(/\s/g, '')}`} className="seller-btn call">
            📞 Call
          </a>
          <a
            href={`https://wa.me/${waNumber}`}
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
