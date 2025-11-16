
import React, { useMemo, useState } from 'react'
import { Button, Drawer, Form, Input, Table } from 'antd'
import { useDataStore } from '../store/useDataStore'
import { TableToolbar } from '../components/TableToolbar'

export default function Suppliers() {
  const data = useDataStore((s) => s.data)
  const upsert = useDataStore((s) => s.upsert)
  const remove = useDataStore((s) => s.remove)

  const [search, setSearch] = useState('')
  const [open, setOpen] = useState(false)
  const [form] = Form.useForm()
  const [editing, setEditing] = useState(null)

  const filtered = useMemo(() => {
    const q = search.toLowerCase()
    return data.suppliers.filter(
      (s) =>
        s.name.toLowerCase().includes(q) ||
        (s.phone || '').includes(q) ||
        (s.address || '').toLowerCase().includes(q)
    )
  }, [data.suppliers, search])

  const columns = [
    { title: 'Mã', dataIndex: 'id', width: 80 },
    { title: 'Tên nhà cung cấp', dataIndex: 'name' },
    { title: 'Điện thoại', dataIndex: 'phone', width: 150 },
    { title: 'Địa chỉ', dataIndex: 'address' },
    {
      title: 'Thao tác',
      width: 160,
      render: (_, r) => (
        <div style={{ display: 'flex', gap: 8 }}>
          <Button size="small" onClick={() => onEdit(r)}>
            Sửa
          </Button>
          <Button size="small" danger onClick={() => remove('suppliers', r.id)}>
            Xóa
          </Button>
        </div>
      ),
    },
  ]

  function onAdd() {
    setEditing(null)
    form.resetFields()
    setOpen(true)
  }

  function onEdit(record) {
    setEditing(record)
    form.setFieldsValue(record)
    setOpen(true)
  }

  function onSubmit() {
    form.validateFields().then((values) => {
      const payload = editing ? { ...editing, ...values } : { ...values, id: `S${Date.now()}` }
      upsert('suppliers', payload)
      setOpen(false)
    })
  }

  return (
    <div>
      <TableToolbar onAdd={onAdd} onRefresh={() => {}} search={search} setSearch={setSearch} />
      <Table rowKey="id" dataSource={filtered} columns={columns} pagination={{ pageSize: 8 }} />

      <Drawer
        title={editing ? 'Sửa nhà cung cấp' : 'Thêm nhà cung cấp'}
        width={480}
        open={open}
        onClose={() => setOpen(false)}
        destroyOnClose
        extra={
          <Button type="primary" onClick={onSubmit}>
            Lưu
          </Button>
        }
      >
        <Form form={form} layout="vertical">
          <Form.Item name="name" label="Tên nhà cung cấp" rules={[{ required: true }]}>
            <Input />
          </Form.Item>
          <Form.Item name="phone" label="Điện thoại">
            <Input />
          </Form.Item>
          <Form.Item name="address" label="Địa chỉ">
            <Input.TextArea rows={3} />
          </Form.Item>
        </Form>
      </Drawer>
    </div>
  )
}
