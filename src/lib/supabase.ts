import { createClient } from '@supabase/supabase-js'

// Mock configuration for demo mode
const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL || 'https://demo.supabase.co'
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || 'demo-key'

// Create a mock client for demo purposes
export const supabase = createClient(supabaseUrl, supabaseAnonKey)

// Database types
export interface Restaurant {
  id: string
  name: string
  description?: string
  address?: string
  phone?: string
  email?: string
  owner_id: string
  created_at: string
  updated_at: string
}

export interface Table {
  id: string
  restaurant_id: string
  table_number: number
  capacity: number
  position_x: number
  position_y: number
  status: 'available' | 'occupied' | 'reserved' | 'cleaning'
  qr_code_url?: string
  created_at: string
  updated_at: string
}

export interface MenuCategory {
  id: string
  restaurant_id: string
  name: string
  display_order: number
  is_active: boolean
  created_at: string
}

export interface MenuItem {
  id: string
  restaurant_id: string
  category_id?: string
  name: string
  description?: string
  price: number
  image_url?: string
  dietary_tags: string[]
  is_available: boolean
  preparation_time_minutes: number
  display_order: number
  created_at: string
  updated_at: string
}

export interface Order {
  id: string
  restaurant_id: string
  table_id: string
  customer_name?: string
  customer_phone?: string
  status: 'pending' | 'confirmed' | 'preparing' | 'ready' | 'served' | 'cancelled'
  total_amount: number
  payment_status: 'pending' | 'paid' | 'refunded'
  payment_intent_id?: string
  special_instructions?: string
  contactless_delivery: boolean
  created_at: string
  updated_at: string
}

export interface OrderItem {
  id: string
  order_id: string
  menu_item_id: string
  quantity: number
  unit_price: number
  special_instructions?: string
  created_at: string
}

export interface OrderStatusTimeline {
  id: string
  order_id: string
  status: string
  notes?: string
  created_by?: string
  created_at: string
}

export interface Staff {
  id: string
  restaurant_id: string
  user_id: string
  role: 'owner' | 'manager' | 'server' | 'chef' | 'host'
  is_active: boolean
  created_at: string
}

// Database joins with expanded data
export interface OrderWithItems extends Order {
  order_items: (OrderItem & {
    menu_item: MenuItem
  })[]
  table: Table
}

export interface TableWithOrders extends Table {
  orders?: Order[]
}
