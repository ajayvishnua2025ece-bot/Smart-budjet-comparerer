import { useState } from 'react'
import { Link } from 'react-router-dom'
import { PiggyBank, Plus, ShoppingBag, Trash2, Wallet, Receipt } from 'lucide-react'
import { useApp } from '../../context/AppContext'
import { inr } from '../../data/products'
import { Grid } from '../../components/Section'

const COLORS = ['#93C572', '#55803A', '#B9DE8E', '#2E4620', '#6FA24C', '#D4EBB5', '#43642F', '#A3D26F']

export default function Budget() {
  const { products, budget, setTotal, addBudgetItem, removeBudgetItem } = useApp()
  const [pick, setPick] = useState('')
  const [name, setName] = useState('')
  const [price, setPrice] = useState('')
  const spent = budget.items.reduce((s, i) => s + i.price, 0)
  const left = budget.total - spent
  const pct = Math.min(100, (spent / (budget.total || 1)) * 100)
  const over = left < 0

  const byCat = Object.entries(budget.items.reduce((m, i) => ({ ...m, [i.category || 'Other']: (m[i.category || 'Other'] || 0) + i.price }), {}))
  let acc = 0
  const stops = byCat.map(([, v], i) => { const s = acc; acc += (v / (spent || 1)) * 100; return `${COLORS[i % 8]} ${s}% ${acc}%` }).join(',')

  const cheaper = [...new Map(budget.items.flatMap((it) => {
    const base = products.find((p) => p.id === it.productId)
    return base ? products.filter((p) => p.category === base.category && p.price < it.price).map((p) => [p.id, p]) : []
  })).values()].sort((a, b) => b.rating - a.rating).slice(0, 4)

  const addPicked = () => { const p = products.find((x) => x.id === +pick); if (p) { addBudgetItem({ productId: p.id, name: p.name, price: p.price, category: p.category }); setPick('') } }
  const addCustom = (e) => { e.preventDefault(); if (name && +price > 0) { addBudgetItem({ name, price: +price, category: 'Other' }); setName(''); setPrice('') } }

  return (
    <div className="page py-10">
      <h1 className="text-4xl font-bold">Budget planner</h1><p className="muted mt-1">Plan your purchases and stay under your limit.</p>

      <div className="mt-8 grid gap-4 sm:grid-cols-3">
        <div className="card p-6"><Wallet className="text-pista-700" /><p className="muted mt-3 text-sm">Total budget</p>
          <div className="flex items-center gap-1 font-display text-3xl font-bold">₹<input type="number" value={budget.total} min="0" onChange={(e) => setTotal(+e.target.value)} className="w-full bg-transparent outline-none" aria-label="Total budget" /></div></div>
        <div className="card p-6"><Receipt className="text-pista-700" /><p className="muted mt-3 text-sm">Amount spent</p><p className="font-display text-3xl font-bold">{inr(spent)}</p></div>
        <div className={`card p-6 ${over ? '!border-rose-300' : '!border-pista-500 !bg-pista-50 dark:!bg-pista-500/10'}`}><PiggyBank className={over ? 'text-rose-500' : 'text-pista-700'} /><p className="muted mt-3 text-sm">{over ? 'Over budget by' : 'Remaining balance'}</p><p className={`font-display text-3xl font-bold ${over ? 'text-rose-500' : ''}`}>{inr(Math.abs(left))}</p></div>
      </div>

      <div className="card mt-4 p-6">
        <div className="mb-2 flex justify-between text-sm font-semibold"><span>Budget used</span><span>{pct.toFixed(0)}%</span></div>
        <div className="h-4 overflow-hidden rounded-full bg-pista-100 dark:bg-white/10" role="progressbar" aria-valuenow={Math.round(pct)} aria-valuemin="0" aria-valuemax="100">
          <div className={`h-full rounded-full transition-all duration-700 ${pct > 90 ? 'bg-rose-400' : pct > 70 ? 'bg-amber-400' : 'bg-pista-500'}`} style={{ width: `${pct}%` }} />
        </div>
      </div>

      <div className="mt-4 grid gap-4 lg:grid-cols-5">
        <section className="card p-6 lg:col-span-3">
          <h2 className="mb-4 text-xl font-bold">Shopping list</h2>
          <div className="mb-3 flex gap-2">
            <select value={pick} onChange={(e) => setPick(e.target.value)} className="input" aria-label="Choose product"><option value="">Choose a product…</option>{products.map((p) => <option key={p.id} value={p.id}>{p.name} — {inr(p.price)}</option>)}</select>
            <button onClick={addPicked} className="btn-primary" disabled={!pick}><Plus size={16} />Add</button>
          </div>
          <form onSubmit={addCustom} className="mb-5 flex gap-2"><input className="input" placeholder="Custom item" value={name} onChange={(e) => setName(e.target.value)} /><input className="input !w-32" type="number" placeholder="₹ price" value={price} onChange={(e) => setPrice(e.target.value)} /><button className="btn-ghost">Add</button></form>
          {budget.items.length === 0 ? (
            <div className="rounded-2xl border border-dashed border-pista-300 p-8 text-center"><ShoppingBag className="mx-auto text-pista-600" /><p className="mt-2 font-semibold">Your list is empty</p><p className="muted text-sm">Pick a product above or <Link to="/products" className="underline">browse deals</Link>.</p></div>
          ) : (
            <ul className="divide-y divide-pista-100 dark:divide-white/10">
              {budget.items.map((i) => (
                <li key={i.uid} className="flex items-center gap-3 py-3"><div className="min-w-0 flex-1"><p className="truncate font-semibold">{i.name}</p><p className="muted text-xs">{i.category}</p></div><b>{inr(i.price)}</b>
                  <button onClick={() => removeBudgetItem(i.uid)} aria-label={`Remove ${i.name}`} className="rounded-full p-2 text-rose-500 hover:bg-rose-50"><Trash2 size={16} /></button></li>
              ))}
            </ul>
          )}
        </section>
        <section className="card p-6 lg:col-span-2">
          <h2 className="mb-4 text-xl font-bold">Spending by category</h2>
          {spent === 0 ? <p className="muted text-sm">Add items to see your expense chart.</p> : (
            <>
              <div className="mx-auto grid h-44 w-44 place-items-center rounded-full" style={{ background: `conic-gradient(${stops})` }}>
                <div className="grid h-28 w-28 place-items-center rounded-full bg-white text-center dark:bg-night-card"><span className="font-display text-lg font-bold">{inr(spent)}</span></div>
              </div>
              <ul className="mt-5 space-y-2 text-sm">
                {byCat.map(([c, v], i) => <li key={c} className="flex items-center gap-2"><span className="h-3 w-3 rounded-full" style={{ background: COLORS[i % 8] }} /><span className="flex-1">{c}</span><b>{inr(v)}</b></li>)}
              </ul>
            </>
          )}
        </section>
      </div>

      <section className="mt-10">
        <h2 className="text-2xl font-bold">Recommended cheaper products</h2>
        <p className="muted mb-5 text-sm">Better-rated alternatives that cost less than items on your list.</p>
        {cheaper.length ? <Grid items={cheaper} /> : <p className="muted rounded-2xl bg-pista-50 p-6 text-sm dark:bg-white/5">Add products from the catalogue and we will suggest cheaper options here.</p>}
      </section>
    </div>
  )
}
