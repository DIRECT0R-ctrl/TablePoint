import { NextRequest, NextResponse } from 'next/server'

export async function POST(request: NextRequest) {
  try {
    const orderData = await request.json()
    
    // Create a new order with mock data
    const newOrder = {
      id: `order_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`,
      restaurantId: orderData.restaurantId,
      tableId: orderData.tableId,
      customerName: orderData.customerName,
      customerPhone: orderData.customerPhone || '',
      status: 'pending',
      totalAmount: orderData.total,
      paymentStatus: 'pending', // No payment required
      specialInstructions: orderData.specialInstructions || '',
      contactlessDelivery: orderData.contactlessDelivery || false,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      orderItems: orderData.items.map((item: any, index: number) => ({
        id: `order_item_${Date.now()}_${index}`,
        orderId: `order_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`,
        menuItemId: item.menuItemId,
        quantity: item.quantity,
        unitPrice: item.price,
        specialInstructions: item.specialInstructions || '',
        createdAt: new Date().toISOString()
      }))
    }

    // In a real application, this would save to database
    // For demo, we'll just return the created order
    console.log('New order created:', newOrder)

    return NextResponse.json(newOrder)
  } catch (error) {
    console.error('Order creation error:', error)
    return NextResponse.json(
      { error: 'Failed to create order' },
      { status: 500 }
    )
  }
}

export async function GET(request: NextRequest) {
  try {
    // In a real application, this would fetch from database
    // For demo, return mock orders
    const mockOrders = [
      {
        id: 'order_demo_1',
        restaurantId: 'mock-restaurant-id',
        tableId: 'table-1',
        customerName: 'Table 101',
        status: 'preparing',
        totalAmount: 29.98,
        paymentStatus: 'pending',
        specialInstructions: 'Extra napkins please',
        contactlessDelivery: true,
        createdAt: new Date(Date.now() - 30 * 60000).toISOString(),
        updatedAt: new Date(Date.now() - 15 * 60000).toISOString()
      }
    ]

    return NextResponse.json(mockOrders)
  } catch (error) {
    console.error('Orders fetch error:', error)
    return NextResponse.json(
      { error: 'Failed to fetch orders' },
      { status: 500 }
    )
  }
}
