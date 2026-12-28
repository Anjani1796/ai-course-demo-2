import { createClient } from '@supabase/supabase-js'

const url = import.meta.env.VITE_SUPABASE_URL
const anonKey = import.meta.env.VITE_SUPABASE_ANON_KEY

export const isSupabaseConfigured = Boolean(url && anonKey)

const supabase = isSupabaseConfigured ? createClient(url, anonKey) : null

/** Persist a chat turn to public.chat_events (same table as full Sahaay). */
export async function logChatEvent({ sessionId, role, message, topic }) {
  if (!supabase) return

  const { error } = await supabase.from('chat_events').insert({
    session_id: sessionId,
    role,
    message,
    topic: topic ?? null,
  })

  if (error) {
    console.error('[sahaay] chat_events insert failed:', error.message)
  }
}

/** Classmate feedback → public.classmate_feedback */
export async function submitFeedback({ rating, comment, sampleTask }) {
  if (!supabase) {
    return {
      ok: false,
      error:
        'Supabase is not configured. Add VITE_SUPABASE_URL and VITE_SUPABASE_ANON_KEY on Vercel, then redeploy.',
    }
  }

  const { error } = await supabase.from('classmate_feedback').insert({
    rating,
    comment: comment || null,
    sample_task: sampleTask || null,
  })

  if (error) return { ok: false, error: error.message }
  return { ok: true }
}
