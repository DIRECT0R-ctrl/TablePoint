'use client'

import { MenuItem } from '@/lib/supabase'
import { Plus, Clock, Leaf, Wheat } from 'lucide-react'
import Image from 'next/image'

interface MenuCardProps {
  item: MenuItem
  onAddToCart: () => void
  isInCart: boolean
}

export function MenuCard({ item, onAddToCart, isInCart }: MenuCardProps) {
  const getDietaryIcon = (tag: string) => {
    switch (tag.toLowerCase()) {
      case 'vegan':
        return <Leaf className="w-4 h-4 text-green-600" />
      case 'gluten-free':
        return <Wheat className="w-4 h-4 text-blue-600" />
      default:
        return null
    }
  }

  return (
    <div className="bg-white rounded-lg shadow-sm border overflow-hidden hover:shadow-md transition-shadow">
      {item.image_url && (
        <div className="relative h-48 w-full">
          <Image
            src={item.image_url}
            alt={item.name}
            fill
            className="object-cover"
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          />
        </div>
      )}
      
      <div className="p-4">
        <div className="flex items-start justify-between mb-2">
          <h3 className="text-lg font-semibold text-gray-900">{item.name}</h3>
          <span className="text-lg font-bold text-blue-600">${item.price.toFixed(2)}</span>
        </div>
        
        {item.description && (
          <p className="text-gray-600 text-sm mb-3 line-clamp-2">{item.description}</p>
        )}
        
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            {item.dietary_tags.length > 0 && (
              <div className="flex gap-1">
                {item.dietary_tags.slice(0, 2).map((tag, index) => (
                  <div key={index} className="flex items-center gap-1">
                    {getDietaryIcon(tag)}
                  </div>
                ))}
              </div>
            )}
            
            <div className="flex items-center gap-1 text-gray-500">
              <Clock className="w-4 h-4" />
              <span className="text-xs">{item.preparation_time_minutes}m</span>
            </div>
          </div>
          
          <button
            onClick={onAddToCart}
            className={`px-4 py-2 rounded-lg font-medium transition-colors ${
              isInCart
                ? 'bg-green-100 text-green-700 hover:bg-green-200'
                : 'bg-blue-600 text-white hover:bg-blue-700'
            }`}
          >
            <div className="flex items-center gap-2">
              <Plus className="w-4 h-4" />
              <span>{isInCart ? 'Add More' : 'Add'}</span>
            </div>
          </button>
        </div>
      </div>
    </div>
  )
}
