import { NextResponse } from 'next/server'
import Stripe from 'stripe'
import { createClient } from '@supabase/supabase-js'

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY || 'sk_test_placeholder', {
  apiVersion: '2025-11-17.clover',
})

const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.SUPABASE_SERVICE_ROLE_KEY!,
  {
    auth: {
      autoRefreshToken: false,
      persistSession: false
    }
  }
)

const webhookSecret = process.env.STRIPE_WEBHOOK_SECRET || ''

export async function POST(req: Request) {
  const body = await req.text()
  const signature = req.headers.get('stripe-signature')!

  let event: Stripe.Event

  try {
    event = stripe.webhooks.constructEvent(body, signature, webhookSecret)
  } catch (err: any) {
    console.error('⚠️  Webhook signature verification failed:', err.message)
    return NextResponse.json({ error: 'Invalid signature' }, { status: 400 })
  }

  try {
    switch (event.type) {
      case 'checkout.session.completed': {
        const session = event.data.object as Stripe.Checkout.Session
        console.log('✅ Checkout session completed:', session.id)

        if (session.customer_email && session.metadata?.userId) {
          await supabase
            .from('users')
            .update({
              stripe_customer_id: session.customer as string,
            })
            .eq('id', session.metadata.userId)
        }
        break
      }

      case 'customer.subscription.created':
      case 'customer.subscription.updated': {
        const subscription = event.data.object as any // Stripe.Subscription type doesn't include current_period_*
        console.log('✅ Subscription event:', subscription.id)

        // Get user by stripe customer ID
        const { data: user } = await supabase
          .from('users')
          .select('company_id')
          .eq('stripe_customer_id', subscription.customer as string)
          .maybeSingle()

        if (!user?.company_id) {
          console.error('❌ User not found for customer:', subscription.customer)
          break
        }

        // Map Stripe price IDs to plan names and video limits
        const planMap: { [key: string]: { tier: string, videos: number } } = {
          // Starter plans (4 videos/month)
          'price_starter_monthly': { tier: 'starter', videos: 4 },
          'price_starter_annual': { tier: 'starter', videos: 48 },
          // Professional plans (20 videos/month)
          'price_pro_monthly': { tier: 'professional', videos: 20 },
          'price_pro_annual': { tier: 'professional', videos: 240 },
          // Business plans (100 videos/month)
          'price_business_monthly': { tier: 'business', videos: 100 },
          'price_business_annual': { tier: 'business', videos: 1200 },
          // Enterprise plans (unlimited)
          'price_enterprise_monthly': { tier: 'enterprise', videos: -1 },
          'price_enterprise_annual': { tier: 'enterprise', videos: -1 },
        }

        const priceId = subscription.items.data[0]?.price.id
        const planInfo = planMap[priceId] || { tier: 'starter', videos: 4 }

        // Update company subscription tier
        await supabase
          .from('companies')
          .update({
            subscription_tier: planInfo.tier,
            stripe_subscription_id: subscription.id,
            subscription_status: subscription.status,
          })
          .eq('id', user.company_id)

        // Update or create subscription record
        const { data: existingSub } = await supabase
          .from('subscriptions')
          .select('id')
          .eq('company_id', user.company_id)
          .maybeSingle()

        if (existingSub) {
          // Update existing subscription
          await supabase
            .from('subscriptions')
            .update({
              plan: planInfo.tier,
              videos_limit: planInfo.videos,
              start_date: new Date(subscription.current_period_start * 1000).toISOString(),
              end_date: new Date(subscription.current_period_end * 1000).toISOString(),
            })
            .eq('id', existingSub.id)
        } else {
          // Create new subscription
          await supabase
            .from('subscriptions')
            .insert({
              company_id: user.company_id,
              plan: planInfo.tier,
              videos_limit: planInfo.videos,
              start_date: new Date(subscription.current_period_start * 1000).toISOString(),
              end_date: new Date(subscription.current_period_end * 1000).toISOString(),
            })
        }

        console.log(`✅ Updated company ${user.company_id} to plan ${planInfo.tier} with ${planInfo.videos} videos`)
        break
      }

      case 'customer.subscription.deleted': {
        const subscription = event.data.object as Stripe.Subscription
        console.log('⚠️  Subscription cancelled:', subscription.id)

        const { data: user } = await supabase
          .from('users')
          .select('company_id')
          .eq('stripe_customer_id', subscription.customer as string)
          .maybeSingle()

        if (user?.company_id) {
          // Downgrade to free plan with 0 videos
          await supabase
            .from('companies')
            .update({
              subscription_tier: 'free',
              subscription_status: 'cancelled',
            })
            .eq('id', user.company_id)

          await supabase
            .from('subscriptions')
            .update({
              plan: 'free',
              videos_limit: 0,
              end_date: new Date().toISOString(),
            })
            .eq('company_id', user.company_id)

          console.log(`✅ Company ${user.company_id} downgraded to free (0 videos)`)
        }
        break
      }

      case 'invoice.payment_succeeded': {
        const invoice = event.data.object as Stripe.Invoice
        console.log('✅ Payment succeeded:', invoice.id)
        break
      }

      case 'invoice.payment_failed': {
        const invoice = event.data.object as Stripe.Invoice
        console.error('⚠️  Payment failed:', invoice.id)
        break
      }

      default:
        console.log(`Unhandled event type: ${event.type}`)
    }

    return NextResponse.json({ received: true })
  } catch (error: any) {
    console.error('❌ Error processing webhook:', error)
    return NextResponse.json(
      { error: 'Webhook handler failed' },
      { status: 500 }
    )
  }
}
