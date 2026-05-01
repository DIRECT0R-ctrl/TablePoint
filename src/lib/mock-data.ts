import { Restaurant, Table, MenuItem, MenuCategory, Order, OrderItem, OrderWithItems } from './supabase'

// Mock restaurant data
export const mockRestaurant: Restaurant = {
  id: 'mock-restaurant-id',
  name: 'TablePoint Demo Restaurant',
  description: 'A modern dining experience with contactless ordering',
  address: '123 Demo Street, Demo City, DC 12345',
  phone: '(555) 123-4567',
  email: 'demo@tablepoint.com',
  owner_id: 'mock-owner-id',
  created_at: new Date().toISOString(),
  updated_at: new Date().toISOString()
}

// Mock tables data
export const mockTables: Table[] = [
  {
    id: 'table-1',
    restaurant_id: 'mock-restaurant-id',
    table_number: 101,
    capacity: 4,
    position_x: 0,
    position_y: 0,
    status: 'available',
    qr_code_url: 'https://demo-qr.com/table-101',
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString()
  },
  {
    id: 'table-2',
    restaurant_id: 'mock-restaurant-id',
    table_number: 102,
    capacity: 2,
    position_x: 1,
    position_y: 0,
    status: 'occupied',
    qr_code_url: 'https://demo-qr.com/table-102',
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString()
  },
  {
    id: 'table-3',
    restaurant_id: 'mock-restaurant-id',
    table_number: 103,
    capacity: 6,
    position_x: 0,
    position_y: 1,
    status: 'available',
    qr_code_url: 'https://demo-qr.com/table-103',
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString()
  },
  {
    id: 'table-4',
    restaurant_id: 'mock-restaurant-id',
    table_number: 104,
    capacity: 4,
    position_x: 1,
    position_y: 1,
    status: 'reserved',
    qr_code_url: 'https://demo-qr.com/table-104',
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString()
  }
]

// Mock menu categories
export const mockCategories: MenuCategory[] = [
  {
    id: 'cat-1',
    restaurant_id: 'mock-restaurant-id',
    name: 'Appetizers',
    display_order: 1,
    is_active: true,
    created_at: new Date().toISOString()
  },
  {
    id: 'cat-2',
    restaurant_id: 'mock-restaurant-id',
    name: 'Main Courses',
    display_order: 2,
    is_active: true,
    created_at: new Date().toISOString()
  },
  {
    id: 'cat-3',
    restaurant_id: 'mock-restaurant-id',
    name: 'Desserts',
    display_order: 3,
    is_active: true,
    created_at: new Date().toISOString()
  },
  {
    id: 'cat-4',
    restaurant_id: 'mock-restaurant-id',
    name: 'Beverages',
    display_order: 4,
    is_active: true,
    created_at: new Date().toISOString()
  }
]

// Mock menu items
export const mockMenuItems: MenuItem[] = [
  // Appetizers
  {
    id: 'item-1',
    restaurant_id: 'mock-restaurant-id',
    category_id: 'cat-1',
    name: 'Caesar Salad',
    description: 'Fresh romaine lettuce with parmesan cheese and croutons',
    price: 12.99,
    image_url: 'https://images.unsplash.com/photo-1550304943-4f24f04aa0b1?w=400',
    dietary_tags: ['vegetarian'],
    is_available: true,
    preparation_time_minutes: 10,
    display_order: 1,
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString()
  },
  {
    id: 'item-2',
    restaurant_id: 'mock-restaurant-id',
    category_id: 'cat-1',
    name: 'Garlic Bread',
    description: 'Toasted bread with garlic butter and herbs',
    price: 8.99,
    image_url: 'https://images.unsplash.com/photo-1586190848861-99aa4a171e90?w=400',
    dietary_tags: ['vegan'],
    is_available: true,
    preparation_time_minutes: 5,
    display_order: 2,
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString()
  },
  // Main Courses
  {
    id: 'item-3',
    restaurant_id: 'mock-restaurant-id',
    category_id: 'cat-2',
    name: 'Grilled Salmon',
    description: 'Fresh Atlantic salmon with lemon butter sauce',
    price: 24.99,
    image_url: 'https://images.unsplash.com/photo-1467003900945-2925e8d512a4?w=400',
    dietary_tags: ['gluten-free'],
    is_available: true,
    preparation_time_minutes: 20,
    display_order: 1,
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString()
  },
  {
    id: 'item-4',
    restaurant_id: 'mock-restaurant-id',
    category_id: 'cat-2',
    name: 'Classic Burger',
    description: 'Beef patty with lettuce, tomato, and our special sauce',
    price: 16.99,
    image_url: 'https://images.unsplash.com/photo-1568901346375-23c9d0c3b927?w=400',
    dietary_tags: [],
    is_available: true,
    preparation_time_minutes: 15,
    display_order: 2,
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString()
  },
  {
    id: 'item-5',
    restaurant_id: 'mock-restaurant-id',
    category_id: 'cat-2',
    name: 'Pasta Carbonara',
    description: 'Creamy pasta with bacon and parmesan',
    price: 18.99,
    image_url: 'https://images.unsplash.com/photo-1602579098423-c6d5b3c1a7c2?w=400',
    dietary_tags: ['vegetarian'],
    is_available: true,
    preparation_time_minutes: 18,
    display_order: 3,
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString()
  },
  // Desserts
  {
    id: 'item-6',
    restaurant_id: 'mock-restaurant-id',
    category_id: 'cat-3',
    name: 'Chocolate Cake',
    description: 'Rich chocolate cake with vanilla frosting',
    price: 7.99,
    image_url: 'https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=400',
    dietary_tags: ['vegetarian'],
    is_available: true,
    preparation_time_minutes: 5,
    display_order: 1,
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString()
  },
  {
    id: 'item-7',
    restaurant_id: 'mock-restaurant-id',
    category_id: 'cat-3',
    name: 'Ice Cream Sundae',
    description: 'Vanilla ice cream with chocolate sauce and toppings',
    price: 6.99,
    image_url: 'https://images.unsplash.com/photo-1488900128323-21503983a07a?w=400',
    dietary_tags: ['gluten-free', 'vegetarian'],
    is_available: true,
    preparation_time_minutes: 3,
    display_order: 2,
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString()
  },
  // Beverages
  {
    id: 'item-8',
    restaurant_id: 'mock-restaurant-id',
    category_id: 'cat-4',
    name: 'Fresh Orange Juice',
    description: 'Freshly squeezed orange juice',
    price: 4.99,
    image_url: 'https://images.unsplash.com/photo-1600271886745-f6e5e85cbc3e?w=400',
    dietary_tags: ['vegan', 'gluten-free'],
    is_available: true,
    preparation_time_minutes: 2,
    display_order: 1,
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString()
  },
  {
    id: 'item-9',
    restaurant_id: 'mock-restaurant-id',
    category_id: 'cat-4',
    name: 'Coffee',
    description: 'Freshly brewed coffee',
    price: 3.99,
    image_url: 'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=400',
    dietary_tags: ['vegan', 'gluten-free'],
    is_available: true,
    preparation_time_minutes: 3,
    display_order: 2,
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString()
  }
]

// Mock orders
export const mockOrders: OrderWithItems[] = [
  {
    id: 'order-1',
    restaurant_id: 'mock-restaurant-id',
    table_id: 'table-1',
    customer_name: 'John Doe',
    customer_phone: '(555) 123-4567',
    status: 'pending',
    total_amount: 29.98,
    payment_status: 'pending',
    special_instructions: 'Extra napkins please',
    contactless_delivery: true,
    created_at: new Date(Date.now() - 30 * 60000).toISOString(), // 30 minutes ago
    updated_at: new Date(Date.now() - 30 * 60000).toISOString(),
    order_items: [
      {
        id: 'order-item-1',
        order_id: 'order-1',
        menu_item_id: 'item-4',
        quantity: 1,
        unit_price: 16.99,
        special_instructions: 'No onions',
        created_at: new Date(Date.now() - 30 * 60000).toISOString(),
        menu_item: mockMenuItems.find(item => item.id === 'item-4')!
      },
      {
        id: 'order-item-2',
        order_id: 'order-1',
        menu_item_id: 'item-8',
        quantity: 2,
        unit_price: 4.99,
        special_instructions: '',
        created_at: new Date(Date.now() - 30 * 60000).toISOString(),
        menu_item: mockMenuItems.find(item => item.id === 'item-8')!
      }
    ],
    table: mockTables.find(table => table.id === 'table-1')!
  },
  {
    id: 'order-2',
    restaurant_id: 'mock-restaurant-id',
    table_id: 'table-2',
    customer_name: 'Jane Smith',
    customer_phone: '(555) 987-6543',
    status: 'preparing',
    total_amount: 24.99,
    payment_status: 'paid',
    special_instructions: '',
    contactless_delivery: false,
    created_at: new Date(Date.now() - 45 * 60000).toISOString(), // 45 minutes ago
    updated_at: new Date(Date.now() - 20 * 60000).toISOString(),
    order_items: [
      {
        id: 'order-item-3',
        order_id: 'order-2',
        menu_item_id: 'item-3',
        quantity: 1,
        unit_price: 24.99,
        special_instructions: 'Well done',
        created_at: new Date(Date.now() - 45 * 60000).toISOString(),
        menu_item: mockMenuItems.find(item => item.id === 'item-3')!
      }
    ],
    table: mockTables.find(table => table.id === 'table-2')!
  },
  {
    id: 'order-3',
    restaurant_id: 'mock-restaurant-id',
    table_id: 'table-3',
    customer_name: 'Mike Johnson',
    customer_phone: '(555) 456-7890',
    status: 'ready',
    total_amount: 26.98,
    payment_status: 'paid',
    special_instructions: '',
    contactless_delivery: true,
    created_at: new Date(Date.now() - 60 * 60000).toISOString(), // 1 hour ago
    updated_at: new Date(Date.now() - 15 * 60000).toISOString(),
    order_items: [
      {
        id: 'order-item-4',
        order_id: 'order-3',
        menu_item_id: 'item-5',
        quantity: 1,
        unit_price: 18.99,
        special_instructions: '',
        created_at: new Date(Date.now() - 60 * 60000).toISOString(),
        menu_item: mockMenuItems.find(item => item.id === 'item-5')!
      },
      {
        id: 'order-item-5',
        order_id: 'order-3',
        menu_item_id: 'item-9',
        quantity: 2,
        unit_price: 3.99,
        special_instructions: '',
        created_at: new Date(Date.now() - 60 * 60000).toISOString(),
        menu_item: mockMenuItems.find(item => item.id === 'item-9')!
      }
    ],
    table: mockTables.find(table => table.id === 'table-3')!
  }
]

// Mock data service
export class MockDataService {
  static async getRestaurant(id: string): Promise<Restaurant | null> {
    return id === 'mock-restaurant-id' ? mockRestaurant : null
  }

  static async getTable(tableId: string): Promise<Table | null> {
    // First try to find by ID
    let table = mockTables.find(table => table.id === tableId)
    
    // If not found, try to find by table number (for demo URLs like ?table_id=101)
    if (!table) {
      const tableNumber = parseInt(tableId)
      if (!isNaN(tableNumber)) {
        table = mockTables.find(table => table.table_number === tableNumber)
      }
    }
    
    return table || null
  }

  static async getTables(restaurantId: string): Promise<Table[]> {
    return mockTables.filter(table => table.restaurant_id === restaurantId)
  }

  static async getCategories(restaurantId: string): Promise<MenuCategory[]> {
    return mockCategories.filter(cat => cat.restaurant_id === restaurantId)
  }

  static async getMenuItems(restaurantId: string): Promise<MenuItem[]> {
    return mockMenuItems.filter(item => item.restaurant_id === restaurantId)
  }

  static async getOrders(restaurantId: string): Promise<OrderWithItems[]> {
    return mockOrders.filter(order => order.restaurant_id === restaurantId)
  }

  static async updateTableStatus(tableId: string, status: Table['status']): Promise<void> {
    const table = mockTables.find(t => t.id === tableId)
    if (table) {
      table.status = status
      table.updated_at = new Date().toISOString()
    }
  }

  static async updateOrderStatus(orderId: string, status: Order['status']): Promise<void> {
    const order = mockOrders.find(o => o.id === orderId)
    if (order) {
      order.status = status
      order.updated_at = new Date().toISOString()
    }
  }
}
