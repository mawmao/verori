import { NextRequest, NextResponse } from 'next/server'
import { webhooks } from '@polar-sh/sdk/2026-10'
import { createAdminClient } from '@/lib/supabase/server'

export async function POST(req: NextRequest) {
  const rawBody = await req.text()

  const headers = {
    'webhook-id': req.headers.get('webhook-id') ?? '',
    'webhook-timestamp': req.headers.get('webhook-timestamp') ?? '',
    'webhook-signature': req.headers.get('webhook-signature') ?? '',
  }

  try {
    const event = await webhooks.validateEvent(rawBody, headers, process.env.POLAR_WEBHOOK_SECRET!)

    if (event.type === 'order.created') {
      const order = event.data

      if (!order.product) {
        console.warn('Webhook received, but order.product is null. Skipping.')
        return NextResponse.json({ received: true }, { status: 200 })
      }

      if (order.product.metadata?.product_type === 'credits') {
        const rawAmount = order.product.metadata.credit_amount
        const creditAmount = rawAmount ? parseInt(String(rawAmount), 10) : 0

        const supabaseUserId = order.customer.external_id

        if (creditAmount > 0 && supabaseUserId) {
          const supabase = createAdminClient()

          const { error: insertError } = await supabase
            .from('processed_orders')
            .insert({
              polar_order_id: order.id,
              user_id: supabaseUserId,
              amount: creditAmount,
            })

          if (insertError) {
            // postgres error code '23505' is a unique violation.
            if (insertError.code === '23505') {
              console.log(`⚠️ Idempotency lock hit: Order ${order.id} already processed. Skipping.`)
              return NextResponse.json({ received: true }, { status: 200 })
            }

            console.error('Failed to record processed order:', insertError)
            return NextResponse.json({ error: 'Database error' }, { status: 500 })
          }

          const { error: updateError } = await supabase.rpc('add_credits', {
            p_user_id: supabaseUserId,
            p_amount: creditAmount,
          })

          if (updateError) {
            console.error('Failed to add credits via RPC:', updateError)
            return NextResponse.json({ error: 'Database update failed' }, { status: 500 })
          }

          console.log(`✅ Successfully and atomically added ${creditAmount} credits to user ${supabaseUserId}`)
        }
      }
    }

    return NextResponse.json({ received: true }, { status: 200 })

  } catch (error) {
    if (error instanceof webhooks.PolarWebhookVerificationError) {
      return NextResponse.json({ error: 'Invalid signature' }, { status: 401 })
    }

    if (error instanceof webhooks.PolarWebhookUnknownTypeError) {
      return NextResponse.json({ received: true }, { status: 200 })
    }

    return NextResponse.json({ error: 'Internal server error' }, { status: 500 })
  }
}
