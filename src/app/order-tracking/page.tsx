'use client'

import { useEffect, useState } from 'react'
import { useSearchParams } from 'next/navigation'
import { Clock, ChefHat, CheckCircle, Users, Shield } from 'lucide-react'

interface OrderStatus {
  status: 'pending' | 'confirmed' | 'preparing' | 'ready' | 'served'
  message: string
  icon: React.ReactNode
  color: string
}

export default function OrderTrackingPage() {
  const searchParams = useSearchParams()
  const orderId = searchParams.get('order_id')
  
  const [currentStatus, setCurrentStatus] = useState<'pending' | 'confirmed' | 'preparing' | 'ready' | 'served'>('pending')
  const [orderDetails, setOrderDetails] = useState<any>(null)

  const orderStatuses: OrderStatus[] = [
    {
      status: 'pending',
      message: 'Order received - Waiting for kitchen confirmation',
      icon: <Clock className="w-6 h-6" />,
      color: 'text-gray-500'
    },
    {
      status: 'confirmed',
      message: 'Order confirmed - Kitchen is preparing your food',
      icon: <CheckCircle className="w-6 h-6" />,
      color: 'text-blue-500'
    },
    {
      status: 'preparing',
      message: 'Food is being prepared - Almost ready!',
      icon: <ChefHat className="w-6 h-6" />,
      color: 'text-orange-500'
    },
    {
      status: 'ready',
      message: 'Order ready - Server is bringing your food',
      icon: <Users className="w-6 h-6" />,
      color: 'text-green-500'
    },
    {
      status: 'served',
      message: 'Order served - Enjoy your meal!',
      icon: <CheckCircle className="w-6 h-6" />,
      color: 'text-green-600'
    }
  ]

  useEffect(() => {
    if (!orderId) {
      return
    }

    // Mock order details
    setOrderDetails({
      id: orderId,
      tableNumber: '101',
      items: [
        { name: 'Classic Burger', quantity: 1, price: 16.99 },
        { name: 'Fresh Orange Juice', quantity: 2, price: 4.99 }
      ],
      total: 26.97,
      contactlessDelivery: true,
      specialInstructions: 'No onions please',
      createdAt: new Date().toISOString()
    })

    // Simulate order progress
    const statusProgress = ['pending', 'confirmed', 'preparing', 'ready', 'served'] as const
    let currentIndex = 0

    const interval = setInterval(() => {
      if (currentIndex < statusProgress.length - 1) {
        currentIndex++
        setCurrentStatus(statusProgress[currentIndex])
      } else {
        clearInterval(interval)
      }
    }, 8000) // Update every 8 seconds for demo

    return () => clearInterval(interval)
  }, [orderId])

  if (!orderId) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-gray-900 mb-4">Order Not Found</h1>
          <p className="text-gray-600">Please scan the QR code again to place an order.</p>
        </div>
      </div>
    )
  }

  const currentStatusIndex = orderStatuses.findIndex(s => s.status === currentStatus)

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white shadow-sm border-b">
        <div className="max-w-4xl mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <h1 className="text-xl font-bold text-gray-900">Order Tracking</h1>
            <div className="text-sm text-gray-500">
              Order #{orderId?.slice(-8)}
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-4 py-8">
        {/* Order Summary */}
        {orderDetails && (
          <div className="bg-white rounded-lg shadow-sm border p-6 mb-8">
            <h2 className="text-lg font-semibold text-gray-900 mb-4">Order Summary</h2>
            <div className="space-y-3">
              <div className="flex justify-between">
                <span className="text-gray-600">Table:</span>
                <span className="font-medium">{orderDetails.tableNumber}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">Items:</span>
                <span className="font-medium">{orderDetails.items.length}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">Total:</span>
                <span className="font-bold text-lg">${orderDetails.total.toFixed(2)}</span>
              </div>
              {orderDetails.contactlessDelivery && (
                <div className="flex items-center gap-2 text-green-600">
                  <Shield className="w-4 h-4" />
                  <span className="text-sm">Contactless delivery requested</span>
                </div>
              )}
              {orderDetails.specialInstructions && (
                <div className="pt-2 border-t">
                  <div className="text-sm text-gray-600">Special Instructions:</div>
                  <div className="text-sm italic">"{orderDetails.specialInstructions}"</div>
                </div>
              )}
            </div>
          </div>
        )}

        {/* Order Status Timeline */}
        <div className="bg-white rounded-lg shadow-sm border p-6">
          <h2 className="text-lg font-semibold text-gray-900 mb-6">Order Status</h2>
          
          <div className="space-y-6">
            {orderStatuses.map((status, index) => (
              <div
                key={status.status}
                className={`flex items-center gap-4 ${
                  index <= currentStatusIndex ? 'opacity-100' : 'opacity-40'
                }`}
              >
                <div className={`flex-shrink-0 ${status.color}`}>
                  {status.icon}
                </div>
                <div className="flex-1">
                  <div className="font-medium text-gray-900">
                    {status.status.charAt(0).toUpperCase() + status.status.slice(1)}
                  </div>
                  <div className="text-sm text-gray-600">
                    {status.message}
                  </div>
                </div>
                {index < currentStatusIndex && (
                  <div className="flex-shrink-0">
                    <CheckCircle className="w-5 h-5 text-green-500" />
                  </div>
                )}
                {index === currentStatusIndex && (
                  <div className="flex-shrink-0">
                    <div className="w-3 h-3 bg-blue-500 rounded-full animate-pulse"></div>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Contactless Delivery Notice */}
        {orderDetails?.contactlessDelivery && currentStatus === 'ready' && (
          <div className="bg-green-50 border border-green-200 rounded-lg p-4 mt-6">
            <div className="flex items-center gap-3">
              <Shield className="w-6 h-6 text-green-600" />
              <div>
                <h3 className="font-semibold text-green-900">Contactless Delivery</h3>
                <p className="text-green-700 text-sm mt-1">
                  Your order will be placed at the edge of your table. Please clear the front edge for safe delivery.
                </p>
              </div>
            </div>
          </div>
        )}

        {/* Action Buttons */}
        <div className="mt-8 flex gap-4">
          <button
            onClick={() => window.location.href = `/menu?table_id=${orderDetails?.tableNumber}`}
            className="flex-1 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
          >
            Place Another Order
          </button>
          <button
            onClick={() => window.location.href = '/'}
            className="flex-1 px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors"
          >
            Back to Home
          </button>
        </div>
      </div>
    </div>
  )
}
