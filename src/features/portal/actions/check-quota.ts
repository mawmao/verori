'use server'

import { createClient } from '@/lib/supabase/server'
import { QuotaResult, QuotaStatus } from '../portal.types'

export async function getQuotaStatus(): Promise<QuotaResult> {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()

  if (!user) return {
    status: 'no_profile',
    freeRemaining: 0,
    creditsRemaining: 0
  }

  const { data, error } = await supabase
    .rpc('get_quota_status', { p_user_id: user.id })
    .single<{ status: QuotaStatus; free_remaining: number; credits_remaining: number }>()

  if (error) {

    console.error('Quota check error:', error)

    return {
      status: 'limit_reached',
      freeRemaining: 0,
      creditsRemaining: 0
    }
  }

  return {
    status: data.status,
    freeRemaining: data.free_remaining,
    creditsRemaining: data.credits_remaining,
  }
}
