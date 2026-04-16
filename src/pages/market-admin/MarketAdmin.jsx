import { useState } from 'react'
import { useParams, Navigate } from 'react-router-dom'
import { useApp } from '../../context/AppContext'
import { getMarketSession } from './MarketAdminLogin'
import MarketAdminLayout from './MarketAdminLayout'
import MADashboard  from './sections/MADashboard'
import MASellers    from './sections/MASellers'
import MAProducts   from './sections/MAProducts'
import MAApprovals  from './sections/MAApprovals'

export default function MarketAdmin() {
  const { marketId } = useParams()
  const { markets } = useApp()
  const market = markets.find((m) => m.id === marketId)
  const [page, setPage] = useState('dashboard')

  if (!market) return <Navigate to="/admin" replace />

  // Auth guard — must have a valid session for this market
  if (!getMarketSession(marketId)) return <Navigate to="/market-admin" replace />

  const pages = {
    dashboard: <MADashboard  market={market} onNavigate={setPage} />,
    sellers:   <MASellers    market={market} />,
    products:  <MAProducts   market={market} />,
    approvals: <MAApprovals  market={market} />,
  }

  return (
    <MarketAdminLayout market={market} page={page} onNavigate={setPage}>
      {pages[page] || pages.dashboard}
    </MarketAdminLayout>
  )
}
