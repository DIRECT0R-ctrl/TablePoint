'use client'

import { useState } from 'react'
import { MenuItem, MenuCategory } from '@/lib/supabase'
import { Plus, Edit, Trash2, Save, X, Image as ImageIcon } from 'lucide-react'

interface MenuBuilderProps {
  categories: MenuCategory[]
  menuItems: MenuItem[]
  onCategoriesChange: (categories: MenuCategory[]) => void
  onMenuItemsChange: (items: MenuItem[]) => void
}

export function MenuBuilder({ categories, menuItems, onCategoriesChange, onMenuItemsChange }: MenuBuilderProps) {
  const [editingCategory, setEditingCategory] = useState<MenuCategory | null>(null)
  const [editingItem, setEditingItem] = useState<MenuItem | null>(null)
  const [newCategoryName, setNewCategoryName] = useState('')

  const addCategory = async () => {
    if (!newCategoryName.trim()) return
    
    const newCategory: MenuCategory = {
      id: crypto.randomUUID(),
      restaurant_id: 'mock-restaurant-id', // TODO: Get from context
      name: newCategoryName,
      display_order: categories.length,
      is_active: true,
      created_at: new Date().toISOString()
    }
    
    onCategoriesChange([...categories, newCategory])
    setNewCategoryName('')
  }

  const updateCategory = (updatedCategory: MenuCategory) => {
    onCategoriesChange(categories.map(cat => 
      cat.id === updatedCategory.id ? updatedCategory : cat
    ))
    setEditingCategory(null)
  }

  const deleteCategory = (categoryId: string) => {
    onCategoriesChange(categories.filter(cat => cat.id !== categoryId))
    // Also remove items in this category
    onMenuItemsChange(menuItems.filter(item => item.category_id !== categoryId))
  }

  const addMenuItem = (categoryId: string) => {
    const newItem: MenuItem = {
      id: crypto.randomUUID(),
      restaurant_id: 'mock-restaurant-id',
      category_id: categoryId,
      name: 'New Item',
      description: '',
      price: 0,
      image_url: '',
      dietary_tags: [],
      is_available: true,
      preparation_time_minutes: 15,
      display_order: menuItems.filter(item => item.category_id === categoryId).length,
      created_at: new Date().toISOString(),
      updated_at: new Date().toISOString()
    }
    
    onMenuItemsChange([...menuItems, newItem])
    setEditingItem(newItem)
  }

  const updateMenuItem = (updatedItem: MenuItem) => {
    onMenuItemsChange(menuItems.map(item => 
      item.id === updatedItem.id ? updatedItem : item
    ))
    setEditingItem(null)
  }

  const deleteMenuItem = (itemId: string) => {
    onMenuItemsChange(menuItems.filter(item => item.id !== itemId))
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-bold text-gray-900">Menu Builder</h2>
        <div className="flex items-center gap-2">
          <input
            type="text"
            value={newCategoryName}
            onChange={(e) => setNewCategoryName(e.target.value)}
            placeholder="New category name"
            className="px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
            onKeyPress={(e) => e.key === 'Enter' && addCategory()}
          />
          <button
            onClick={addCategory}
            className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors flex items-center gap-2"
          >
            <Plus className="w-4 h-4" />
            Add Category
          </button>
        </div>
      </div>

      {categories.map((category) => (
        <div key={category.id} className="bg-white rounded-lg border shadow-sm">
          <div className="p-4 border-b">
            <div className="flex items-center justify-between">
              {editingCategory?.id === category.id ? (
                <div className="flex items-center gap-2 flex-1">
                  <input
                    type="text"
                    value={editingCategory.name}
                    onChange={(e) => setEditingCategory({ ...editingCategory, name: e.target.value })}
                    className="flex-1 px-2 py-1 border border-gray-300 rounded"
                  />
                  <button
                    onClick={() => updateCategory(editingCategory)}
                    className="p-1 text-green-600 hover:bg-green-50 rounded"
                  >
                    <Save className="w-4 h-4" />
                  </button>
                  <button
                    onClick={() => setEditingCategory(null)}
                    className="p-1 text-gray-600 hover:bg-gray-50 rounded"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>
              ) : (
                <>
                  <h3 className="text-lg font-semibold text-gray-900">{category.name}</h3>
                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => setEditingCategory(category)}
                      className="p-1 text-blue-600 hover:bg-blue-50 rounded"
                    >
                      <Edit className="w-4 h-4" />
                    </button>
                    <button
                      onClick={() => deleteCategory(category.id)}
                      className="p-1 text-red-600 hover:bg-red-50 rounded"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </>
              )}
            </div>
          </div>

          <div className="p-4">
            <div className="flex items-center justify-between mb-4">
              <h4 className="font-medium text-gray-700">Menu Items</h4>
              <button
                onClick={() => addMenuItem(category.id)}
                className="px-3 py-1 bg-green-600 text-white text-sm rounded hover:bg-green-700 transition-colors flex items-center gap-1"
              >
                <Plus className="w-3 h-3" />
                Add Item
              </button>
            </div>

            <div className="space-y-3">
              {menuItems
                .filter(item => item.category_id === category.id)
                .map((item) => (
                  <div key={item.id} className="border rounded-lg p-3">
                    {editingItem?.id === item.id ? (
                      <div className="space-y-3">
                        <div className="grid grid-cols-2 gap-3">
                          <input
                            type="text"
                            value={editingItem.name}
                            onChange={(e) => setEditingItem({ ...editingItem, name: e.target.value })}
                            placeholder="Item name"
                            className="px-3 py-2 border border-gray-300 rounded"
                          />
                          <input
                            type="number"
                            value={editingItem.price}
                            onChange={(e) => setEditingItem({ ...editingItem, price: parseFloat(e.target.value) || 0 })}
                            placeholder="Price"
                            step="0.01"
                            className="px-3 py-2 border border-gray-300 rounded"
                          />
                        </div>
                        <textarea
                          value={editingItem.description || ''}
                          onChange={(e) => setEditingItem({ ...editingItem, description: e.target.value })}
                          placeholder="Description"
                          className="w-full px-3 py-2 border border-gray-300 rounded"
                          rows={2}
                        />
                        <div className="flex items-center gap-2">
                          <label className="flex items-center gap-2">
                            <input
                              type="checkbox"
                              checked={editingItem.is_available}
                              onChange={(e) => setEditingItem({ ...editingItem, is_available: e.target.checked })}
                            />
                            <span className="text-sm">Available</span>
                          </label>
                          <input
                            type="number"
                            value={editingItem.preparation_time_minutes}
                            onChange={(e) => setEditingItem({ ...editingItem, preparation_time_minutes: parseInt(e.target.value) || 15 })}
                            placeholder="Prep time (min)"
                            className="px-2 py-1 border border-gray-300 rounded text-sm w-24"
                          />
                        </div>
                        <div className="flex items-center gap-2">
                          <button
                            onClick={() => updateMenuItem(editingItem)}
                            className="px-3 py-1 bg-green-600 text-white rounded hover:bg-green-700 transition-colors"
                          >
                            Save
                          </button>
                          <button
                            onClick={() => setEditingItem(null)}
                            className="px-3 py-1 bg-gray-600 text-white rounded hover:bg-gray-700 transition-colors"
                          >
                            Cancel
                          </button>
                        </div>
                      </div>
                    ) : (
                      <div className="flex items-center justify-between">
                        <div className="flex-1">
                          <div className="flex items-center gap-3">
                            <h5 className="font-medium text-gray-900">{item.name}</h5>
                            <span className="text-blue-600 font-semibold">${item.price.toFixed(2)}</span>
                            {!item.is_available && (
                              <span className="px-2 py-1 bg-red-100 text-red-700 text-xs rounded">Unavailable</span>
                            )}
                          </div>
                          {item.description && (
                            <p className="text-sm text-gray-600 mt-1">{item.description}</p>
                          )}
                          <div className="flex items-center gap-4 mt-2 text-xs text-gray-500">
                            <span>Prep: {item.preparation_time_minutes}m</span>
                            {item.dietary_tags.length > 0 && (
                              <span>Dietary: {item.dietary_tags.join(', ')}</span>
                            )}
                          </div>
                        </div>
                        <div className="flex items-center gap-2">
                          <button
                            onClick={() => setEditingItem(item)}
                            className="p-1 text-blue-600 hover:bg-blue-50 rounded"
                          >
                            <Edit className="w-4 h-4" />
                          </button>
                          <button
                            onClick={() => deleteMenuItem(item.id)}
                            className="p-1 text-red-600 hover:bg-red-50 rounded"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                      </div>
                    )}
                  </div>
                ))}
              
              {menuItems.filter(item => item.category_id === category.id).length === 0 && (
                <div className="text-center text-gray-500 py-4">
                  No items in this category
                </div>
              )}
            </div>
          </div>
        </div>
      ))}

      {categories.length === 0 && (
        <div className="text-center py-8 text-gray-500">
          <div className="text-lg font-medium mb-2">No categories yet</div>
          <div className="text-sm">Create your first menu category to get started</div>
        </div>
      )}
    </div>
  )
}
