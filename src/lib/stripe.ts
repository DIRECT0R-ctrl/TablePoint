import { loadStripe } from '@stripe/stripe-js'

// Mock Stripe publishable key for demo
const stripePromise = loadStripe(process.env.NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY || 'pk_test_51234567890abcdef')

export interface PaymentItem {
  name: string
  price: number
  quantity: number
}

export interface PaymentDetails {
  items: PaymentItem[]
  total: number
  customerInfo?: {
    name: string
    phone?: string
    email?: string
  }
  tableId: string
  restaurantId: string
  contactlessDelivery: boolean
  specialInstructions?: string
}

export async function createPaymentSession(paymentDetails: PaymentDetails) {
  try {
    // For demo mode, we'll create a mock checkout session
    // In production, this would call your backend API
    
    const response = await fetch('/api/create-checkout-session', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        items: paymentDetails.items,
        customerInfo: paymentDetails.customerInfo,
        tableId: paymentDetails.tableId,
        restaurantId: paymentDetails.restaurantId,
        contactlessDelivery: paymentDetails.contactlessDelivery,
        specialInstructions: paymentDetails.specialInstructions,
      }),
    })

    if (!response.ok) {
      throw new Error('Failed to create payment session')
    }

    const { sessionId } = await response.json()
    
    // Redirect to Stripe Checkout
    const stripe = await stripePromise
    if (!stripe) {
      throw new Error('Stripe failed to load')
    }

    const { error } = await stripe.redirectToCheckout({ sessionId: sessionId })
    
    if (error) {
      throw new Error(error.message)
    }
    
  } catch (error) {
    console.error('Payment error:', error)
    throw error
  }
}

// Mock payment processing for demo
export async function processMockPayment(paymentDetails: PaymentDetails) {
  // Simulate payment processing delay
  await new Promise(resolve => setTimeout(resolve, 2000))
  
  // Mock successful payment
  return {
    success: true,
    paymentIntentId: `pi_mock_${Date.now()}`,
    orderId: `order_${Date.now()}`,
    message: 'Payment processed successfully!'
  }
}
