import { NextRequest, NextResponse } from 'next/server'
import Stripe from 'stripe'

// Mock Stripe for demo - in production use real Stripe secret key
const stripe = new Stripe(process.env.STRIPE_SECRET_KEY || 'sk_test_51234567890abcdef', {
  apiVersion: '2024-06-20',
})

export async function POST(request: NextRequest) {
  try {
    const { items, customerInfo, tableId, restaurantId, contactlessDelivery, specialInstructions } = await request.json()

    // Create line items for Stripe Checkout
    const lineItems = items.map((item: any) => ({
      price_data: {
        currency: 'usd',
        product_data: {
          name: item.name,
          description: `Table ${tableId} - ${contactlessDelivery ? 'Contactless' : 'Regular'} delivery`,
        },
        unit_amount: Math.round(item.price * 100), // Convert to cents
      },
      quantity: item.quantity,
    }))

    // Create Stripe Checkout Session
    const session = await stripe.checkout.sessions.create({
      payment_method_types: ['card', 'apple_pay', 'google_pay'],
      line_items: lineItems,
      mode: 'payment',
      success_url: `${process.env.NEXT_PUBLIC_BASE_URL || 'http://localhost:3000'}/payment/success?session_id={CHECKOUT_SESSION_ID}`,
      cancel_url: `${process.env.NEXT_PUBLIC_BASE_URL || 'http://localhost:3000'}/menu?table_id=${tableId}`,
      metadata: {
        tableId,
        restaurantId,
        contactlessDelivery: contactlessDelivery.toString(),
        specialInstructions: specialInstructions || '',
        customerName: customerInfo?.name || '',
        customerPhone: customerInfo?.phone || '',
      },
      customer_email: customerInfo?.email,
      billing_address_collection: 'auto',
      shipping_address_collection: {
        allowed_countries: ['US', 'CA', 'GB'],
      },
    })

    return NextResponse.json({ sessionId: session.id })
  } catch (error) {
    console.error('Stripe checkout session error:', error)
    return NextResponse.json(
      { error: 'Failed to create checkout session' },
      { status: 500 }
    )
  }
}
