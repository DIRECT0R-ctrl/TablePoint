'use client'

import { Restaurant } from '@/lib/supabase'
import { ChefHat, Clock, Users } from 'lucide-react'

interface KitchenHeaderProps {
  restaurant: Restaurant | null
}

export function KitchenHeader({ restaurant }: KitchenHeaderProps) {
  const currentTime = new Date().toLocaleTimeString('en-US', { 
    hour: '2-digit', 
    minute: '2-digit' 
  })

  return (
    <div className="bg-white shadow-sm border-b">
      <div className="px-4 py-3">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <ChefHat className="w-6 h-6 text-blue-600" />
            <div>
              <h1 className="text-xl font-bold text-gray-900">
                {restaurant?.name || 'Kitchen Dashboard'}
              </h1>
              <p className="text-sm text-gray-500">Real-time Order Management</p>
            </div>
          </div>
          
          <div className="flex items-center gap-6 text-sm">
            <div className="flex items-center gap-2 text-gray-600">
              <Clock className="w-4 h-4" />
              <span>{currentTime}</span>
            </div>
            
            <div className="flex items-center gap-2 text-gray-600">
              <Users className="w-4 h-4" />
              <span>Kitchen Staff</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
