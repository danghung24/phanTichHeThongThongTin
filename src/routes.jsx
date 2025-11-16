
import React from 'react'
import { Routes, Route, Navigate, Outlet, useLocation } from 'react-router-dom'
import { Layout } from 'antd'
import { AppSider } from './components/AppSider'
import { AppHeader } from './components/AppHeader'
import { useAuthStore } from './store/useAuthStore'
import { useBootData } from './hooks/useBootData'

import Dashboard from './views/Dashboard'
import Products from './views/Products'
import Inventory from './views/Inventory'
import Suppliers from './views/Suppliers'
import PurchaseOrders from './views/PurchaseOrders'
import Employees from './views/Employees'
import Login from './views/Login'
import Register from './views/Register'
import Logout from './views/Logout'

const { Content } = Layout

function ProtectedRoute({ children }) {
  const user = useAuthStore((s) => s.user)
  const location = useLocation()
  if (!user) {
    return <Navigate to="/login" replace state={{ from: location }} />
  }
  return children
}

function AppLayout() {
  const { loading } = useBootData()
  if (loading) return <div style={{ padding: 24 }}>Đang tải dữ liệu...</div>

  return (
    <Layout style={{ minHeight: '100vh' }}>
      <AppSider />
      <Layout>
        <AppHeader />
        <Content style={{ margin: 16 }}>
          <div
            style={{
              padding: 16,
              background: '#ffffff',
              borderRadius: 16,
              minHeight: 'calc(100vh - 120px)',
            }}
          >
            <Outlet />
          </div>
        </Content>
      </Layout>
    </Layout>
  )
}

export default function AppRoutes() {
  useBootData() // đảm bảo dataset sẵn cho Login/Register

  return (
    <Routes>
      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />
      <Route
        element={
          <ProtectedRoute>
            <AppLayout />
          </ProtectedRoute>
        }
      >
        <Route path="/" element={<Navigate to="/dashboard" replace />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/products" element={<Products />} />
        <Route path="/inventory" element={<Inventory />} />
        <Route path="/suppliers" element={<Suppliers />} />
        <Route path="/purchase-orders" element={<PurchaseOrders />} />
        <Route path="/employees" element={<Employees />} />
        <Route path="/logout" element={<Logout />} />
      </Route>
      <Route path="*" element={<Navigate to="/login" replace />} />
    </Routes>
  )
}
