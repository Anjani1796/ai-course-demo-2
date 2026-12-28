import { useState } from 'react'
import { isSupabaseConfigured, submitFeedback } from './supabase'

export function Feedback() {
  const [rating, setRating] = useState(4)
  const [comment, setComment] = useState('')
  const [sampleTask, setSampleTask] = useState('How do I track my holiday order?')
  const [status, setStatus] = useState('idle')
  const [error, setError] = useState('')

  async function onSubmit(event) {
    event.preventDefault()
    setStatus('saving')
    setError('')

    const result = await submitFeedback({ rating, comment, sampleTask })
    if (!result.ok) {
      setStatus('error')
      setError(result.error)
      return
    }

    setStatus('done')
    setComment('')
  }

  return (
    <section className="feedback" aria-labelledby="feedback-heading">
      <div className="feedback-copy">
        <h2 id="feedback-heading">Classmate feedback</h2>
        <p>
          After you try a sample task, leave a quick rating. Feedback is stored
          in Supabase (<code>classmate_feedback</code>).
        </p>
        {!isSupabaseConfigured && (
          <p className="feedback-hint">
            Set <code>VITE_SUPABASE_URL</code> and{' '}
            <code>VITE_SUPABASE_ANON_KEY</code> on Vercel, then redeploy.
          </p>
        )}
      </div>

      <form className="feedback-form" onSubmit={onSubmit}>
        <label>
          Sample task tried
          <select
            value={sampleTask}
            onChange={(e) => setSampleTask(e.target.value)}
            disabled={status === 'saving' || status === 'done'}
          >
            <option>How do I track my holiday order?</option>
            <option>What is your return window after the holidays?</option>
            <option>holiday shipping</option>
            <option>track my order</option>
          </select>
        </label>

        <fieldset>
          <legend>Rating</legend>
          <div className="rating-row" role="radiogroup" aria-label="Rating">
            {[1, 2, 3, 4, 5].map((n) => (
              <button
                key={n}
                type="button"
                className={n === rating ? 'rating-btn active' : 'rating-btn'}
                aria-pressed={n === rating}
                onClick={() => setRating(n)}
                disabled={status === 'saving' || status === 'done'}
              >
                {n}
              </button>
            ))}
          </div>
        </fieldset>

        <label>
          Comment (optional)
          <textarea
            value={comment}
            onChange={(e) => setComment(e.target.value)}
            rows={3}
            placeholder="What worked? What was confusing?"
            disabled={status === 'saving' || status === 'done'}
          />
        </label>

        <button type="submit" disabled={status === 'saving' || status === 'done'}>
          {status === 'saving'
            ? 'Sending…'
            : status === 'done'
              ? 'Thanks — feedback saved'
              : 'Send feedback'}
        </button>

        {status === 'error' && <p className="feedback-error">{error}</p>}
      </form>
    </section>
  )
}
