'use client'

import { useEffect, useState } from 'react'
import { Restaurant, Table, Order, OrderWithItems } from '@/lib/supabase'
import { MockDataService } from '@/lib/mock-data'
import { FloorPlan } from '@/components/kitchen/FloorPlan'
import { OrderKanban } from '@/components/kitchen/OrderKanban'
import { KitchenHeader } from '@/components/kitchen/KitchenHeader'
import { Loader2, AlertCircle } from 'lucide-react'

export default function KitchenDashboard() {
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [restaurant, setRestaurant] = useState<Restaurant | null>(null)
  const [tables, setTables] = useState<Table[]>([])
  const [orders, setOrders] = useState<OrderWithItems[]>([])
  const [selectedTable, setSelectedTable] = useState<Table | null>(null)

  useEffect(() => {
    async function loadKitchenData() {
      try {
        // Use mock restaurant ID for demo
        const mockRestaurantId = 'mock-restaurant-id'

        // Get restaurant info
        const restaurantData = await MockDataService.getRestaurant(mockRestaurantId)

        // Get tables
        const tablesData = await MockDataService.getTables(mockRestaurantId)

        // Get orders with items
        const ordersData = await MockDataService.getOrders(mockRestaurantId)

        setRestaurant(restaurantData)
        setTables(tablesData)
        setOrders(ordersData)

      } catch (err) {
        setError(err instanceof Error ? err.message : 'Failed to load kitchen data')
      } finally {
        setLoading(false)
      }
    }

    loadKitchenData()

    // For demo mode, we'll skip real-time subscriptions
    // In production, this would use Supabase real-time features
    return () => {
      // Cleanup if needed
    }
  }, [])

  const updateOrderStatus = async (orderId: string, newStatus: Order['status']) => {
    try {
      await MockDataService.updateOrderStatus(orderId, newStatus)

      // Update local state
      setOrders(prev => prev.map(order =>
        order.id === orderId ? { ...order, status: newStatus } : order
      ))

    } catch (err) {
      console.error('Failed to update order status:', err)
    }
  }

  const confirmSafeDrop = async (orderId: string) => {
    try {
      // TODO: Implement notification to customer
      await updateOrderStatus(orderId, 'served')
    } catch (err) {
      console.error('Failed to confirm safe drop:', err)
    }
  }

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <Loader2 className="w-8 h-8 animate-spin text-blue-600" />
      </div>
    )
  }

  if (error) {
    return (
      <div className="min-h-screen flex items-center justify-center p-4">
        <div className="text-center max-w-md">
          <AlertCircle className="w-12 h-12 text-red-500 mx-auto mb-4" />
          <h1 className="text-xl font-bold text-gray-900 mb-2">Kitchen Dashboard Error</h1>
          <p className="text-gray-600">{error}</p>
        </div>
      </div>
    )
  }

  // Group orders by status for Kanban view
  const ordersByStatus = {
    pending: orders.filter(order => order.status === 'pending'),
    confirmed: orders.filter(order => order.status === 'confirmed'),
    preparing: orders.filter(order => order.status === 'preparing'),
    ready: orders.filter(order => order.status === 'ready')
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <KitchenHeader restaurant={restaurant} />
      
      <div className="flex h-[calc(100vh-64px)]">
        {/* Floor Plan */}
        <div className="w-1/2 border-r bg-white p-4">
          <h2 className="text-lg font-semibold text-gray-900 mb-4">Floor Plan</h2>
          <FloorPlan
            tables={tables}
            orders={orders}
            onTableSelect={setSelectedTable}
            selectedTable={selectedTable}
          />
        </div>

        {/* Order Kanban */}
        <div className="w-1/2 bg-gray-50 p-4">
          <h2 className="text-lg font-semibold text-gray-900 mb-4">Orders</h2>
          <OrderKanban
            ordersByStatus={ordersByStatus}
            onUpdateStatus={updateOrderStatus}
            onConfirmSafeDrop={confirmSafeDrop}
          />
        </div>
      </div>
    </div>
  )
}
