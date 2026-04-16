import { createContext, useContext, useState } from 'react'
import {
  markets as marketsData,
  sellers as sellersData,
  products as productsData,
} from '../data/markets'

// ── Initial state ──────────────────────────────────────────────
const initialMarkets = marketsData
  ? Object.values(marketsData).map((m) => ({ ...m, status: m.id === 'rubavu' ? 'live' : 'soon' }))
  : []

const initialSellers = (sellersData || []).map((s) => ({ ...s, status: 'approved' }))

const initialProducts = productsData || []

const initialApprovals = [
  { id: 'p1', shopName: 'Uwase Crafts',  ownerName: 'Uwase Clarisse',    category: 'Clothes & Fashion', marketId: 'rubavu', floor: 3, stall: 'C-112', phone: '+250 788 001 002', submitted: '2 hrs ago' },
  { id: 'p2', shopName: 'Kigali Spices', ownerName: 'Omar Nshimiyimana', category: 'Food & Groceries',  marketId: 'rubavu', floor: 1, stall: 'A-201', phone: '+250 722 003 004', submitted: '3 hrs ago' },
  { id: 'p3', shopName: 'TechFix Pro',   ownerName: 'Thierry Gatabazi',  category: 'Phone Accessories', marketId: 'rubavu', floor: 2, stall: 'B-077', phone: '+250 733 005 006', submitted: '6 hrs ago' },
]

// ── Load / save helpers ────────────────────────────────────────
function load(key, fallback) {
  try {
    const raw = localStorage.getItem(key)
    return raw ? JSON.parse(raw) : fallback
  } catch { return fallback }
}
function save(key, value) {
  try { localStorage.setItem(key, JSON.stringify(value)) } catch {}
}

// ── Context ────────────────────────────────────────────────────
const AppContext = createContext(null)

export function AppProvider({ children }) {
  const [markets,   setMarkets]   = useState(() => load('bm_markets',   initialMarkets))
  const [sellers,   setSellers]   = useState(() => load('bm_sellers',   initialSellers))
  const [products,  setProducts]  = useState(() => load('bm_products',  initialProducts))
  const [approvals, setApprovals] = useState(() => load('bm_approvals', initialApprovals))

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

  const value = {
    markets, sellers, products, approvals,
    addMarket, updateMarket, removeMarket, setMarketStatus,
    suspendSeller, reinstateSeller, removeSeller,
    approveApplication, rejectApplication,
  }

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>
}

export function useApp() {
  return useContext(AppContext)
}
