import { useEffect, useRef, useState } from 'react'
import { Bot, MessageCircle, Minus, Send, Sparkles, X } from 'lucide-react'
import { api } from '../api'
import { useApp } from '../context/AppContext'
import { inr } from '../data/products'

const SUGGESTIONS = ['Best phone under ₹30,000', 'How do I compare prices?', 'Help me plan a ₹50,000 budget', 'Show top laptop deals']
const hello = { role: 'bot', text: "Hi, I'm SmartBuy Assistant. Tell me what you want to buy and your budget — I'll find the cheapest offer." }

export default function Chatbot() {
  const { products } = useApp()
  const [open, setOpen] = useState(false)
  const [min, setMin] = useState(false)
  const [msgs, setMsgs] = useState([hello])
  const [text, setText] = useState('')
  const [typing, setTyping] = useState(false)
  const end = useRef(null)
  useEffect(() => { end.current?.scrollIntoView({ behavior: 'smooth' }) }, [msgs, typing, open, min])

  // Offline fallback used only when no backend is configured / reachable.
  const localReply = (q) => {
    const s = q.toLowerCase()
    const m = s.replace(/,/g, '').match(/(\d{3,7})/)
    const cap = m ? +m[1] : null
    const cat = ['phone', 'laptop', 'headphone', 'watch', 'shoe', 'gaming'].find((k) => s.includes(k))
    if (cap || cat) {
      const list = products.filter((p) => (!cap || p.price <= cap) && (!cat || p.name.toLowerCase().includes(cat) || p.category.toLowerCase().includes(cat))).sort((a, b) => b.rating - a.rating).slice(0, 3)
      if (list.length) return 'Top picks for you:\n' + list.map((p) => `• ${p.name} — ${inr(p.price)} on ${p.platform} (★${p.rating})`).join('\n')
    }
    if (s.includes('compare')) return 'Tap "Compare prices" on any product card. You will see every store side by side with the cheapest one in green.'
    if (s.includes('budget')) return 'Open Budget Planner, set your total, and add items. I will suggest cheaper alternatives as you go.'
    return 'I can help with deals, price comparison and budgeting. Try asking "best laptop under ₹60,000".'
  }

  const send = async (t) => {
    const message = (t ?? text).trim()
    if (!message || typing) return
    const history = [...msgs, { role: 'user', text: message }]
    setMsgs(history); setText(''); setTyping(true)
    let reply
    try { reply = (await api.chat(message, history)).reply } catch { reply = localReply(message) }
    setTimeout(() => { setMsgs((m) => [...m, { role: 'bot', text: reply }]); setTyping(false) }, 700)
  }

  if (!open) return (
    <button onClick={() => { setOpen(true); setMin(false) }} aria-label="Open chat"
      className="fixed bottom-5 right-5 z-50 flex items-center gap-2 rounded-full bg-pista-500 px-5 py-3.5 font-semibold text-ink shadow-lift transition hover:scale-105">
      <MessageCircle size={20} /><span className="hidden sm:inline">Ask SmartBuy</span>
    </button>
  )

  return (
    <section className="fixed bottom-5 right-5 z-50 flex w-[calc(100vw-2.5rem)] max-w-sm animate-pop flex-col overflow-hidden rounded-3xl border border-pista-200 bg-white shadow-lift dark:border-white/15 dark:bg-night-card" aria-label="SmartBuy Assistant">
      <header className="flex items-center gap-3 bg-pista-500 px-4 py-3 text-ink">
        <span className="grid h-9 w-9 place-items-center rounded-full bg-white"><Bot size={19} /></span>
        <div className="flex-1 leading-tight"><p className="font-display font-bold">SmartBuy Assistant</p><p className="flex items-center gap-1 text-xs"><span className="h-1.5 w-1.5 rounded-full bg-pista-900" /> Online</p></div>
        <button onClick={() => setMin(!min)} aria-label="Minimize" className="rounded-full p-1.5 hover:bg-white/40"><Minus size={17} /></button>
        <button onClick={() => setOpen(false)} aria-label="Close" className="rounded-full p-1.5 hover:bg-white/40"><X size={17} /></button>
      </header>
      {!min && (
        <>
          <div className="h-80 space-y-3 overflow-y-auto bg-pista-50/60 p-4 dark:bg-night">
            {msgs.map((m, i) => (
              <div key={i} className={`flex ${m.role === 'user' ? 'justify-end' : ''}`}>
                <p className={`max-w-[85%] whitespace-pre-line rounded-2xl px-3.5 py-2.5 text-sm ${m.role === 'user' ? 'rounded-br-md bg-pista-500 text-ink' : 'rounded-bl-md bg-white shadow-soft dark:bg-night-card'}`}>{m.text}</p>
              </div>
            ))}
            {typing && <div className="flex w-fit gap-1 rounded-2xl rounded-bl-md bg-white px-4 py-3 shadow-soft dark:bg-night-card">{[0, 1, 2].map((d) => <span key={d} className="h-2 w-2 animate-dot rounded-full bg-pista-600" style={{ animationDelay: `${d * 0.15}s` }} />)}</div>}
            <div ref={end} />
          </div>
          {msgs.length < 3 && (
            <div className="flex gap-2 overflow-x-auto border-t border-pista-100 px-3 py-2.5 dark:border-white/10">
              {SUGGESTIONS.map((s) => <button key={s} onClick={() => send(s)} className="chip shrink-0 !px-3 !py-1.5 text-xs"><Sparkles size={12} />{s}</button>)}
            </div>
          )}
          <form onSubmit={(e) => { e.preventDefault(); send() }} className="flex items-center gap-2 border-t border-pista-100 p-3 dark:border-white/10">
            <input value={text} onChange={(e) => setText(e.target.value)} className="input" placeholder="Ask about deals or budgets…" />
            <button className="btn-primary !p-3" aria-label="Send"><Send size={16} /></button>
          </form>
        </>
      )}
    </section>
  )
}
