import { BrowserRouter, Routes, Route } from 'react-router-dom'
import { PlatformProvider } from './context/PlatformContext'
import { AppProvider } from './context/AppContext'
import Home from './pages/Home'
import MarketFeed from './pages/MarketFeed'
import SellerPage from './pages/SellerPage'
import SuperAdmin from './pages/admin/SuperAdmin'

export default function App() {
  return (
    <PlatformProvider>
      <AppProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/markets/:marketId" element={<MarketFeed />} />
          <Route path="/markets/:marketId/sellers/:sellerId" element={<SellerPage />} />
          <Route path="/admin" element={<SuperAdmin />} />
        </Routes>
      </BrowserRouter>
      </AppProvider>
    </PlatformProvider>
  )
}
