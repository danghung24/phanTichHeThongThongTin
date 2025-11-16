
import React, { useState } from 'react'
import { Button, DatePicker, Form, Input, Typography } from 'antd'
import { Link, useNavigate } from 'react-router-dom'
import dayjs from 'dayjs'
import { useDataStore } from '../store/useDataStore'
import { nextId } from '../utils/id'

export default function Register() {
  const data = useDataStore((s) => s.data)
  const upsert = useDataStore((s) => s.upsert)
  const navigate = useNavigate()
  const [passwordError, setPasswordError] = useState('')

  function onFinish(values) {
    if (
      !values.username ||
      !values.password ||
      !values.confirmPassword ||
      !values.name ||
      !values.birthday ||
      !values.cccd
    ) {
      setPasswordError('Cần nhập đầy đủ thông tin')
      return
    }

    if (values.password.length < 8) {
      setPasswordError('Mật khẩu cần ít nhất 8 ký tự')
      return
    }

    if (values.password !== values.confirmPassword) {
      setPasswordError('Mật khẩu xác nhận không khớp')
      return
    }

    const exists = data.employees.some((e) => e.username === values.username)
    if (exists) {
      setPasswordError('Tên đăng nhập đã tồn tại')
      return
    }

    const employee = {
      id: `E${nextId(data.employees)}`,
      name: values.name,
      username: values.username,
      password: values.password,
      role: 'Kho',
      cccd: values.cccd,
      birthday: values.birthday ? values.birthday.format('YYYY-MM-DD') : null,
      avatar: '',
    }

    upsert('employees', employee)
    setPasswordError('')
    navigate('/login')
  }

  return (
    <div className="auth-page">
      <div className="auth-card">
        <Typography.Title level={3} style={{ textAlign: 'center', marginBottom: 24 }}>
          Đăng ký
        </Typography.Title>
        <Form layout="vertical" onFinish={onFinish}>
          <Form.Item name="username" label="Tên đăng nhập" rules={[{ required: true }]}>
            <Input />
          </Form.Item>
          <Form.Item name="password" label="Mật khẩu" rules={[{ required: true }]}>
            <Input.Password />
          </Form.Item>
          {passwordError && passwordError.startsWith('Mật khẩu cần ít nhất 8 ký tự') && (
            <div style={{ color: 'red', marginTop: -8, marginBottom: 8 }}>{passwordError}</div>
          )}
          <Form.Item name="confirmPassword" label="Xác nhận mật khẩu" rules={[{ required: true }]}>
            <Input.Password />
          </Form.Item>
          <Form.Item name="name" label="Họ và Tên" rules={[{ required: true }]}>
            <Input />
          </Form.Item>
          <Form.Item name="birthday" label="Ngày sinh" rules={[{ required: true }]}>
            <DatePicker format="DD-MM-YYYY" style={{ width: '100%' }} />
          </Form.Item>
          <Form.Item name="cccd" label="Số Căn cước công dân" rules={[{ required: true }]}>
            <Input />
          </Form.Item>
          {passwordError && !passwordError.startsWith('Mật khẩu cần ít nhất 8 ký tự') && (
            <div style={{ color: 'red', marginTop: -8, marginBottom: 8 }}>{passwordError}</div>
          )}
          <Button type="primary" htmlType="submit" block>
            Đăng ký
          </Button>
        </Form>
        <div style={{ marginTop: 16, textAlign: 'center', fontSize: 13 }}>
          Đã có tài khoản? <Link to="/login">Đăng nhập</Link>
        </div>
      </div>
    </div>
  )
}
