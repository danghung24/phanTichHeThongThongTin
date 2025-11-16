
import React, { useState } from 'react'
import { Button, DatePicker, Drawer, Form, InputNumber, Input, Select, Table, Typography } from 'antd'
import dayjs from 'dayjs'
import { useDataStore } from '../store/useDataStore'

const categories = ['iPhone', 'Mac', 'iPad', 'Watch', 'Tai nghe & Loa', 'Phụ kiện']

export default function PurchaseOrders() {
  const data = useDataStore((s) => s.data)
  const upsert = useDataStore((s) => s.upsert)

  const [open, setOpen] = useState(false)
  const [detail, setDetail] = useState(null)
  const [form] = Form.useForm()

  const columns = [
    { title: 'Mã phiếu', dataIndex: 'id', width: 120 },
    {
      title: 'Ngày',
      dataIndex: 'date',
      render: (v) => dayjs(v).format('DD/MM/YYYY HH:mm'),
      width: 160,
    },
    {
      title: 'Nhà cung cấp',
      dataIndex: 'supplierId',
      render: (id) => data.suppliers.find((s) => s.id === id)?.name,
    },
    {
      title: 'Tổng số lượng',
      render: (_, r) => r.items.reduce((a, b) => a + b.quantity, 0),
      width: 140,
    },
    {
      title: 'Thao tác',
      width: 120,
      render: (_, r) => (
        <Button size="small" onClick={() => setDetail(r)}>
          Chi tiết
        </Button>
      ),
    },
  ]

  function onAdd() {
    form.resetFields()
    form.setFieldsValue({
      date: dayjs(),
      items: [{ productName: '', category: 'iPhone', quantity: 1 }],
    })
    setOpen(true)
  }

  function onSubmit() {
    form.validateFields().then((values) => {
      const id = 'PO' + Math.floor(1000 + Math.random() * 9000)
      const payload = {
        id,
        supplierId: values.supplierId,
        date: values.date.toISOString(),
        items: (values.items || []).map((it, idx) => ({
          id: idx + 1,
          productName: it.productName,
          category: it.category,
          quantity: it.quantity,
        })),
      }
      upsert('purchaseOrders', payload, 'id')
      setOpen(false)
    })
  }

  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 12 }}>
        <Typography.Title level={4} style={{ margin: 0 }}>
          Phiếu nhập kho
        </Typography.Title>
        <Button type="primary" onClick={onAdd}>
          Tạo phiếu nhập
        </Button>
      </div>

      <Table rowKey="id" dataSource={data.purchaseOrders} columns={columns} pagination={{ pageSize: 8 }} />

      <Drawer
        title="Tạo phiếu nhập"
        width={620}
        open={open}
        onClose={() => setOpen(false)}
        destroyOnClose
        extra={
          <Button type="primary" onClick={onSubmit}>
            Lưu phiếu
          </Button>
        }
      >
        <Form form={form} layout="vertical">
          <Form.Item name="supplierId" label="Nhà cung cấp" rules={[{ required: true }]}>
            <Select
              showSearch
              options={data.suppliers.map((s) => ({ value: s.id, label: s.name }))}
            />
          </Form.Item>
          <Form.Item name="date" label="Ngày nhập" rules={[{ required: true }]}>
            <DatePicker showTime style={{ width: '100%' }} />
          </Form.Item>
          <Form.List name="items">
            {(fields, { add, remove }) => (
              <div>
                <Typography.Text strong>Danh sách sản phẩm</Typography.Text>
                {fields.map((field) => (
                  <div
                    key={field.key}
                    style={{
                      border: '1px solid #e5e7eb',
                      borderRadius: 8,
                      padding: 12,
                      marginTop: 8,
                      marginBottom: 8,
                    }}
                  >
                    <Form.Item
                      {...field}
                      name={[field.name, 'productName']}
                      fieldKey={[field.fieldKey, 'productName']}
                      label="Tên sản phẩm"
                      rules={[{ required: true }]}
                    >
                      <Input placeholder="Ví dụ: iPhone 15 Pro Max" />
                    </Form.Item>
                    <Form.Item
                      {...field}
                      name={[field.name, 'category']}
                      fieldKey={[field.fieldKey, 'category']}
                      label="Loại sản phẩm"
                      rules={[{ required: true }]}
                    >
                      <Select options={categories.map((c) => ({ value: c, label: c }))} />
                    </Form.Item>
                    <Form.Item
                      {...field}
                      name={[field.name, 'quantity']}
                      fieldKey={[field.fieldKey, 'quantity']}
                      label="Số lượng"
                      rules={[{ required: true }]}
                    >
                      <InputNumber min={1} style={{ width: '100%' }} />
                    </Form.Item>
                    {fields.length > 1 && (
                      <Button danger type="link" onClick={() => remove(field.name)}>
                        Xóa sản phẩm này
                      </Button>
                    )}
                  </div>
                ))}
                <Button type="dashed" onClick={() => add()} block>
                  + Thêm sản phẩm
                </Button>
              </div>
            )}
          </Form.List>
        </Form>
      </Drawer>

      <Drawer
        title={`Chi tiết phiếu nhập ${detail?.id || ''}`}
        width={520}
        open={!!detail}
        onClose={() => setDetail(null)}
      >
        {detail && (
          <Table
            rowKey="id"
            dataSource={detail.items}
            pagination={false}
            columns={[
              { title: 'Tên sản phẩm', dataIndex: 'productName' },
              { title: 'Loại', dataIndex: 'category', width: 150 },
              { title: 'Số lượng', dataIndex: 'quantity', width: 120 },
            ]}
          />
        )}
      </Drawer>
    </div>
  )
}
