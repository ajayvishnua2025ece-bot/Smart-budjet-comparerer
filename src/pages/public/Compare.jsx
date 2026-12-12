import { useNavigate, useParams } from 'react-router-dom'
import { useApp } from '../../context/AppContext'
import { inr } from '../../data/products'
import OfferTable, { StatCards } from '../../components/OfferTable'
import ProductImage from '../../components/ProductImage'

export default function Compare() {
  const { id } = useParams()
  const nav = useNavigate()
  const { products, wishlist, toggleWish } = useApp()
  const p = products.find((x) => x.id === +id) || products[0]
  return (
    <div className="page py-10">
      <h1 className="text-4xl font-bold">Compare prices</h1>
      <p className="muted mt-1">The same product, side by side across stores.</p>
      <select value={p.id} onChange={(e) => nav(`/compare/${e.target.value}`)} className="input mt-6 max-w-md" aria-label="Choose product">
        {products.map((x) => <option key={x.id} value={x.id}>{x.brand} {x.name}</option>)}
      </select>
      <div className="card mt-6 flex flex-col gap-5 p-4 sm:flex-row sm:items-center">
        <ProductImage src={p.image} alt={p.name} className="w-full rounded-2xl sm:w-40" />
        <div className="flex-1">
          <p className="text-sm font-semibold text-pista-700">{p.brand} · {p.category}</p>
          <h2 className="text-2xl font-bold">{p.name}</h2>
          <p className="muted mt-1 text-sm">MRP <s>{inr(p.mrp)}</s> · Best price <b className="text-ink dark:text-white">{inr(p.price)}</b> on {p.platform}</p>
        </div>
        <button onClick={() => toggleWish(p)} className="btn-ghost">{wishlist.includes(p.id) ? 'In wishlist' : 'Add to wishlist'}</button>
      </div>
      <div className="mt-6"><StatCards offers={p.offers} /></div>
      <div className="mt-6"><OfferTable offers={p.offers} /></div>
    </div>
  )
}
