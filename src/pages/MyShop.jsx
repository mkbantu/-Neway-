import { Link, Navigate } from 'react-router-dom'
import { BrandName } from '../context/PlatformContext'
import { useCustomer } from '../context/CustomerContext'
import { useApp } from '../context/AppContext'
import './MyShop.css'

export default function MyShop() {
  const { customer } = useCustomer()
  const { sellers, products, approvals, markets } = useApp()

  if (!customer) return <Navigate to="/signin?from=/my-shop" replace />

  const phone = customer.phone.replace(/[\s+]/g, '')

  // Check approval status
  const sellerProfile = sellers.find((s) => s.phone.replace(/[\s+]/g, '') === phone && s.status === 'approved')
  const suspended     = sellers.find((s) => s.phone.replace(/[\s+]/g, '') === phone && s.status === 'suspended')
  const pendingApp    = approvals.find((a) => a.phone.replace(/[\s+]/g, '') === phone)

  const myProducts = sellerProfile
    ? products.filter((p) => p.sellerId === sellerProfile.id)
    : []

  const myMarket = sellerProfile
    ? markets.find((m) => m.id === sellerProfile.marketId)
    : pendingApp
    ? markets.find((m) => m.id === pendingApp.marketId)
    : null

  return (
    <div className="ms-shell">
      {/* Header */}
      <header className="ms-header">
        <Link to="/"><BrandName /></Link>
        <div className="ms-header-divider" />
        <span className="ms-header-sub">My Shop</span>
        <Link to="/" className="ms-header-back">← Home</Link>
      </header>

      <div className="ms-body">

        {/* ── APPROVED ─────────────────────────────── */}
        {sellerProfile && (
          <>
            {/* Status banner */}
            <div className="ms-status-banner approved">
              <div className="ms-status-icon">✅</div>
              <div>
                <div className="ms-status-title">Your shop is live!</div>
                <div className="ms-status-sub">Customers can discover your shop on Bantu Market right now.</div>
              </div>
              <Link
                to={`/markets/${sellerProfile.marketId}/sellers/${sellerProfile.id}`}
                className="ms-status-action"
              >
                View public page →
              </Link>
            </div>

            {/* Shop info card */}
            <div className="ms-grid">
              <div className="ms-card">
                <div className="ms-card-header">
                  <div className="ms-shop-avatar">{sellerProfile.shopName.charAt(0)}</div>
                  <div>
                    <div className="ms-shop-name">{sellerProfile.shopName}</div>
                    <div className="ms-shop-owner">👤 {sellerProfile.ownerName}</div>
                  </div>
                  {sellerProfile.verified && (
                    <span className="ms-verified-badge">✔ Verified</span>
                  )}
                </div>

                <div className="ms-info-grid">
                  {[
                    ['🏪 Market',   myMarket?.name || sellerProfile.marketId],
                    ['📍 Location', myMarket?.location || '—'],
                    ['🏢 Floor',    sellerProfile.floor ? `Floor ${sellerProfile.floor}` : '—'],
                    ['🔢 Stall',    sellerProfile.stall || '—'],
                    ['📦 Category', sellerProfile.category],
                    ['📞 Phone',    sellerProfile.phone],
                  ].map(([label, value]) => (
                    <div className="ms-info-row" key={label}>
                      <span className="ms-info-label">{label}</span>
                      <span className="ms-info-value">{value}</span>
                    </div>
                  ))}
                </div>

                <div className="ms-card-actions">
                  <Link
                    to={`/markets/${sellerProfile.marketId}/sellers/${sellerProfile.id}`}
                    className="ms-btn-primary"
                  >
                    🛍️ View my public profile
                  </Link>
                  <Link
                    to={`/markets/${sellerProfile.marketId}`}
                    className="ms-btn-ghost"
                  >
                    Browse {myMarket?.name || 'market'}
                  </Link>
                </div>
              </div>

              {/* Products */}
              <div className="ms-card">
                <div className="ms-section-header">
                  <span className="ms-section-title">My products ({myProducts.length})</span>
                </div>
                {myProducts.length === 0 ? (
                  <div className="ms-empty">
                    <div className="ms-empty-icon">📦</div>
                    <p>No products listed yet.</p>
                    <p className="ms-empty-sub">Contact your market admin to add products to your shop.</p>
                  </div>
                ) : (
                  <div className="ms-products-list">
                    {myProducts.map((p) => (
                      <div className="ms-product-row" key={p.id}>
                        <span className="ms-product-emoji">{p.emoji}</span>
                        <div className="ms-product-info">
                          <div className="ms-product-name">{p.name}</div>
                          <div className="ms-product-cat">{p.category}</div>
                        </div>
                        <div className="ms-product-price">
                          {p.price.toLocaleString()} <span>RWF</span>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </>
        )}

        {/* ── SUSPENDED ────────────────────────────── */}
        {suspended && !sellerProfile && (
          <div className="ms-status-banner suspended">
            <div className="ms-status-icon">🚫</div>
            <div>
              <div className="ms-status-title">Your shop is currently suspended</div>
              <div className="ms-status-sub">
                <strong>{suspended.shopName}</strong> has been suspended. Please contact your market admin.
              </div>
            </div>
          </div>
        )}

        {/* ── PENDING ──────────────────────────────── */}
        {pendingApp && !sellerProfile && !suspended && (
          <div className="ms-status-banner pending">
            <div className="ms-status-icon">⏳</div>
            <div>
              <div className="ms-status-title">Application under review</div>
              <div className="ms-status-sub">
                <strong>{pendingApp.shopName}</strong> at {myMarket?.name} — submitted{' '}
                {pendingApp.submitted}. The market admin will approve it within 24–48 hours.
              </div>
            </div>
          </div>
        )}

        {/* ── NOT REGISTERED ───────────────────────── */}
        {!sellerProfile && !suspended && !pendingApp && (
          <div className="ms-no-shop">
            <div className="ms-no-shop-icon">🏪</div>
            <h2 className="ms-no-shop-title">You don't have a shop yet</h2>
            <p className="ms-no-shop-sub">
              Register your stall on Bantu Market and reach customers all over Rwanda — for free.
            </p>
            <div className="ms-no-shop-benefits">
              {['Free verified seller profile', 'Product listings visible to all', 'Customers contact you directly', 'Managed by your market admin'].map((b) => (
                <div className="ms-benefit" key={b}>
                  <span className="ms-benefit-check">✔</span> {b}
                </div>
              ))}
            </div>
            <Link to="/seller-register" className="ms-register-btn">
              🚀 Register my shop →
            </Link>
          </div>
        )}
      </div>
    </div>
  )
}
