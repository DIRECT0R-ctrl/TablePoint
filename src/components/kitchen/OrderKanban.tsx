'use client'

import { OrderWithItems } from '@/lib/supabase'
import { Clock, Users, CheckCircle, Shield, ChefHat } from 'lucide-react'

interface OrderKanbanProps {
  ordersByStatus: {
    pending: OrderWithItems[]
    confirmed: OrderWithItems[]
    preparing: OrderWithItems[]
    ready: OrderWithItems[]
  }
  onUpdateStatus: (orderId: string, status: OrderWithItems['status']) => void
  onConfirmSafeDrop: (orderId: string) => void
}

export function OrderKanban({ ordersByStatus, onUpdateStatus, onConfirmSafeDrop }: OrderKanbanProps) {
  const statusColumns = [
    {
      id: 'pending',
      title: 'New Orders',
      icon: <Clock className="w-4 h-4" />,
      color: 'border-red-200 bg-red-50',
      orders: ordersByStatus.pending
    },
    {
      id: 'confirmed',
      title: 'Confirmed',
      icon: <CheckCircle className="w-4 h-4" />,
      color: 'border-orange-200 bg-orange-50',
      orders: ordersByStatus.confirmed
    },
    {
      id: 'preparing',
      title: 'Cooking',
      icon: <ChefHat className="w-4 h-4" />,
      color: 'border-yellow-200 bg-yellow-50',
      orders: ordersByStatus.preparing
    },
    {
      id: 'ready',
      title: 'Ready to Serve',
      icon: <Users className="w-4 h-4" />,
      color: 'border-green-200 bg-green-50',
      orders: ordersByStatus.ready
    }
  ]

  const getNextStatus = (currentStatus: string): OrderWithItems['status'] => {
    switch (currentStatus) {
      case 'pending': return 'confirmed'
      case 'confirmed': return 'preparing'
      case 'preparing': return 'ready'
      case 'ready': return 'served'
      default: return currentStatus as OrderWithItems['status']
    }
  }

  const formatTime = (dateString: string) => {
    const date = new Date(dateString)
    return date.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' })
  }

  const OrderCard = ({ order }: { order: OrderWithItems }) => {
    const totalItems = order.order_items.reduce((sum, item) => sum + item.quantity, 0)
    
    return (
      <div className="bg-white rounded-lg border shadow-sm p-3 mb-3">
        {/* Order Header */}
        <div className="flex items-center justify-between mb-2">
          <div>
            <div className="font-semibold text-gray-900">
              Table {order.table?.table_number}
            </div>
            <div className="text-xs text-gray-500">
              {formatTime(order.created_at)}
            </div>
          </div>
          <div className="text-lg font-bold text-blue-600">
            ${order.total_amount.toFixed(2)}
          </div>
        </div>

        {/* Order Items */}
        <div className="mb-3">
          <div className="text-sm text-gray-600 mb-1">
            {totalItems} {totalItems === 1 ? 'item' : 'items'}
          </div>
          <div className="space-y-1">
            {order.order_items.slice(0, 3).map((item) => (
              <div key={item.id} className="text-xs text-gray-600">
                {item.quantity}x {item.menu_item.name}
              </div>
            ))}
            {order.order_items.length > 3 && (
              <div className="text-xs text-gray-400">
                +{order.order_items.length - 3} more items
              </div>
            )}
          </div>
        </div>

        {/* Contactless Delivery Indicator */}
        {order.contactless_delivery && (
          <div className="flex items-center gap-1 text-green-600 mb-2">
            <Shield className="w-3 h-3" />
            <span className="text-xs">Contactless delivery</span>
          </div>
        )}

        {/* Special Instructions */}
        {order.special_instructions && (
          <div className="text-xs text-gray-500 italic mb-2 p-2 bg-gray-50 rounded">
            "{order.special_instructions}"
          </div>
        )}

        {/* Action Buttons */}
        <div className="flex gap-2">
          {order.status !== 'ready' && (
            <button
              onClick={() => onUpdateStatus(order.id, getNextStatus(order.status))}
              className="flex-1 px-2 py-1 bg-blue-600 text-white text-xs rounded hover:bg-blue-700 transition-colors"
            >
              {order.status === 'pending' && 'Confirm'}
              {order.status === 'confirmed' && 'Start Cooking'}
              {order.status === 'preparing' && 'Mark Ready'}
            </button>
          )}
          
          {order.status === 'ready' && (
            <button
              onClick={() => onConfirmSafeDrop(order.id)}
              className="flex-1 px-2 py-1 bg-green-600 text-white text-xs rounded hover:bg-green-700 transition-colors flex items-center justify-center gap-1"
            >
              <Shield className="w-3 h-3" />
              Safe Drop
            </button>
          )}
        </div>
      </div>
    )
  }

  return (
    <div className="flex gap-4 h-full overflow-x-auto">
      {statusColumns.map((column) => (
        <div key={column.id} className="flex-1 min-w-0">
          <div className={`${column.color} rounded-lg border p-3 h-full flex flex-col`}>
            {/* Column Header */}
            <div className="flex items-center gap-2 mb-3">
              {column.icon}
              <h3 className="font-semibold text-gray-900">{column.title}</h3>
              <span className="bg-white px-2 py-1 rounded text-xs font-medium">
                {column.orders.length}
              </span>
            </div>

            {/* Orders List */}
            <div className="flex-1 overflow-y-auto">
              {column.orders.length === 0 ? (
                <div className="text-center text-gray-500 text-sm py-4">
                  No orders
                </div>
              ) : (
                column.orders.map((order) => (
                  <OrderCard key={order.id} order={order} />
                ))
              )}
            </div>
          </div>
        </div>
      ))}
    </div>
  )
}
