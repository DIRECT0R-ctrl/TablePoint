'use client'

import { Restaurant } from '@/lib/supabase'
import { Settings, LogOut } from 'lucide-react'

interface AdminHeaderProps {
  restaurant: Restaurant | null
}

export function AdminHeader({ restaurant }: AdminHeaderProps) {
  return (
    <div className="bg-white shadow-sm border-b">
      <div className="px-6 py-3">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-xl font-bold text-gray-900">
              {restaurant?.name || 'Admin Portal'}
            </h1>
            <p className="text-sm text-gray-500">Restaurant Management Dashboard</p>
          </div>
          
          <div className="flex items-center gap-4">
            <button className="p-2 hover:bg-gray-100 rounded-lg transition-colors">
              <Settings className="w-5 h-5 text-gray-600" />
            </button>
            <button className="p-2 hover:bg-gray-100 rounded-lg transition-colors">
              <LogOut className="w-5 h-5 text-gray-600" />
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}
