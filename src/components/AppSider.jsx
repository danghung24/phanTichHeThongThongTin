
import React, { useState } from 'react'
import { Layout, Menu } from 'antd'
import {
  AppstoreOutlined,
  ShoppingOutlined,
  DatabaseOutlined,
  ApartmentOutlined,
  TeamOutlined,
  LogoutOutlined,
} from '@ant-design/icons'
import { Link, useLocation } from 'react-router-dom'

const { Sider } = Layout

const items = [
  { key: '/dashboard', icon: <AppstoreOutlined />, label: <Link to="/dashboard">Tổng quan</Link> },
  { key: '/products', icon: <ShoppingOutlined />, label: <Link to="/products">Sản phẩm</Link> },
  { key: '/inventory', icon: <DatabaseOutlined />, label: <Link to="/inventory">Kho hàng</Link> },
  { key: '/suppliers', icon: <ApartmentOutlined />, label: <Link to="/suppliers">Nhà cung cấp</Link> },
  { key: '/purchase-orders', icon: <ApartmentOutlined />, label: <Link to="/purchase-orders">Phiếu nhập</Link> },
  { key: '/employees', icon: <TeamOutlined />, label: <Link to="/employees">Nhân viên</Link> },
  { key: '/logout', icon: <LogoutOutlined />, label: <Link to="/logout">Đăng xuất</Link> },
]

export function AppSider() {
  const [collapsed, setCollapsed] = useState(false)
  const location = useLocation()
  const selectedKey = items.find((i) => location.pathname.startsWith(i.key))?.key ?? '/dashboard'

  return (
    <Sider collapsible collapsed={collapsed} onCollapse={setCollapsed} width={240}>
      <div className="app-logo">Apple</div>
      <Menu theme="dark" mode="inline" selectedKeys={[selectedKey]} items={items} />
    </Sider>
  )
}
