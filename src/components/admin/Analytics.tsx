'use client'

import { useState, useEffect } from 'react'
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, LineChart, Line, PieChart, Pie, Cell } from 'recharts'
import { TrendingUp, Clock, Users, DollarSign, Calendar } from 'lucide-react'

interface AnalyticsProps {
  restaurantId?: string
}

interface AnalyticsData {
  dailyRevenue: Array<{ date: string; revenue: number; orders: number }>
  popularItems: Array<{ name: string; orders: number; revenue: number }>
  tablePerformance: Array<{ tableNumber: number; turnover: number; revenue: number }>
  peakHours: Array<{ hour: string; orders: number }>
  orderStatuses: Array<{ status: string; count: number; color: string }>
}

export function Analytics({ restaurantId }: AnalyticsProps) {
  const [dateRange, setDateRange] = useState<'7d' | '30d' | '90d'>('7d')
  const [loading, setLoading] = useState(true)
  const [data, setData] = useState<AnalyticsData>({
    dailyRevenue: [],
    popularItems: [],
    tablePerformance: [],
    peakHours: [],
    orderStatuses: []
  })

  useEffect(() => {
    // Mock data for demonstration
    const mockData: AnalyticsData = {
      dailyRevenue: [
        { date: 'Mon', revenue: 1200, orders: 45 },
        { date: 'Tue', revenue: 1500, orders: 52 },
        { date: 'Wed', revenue: 1800, orders: 61 },
        { date: 'Thu', revenue: 2100, orders: 72 },
        { date: 'Fri', revenue: 2800, orders: 95 },
        { date: 'Sat', revenue: 3200, orders: 108 },
        { date: 'Sun', revenue: 2500, orders: 85 }
      ],
      popularItems: [
        { name: 'Burger Deluxe', orders: 145, revenue: 2175 },
        { name: 'Caesar Salad', orders: 98, revenue: 1470 },
        { name: 'Grilled Salmon', orders: 87, revenue: 1740 },
        { name: 'Pasta Carbonara', orders: 76, revenue: 1140 },
        { name: 'Fish & Chips', orders: 65, revenue: 975 }
      ],
      tablePerformance: [
        { tableNumber: 1, turnover: 28, revenue: 3400 },
        { tableNumber: 2, turnover: 32, revenue: 3800 },
        { tableNumber: 3, turnover: 25, revenue: 2900 },
        { tableNumber: 4, turnover: 35, revenue: 4200 },
        { tableNumber: 5, turnover: 30, revenue: 3600 },
        { tableNumber: 6, turnover: 22, revenue: 2600 }
      ],
      peakHours: [
        { hour: '11AM', orders: 12 },
        { hour: '12PM', orders: 45 },
        { hour: '1PM', orders: 38 },
        { hour: '2PM', orders: 15 },
        { hour: '6PM', orders: 52 },
        { hour: '7PM', orders: 68 },
        { hour: '8PM', orders: 45 },
        { hour: '9PM', orders: 28 }
      ],
      orderStatuses: [
        { status: 'Completed', count: 425, color: '#10b981' },
        { status: 'In Progress', count: 38, color: '#f59e0b' },
        { status: 'Pending', count: 12, color: '#ef4444' },
        { status: 'Cancelled', count: 8, color: '#6b7280' }
      ]
    }

    setTimeout(() => {
      setData(mockData)
      setLoading(false)
    }, 1000)
  }, [dateRange])

  const totalRevenue = data.dailyRevenue.reduce((sum, day) => sum + day.revenue, 0)
  const totalOrders = data.dailyRevenue.reduce((sum, day) => sum + day.orders, 0)
  const avgOrderValue = totalOrders > 0 ? totalRevenue / totalOrders : 0
  const avgTableTurnover = data.tablePerformance.length > 0 
    ? data.tablePerformance.reduce((sum, table) => sum + table.turnover, 0) / data.tablePerformance.length 
    : 0

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
      </div>
    )
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-bold text-gray-900">Analytics Dashboard</h2>
        <div className="flex items-center gap-2">
          <Calendar className="w-4 h-4 text-gray-500" />
          <select
            value={dateRange}
            onChange={(e) => setDateRange(e.target.value as '7d' | '30d' | '90d')}
            className="px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
          >
            <option value="7d">Last 7 days</option>
            <option value="30d">Last 30 days</option>
            <option value="90d">Last 90 days</option>
          </select>
        </div>
      </div>

      {/* Key Metrics */}
      <div className="grid grid-cols-4 gap-4">
        <div className="bg-white rounded-lg border shadow-sm p-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600">Total Revenue</p>
              <p className="text-2xl font-bold text-gray-900">${totalRevenue.toLocaleString()}</p>
              <p className="text-xs text-green-600 flex items-center gap-1 mt-1">
                <TrendingUp className="w-3 h-3" />
                +12% from last period
              </p>
            </div>
            <DollarSign className="w-8 h-8 text-blue-600 opacity-20" />
          </div>
        </div>

        <div className="bg-white rounded-lg border shadow-sm p-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600">Total Orders</p>
              <p className="text-2xl font-bold text-gray-900">{totalOrders.toLocaleString()}</p>
              <p className="text-xs text-green-600 flex items-center gap-1 mt-1">
                <TrendingUp className="w-3 h-3" />
                +8% from last period
              </p>
            </div>
            <Users className="w-8 h-8 text-green-600 opacity-20" />
          </div>
        </div>

        <div className="bg-white rounded-lg border shadow-sm p-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600">Avg Order Value</p>
              <p className="text-2xl font-bold text-gray-900">${avgOrderValue.toFixed(2)}</p>
              <p className="text-xs text-green-600 flex items-center gap-1 mt-1">
                <TrendingUp className="w-3 h-3" />
                +4% from last period
              </p>
            </div>
            <DollarSign className="w-8 h-8 text-purple-600 opacity-20" />
          </div>
        </div>

        <div className="bg-white rounded-lg border shadow-sm p-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600">Avg Table Turnover</p>
              <p className="text-2xl font-bold text-gray-900">{avgTableTurnover.toFixed(1)}</p>
              <p className="text-xs text-green-600 flex items-center gap-1 mt-1">
                <TrendingUp className="w-3 h-3" />
                +6% from last period
              </p>
            </div>
            <Clock className="w-8 h-8 text-orange-600 opacity-20" />
          </div>
        </div>
      </div>

      {/* Charts */}
      <div className="grid grid-cols-2 gap-6">
        {/* Daily Revenue */}
        <div className="bg-white rounded-lg border shadow-sm p-4">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Daily Revenue & Orders</h3>
          <ResponsiveContainer width="100%" height={250}>
            <LineChart data={data.dailyRevenue}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="date" />
              <YAxis yAxisId="left" />
              <YAxis yAxisId="right" orientation="right" />
              <Tooltip />
              <Bar yAxisId="left" dataKey="revenue" fill="#3b82f6" />
              <Line yAxisId="right" type="monotone" dataKey="orders" stroke="#10b981" strokeWidth={2} />
            </LineChart>
          </ResponsiveContainer>
        </div>

        {/* Peak Hours */}
        <div className="bg-white rounded-lg border shadow-sm p-4">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Peak Hours</h3>
          <ResponsiveContainer width="100%" height={250}>
            <BarChart data={data.peakHours}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="hour" />
              <YAxis />
              <Tooltip />
              <Bar dataKey="orders" fill="#8b5cf6" />
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Popular Items */}
        <div className="bg-white rounded-lg border shadow-sm p-4">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Popular Items</h3>
          <ResponsiveContainer width="100%" height={250}>
            <BarChart data={data.popularItems} layout="horizontal">
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis type="number" />
              <YAxis dataKey="name" type="category" width={80} />
              <Tooltip />
              <Bar dataKey="orders" fill="#f59e0b" />
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Order Statuses */}
        <div className="bg-white rounded-lg border shadow-sm p-4">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Order Status Distribution</h3>
          <ResponsiveContainer width="100%" height={250}>
            <PieChart>
              <Pie
                data={data.orderStatuses}
                cx="50%"
                cy="50%"
                labelLine={false}
                label={({ status, count }: { status: string; count: number }) => `${status}: ${count}`}
                outerRadius={80}
                fill="#8884d8"
                dataKey="count"
              >
                {data.orderStatuses.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} />
                ))}
              </Pie>
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Table Performance */}
      <div className="bg-white rounded-lg border shadow-sm p-4">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Table Performance</h3>
        <div className="grid grid-cols-6 gap-4">
          {data.tablePerformance.map((table) => (
            <div key={table.tableNumber} className="text-center p-3 border rounded-lg">
              <div className="text-lg font-bold text-gray-900">Table {table.tableNumber}</div>
              <div className="text-sm text-gray-600 mt-1">
                <div>{table.turnover} covers</div>
                <div>${table.revenue.toLocaleString()}</div>
              </div>
              <div className="mt-2 text-xs text-green-600 font-medium">
                ${(table.revenue / table.turnover).toFixed(0)} avg
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
