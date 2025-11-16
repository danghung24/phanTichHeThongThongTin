
import React, { useMemo, useState } from 'react'
import { Button, Drawer, Form, Input, InputNumber, Select, Switch, Table, Tag, Upload } from 'antd'
import { PlusOutlined } from '@ant-design/icons'
import { useDataStore } from '../store/useDataStore'
import { TableToolbar } from '../components/TableToolbar'
import { nextId } from '../utils/id'

const categories = ['iPhone', 'Mac', 'iPad', 'Watch', 'Tai nghe & Loa', 'Phụ kiện']

export default function Products() {
  const data = useDataStore((s) => s.data)
  const upsert = useDataStore((s) => s.upsert)
  const remove = useDataStore((s) => s.remove)

  const [search, setSearch] = useState('')
  const [open, setOpen] = useState(false)
  const [form] = Form.useForm()
  const [editing, setEditing] = useState(null)

  const filtered = useMemo(() => {
    const q = search.toLowerCase()
    return data.products.filter(
      (p) =>
        p.name.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q) ||
        (p.barcode || '').includes(q)
    )
  }, [data.products, search])

  const columns = [
    { title: 'Mã', dataIndex: 'id', width: 80 },
    { title: 'Tên sản phẩm', dataIndex: 'name' },
    { title: 'Loại', dataIndex: 'category', width: 150 },
    { title: 'Đơn giá', dataIndex: 'price', render: (v) => v.toLocaleString('vi-VN') + ' đ', width: 140 },
    { title: 'Đơn vị', dataIndex: 'unit', width: 90 },
    { title: 'Barcode', dataIndex: 'barcode' },
    {
      title: 'Trạng thái',
      dataIndex: 'status',
      width: 120,
      render: (v) => (v ? <Tag color="green">Đang bán</Tag> : <Tag color="red">Ngưng</Tag>),
    },
    {
      title: 'Thao tác',
      width: 160,
      render: (_, r) => (
        <div style={{ display: 'flex', gap: 8 }}>
          <Button size="small" onClick={() => onEdit(r)}>
            Sửa
          </Button>
          <Button size="small" danger onClick={() => remove('products', r.id)}>
            Xóa
          </Button>
        </div>
      ),
    },
  ]

  function onAdd() {
    setEditing(null)
    form.resetFields()
    form.setFieldsValue({ status: true, unit: 'máy', images: [] })
    setOpen(true)
  }

  function onEdit(record) {
    setEditing(record)
    const fileList = (record.images || []).map((url, idx) => ({
      uid: String(idx),
      name: `image-${idx + 1}.png`,
      status: 'done',
      url,
    }))
    form.setFieldsValue({ ...record, images: fileList })
    setOpen(true)
  }

  function onSubmit() {
    form.validateFields().then((values) => {
      const images = (values.images || []).map((f) => f.url || f.thumbUrl || '')
      const payload = editing
        ? { ...editing, ...values, images }
        : { id: nextId(data.products), ...values, images }
      upsert('products', payload)
      setOpen(false)
    })
  }

  const uploadButton = (
    <div>
      <PlusOutlined />
      <div style={{ marginTop: 8 }}>Thêm ảnh</div>
    </div>
  )

  return (
    <div>
      <TableToolbar onAdd={onAdd} onRefresh={() => {}} search={search} setSearch={setSearch} />
      <Table rowKey="id" dataSource={filtered} columns={columns} pagination={{ pageSize: 8 }} />

      <Drawer
        title={editing ? 'Sửa sản phẩm' : 'Thêm sản phẩm'}
        width={520}
        open={open}
        onClose={() => setOpen(false)}
        destroyOnClose
        extra={
          <Button type="primary" onClick={onSubmit}>
            Lưu
          </Button>
        }
      >
        <Form form={form} layout="vertical" initialValues={{ status: true, unit: 'máy' }}>
          <Form.Item name="name" label="Tên sản phẩm" rules={[{ required: true }]}>
            <Input />
          </Form.Item>
          <Form.Item name="category" label="Loại" rules={[{ required: true }]}>
            <Select options={categories.map((c) => ({ value: c, label: c }))} allowClear showSearch />
          </Form.Item>
          <Form.Item name="price" label="Đơn giá" rules={[{ required: true }]}>
            <InputNumber min={0} style={{ width: '100%' }} />
          </Form.Item>
          <Form.Item name="unit" label="Đơn vị" rules={[{ required: true }]}>
            <Input />
          </Form.Item>
          <Form.Item name="barcode" label="Barcode" rules={[{ required: true }]}>
            <Input />
          </Form.Item>
          <Form.Item name="status" label="Trạng thái" valuePropName="checked">
            <Switch />
          </Form.Item>
          <Form.Item
            name="images"
            label="Hình ảnh"
            valuePropName="fileList"
            getValueFromEvent={(e) => (Array.isArray(e) ? e : e?.fileList)}
          >
            <Upload listType="picture-card" multiple beforeUpload={() => false}>
              {uploadButton}
            </Upload>
          </Form.Item>
        </Form>
      </Drawer>
    </div>
  )
}
