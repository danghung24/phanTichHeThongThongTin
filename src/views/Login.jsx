
import React, { useState } from 'react'
import { Button, Form, Input, Typography } from 'antd'
import { useNavigate, useLocation, Link } from 'react-router-dom'
import { useDataStore } from '../store/useDataStore'
import { useAuthStore } from '../store/useAuthStore'

export default function Login() {
  const data = useDataStore((s) => s.data)
  const login = useAuthStore((s) => s.login)
  const navigate = useNavigate()
  const location = useLocation()
  const [error, setError] = useState('')

  const from = location.state?.from?.pathname || '/dashboard'

  function onFinish(values) {
    const user = data.employees.find(
      (e) => e.username === values.username && e.password === values.password
    )
    if (!user) {
      setError('Sai mật khẩu hoặc Tên đăng nhập không đúng')
      return
    }
    login(user)
    setError('')
    navigate(from, { replace: true })
  }

  return (
    <div className="auth-page">
      <div className="auth-card">
        <Typography.Title level={3} style={{ textAlign: 'center', marginBottom: 24 }}>
          Đăng nhập
        </Typography.Title>
        <Form layout="vertical" onFinish={onFinish}>
          <Form.Item
            name="username"
            label="Tên đăng nhập"
            rules={[{ required: true, message: 'Vui lòng nhập tên đăng nhập' }]}
          >
            <Input placeholder="Nhập tên đăng nhập" />
          </Form.Item>
          <Form.Item
            name="password"
            label="Mật khẩu"
            rules={[{ required: true, message: 'Vui lòng nhập mật khẩu' }]}
          >
            <Input.Password placeholder="Nhập mật khẩu" />
          </Form.Item>
          {error && (
            <div style={{ color: 'red', marginTop: -8, marginBottom: 8 }}>
              {error}
            </div>
          )}
          <Button type="primary" htmlType="submit" block>
            Đăng nhập
          </Button>
        </Form>
        <div style={{ marginTop: 16, textAlign: 'center', fontSize: 13 }}>
          Chưa có tài khoản? <Link to="/register">Đăng ký</Link>
        </div>
      </div>
    </div>
  )
}
