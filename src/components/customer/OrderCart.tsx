'use client'

import { useState } from 'react'
import { MenuItem } from '@/lib/supabase'
import { Minus, Plus, CreditCard, Shield, X } from 'lucide-react'

interface CartItem {
  item: MenuItem
  quantity: number
}

interface OrderCartProps {
  items: CartItem[]
  total: number
  onUpdateQuantity: (itemId: string, quantity: number) => void
  onRemove: (itemId: string) => void
  onClearCart: () => void
  tableId: string
  restaurantId: string
}

export function OrderCart({ items, total, onUpdateQuantity, onRemove, onClearCart, tableId, restaurantId }: OrderCartProps) {
  const [contactlessDelivery, setContactlessDelivery] = useState(false)
  const [specialInstructions, setSpecialInstructions] = useState('')
  const [isProcessing, setIsProcessing] = useState(false)

  if (items.length === 0) {
    return null
  }

  const handleCheckout = async () => {
    setIsProcessing(true)
    try {
      // Create order and send directly to kitchen
      const orderData = {
        restaurantId,
        tableId,
        items: items.map(({ item, quantity }) => ({
          menuItemId: item.id,
          name: item.name,
          price: item.price,
          quantity,
          specialInstructions: ''
        })),
        total,
        contactlessDelivery,
        specialInstructions,
        customerName: `Table ${tableId}`,
        status: 'pending'
      }

      // Send order to kitchen (mock API call)
      const response = await fetch('/api/orders', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(orderData),
      })

      if (response.ok) {
        const order = await response.json()
        console.log('Order sent to kitchen:', order)
        
        // Clear cart and show success
        onClearCart()
        alert('Order sent to kitchen! Your food is being prepared.')
        
        // Redirect to order tracking page
        window.location.href = `/order-tracking?order_id=${order.id}`
      } else {
        throw new Error('Failed to send order')
      }
    } catch (error) {
      console.error('Order error:', error)
      alert('Failed to send order. Please try again.')
    } finally {
      setIsProcessing(false)
    }
  }

  return (
    <div className="fixed bottom-0 left-0 right-0 bg-white border-t shadow-lg z-50">
      <div className="max-w-4xl mx-auto">
        {/* Cart Header */}
        <div className="p-4 border-b">
          <div className="flex items-center justify-between">
            <h3 className="font-semibold text-gray-900">Your Order ({items.length} items)</h3>
            <span className="text-lg font-bold text-blue-600">${total.toFixed(2)}</span>
          </div>
        </div>

        {/* Cart Items */}
        <div className="max-h-48 overflow-y-auto p-4">
          {items.map(({ item, quantity }) => (
            <div key={item.id} className="flex items-center justify-between py-2">
              <div className="flex-1">
                <h4 className="font-medium text-gray-900">{item.name}</h4>
                <p className="text-sm text-gray-500">${item.price.toFixed(2)} each</p>
              </div>
              
              <div className="flex items-center gap-2">
                <button
                  onClick={() => onUpdateQuantity(item.id, quantity - 1)}
                  className="p-1 rounded-full hover:bg-gray-100"
                >
                  <Minus className="w-4 h-4" />
                </button>
                
                <span className="w-8 text-center font-medium">{quantity}</span>
                
                <button
                  onClick={() => onUpdateQuantity(item.id, quantity + 1)}
                  className="p-1 rounded-full hover:bg-gray-100"
                >
                  <Plus className="w-4 h-4" />
                </button>
                
                <button
                  onClick={() => onRemove(item.id)}
                  className="p-1 rounded-full hover:bg-red-100 ml-2"
                >
                  <X className="w-4 h-4 text-red-500" />
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Order Options */}
        <div className="p-4 border-t space-y-3">
          {/* Contactless Delivery Toggle */}
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Shield className="w-5 h-5 text-green-600" />
              <div>
                <div className="font-medium text-gray-900">Contactless Delivery</div>
                <div className="text-sm text-gray-500">Food placed at table edge</div>
              </div>
            </div>
            <button
              onClick={() => setContactlessDelivery(!contactlessDelivery)}
              className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${
                contactlessDelivery ? 'bg-green-600' : 'bg-gray-200'
              }`}
            >
              <span
                className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                  contactlessDelivery ? 'translate-x-6' : 'translate-x-1'
                }`}
              />
            </button>
          </div>

          {/* Special Instructions */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Special Instructions (optional)
            </label>
            <textarea
              value={specialInstructions}
              onChange={(e) => setSpecialInstructions(e.target.value)}
              placeholder="Allergies, preferences, etc."
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              rows={2}
            />
          </div>
        </div>

        {/* Checkout Button */}
        <div className="p-4 border-t bg-gray-50">
          <button
            onClick={handleCheckout}
            disabled={isProcessing}
            className="w-full bg-green-600 text-white py-3 rounded-lg font-semibold hover:bg-green-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
          >
            <Shield className="w-5 h-5" />
            {isProcessing ? 'Sending Order...' : `Place Order • $${total.toFixed(2)}`}
          </button>
          
          <p className="text-xs text-gray-500 text-center mt-2">
            Order sent directly to kitchen • No payment required
          </p>
        </div>
      </div>
    </div>
  )
}
