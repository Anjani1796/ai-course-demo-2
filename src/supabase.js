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
