'use client'

import { useEffect, useState } from 'react'
import { Restaurant, MenuItem, MenuCategory, Table } from '@/lib/supabase'
import { MockDataService } from '@/lib/mock-data'
import { AdminHeader } from '@/components/admin/AdminHeader'
import { MenuBuilder } from '@/components/admin/MenuBuilder'
import { TableManager } from '@/components/admin/TableManager'
import { QRGenerator } from '@/components/admin/QRGenerator'
import { Analytics } from '@/components/admin/Analytics'
import { Loader2, AlertCircle } from 'lucide-react'

type AdminTab = 'menu' | 'tables' | 'qr' | 'analytics'

export default function AdminPortal() {
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [restaurant, setRestaurant] = useState<Restaurant | null>(null)
  const [activeTab, setActiveTab] = useState<AdminTab>('menu')
  const [menuItems, setMenuItems] = useState<MenuItem[]>([])
  const [categories, setCategories] = useState<MenuCategory[]>([])
  const [tables, setTables] = useState<Table[]>([])

  useEffect(() => {
    async function loadAdminData() {
      try {
        // Use mock restaurant ID for demo
        const mockRestaurantId = 'mock-restaurant-id'

        // Get restaurant info
        const restaurantData = await MockDataService.getRestaurant(mockRestaurantId)

        // Get menu categories
        const categoriesData = await MockDataService.getCategories(mockRestaurantId)

        // Get menu items
        const itemsData = await MockDataService.getMenuItems(mockRestaurantId)

        // Get tables
        const tablesData = await MockDataService.getTables(mockRestaurantId)

        setRestaurant(restaurantData)
        setCategories(categoriesData)
        setMenuItems(itemsData)
        setTables(tablesData)

      } catch (err) {
        setError(err instanceof Error ? err.message : 'Failed to load admin data')
      } finally {
        setLoading(false)
      }
    }

    loadAdminData()
  }, [])

  const tabs = [
    { id: 'menu' as AdminTab, label: 'Menu Builder', icon: '📝' },
    { id: 'tables' as AdminTab, label: 'Tables', icon: '🪑' },
    { id: 'qr' as AdminTab, label: 'QR Codes', icon: '📱' },
    { id: 'analytics' as AdminTab, label: 'Analytics', icon: '📊' }
  ]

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
          <h1 className="text-xl font-bold text-gray-900 mb-2">Admin Portal Error</h1>
          <p className="text-gray-600">{error}</p>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <AdminHeader restaurant={restaurant} />
      
      <div className="flex h-[calc(100vh-64px)]">
        {/* Sidebar */}
        <div className="w-64 bg-white border-r">
          <nav className="p-4">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`w-full text-left px-4 py-3 rounded-lg mb-2 transition-colors ${
                  activeTab === tab.id
                    ? 'bg-blue-50 text-blue-700 border-l-4 border-blue-700'
                    : 'hover:bg-gray-50 text-gray-700'
                }`}
              >
                <div className="flex items-center gap-3">
                  <span className="text-xl">{tab.icon}</span>
                  <span className="font-medium">{tab.label}</span>
                </div>
              </button>
            ))}
          </nav>
        </div>

        {/* Main Content */}
        <div className="flex-1 p-6">
          {activeTab === 'menu' && (
            <MenuBuilder
              categories={categories}
              menuItems={menuItems}
              onCategoriesChange={setCategories}
              onMenuItemsChange={setMenuItems}
            />
          )}
          
          {activeTab === 'tables' && (
            <TableManager
              tables={tables}
              onTablesChange={setTables}
            />
          )}
          
          {activeTab === 'qr' && (
            <QRGenerator
              tables={tables}
              restaurant={restaurant}
            />
          )}
          
          {activeTab === 'analytics' && (
            <Analytics
              restaurantId={restaurant?.id}
            />
          )}
        </div>
      </div>
    </div>
  )
}
