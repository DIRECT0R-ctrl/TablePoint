'use client'

import { Table, OrderWithItems } from '@/lib/supabase'
import { cn } from '@/lib/utils'

interface FloorPlanProps {
  tables: Table[]
  orders: OrderWithItems[]
  onTableSelect: (table: Table | null) => void
  selectedTable: Table | null
}

export function FloorPlan({ tables, orders, onTableSelect, selectedTable }: FloorPlanProps) {
  // Get table status based on orders
  const getTableStatus = (table: Table) => {
    const tableOrders = orders.filter(order => order.table_id === table.id)
    
    if (tableOrders.length === 0) return table.status
    
    // Get the most recent order status
    const latestOrder = tableOrders.reduce((latest, order) => 
      new Date(order.created_at) > new Date(latest.created_at) ? order : latest
    )
    
    return latestOrder.status
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'available':
        return 'bg-gray-100 border-gray-300 text-gray-700'
      case 'occupied':
        return 'bg-blue-100 border-blue-300 text-blue-700'
      case 'pending':
        return 'bg-red-100 border-red-300 text-red-700'
      case 'confirmed':
        return 'bg-orange-100 border-orange-300 text-orange-700'
      case 'preparing':
        return 'bg-yellow-100 border-yellow-300 text-yellow-700'
      case 'ready':
        return 'bg-green-100 border-green-300 text-green-700'
      case 'served':
        return 'bg-gray-100 border-gray-300 text-gray-700'
      default:
        return 'bg-gray-100 border-gray-300 text-gray-700'
    }
  }

  const getStatusText = (status: string) => {
    switch (status) {
      case 'available':
        return 'Available'
      case 'occupied':
        return 'Browsing'
      case 'pending':
        return 'New Order'
      case 'confirmed':
        return 'Confirmed'
      case 'preparing':
        return 'Cooking'
      case 'ready':
        return 'Ready'
      case 'served':
        return 'Served'
      default:
        return status
    }
  }

  // Calculate grid layout based on table positions
  const gridCols = Math.max(Math.ceil(Math.sqrt(tables.length)), 4)
  const gridRows = Math.ceil(tables.length / gridCols)

  return (
    <div className="relative">
      {/* Restaurant Layout */}
      <div 
        className="relative bg-gray-50 rounded-lg border-2 border-dashed border-gray-300 p-4"
        style={{
          minHeight: `${gridRows * 120}px`,
          display: 'grid',
          gridTemplateColumns: `repeat(${gridCols}, 1fr)`,
          gap: '16px'
        }}
      >
        {tables.map((table) => {
          const status = getTableStatus(table)
          const tableOrders = orders.filter(order => order.table_id === table.id)
          const isSelected = selectedTable?.id === table.id
          
          return (
            <div
              key={table.id}
              onClick={() => onTableSelect(isSelected ? null : table)}
              className={cn(
                'relative cursor-pointer rounded-lg border-2 p-3 transition-all hover:shadow-md',
                getStatusColor(status),
                isSelected && 'ring-2 ring-blue-500 ring-offset-2'
              )}
            >
              {/* Table Number */}
              <div className="font-bold text-lg mb-1">
                Table {table.table_number}
              </div>
              
              {/* Capacity */}
              <div className="text-sm opacity-75 mb-2">
                {table.capacity} seats
              </div>
              
              {/* Status */}
              <div className="text-sm font-medium">
                {getStatusText(status)}
              </div>
              
              {/* Order Count Badge */}
              {tableOrders.length > 0 && (
                <div className="absolute -top-2 -right-2 bg-red-500 text-white rounded-full w-6 h-6 flex items-center justify-center text-xs font-bold">
                  {tableOrders.length}
                </div>
              )}
              
              {/* Contactless Delivery Indicator */}
              {tableOrders.some(order => order.contactless_delivery) && (
                <div className="absolute top-1 right-1">
                  <div className="w-2 h-2 bg-green-500 rounded-full" title="Contactless delivery requested" />
                </div>
              )}
            </div>
          )
        })}
        
        {/* Empty state */}
        {tables.length === 0 && (
          <div className="col-span-full text-center py-8 text-gray-500">
            <div className="text-lg font-medium mb-2">No tables configured</div>
            <div className="text-sm">Add tables in the admin portal to get started</div>
          </div>
        )}
      </div>
      
      {/* Legend */}
      <div className="mt-4 flex flex-wrap gap-4 text-xs">
        <div className="flex items-center gap-2">
          <div className="w-4 h-4 bg-gray-100 border border-gray-300 rounded"></div>
          <span>Available</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-4 h-4 bg-blue-100 border border-blue-300 rounded"></div>
          <span>Browsing</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-4 h-4 bg-red-100 border border-red-300 rounded"></div>
          <span>New Order</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-4 h-4 bg-yellow-100 border border-yellow-300 rounded"></div>
          <span>Cooking</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-4 h-4 bg-green-100 border border-green-300 rounded"></div>
          <span>Ready</span>
        </div>
      </div>
    </div>
  )
}
