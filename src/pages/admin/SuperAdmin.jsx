import { useState } from 'react'
import AdminLayout from './AdminLayout'
import Dashboard from './sections/Dashboard'
import Markets from './sections/Markets'
import Sellers from './sections/Sellers'
import Products from './sections/Products'
import Approvals from './sections/Approvals'
import Settings from './sections/Settings'

export default function SuperAdmin() {
  const [page, setPage] = useState('dashboard')

  const pages = {
    dashboard: <Dashboard onNavigate={setPage} />,
    markets:   <Markets />,
    sellers:   <Sellers />,
    products:  <Products />,
    approvals: <Approvals />,
    settings:  <Settings />,
  }

  return (
    <AdminLayout page={page} onNavigate={setPage}>
      {pages[page] || pages.dashboard}
    </AdminLayout>
  )
}
