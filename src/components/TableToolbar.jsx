
import React from 'react'
import { Button, Input, Space } from 'antd'

export function TableToolbar({ onAdd, onRefresh, search, setSearch }) {
  return (
    <div className="table-toolbar">
      <Space.Compact style={{ width: 320 }}>
        <Input
          placeholder="Tìm kiếm..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          allowClear
        />
      </Space.Compact>
      {onAdd && (
        <Button type="primary" onClick={onAdd}>
          Thêm
        </Button>
      )}
      {onRefresh && <Button onClick={onRefresh}>Làm mới</Button>}
    </div>
  )
}
