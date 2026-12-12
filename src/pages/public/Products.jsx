import { useMemo } from 'react'
import { useSearchParams } from 'react-router-dom'
import { Search } from 'lucide-react'
import { useApp } from '../../context/AppContext'
import { categories, inr } from '../../data/products'
import { Empty, Grid } from '../../components/Section'

export default function Products() {
  const { products } = useApp()
  const [sp, setSp] = useSearchParams()
  const q = sp.get('q') || '', cat = sp.get('category') || 'All', sort = sp.get('sort') || 'relevance', max = +(sp.get('max') || 200000)
  const set = (k, v) => { const n = new URLSearchParams(sp); v ? n.set(k, v) : n.delete(k); setSp(n, { replace: true }) }

  const list = useMemo(() => {
    let l = products.filter((p) => (cat === 'All' || p.category === cat) && p.price <= max && `${p.name} ${p.brand} ${p.category}`.toLowerCase().includes(q.toLowerCase()))
    const s = { 'price-asc': (a, b) => a.price - b.price, 'price-desc': (a, b) => b.price - a.price, discount: (a, b) => b.discount - a.discount, rating: (a, b) => b.rating - a.rating }[sort]
    return s ? [...l].sort(s) : l
  }, [products, q, cat, sort, max])

  return (
    <div className="page py-10">
      <h1 className="text-4xl font-bold">{q ? `Results for “${q}”` : cat === 'All' ? 'All products' : cat}</h1>
      <p className="muted mt-1">{list.length} products</p>
      <div className="card my-6 grid gap-4 p-4 md:grid-cols-[1fr_auto_auto] md:items-center">
        <div className="relative"><Search size={17} className="absolute left-4 top-1/2 -translate-y-1/2 text-pista-700" /><input className="input !pl-11" placeholder="Filter by name or brand" value={q} onChange={(e) => set('q', e.target.value)} /></div>
        <label className="flex items-center gap-3 text-sm font-semibold">Up to {inr(max)}<input type="range" min="1000" max="200000" step="1000" value={max} onChange={(e) => set('max', e.target.value)} className="accent-pista-600" /></label>
        <select value={sort} onChange={(e) => set('sort', e.target.value)} className="input !w-auto" aria-label="Sort">
          <option value="relevance">Sort: Relevance</option><option value="price-asc">Price: low to high</option><option value="price-desc">Price: high to low</option><option value="discount">Biggest discount</option><option value="rating">Top rated</option>
        </select>
      </div>
      <div className="mb-8 flex gap-2 overflow-x-auto pb-1">
        {['All', ...categories].map((c) => <button key={c} onClick={() => set('category', c === 'All' ? '' : c)} className={`chip shrink-0 ${cat === c ? 'chip-on' : ''}`}>{c}</button>)}
      </div>
      {list.length ? <Grid items={list} /> : <Empty title="No products match" text="Try a different keyword or raise the price limit." to="/products" cta="Clear filters" />}
    </div>
  )
}
