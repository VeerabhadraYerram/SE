import { Routes, Route } from 'react-router-dom'
import Navbar from './components/Navbar'
import ProtectedRoute from './components/ProtectedRoute'
import Home from './pages/Home'
import Login from './pages/Login'
import Register from './pages/Register'
import PropertyDetails from './pages/PropertyDetails'
import BuyerDashboard from './pages/buyer/Dashboard'
import BuyerInquiries from './pages/buyer/Inquiries'
import SellerDashboard from './pages/seller/Dashboard'
import SellerAddProperty from './pages/seller/AddProperty'
import SellerInquiries from './pages/seller/Inquiries'
import AdminDashboard from './pages/admin/Dashboard'
import AdminProperties from './pages/admin/Properties'
import AdminUsers from './pages/admin/Users'

export default function App() {
  return (
    <div className="min-h-screen">
      <Navbar />
      <div className="max-w-6xl mx-auto px-4 py-6">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="/property/:id" element={<PropertyDetails />} />

          <Route element={<ProtectedRoute roles={["buyer"]} />}> 
            <Route path="/buyer/dashboard" element={<BuyerDashboard />} />
            <Route path="/buyer/inquiries" element={<BuyerInquiries />} />
          </Route>

          <Route element={<ProtectedRoute roles={["seller"]} />}> 
            <Route path="/seller/dashboard" element={<SellerDashboard />} />
            <Route path="/seller/add-property" element={<SellerAddProperty />} />
            <Route path="/seller/inquiries" element={<SellerInquiries />} />
          </Route>

          <Route element={<ProtectedRoute roles={["admin"]} />}> 
            <Route path="/admin/dashboard" element={<AdminDashboard />} />
            <Route path="/admin/properties" element={<AdminProperties />} />
            <Route path="/admin/users" element={<AdminUsers />} />
          </Route>
        </Routes>
      </div>
    </div>
  )
}
