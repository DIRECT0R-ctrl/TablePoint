'use client'

import { Restaurant, Table } from '@/lib/supabase'
import { Clock, Users, MapPin } from 'lucide-react'

interface TableHeaderProps {
  restaurant: Restaurant
  table: Table
}

export function TableHeader({ restaurant, table }: TableHeaderProps) {
  return (
    <div className="bg-white shadow-sm border-b">
      <div className="max-w-4xl mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-xl font-bold text-gray-900">{restaurant.name}</h1>
            <div className="flex items-center gap-4 mt-1 text-sm text-gray-600">
              {restaurant.address && (
                <div className="flex items-center gap-1">
                  <MapPin className="w-4 h-4" />
                  <span>{restaurant.address}</span>
                </div>
              )}
              <div className="flex items-center gap-1">
                <Users className="w-4 h-4" />
                <span>Table {table.table_number}</span>
              </div>
              <div className="flex items-center gap-1">
                <Clock className="w-4 h-4" />
                <span>Capacity: {table.capacity}</span>
              </div>
            </div>
          </div>
          
          <div className="text-right">
            <div className="text-sm text-gray-500">Scan & Order</div>
            <div className="text-xs text-gray-400">Contactless Dining</div>
          </div>
        </div>
      </div>
    </div>
  )
}
