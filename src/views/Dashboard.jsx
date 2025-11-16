
import React, { useMemo } from 'react'
import { Card, Col, Row, Typography, Calendar } from 'antd'
import dayjs from 'dayjs'
import { Area, Pie } from '@ant-design/charts'
import { useDataStore } from '../store/useDataStore'

export default function Dashboard() {
  const data = useDataStore((s) => s.data)

  const revenueData = useMemo(
    () => [
      { month: 'Jan', value: 120 },
      { month: 'Feb', value: 160 },
      { month: 'Mar', value: 110 },
      { month: 'Apr', value: 180 },
      { month: 'May', value: 220 },
      { month: 'Jun', value: 210 },
      { month: 'Jul', value: 260 },
      { month: 'Aug', value: 240 },
      { month: 'Sep', value: 200 },
      { month: 'Oct', value: 230 },
      { month: 'Nov', value: 250 },
      { month: 'Dec', value: 300 },
    ],
    []
  )

  const topProductData = useMemo(() => {
    const totals = {}
    data.purchaseOrders.forEach((po) => {
      po.items.forEach((it) => {
        totals[it.category] = (totals[it.category] || 0) + it.quantity
      })
    })
    const entries = Object.entries(totals)
    if (entries.length === 0) return []
    return entries.map(([category, qty]) => ({ type: category, value: qty }))
  }, [data.purchaseOrders])

  const totalTopSale = topProductData.reduce((a, b) => a + b.value, 0)

  const areaConfig = {
    data: revenueData,
    xField: 'month',
    yField: 'value',
    smooth: true,
    areaStyle: {
      fill: 'l(270) 0:#e0f2ff 1:#1677ff',
    },
    line: {
      style: {
        stroke: '#1677ff',
        lineWidth: 2,
      },
    },
    xAxis: {
      label: { style: { fill: '#64748b' } },
    },
    yAxis: {
      label: { style: { fill: '#64748b' } },
    },
    tooltip: {
      formatter: (datum) => ({ name: 'Doanh thu', value: `${datum.value} triệu` }),
    },
  }

  const pieConfig = {
    data: topProductData,
    angleField: 'value',
    colorField: 'type',
    innerRadius: 0.75,
    radius: 0.95,
    legend: { position: 'bottom' },
    label: { type: 'inner', offset: '-50%', content: '{value}', style: { fontSize: 12 } },
  }

  const now = dayjs()

  return (
    <Row gutter={[16, 16]}>
      <Col span={16}>
        <Card bordered={false} style={{ marginBottom: 16 }}>
          <Typography.Title level={5} style={{ marginBottom: 8 }}>
            Doanh thu theo tháng
          </Typography.Title>
          <Area {...areaConfig} style={{ height: 220 }} />
        </Card>
        <Card bordered={false}>
          <Typography.Title level={5} style={{ marginBottom: 8 }}>
            Lịch cập nhật (thời gian thực)
          </Typography.Title>
          <Calendar
            fullscreen={false}
            value={now}
            headerRender={({ value }) => {
              const current = value || now
              return (
                <div style={{ padding: '8px 0 16px', display: 'flex', justifyContent: 'space-between' }}>
                  <Typography.Text strong>{current.format('MMMM YYYY')}</Typography.Text>
                </div>
              )
            }}
          />
        </Card>
      </Col>
      <Col span={8}>
        <Card bordered={false} style={{ marginBottom: 16 }}>
          <Typography.Title level={5}>Top Product Sale</Typography.Title>
          <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center' }}>
            {topProductData.length ? (
              <div style={{ width: 220, height: 220 }}>
                <Pie {...pieConfig} />
                <div
                  style={{
                    position: 'relative',
                    marginTop: -130,
                    textAlign: 'center',
                    pointerEvents: 'none',
                    color: '#0f172a',
                  }}
                >
                  <div style={{ fontSize: 12, color: '#64748b' }}>Total Sale</div>
                  <div style={{ fontSize: 20, fontWeight: 600 }}>{totalTopSale} sp</div>
                </div>
              </div>
            ) : (
              <Typography.Text>Chưa có dữ liệu.</Typography.Text>
            )}
          </div>
        </Card>
        <Card bordered={false}>
          <Typography.Title level={5} style={{ marginBottom: 16 }}>
            Thời tiết hôm nay
          </Typography.Title>
          <div className="weather-card">
            <div style={{ display: 'flex', gap: 16, alignItems: 'center' }}>
              <div className="weather-icon">
                <div style={{ width: 40, height: 26, borderRadius: 999, background: '#ffffff' }} />
                <div className="weather-rain-drops">
                  <span />
                  <span />
                  <span />
                </div>
              </div>
              <div>
                <div style={{ fontSize: 32, fontWeight: 600 }}>29°c</div>
                <div style={{ fontSize: 14, opacity: 0.9 }}>Expect high rain today.</div>
              </div>
            </div>
          </div>
        </Card>
      </Col>
    </Row>
  )
}
