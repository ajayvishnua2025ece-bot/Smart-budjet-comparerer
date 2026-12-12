import { Link, useNavigate } from 'react-router-dom'
import { Heart, Scale, Star, Store } from 'lucide-react'
import ProductImage from './ProductImage'
import { useApp } from '../context/AppContext'
import { inr } from '../data/products'

export default function ProductCard({ p }) {
  const { wishlist, toggleWish } = useApp()
  const nav = useNavigate()
  const liked = wishlist.includes(p.id)
  return (
    <article className="card card-hover group flex flex-col overflow-hidden">
      <div className="relative">
        <Link to={`/product/${p.id}`} aria-label={p.name}><ProductImage src={p.image} alt={p.name} /></Link>
        <span className="absolute left-3 top-3 rounded-full bg-pista-500 px-2.5 py-1 text-xs font-bold text-ink">{p.discount}% off</span>
        <button onClick={() => toggleWish(p)} aria-label="Toggle wishlist" aria-pressed={liked}
          className="absolute right-3 top-3 grid h-9 w-9 place-items-center rounded-full bg-white/95 shadow-soft transition hover:scale-110 active:scale-90">
          <Heart size={17} className={liked ? 'fill-rose-500 text-rose-500' : 'text-ink'} />
        </button>
      </div>
      <div className="flex flex-1 flex-col gap-2 p-4">
        <div className="flex items-center justify-between text-xs">
          <span className="font-semibold text-pista-700 dark:text-pista-400">{p.brand}</span>
          <span className="inline-flex items-center gap-1 font-semibold"><Star size={13} className="fill-amber-400 text-amber-400" />{p.rating}</span>
        </div>
        <Link to={`/product/${p.id}`} className="line-clamp-2 min-h-[2.5rem] font-semibold leading-snug hover:text-pista-700">{p.name}</Link>
        <div className="flex items-baseline gap-2">
          <span className="font-display text-xl font-bold">{inr(p.price)}</span>
          <span className="muted text-sm line-through">{inr(p.mrp)}</span>
        </div>
        <p className="muted flex items-center gap-1.5 text-xs"><Store size={13} /> Lowest on <b className="text-ink dark:text-white">{p.platform}</b></p>
        <button onClick={() => nav(`/compare/${p.id}`)} className="btn-ghost mt-auto w-full !py-2">
          <Scale size={15} /> Compare prices
        </button>
      </div>
    </article>
  )
}
