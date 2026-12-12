import { ExternalLink, Trophy, TrendingDown, TrendingUp, Wallet, PiggyBank } from 'lucide-react'
import { inr } from '../data/products'
import { useApp } from '../context/AppContext'

export function priceStats(offers) {
  const prices = offers.map((o) => o.price)
  const low = Math.min(...prices), high = Math.max(...prices)
  return { low, high, avg: prices.reduce((a, b) => a + b, 0) / prices.length, save: high - low }
}

export function StatCards({ offers }) {
  const s = priceStats(offers)
  const items = [['Lowest price', inr(s.low), TrendingDown, true], ['Highest price', inr(s.high), TrendingUp], ['Average price', inr(s.avg), Wallet], ['You save', inr(s.save), PiggyBank, true]]
  return (
    <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
      {items.map(([l, v, I, hi]) => (
        <div key={l} className={`card p-5 ${hi ? '!border-pista-500 !bg-pista-50 dark:!bg-pista-500/10' : ''}`}>
          <I size={20} className="text-pista-700 dark:text-pista-400" />
          <p className="muted mt-3 text-sm">{l}</p><p className="font-display text-2xl font-bold">{v}</p>
        </div>
      ))}
    </div>
  )
}

export default function OfferTable({ offers }) {
  const { notify } = useApp()
  const low = Math.min(...offers.map((o) => o.price))
  const sorted = [...offers].sort((a, b) => a.price - b.price)
  return (
    <div className="card overflow-hidden">
      <div className="overflow-x-auto">
        <table className="w-full min-w-[560px] text-left text-sm">
          <thead className="bg-pista-50 text-xs dark:bg-white/5"><tr>{['Platform', 'Price', 'vs. cheapest', 'Delivery', 'Seller rating', ''].map((h) => <th key={h} className="px-5 py-3.5 font-semibold">{h}</th>)}</tr></thead>
          <tbody>
            {sorted.map((o) => {
              const best = o.price === low
              return (
                <tr key={o.platform} className={`border-t border-pista-100 dark:border-white/10 ${best ? 'bg-pista-100/70 dark:bg-pista-500/15' : ''}`}>
                  <td className="px-5 py-4 font-semibold">{o.platform}{best && <span className="ml-2 inline-flex items-center gap-1 rounded-full bg-pista-600 px-2 py-0.5 text-[11px] font-bold text-white"><Trophy size={11} />Best price</span>}</td>
                  <td className={`px-5 py-4 font-display text-lg font-bold ${best ? 'text-pista-800 dark:text-pista-300' : ''}`}>{inr(o.price)}</td>
                  <td className="px-5 py-4">{best ? <span className="font-semibold text-pista-700">Cheapest</span> : <span className="text-rose-500">+{inr(o.price - low)}</span>}</td>
                  <td className="px-5 py-4 muted">{o.delivery}</td>
                  <td className="px-5 py-4">★ {o.rating}</td>
                  <td className="px-5 py-4 text-right"><button onClick={() => notify(`Opening ${o.platform}…`)} className={best ? 'btn-primary !py-2' : 'btn-ghost !py-2'}>Buy now <ExternalLink size={14} /></button></td>
                </tr>
              )
            })}
          </tbody>
        </table>
      </div>
    </div>
  )
}
