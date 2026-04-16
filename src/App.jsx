import { BrowserRouter, Routes, Route } from 'react-router-dom'
import { PlatformProvider } from './context/PlatformContext'
import { AppProvider } from './context/AppContext'
import { CustomerProvider } from './context/CustomerContext'
import Home from './pages/Home'
import MarketFeed from './pages/MarketFeed'
import SellerPage from './pages/SellerPage'
import SignIn from './pages/SignIn'
import SellerRegister from './pages/SellerRegister'
import SellerPortal from './pages/SellerPortal'
import MyShop from './pages/MyShop'
import SuperAdmin from './pages/admin/SuperAdmin'
import MarketAdminLogin from './pages/market-admin/MarketAdminLogin'
import MarketAdmin from './pages/market-admin/MarketAdmin'

export default function App() {
  return (
    <PlatformProvider>
      <AppProvider>
        <CustomerProvider>
          <BrowserRouter>
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/markets/:marketId" element={<MarketFeed />} />
              <Route path="/markets/:marketId/sellers/:sellerId" element={<SellerPage />} />
              <Route path="/signin" element={<SignIn />} />
              <Route path="/seller-register" element={<SellerRegister />} />
              <Route path="/seller-portal" element={<SellerPortal />} />
              <Route path="/my-shop" element={<MyShop />} />
              <Route path="/admin" element={<SuperAdmin />} />
              <Route path="/market-admin" element={<MarketAdminLogin />} />
              <Route path="/market-admin/:marketId" element={<MarketAdmin />} />
            </Routes>
          </BrowserRouter>
        </CustomerProvider>
      </AppProvider>
    </PlatformProvider>
  )
}
