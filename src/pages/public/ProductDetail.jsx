import { useEffect } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import { Heart, PiggyBank, Scale, Star } from 'lucide-react'
import { useApp } from '../../context/AppContext'
import { inr } from '../../data/products'
import ProductImage from '../../components/ProductImage'
import OfferTable from '../../components/OfferTable'
import { Grid, SectionHead } from '../../components/Section'

export default function ProductDetail() {
  const { id } = useParams()
  const nav = useNavigate()
  const { products, wishlist, toggleWish, addRecent, addBudgetItem } = useApp()
  const p = products.find((x) => x.id === +id)
  useEffect(() => { if (p) addRecent(p.id) }, [id]) // eslint-disable-line
  if (!p) return <div className="page py-24 text-center"><h1 className="text-3xl font-bold">Product not found</h1><Link to="/products" className="btn-primary mt-6">Back to products</Link></div>
  const similar = products.filter((x) => x.category === p.category && x.id !== p.id).slice(0, 4)
  return (
    <div className="page py-10">
      <p className="muted mb-6 text-sm"><Link to="/products" className="hover:underline">Products</Link> / {p.category} / {p.name}</p>
      <div className="grid gap-10 lg:grid-cols-2">
        <div className="card overflow-hidden p-3"><ProductImage src={p.image} alt={p.name} className="rounded-2xl" /></div>
        <div>
          <p className="font-semibold text-pista-700 dark:text-pista-400">{p.brand}</p>
          <h1 className="mt-1 text-4xl font-bold">{p.name}</h1>
          <p className="mt-3 flex items-center gap-2 text-sm"><Star size={16} className="fill-amber-400 text-amber-400" /><b>{p.rating}</b><span className="muted">({p.reviews.toLocaleString('en-IN')} reviews)</span></p>
          <div className="mt-6 flex flex-wrap items-baseline gap-3">
            <span className="font-display text-5xl font-extrabold">{inr(p.price)}</span><span className="muted text-lg line-through">{inr(p.mrp)}</span>
            <span className="rounded-full bg-pista-500 px-3 py-1 text-sm font-bold text-ink">{p.discount}% off</span>
          </div>
          <p className="muted mt-1 text-sm">Lowest price on {p.platform}. You save {inr(p.mrp - p.price)} vs MRP.</p>
          <p className="mt-6 max-w-prose">{p.description}</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <button onClick={() => nav(`/compare/${p.id}`)} className="btn-primary"><Scale size={17} />Compare prices</button>
            <button onClick={() => toggleWish(p)} className="btn-ghost"><Heart size={17} className={wishlist.includes(p.id) ? 'fill-rose-500 text-rose-500' : ''} />{wishlist.includes(p.id) ? 'Saved' : 'Add to wishlist'}</button>
            <button onClick={() => addBudgetItem({ productId: p.id, name: p.name, price: p.price, category: p.category })} className="btn-ghost"><PiggyBank size={17} />Add to budget</button>
          </div>
        </div>
      </div>
      <h2 className="mb-4 mt-14 text-2xl font-bold">Price across stores</h2>
      <OfferTable offers={p.offers} />
      <div className="mt-14"><SectionHead title="Similar products" /><Grid items={similar} /></div>
    </div>
  )
}
