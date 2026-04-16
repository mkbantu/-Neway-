import { createContext, useContext, useState } from 'react'
import {
  markets as marketsData,
  sellers as sellersData,
  products as productsData,
} from '../data/markets'

// ── Initial state ──────────────────────────────────────────────
const initialMarkets = Object.values(marketsData).map((m) => ({
  ...m,
  status: m.id === 'rubavu' ? 'live' : 'soon',
}))

const initialSellers = (sellersData || []).map((s) => ({ ...s, status: 'approved' }))

const initialProducts = productsData || []

const initialApprovals = [
  { id: 'p1', shopName: 'Uwase Crafts',  ownerName: 'Uwase Clarisse',    category: 'Clothes & Fashion', marketId: 'rubavu', floor: 3, stall: 'C-112', phone: '+250 788 001 002', submitted: '2 hrs ago' },
  { id: 'p2', shopName: 'Kigali Spices', ownerName: 'Omar Nshimiyimana', category: 'Food & Groceries',  marketId: 'rubavu', floor: 1, stall: 'A-201', phone: '+250 722 003 004', submitted: '3 hrs ago' },
  { id: 'p3', shopName: 'TechFix Pro',   ownerName: 'Thierry Gatabazi',  category: 'Phone Accessories', marketId: 'rubavu', floor: 2, stall: 'B-077', phone: '+250 733 005 006', submitted: '6 hrs ago' },
]

// Default per-market passwords — keys are market ids
const initialPasswords = Object.values(marketsData).reduce((acc, m) => {
  acc[m.id] = 'admin123'
  return acc
}, {})

// ── Version guard — bump this whenever initial data shape changes ──
const DATA_VERSION = '1.2'

function clearStaleStorage() {
  const stored = localStorage.getItem('bm_version')
  if (stored !== DATA_VERSION) {
    ;['bm_markets', 'bm_sellers', 'bm_products', 'bm_approvals'].forEach(
      (k) => localStorage.removeItem(k)
    )
    localStorage.setItem('bm_version', DATA_VERSION)
  }
}
clearStaleStorage()

function load(key, fallback) {
  try {
    const raw = localStorage.getItem(key)
    if (!raw) return fallback
    const parsed = JSON.parse(raw)
    // Never return an empty array — always fall back to seed data
    if (Array.isArray(parsed) && parsed.length === 0) return fallback
    return parsed
  } catch { return fallback }
}
function save(key, value) {
  try { localStorage.setItem(key, JSON.stringify(value)) } catch {}
}

// ── Context ────────────────────────────────────────────────────
const AppContext = createContext(null)

export function AppProvider({ children }) {
  const [markets,         setMarkets]         = useState(() => load('bm_markets',   initialMarkets))
  const [sellers,         setSellers]         = useState(() => load('bm_sellers',   initialSellers))
  const [products,        setProducts]        = useState(() => load('bm_products',  initialProducts))
  const [approvals,       setApprovals]       = useState(() => load('bm_approvals', initialApprovals))
  const [marketPasswords, setMarketPasswords] = useState(() => {
    try {
      const raw = localStorage.getItem('bm_passwords')
      if (!raw) return initialPasswords
      return { ...initialPasswords, ...JSON.parse(raw) }
    } catch { return initialPasswords }
  })

  // ── Markets ──
  function addMarket(data) {
    const next = [...markets, { ...data, id: `market_${Date.now()}`, sellers: 0 }]
    setMarkets(next); save('bm_markets', next)
  }
  function updateMarket(id, data) {
    const next = markets.map((m) => m.id === id ? { ...m, ...data } : m)
    setMarkets(next); save('bm_markets', next)
  }
  function removeMarket(id) {
    const next = markets.filter((m) => m.id !== id)
    setMarkets(next); save('bm_markets', next)
  }
  function setMarketStatus(id, status) {
    updateMarket(id, { status })
  }

  // ── Sellers ──
  function updateSellerProfile(id, data) {
    const next = sellers.map((s) => s.id === id ? { ...s, ...data } : s)
    setSellers(next); save('bm_sellers', next)
  }
  function suspendSeller(id) {
    const next = sellers.map((s) => s.id === id ? { ...s, status: 'suspended' } : s)
    setSellers(next); save('bm_sellers', next)
  }
  function reinstateSeller(id) {
    const next = sellers.map((s) => s.id === id ? { ...s, status: 'approved' } : s)
    setSellers(next); save('bm_sellers', next)
  }
  function removeSeller(id) {
    const next = sellers.filter((s) => s.id !== id)
    setSellers(next); save('bm_sellers', next)
  }

  // ── Approvals ──
  function approveApplication(approvalId) {
    const item = approvals.find((a) => a.id === approvalId)
    if (!item) return
    // Add as an approved seller
    const newSeller = {
      id: Date.now(),
      marketId: item.marketId,
      shopName: item.shopName,
      ownerName: item.ownerName,
      category: item.category,
      floor: item.floor,
      stall: item.stall,
      phone: item.phone,
      whatsapp: item.phone.replace(/[\s+]/g, ''),
      verified: true,
      status: 'approved',
    }
    const nextSellers = [...sellers, newSeller]
    setSellers(nextSellers); save('bm_sellers', nextSellers)
    const nextApprovals = approvals.filter((a) => a.id !== approvalId)
    setApprovals(nextApprovals); save('bm_approvals', nextApprovals)
  }
  function rejectApplication(approvalId) {
    const next = approvals.filter((a) => a.id !== approvalId)
    setApprovals(next); save('bm_approvals', next)
  }

  // ── Seller applications ──
  function submitSellerApplication(data) {
    const newApp = {
      id: `app_${Date.now()}`,
      shopName: data.shopName,
      ownerName: data.ownerName,
      category: data.category,
      marketId: data.marketId,
      floor: Number(data.floor) || 1,
      stall: data.stall,
      phone: data.phone,
      submitted: 'Just now',
    }
    const next = [...approvals, newApp]
    setApprovals(next); save('bm_approvals', next)
    return { success: true, id: newApp.id }
  }

  // ── Seller product management ──
  function addSellerProduct(data) {
    const newProduct = {
      id: Date.now(),
      sellerId: data.sellerId,
      marketId: data.marketId,
      name: data.name,
      category: data.category,
      price: Number(data.price),
      emoji: data.emoji || '🛍️',
      photo: data.photo || null,
      tags: [data.category.toLowerCase()],
    }
    const next = [...products, newProduct]
    setProducts(next); save('bm_products', next)
    return newProduct
  }
  function removeSellerProduct(productId) {
    const next = products.filter((p) => p.id !== productId)
    setProducts(next); save('bm_products', next)
  }

  // ── Market passwords ──
  function updateMarketPassword(marketId, newPassword) {
    const next = { ...marketPasswords, [marketId]: newPassword }
    setMarketPasswords(next)
    try { localStorage.setItem('bm_passwords', JSON.stringify(next)) } catch {}
  }

  const value = {
    markets, sellers, products, approvals, marketPasswords,
    addMarket, updateMarket, removeMarket, setMarketStatus,
    suspendSeller, reinstateSeller, removeSeller, updateSellerProfile,
    approveApplication, rejectApplication, submitSellerApplication,
    addSellerProduct, removeSellerProduct,
    updateMarketPassword,
  }

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>
}

export function useApp() {
  return useContext(AppContext)
}
