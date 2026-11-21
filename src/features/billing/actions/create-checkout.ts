'use server'

import { polar } from '@/lib/polar'
import { createClient } from '@/lib/supabase/server'
import { headers } from 'next/headers'

export async function createCheckoutSession(productId: string) {
  const supabase = await createClient()
  const { data: { user }, error: authError } = await supabase.auth.getUser()

  if (authError || !user) {
    throw new Error('Not authenticated')
  }

  const headersList = await headers()
  const ipAddress =
    headersList.get('x-forwarded-for')?.split(',')[0] ||
    headersList.get('x-real-ip') ||
    undefined

  const host = headersList.get('host')
  const protocol = process.env.NODE_ENV === 'production' ? 'https' : 'http'
  const baseUrl = `${protocol}://${host}`

  const successUrl = `${baseUrl}/dashboard?checkout_success=true`

  try {
    const checkout = await polar.checkouts.create({
      products: [productId],
      external_customer_id: user.id,
      customer_ip_address: ipAddress,
      success_url: successUrl,
    })

    if (!checkout.url) {
      throw new Error('Failed to generate checkout URL')
    }

    return { success: true, url: checkout.url }
  } catch (error) {
    console.error('Polar checkout creation failed:', error)
    throw new Error('Failed to create checkout session')
  }
}
