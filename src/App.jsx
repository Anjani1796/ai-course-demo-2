import { useRef, useState } from 'react'
import './App.css'
import { Feedback } from './Feedback'
import { isSupabaseConfigured, logChatEvent } from './supabase'

const FAQS = [
  {
    id: 1,
    question: 'How do I track my holiday order?',
    answer:
      'Open Orders in your account, then tap the order number. Demo holiday shipments show festive status updates within a few minutes.',
  },
  {
    id: 2,
    question: 'What is your return window after the holidays?',
    answer:
      'Most items can be returned within 30 days of delivery if unused and in original packaging — including festive gifts in this demo.',
  },
  {
    id: 3,
    question: 'Can I change a New Year delivery address?',
    answer:
      'If the order has not shipped yet, edit the address from Order Details. After shipping, contact support for help.',
  },
]

const STARTER_MESSAGES = [
  {
    id: 'bot-1',
    role: 'bot',
    text: 'Season’s greetings! I am Sahaay — your holiday support assistant. Ask about orders, returns, or shipping. Happy New Year from the demo desk!',
  },
]

function cannedReply(userText) {
  const lower = userText.toLowerCase()
  if (
    lower.includes('christmas') ||
    lower.includes('new year') ||
    lower.includes('holiday') ||
    lower.includes('festive')
  ) {
    return 'Wishing you a warm Christmas and a bright New Year! In this demo, holiday orders ship in 3–5 business days. This is demo data only.'
  }
  if (lower.includes('return')) {
    return 'For returns, use Returns in your account within 30 days. This is demo data only.'
  }
  if (lower.includes('order') || lower.includes('track')) {
    return 'Demo order #SAH-4821 shows status: In transit — festive packaging. Expected delivery: Friday.'
  }
  if (lower.includes('shipping') || lower.includes('delivery')) {
    return 'Standard holiday shipping is 3–5 business days in this demo. Express is 1–2 days.'
  }
  return 'Thanks for your message. In this demo I only answer common support questions with sample replies. Try “holiday shipping” or “track my order”.'
}

function Snow() {
  return (
    <div className="snow" aria-hidden="true">
      {Array.from({ length: 10 }, (_, i) => (
        <span key={i} />
      ))}
    </div>
  )
}

function App() {
  const [messages, setMessages] = useState(STARTER_MESSAGES)
  const [input, setInput] = useState('')
  const sessionId = useRef(crypto.randomUUID())

  function handleSend(event) {
    event.preventDefault()
    const text = input.trim()
    if (!text) return

    const replyText = cannedReply(text)
    const userMessage = {
      id: `user-${Date.now()}`,
      role: 'user',
      text,
    }
    const botMessage = {
      id: `bot-${Date.now() + 1}`,
      role: 'bot',
      text: replyText,
    }

    setMessages((prev) => [...prev, userMessage, botMessage])
    setInput('')

    void logChatEvent({
      sessionId: sessionId.current,
      role: 'user',
      message: text,
    })
    void logChatEvent({
      sessionId: sessionId.current,
      role: 'assistant',
      message: replyText,
      topic: 'holiday-demo',
    })
  }

  return (
    <>
      <Snow />
      <div className="page">
        <div className="holiday-banner">
          <strong>Merry Christmas</strong>
          {' · '}
          Happy New Year 2026 — Sahaay holiday desk is open
          {' · '}
          <span className="cicd-probe">CI/CD probe 1408</span>
        </div>

        <header className="header">
          <div className="brand">
            <span className="brand-mark" aria-hidden="true">
              S
            </span>
            <div>
              <h1>Sahaay</h1>
              <p className="tagline">Holiday customer support demo</p>
            </div>
          </div>
          <span className="demo-badge">demo data</span>
        </header>

        <main className="main">
          <section className="intro">
            <h2>How can we help this festive season?</h2>
            <p>
              Browse sample FAQs or try the chat below. Replies are canned demo
              data
              {isSupabaseConfigured
                ? '; chats and classmate feedback go to Supabase.'
                : ' (add VITE_SUPABASE_* on Vercel to enable logging).'}
            </p>
          </section>

          <section className="faq-section" aria-labelledby="faq-heading">
            <h2 id="faq-heading">Holiday FAQs</h2>
            <div className="faq-grid">
              {FAQS.map((faq) => (
                <article key={faq.id} className="faq-card">
                  <h3>{faq.question}</h3>
                  <p>{faq.answer}</p>
                </article>
              ))}
            </div>
          </section>

          <section className="chat-section" aria-labelledby="chat-heading">
            <div className="chat-header">
              <h2 id="chat-heading">Support chat</h2>
              <span className="demo-badge demo-badge-sm">demo data</span>
            </div>

            <div className="chat-window" role="log" aria-live="polite">
              {messages.map((message) => (
                <div
                  key={message.id}
                  className={`bubble ${message.role === 'user' ? 'bubble-user' : 'bubble-bot'}`}
                >
                  <span className="bubble-label">
                    {message.role === 'user' ? 'You' : 'Sahaay'}
                  </span>
                  <p>{message.text}</p>
                </div>
              ))}
            </div>

            <form className="chat-form" onSubmit={handleSend}>
              <label htmlFor="message-input" className="sr-only">
                Message
              </label>
              <input
                id="message-input"
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Try “holiday shipping” or “track my order”…"
                autoComplete="off"
              />
              <button type="submit">Send</button>
            </form>
          </section>

          <Feedback />
        </main>

        <footer className="footer">
          <p>
            Sahaay · Christmas & New Year UI ·{' '}
            {isSupabaseConfigured
              ? 'Supabase logging on'
              : 'Supabase logging off'}
          </p>
        </footer>
      </div>
    </>
  )
}

export default App
