import { NextResponse } from 'next/server'
import Stripe from 'stripe'

const stripeKey = process.env.STRIPE_SECRET_KEY || 'sk_test_placeholder'
const stripe = new Stripe(stripeKey, {
  apiVersion: '2025-11-17.clover',
})

const PLANS = {
  starter: {
    name: 'Starter',
    priceMonthly: 'price_starter_monthly',
    priceAnnual: 'price_starter_annual',
  },
  pro: {
    name: 'Pro',
    priceMonthly: 'price_pro_monthly',
    priceAnnual: 'price_pro_annual',
  },
  business: {
    name: 'Business',
    priceMonthly: 'price_business_monthly',
    priceAnnual: 'price_business_annual',
  },
  enterprise: {
    name: 'Enterprise',
    priceMonthly: 'price_enterprise_monthly',
    priceAnnual: 'price_enterprise_annual',
  },
}

export async function POST(request: Request) {
  try {
    const { plan, interval } = await request.json()

    if (!plan || !interval) {
      return NextResponse.json(
        { error: 'Missing plan or interval' },
        { status: 400 }
      )
    }

    const selectedPlan = PLANS[plan as keyof typeof PLANS]
    if (!selectedPlan) {
      return NextResponse.json(
        { error: 'Invalid plan' },
        { status: 400 }
      )
    }

    const priceId = interval === 'annual' ? selectedPlan.priceAnnual : selectedPlan.priceMonthly

    const session = await stripe.checkout.sessions.create({
      payment_method_types: ['card'],
      line_items: [
        {
          price: priceId,
          quantity: 1,
        },
      ],
      mode: 'subscription',
      success_url: `${process.env.NEXT_PUBLIC_URL}/dashboard?success=true`,
      cancel_url: `${process.env.NEXT_PUBLIC_URL}/pricing?canceled=true`,
    })

    return NextResponse.json({ sessionId: session.id, url: session.url })
  } catch (error: any) {
    console.error('Stripe checkout error:', error)
    return NextResponse.json(
      { error: error.message },
      { status: 500 }
    )
  }
}
