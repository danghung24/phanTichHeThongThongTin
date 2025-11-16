
import React from 'react'
import { Layout, Typography } from 'antd'
import { useAuthStore } from '../store/useAuthStore'

const { Header } = Layout

export function AppHeader() {
  const user = useAuthStore((s) => s.user)

  return (
    <Header style={{ background: 'transparent', paddingInline: 16, display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
      <Typography.Title level={4} style={{ color: 'inherit', margin: 0 }}>
        Apple Store Manager
      </Typography.Title>
      {user && (
        <div style={{ fontSize: 14 }}>
          Xin chào, <strong>{user.name}</strong>
        </div>
      )}
    </Header>
  )
}
