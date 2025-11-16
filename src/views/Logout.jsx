
import React, { useEffect } from 'react'
import { Modal } from 'antd'
import { useNavigate } from 'react-router-dom'
import { useAuthStore } from '../store/useAuthStore'

export default function Logout() {
  const navigate = useNavigate()
  const logout = useAuthStore((s) => s.logout)

  useEffect(() => {
    Modal.confirm({
      title: 'Đăng xuất',
      content: 'Bạn có chắc chắn muốn đăng xuất?',
      okText: 'Có',
      cancelText: 'Không',
      onOk: () => {
        logout()
        navigate('/login', { replace: true })
      },
      onCancel: () => {
        navigate(-1)
      },
    })
  }, [logout, navigate])

  return null
}
