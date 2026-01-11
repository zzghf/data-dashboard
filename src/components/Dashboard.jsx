import { useState, useEffect, useCallback } from 'react'
import { TrendingUp, TrendingDown, Users, DollarSign, ShoppingCart, Activity, ArrowUp, ArrowDown } from 'lucide-react'
import { LineChart, Line, AreaChart, Area, BarChart, Bar, PieChart, Pie, Cell, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts'

const generateData = () => {
  const data = []
  const now = new Date()
  for (let i = 6; i >= 0; i--) {
    const date = new Date(now)
    date.setDate(date.getDate() - i)
    data.push({
      date: date.toLocaleDateString('zh-CN', { month: 'short', day: 'numeric' }),
      visitors: Math.floor(Math.random() * 3000) + 2000,
      revenue: Math.floor(Math.random() * 50000) + 30000,
      orders: Math.floor(Math.random() * 500) + 200,
    })
  }
  return data
}

const categoryData = [
  { name: '电子产品', value: 35, color: '#3b82f6' },
  { name: '服装', value: 25, color: '#10b981' },
  { name: '食品', value: 20, color: '#f59e0b' },
  { name: '家居', value: 12, color: '#ef4444' },
  { name: '其他', value: 8, color: '#8b5cf6' }
]

const recentOrders = [
  { id: '#ORD-001', customer: '李先生', product: 'iPhone 15 Pro', amount: '¥8,999', status: 'completed' },
  { id: '#ORD-002', customer: '王女士', product: 'MacBook Air', amount: '¥7,999', status: 'processing' },
  { id: '#ORD-003', customer: '赵先生', product: 'AirPods Pro', amount: '¥1,899', status: 'pending' },
  { id: '#ORD-004', customer: '陈女士', product: 'iPad Air', amount: '¥4,999', status: 'completed' },
  { id: '#ORD-005', customer: '刘先生', product: 'Apple Watch', amount: '¥2,999', status: 'completed' }
]

function Dashboard() {
  const [chartData, setChartData] = useState(generateData())
  const [isUpdating, setIsUpdating] = useState(false)

  const updateData = useCallback(() => {
    setIsUpdating(true)
    setChartData(prevData => {
      const newData = [...prevData.slice(1)]
      const now = new Date()
      const lastDate = new Date(now)
      lastDate.setDate(lastDate.getDate() - 6)
      newData.push({
        date: now.toLocaleDateString('zh-CN', { month: 'short', day: 'numeric' }),
        visitors: Math.floor(Math.random() * 3000) + 2000,
        revenue: Math.floor(Math.random() * 50000) + 30000,
        orders: Math.floor(Math.random() * 500) + 200,
      })
      return newData
    })
    setTimeout(() => setIsUpdating(false), 500)
  }, [])

  useEffect(() => {
    const interval = setInterval(updateData, 5000)
    return () => clearInterval(interval)
  }, [updateData])

  const stats = [
    { title: '总访问量', value: '128,430', change: '+12.5%', trend: 'up', icon: Users, color: 'blue' },
    { title: '总收入', value: '¥569,420', change: '+8.2%', trend: 'up', icon: DollarSign, color: 'green' },
    { title: '订单数', value: '3,847', change: '-2.1%', trend: 'down', icon: ShoppingCart, color: 'yellow' },
    { title: '转化率', value: '3.24%', change: '+0.8%', trend: 'up', icon: Activity, color: 'red' }
  ]

  return (
    <div className="dashboard">
      <div className="dashboard-header">
        <h1>仪表板概览</h1>
        <div className="dashboard-actions">
          <button className="btn btn-ghost" onClick={updateData} disabled={isUpdating}>
            {isUpdating ? <span className="spinner">⟳</span> : <ArrowUp size={16} />}
            刷新数据
          </button>
          <button className="btn btn-primary">
            导出报表
          </button>
        </div>
      </div>

      <div className="stats-grid">
        {stats.map((stat, index) => (
          <div key={index} className="card stat-card">
            <div className={`stat-icon ${stat.color}`}>
              <stat.icon size={24} />
            </div>
            <div className="stat-content">
              <p>{stat.title}</p>
              <h3>{stat.value}</h3>
              <span className={`stat-trend ${stat.trend}`}>
                {stat.trend === 'up' ? <TrendingUp size={14} /> : <TrendingDown size={14} />}
                {stat.change}
              </span>
            </div>
          </div>
        ))}
      </div>

      <div className="charts-grid">
        <div className="card chart-card">
          <h3 className="chart-title">访问量趋势</h3>
          <ResponsiveContainer width="100%" height={300}>
            <AreaChart data={chartData}>
              <defs>
                <linearGradient id="colorVisitors" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.3} />
                  <stop offset="95%" stopColor="#3b82f6" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" />
              <XAxis dataKey="date" stroke="var(--text-secondary)" fontSize={12} />
              <YAxis stroke="var(--text-secondary)" fontSize={12} />
              <Tooltip
                contentStyle={{
                  background: 'var(--bg-secondary)',
                  border: '1px solid var(--border)',
                  borderRadius: '8px',
                  color: 'var(--text-primary)'
                }}
              />
              <Area
                type="monotone"
                dataKey="visitors"
                stroke="#3b82f6"
                strokeWidth={2}
                fillOpacity={1}
                fill="url(#colorVisitors)"
              />
            </AreaChart>
          </ResponsiveContainer>
        </div>

        <div className="card chart-card">
          <h3 className="chart-title">收入趋势</h3>
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={chartData}>
              <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" />
              <XAxis dataKey="date" stroke="var(--text-secondary)" fontSize={12} />
              <YAxis stroke="var(--text-secondary)" fontSize={12} />
              <Tooltip
                contentStyle={{
                  background: 'var(--bg-secondary)',
                  border: '1px solid var(--border)',
                  borderRadius: '8px',
                  color: 'var(--text-primary)'
                }}
              />
              <Line
                type="monotone"
                dataKey="revenue"
                stroke="#10b981"
                strokeWidth={2}
                dot={{ fill: '#10b981', strokeWidth: 2 }}
                activeDot={{ r: 6, fill: '#10b981' }}
              />
            </LineChart>
          </ResponsiveContainer>
        </div>

        <div className="card chart-card">
          <h3 className="chart-title">订单统计</h3>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={chartData}>
              <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" />
              <XAxis dataKey="date" stroke="var(--text-secondary)" fontSize={12} />
              <YAxis stroke="var(--text-secondary)" fontSize={12} />
              <Tooltip
                contentStyle={{
                  background: 'var(--bg-secondary)',
                  border: '1px solid var(--border)',
                  borderRadius: '8px',
                  color: 'var(--text-primary)'
                }}
              />
              <Bar dataKey="orders" fill="#f59e0b" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>

        <div className="card chart-card">
          <h3 className="chart-title">销售类别分布</h3>
          <ResponsiveContainer width="100%" height={300}>
            <PieChart>
              <Pie
                data={categoryData}
                cx="50%"
                cy="50%"
                innerRadius={60}
                outerRadius={100}
                paddingAngle={5}
                dataKey="value"
              >
                {categoryData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} />
                ))}
              </Pie>
              <Tooltip
                contentStyle={{
                  background: 'var(--bg-secondary)',
                  border: '1px solid var(--border)',
                  borderRadius: '8px',
                  color: 'var(--text-primary)'
                }}
              />
              <Legend
                formatter={(value) => <span style={{ color: 'var(--text-primary)' }}>{value}</span>}
              />
            </PieChart>
          </ResponsiveContainer>
        </div>
      </div>

      <div className="card recent-orders">
        <h3 className="chart-title">最近订单</h3>
        <table className="table">
          <thead>
            <tr>
              <th>订单号</th>
              <th>客户</th>
              <th>产品</th>
              <th>金额</th>
              <th>状态</th>
            </tr>
          </thead>
          <tbody>
            {recentOrders.map((order) => (
              <tr key={order.id}>
                <td>{order.id}</td>
                <td>{order.customer}</td>
                <td>{order.product}</td>
                <td>{order.amount}</td>
                <td>
                  <span className={`badge ${order.status}`}>
                    {order.status === 'completed' && '已完成'}
                    {order.status === 'processing' && '处理中'}
                    {order.status === 'pending' && '待处理'}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <style>{`
        .dashboard {
          display: flex;
          flex-direction: column;
          gap: 24px;
        }

        .dashboard-header {
          display: flex;
          align-items: center;
          justify-content: space-between;
          flex-wrap: wrap;
          gap: 16px;
        }

        .dashboard-header h1 {
          font-size: 24px;
          font-weight: 700;
          color: var(--text-primary);
        }

        .dashboard-actions {
          display: flex;
          gap: 12px;
        }

        .stats-grid {
          display: grid;
          grid-template-columns: repeat(4, 1fr);
          gap: 24px;
        }

        @media (max-width: 1200px) {
          .stats-grid {
            grid-template-columns: repeat(2, 1fr);
          }
        }

        @media (max-width: 600px) {
          .stats-grid {
            grid-template-columns: 1fr;
          }
        }

        .charts-grid {
          display: grid;
          grid-template-columns: repeat(2, 1fr);
          gap: 24px;
        }

        @media (max-width: 1024px) {
          .charts-grid {
            grid-template-columns: 1fr;
          }
        }

        .chart-card {
          min-height: 380px;
        }

        .recent-orders {
          overflow-x: auto;
        }

        .spinner {
          display: inline-block;
          animation: spin 1s linear infinite;
        }

        @keyframes spin {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
      `}</style>
    </div>
  )
}

export default Dashboard
