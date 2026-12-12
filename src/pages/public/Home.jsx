import { Link, useNavigate } from 'react-router-dom'
import { ArrowRight, BadgePercent, Flame, Search, ShieldCheck, Sparkles, Store, TrendingDown } from 'lucide-react'
import { useApp } from '../../context/AppContext'
import { categories, inr } from '../../data/products'
import { Grid, SectionHead } from '../../components/Section'
import ProductImage from '../../components/ProductImage'

export default function Home() {
  const { products, recent } = useApp()
  const nav = useNavigate()
  const trending = [...products].sort((a, b) => b.discount - a.discount).slice(0, 8)
  const recommended = [...products].sort((a, b) => b.rating * Math.log(b.reviews) - a.rating * Math.log(a.reviews)).slice(0, 8)
  const viewed = recent.map((id) => products.find((p) => p.id === id)).filter(Boolean).slice(0, 4)
  const hero = [products[1], products[6], products[12]]
  const saved = products.reduce((s, p) => s + (p.mrp - p.price), 0)

  return (
    <>
      <section className="bg-gradient-to-b from-pista-100/70 to-white dark:from-pista-500/10 dark:to-night">
        <div className="page grid items-center gap-12 py-14 lg:grid-cols-2 lg:py-20">
          <div>
            <p className="inline-flex items-center gap-2 rounded-full bg-white px-4 py-1.5 text-sm font-semibold shadow-soft dark:bg-white/10"><Sparkles size={15} className="text-pista-600" />Compares Amazon, Flipkart, Croma & more</p>
            <h1 className="mt-5 text-5xl font-extrabold leading-[1.02] sm:text-6xl lg:text-7xl">Shop Smart.<br />Spend Less.</h1>
            <p className="muted mt-5 max-w-lg text-lg">Compare prices, discover the best deals and manage your shopping budget in one place.</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <button onClick={() => nav('/products')} className="btn-primary !px-7 !py-3.5 text-base"><Search size={18} />Search products</button>
              <button onClick={() => document.getElementById('deals')?.scrollIntoView()} className="btn-ghost !px-7 !py-3.5 text-base"><Flame size={18} />Explore deals</button>
            </div>
            <dl className="mt-10 grid max-w-md grid-cols-3 gap-4">
              {[[products.length + '+', 'Products tracked'], [inr(saved / 1000) + 'K', 'Savings found'], ['4', 'Stores per item']].map(([v, l]) => (
                <div key={l}><dt className="font-display text-2xl font-extrabold sm:text-3xl">{v}</dt><dd className="muted text-xs">{l}</dd></div>
              ))}
            </dl>
          </div>
          <div className="relative mx-auto grid w-full max-w-lg grid-cols-2 gap-4">
            {hero.map((p, i) => (
              <Link to={`/product/${p.id}`} key={p.id} className={`card card-hover group overflow-hidden p-2 ${i === 0 ? 'row-span-2' : ''}`}>
                <ProductImage src={p.image} alt={p.name} className={`rounded-2xl ${i === 0 ? '!aspect-[3/4]' : ''}`} />
                <div className="p-2"><p className="line-clamp-1 text-sm font-semibold">{p.name}</p><p className="text-sm"><b>{inr(p.price)}</b> <span className="text-pista-700">{p.discount}% off</span></p></div>
              </Link>
            ))}
            <div className="card absolute -left-3 bottom-6 flex animate-pop items-center gap-3 !border-pista-500 p-3 pr-5 sm:-left-8">
              <span className="grid h-10 w-10 place-items-center rounded-full bg-pista-500"><TrendingDown size={19} /></span>
              <div><p className="text-xs muted">Price drop alert</p><p className="font-display font-bold">Save {inr(hero[0].mrp - hero[0].price)}</p></div>
            </div>
          </div>
        </div>
      </section>

      <section className="page -mt-2 grid gap-4 py-8 sm:grid-cols-3">
        {[[Store, 'Every major store', 'Amazon, Flipkart, Croma, Myntra and more in one table.'], [BadgePercent, 'Real discounts', 'We show the lowest live price, not just the sticker deal.'], [ShieldCheck, 'Budget protection', 'Plan purchases and stay under your limit.']].map(([I, t, d]) => (
          <div key={t} className="flex gap-4 rounded-3xl bg-pista-50 p-5 dark:bg-white/5"><I className="mt-0.5 shrink-0 text-pista-700 dark:text-pista-400" /><div><h3 className="font-bold">{t}</h3><p className="muted text-sm">{d}</p></div></div>
        ))}
      </section>

      <section className="page py-8">
        <SectionHead title="Shop by category" to="/categories" />
        <div className="flex gap-3 overflow-x-auto pb-2">
          {categories.map((c) => <Link key={c} to={`/products?category=${encodeURIComponent(c)}`} className="chip shrink-0 !px-5 !py-3">{c}</Link>)}
        </div>
      </section>

      <section id="deals" className="page scroll-mt-32 py-8"><SectionHead title="Trending deals" sub="Biggest price drops right now" to="/products?sort=discount" /><Grid items={trending} /></section>
      {viewed.length > 0 && <section className="page py-8"><SectionHead title="Recently viewed" /><Grid items={viewed} /></section>}
      <section className="page py-8"><SectionHead title="Recommended for you" sub="Highly rated and widely reviewed" to="/products?sort=rating" /><Grid items={recommended} /></section>

      <section className="page py-8">
        <div className="flex flex-col items-start justify-between gap-6 rounded-[2rem] bg-ink p-8 text-white sm:flex-row sm:items-center sm:p-12">
          <div><h2 className="text-3xl font-bold">Set a budget before you shop.</h2><p className="mt-2 max-w-md text-pista-100/70">Add items, watch the progress bar, and get cheaper alternatives automatically.</p></div>
          <Link to="/budget" className="btn-primary !px-7 !py-3.5">Open Budget Planner <ArrowRight size={18} /></Link>
        </div>
      </section>
    </>
  )
}
