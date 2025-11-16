
import React, { useMemo, useState } from 'react'
import { Button, Drawer, Form, Input, Select, Table, Tag, DatePicker, Upload } from 'antd'
import { PlusOutlined } from '@ant-design/icons'
import dayjs from 'dayjs'
import { useDataStore } from '../store/useDataStore'
import { TableToolbar } from '../components/TableToolbar'
import { nextId } from '../utils/id'

export default function Employees() {
  const data = useDataStore((s) => s.data)
  const upsert = useDataStore((s) => s.upsert)
  const remove = useDataStore((s) => s.remove)

  const [search, setSearch] = useState('')
  const [open, setOpen] = useState(false)
  const [form] = Form.useForm()
  const [editing, setEditing] = useState(null)

  const filtered = useMemo(() => {
    const q = search.toLowerCase()
    return data.employees.filter(
      (e) =>
        e.name.toLowerCase().includes(q) ||
        e.username.toLowerCase().includes(q) ||
        (e.cccd || '').includes(q)
    )
  }, [data.employees, search])

  const columns = [
    { title: 'Mã', dataIndex: 'id', width: 80 },
    { title: 'Tên nhân viên', dataIndex: 'name' },
    { title: 'Username', dataIndex: 'username', width: 130 },
    {
      title: 'Vai trò',
      dataIndex: 'role',
      width: 120,
      render: (v) => <Tag color={v === 'Quản trị' ? 'magenta' : 'blue'}>{v}</Tag>,
    },
    { title: 'CCCD', dataIndex: 'cccd', width: 150 },
    {
      title: 'Ngày sinh',
      dataIndex: 'birthday',
      width: 130,
      render: (v) => (v ? dayjs(v).format('DD-MM-YYYY') : ''),
    },
    {
      title: 'Thao tác',
      width: 160,
      render: (_, r) => (
        <div style={{ display: 'flex', gap: 8 }}>
          <Button size="small" onClick={() => onEdit(r)}>
            Sửa
          </Button>
          <Button size="small" danger onClick={() => remove('employees', r.id)}>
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
    const avatarFile = record.avatar
      ? [
          {
            uid: '1',
            name: 'avatar.png',
            status: 'done',
            url: record.avatar,
          },
        ]
      : []
    form.setFieldsValue({
      ...record,
      birthday: record.birthday ? dayjs(record.birthday) : null,
      avatar: avatarFile,
    })
    setOpen(true)
  }

  function onSubmit() {
    form.validateFields().then((values) => {
      const file = (values.avatar || [])[0]
      const avatar = file?.url || file?.thumbUrl || editing?.avatar || ''
      const payload = editing
        ? {
            ...editing,
            ...values,
            birthday: values.birthday ? values.birthday.format('YYYY-MM-DD') : null,
            avatar,
          }
        : {
            id: `E${nextId(data.employees)}`,
            ...values,
            birthday: values.birthday ? values.birthday.format('YYYY-MM-DD') : null,
            avatar,
          }
      upsert('employees', payload)
      setOpen(false)
    })
  }

  return (
    <div>
      <TableToolbar onAdd={onAdd} onRefresh={() => {}} search={search} setSearch={setSearch} />
      <Table rowKey="id" dataSource={filtered} columns={columns} pagination={{ pageSize: 8 }} />

      <Drawer
        title={editing ? 'Sửa nhân viên' : 'Thêm nhân viên'}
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
        <Form form={form} layout="vertical">
          <Form.Item name="name" label="Họ và tên" rules={[{ required: true }]}>
            <Input />
          </Form.Item>
          <Form.Item name="username" label="Username" rules={[{ required: true }]}>
            <Input />
          </Form.Item>
          <Form.Item name="password" label="Mật khẩu (dùng để đăng nhập)" rules={[{ required: true }]}>
            <Input.Password />
          </Form.Item>
          <Form.Item name="role" label="Vai trò" rules={[{ required: true }]} initialValue="Kho">
            <Select
              options={['Quản trị', 'Kho', 'Bán hàng'].map((r) => ({
                value: r,
                label: r,
              }))}
            />
          </Form.Item>
          <Form.Item name="cccd" label="Căn cước công dân" rules={[{ required: true }]}>
            <Input />
          </Form.Item>
          <Form.Item name="birthday" label="Ngày sinh (DD-MM-YYYY)" rules={[{ required: true }]}>
            <DatePicker format="DD-MM-YYYY" style={{ width: '100%' }} />
          </Form.Item>
          <Form.Item
            name="avatar"
            label="Ảnh nhân viên"
            valuePropName="fileList"
            getValueFromEvent={(e) => (Array.isArray(e) ? e : e?.fileList)}
          >
            <Upload listType="picture-card" maxCount={1} beforeUpload={() => false}>
              <div>
                <PlusOutlined />
                <div style={{ marginTop: 8 }}>Chọn ảnh</div>
              </div>
            </Upload>
          </Form.Item>
        </Form>
      </Drawer>
    </div>
  )
}
