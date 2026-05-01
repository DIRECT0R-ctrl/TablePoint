'use client'

import { useEffect, useState } from 'react'
import { useSearchParams } from 'next/navigation'
import { Restaurant, Table, MenuItem, MenuCategory } from '@/lib/supabase'
import { MockDataService } from '@/lib/mock-data'
import { MenuCard } from '@/components/customer/MenuCard'
import { OrderCart } from '@/components/customer/OrderCart'
import { TableHeader } from '@/components/customer/TableHeader'
import { Loader2, AlertCircle } from 'lucide-react'

export default function MenuPage() {
  const searchParams = useSearchParams()
  const tableId = searchParams.get('table_id')
  
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [table, setTable] = useState<Table | null>(null)
  const [restaurant, setRestaurant] = useState<Restaurant | null>(null)
  const [categories, setCategories] = useState<MenuCategory[]>([])
  const [menuItems, setMenuItems] = useState<MenuItem[]>([])
  const [cart, setCart] = useState<Array<{item: MenuItem, quantity: number}>>([])

  useEffect(() => {
    if (!tableId) {
      setError('No table ID provided')
      setLoading(false)
      return
    }

    async function loadMenuData() {
      try {
        // For demo mode, we'll use a mock table ID if none provided
        const demoTableId = tableId || 'table-1'
        
        // Get table info
        const tableData = await MockDataService.getTable(demoTableId)
        if (!tableData) throw new Error('Table not found')

        // Get restaurant info
        const restaurantData = await MockDataService.getRestaurant(tableData.restaurant_id)
        if (!restaurantData) throw new Error('Restaurant not found')

        // Get menu categories
        const categoriesData = await MockDataService.getCategories(restaurantData.id)

        // Get menu items
        const itemsData = await MockDataService.getMenuItems(restaurantData.id)

        setTable(tableData)
        setRestaurant(restaurantData)
        setCategories(categoriesData)
        setMenuItems(itemsData)

        // Update table status to 'occupied' when customer accesses menu
        await MockDataService.updateTableStatus(demoTableId, 'occupied')

      } catch (err) {
        setError(err instanceof Error ? err.message : 'Failed to load menu')
      } finally {
        setLoading(false)
      }
    }

    loadMenuData()
  }, [tableId])

  const addToCart = (item: MenuItem) => {
    setCart(prev => {
      const existing = prev.find(cartItem => cartItem.item.id === item.id)
      if (existing) {
        return prev.map(cartItem =>
          cartItem.item.id === item.id
            ? { ...cartItem, quantity: cartItem.quantity + 1 }
            : cartItem
        )
      }
      return [...prev, { item, quantity: 1 }]
    })
  }

  const removeFromCart = (itemId: string) => {
    setCart(prev => prev.filter(cartItem => cartItem.item.id !== itemId))
  }

  const updateQuantity = (itemId: string, quantity: number) => {
    if (quantity <= 0) {
      removeFromCart(itemId)
      return
    }
    setCart(prev =>
      prev.map(cartItem =>
        cartItem.item.id === itemId
          ? { ...cartItem, quantity }
          : cartItem
      )
    )
  }

  const getCartTotal = () => {
    return cart.reduce((total, { item, quantity }) => total + (item.price * quantity), 0)
  }

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <Loader2 className="w-8 h-8 animate-spin text-blue-600" />
      </div>
    )
  }

  if (error || !restaurant || !table) {
    return (
      <div className="min-h-screen flex items-center justify-center p-4">
        <div className="text-center max-w-md">
          <AlertCircle className="w-12 h-12 text-red-500 mx-auto mb-4" />
          <h1 className="text-xl font-bold text-gray-900 mb-2">Unable to Load Menu</h1>
          <p className="text-gray-600">{error || 'Restaurant or table not found'}</p>
        </div>
      </div>
    )
  }

  // Group menu items by category
  const itemsByCategory = categories.map(category => ({
    category,
    items: menuItems.filter(item => item.category_id === category.id)
  })).filter(({ items }) => items.length > 0)

  return (
    <div className="min-h-screen bg-gray-50">
      <TableHeader restaurant={restaurant} table={table} />
      
      <div className="pb-24">
        <div className="max-w-4xl mx-auto p-4">
          <h1 className="text-2xl font-bold text-gray-900 mb-6">Menu</h1>
          
          {itemsByCategory.map(({ category, items }) => (
            <div key={category.id} className="mb-8">
              <h2 className="text-xl font-semibold text-gray-800 mb-4">{category.name}</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {items.map(item => (
                  <MenuCard
                    key={item.id}
                    item={item}
                    onAddToCart={() => addToCart(item)}
                    isInCart={cart.some(cartItem => cartItem.item.id === item.id)}
                  />
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>

      <OrderCart
        items={cart}
        total={getCartTotal()}
        onUpdateQuantity={updateQuantity}
        onRemove={removeFromCart}
        onClearCart={() => setCart([])}
        tableId={table.id}
        restaurantId={restaurant.id}
      />
    </div>
  )
}
