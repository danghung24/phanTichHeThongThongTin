
import React, { useMemo, useState } from 'react'
import { Button, Drawer, Form, InputNumber, Select, Table } from 'antd'
import { useDataStore } from '../store/useDataStore'
import { TableToolbar } from '../components/TableToolbar'

export default function Inventory() {
  const data = useDataStore((s) => s.data)
  const upsert = useDataStore((s) => s.upsert)
  const [search, setSearch] = useState('')
  const [open, setOpen] = useState(false)
  const [form] = Form.useForm()

  const merged = data.inventory.map((i) => ({
    ...i,
    product: data.products.find((p) => p.id === i.productId),
  }))

  const filtered = useMemo(() => {
    const q = search.toLowerCase()
    return merged.filter((x) => x.product?.name.toLowerCase().includes(q))
  }, [merged, search])

  const columns = [
    { title: 'Mã SP', dataIndex: ['product', 'id'], width: 80 },
    { title: 'Tên SP', dataIndex: ['product', 'name'] },
    { title: 'Loại', dataIndex: ['product', 'category'], width: 140 },
    { title: 'Tồn kho', dataIndex: 'stock', width: 120 },
  ]

  function onAdd() {
    form.resetFields()
    setOpen(true)
  }

  function onSubmit() {
    form.validateFields().then((values) => {
      upsert('inventory', values, 'productId')
      setOpen(false)
    })
  }

  return (
    <div>
      <TableToolbar onAdd={onAdd} onRefresh={() => {}} search={search} setSearch={setSearch} />
      <Table rowKey="productId" dataSource={filtered} columns={columns} pagination={{ pageSize: 10 }} />
      <Drawer
        title="Cập nhật tồn kho"
        width={420}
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
          <Form.Item name="productId" label="Sản phẩm" rules={[{ required: true }]}>
            <Select
              showSearch
              options={data.products.map((p) => ({ value: p.id, label: `#${p.id} - ${p.name}` }))}
            />
          </Form.Item>
          <Form.Item name="stock" label="Số lượng tồn" rules={[{ required: true }]}>
            <InputNumber min={0} style={{ width: '100%' }} />
          </Form.Item>
        </Form>
      </Drawer>
    </div>
  )
}
