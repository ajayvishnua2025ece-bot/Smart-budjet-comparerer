import { Link } from 'react-router-dom'
import { useApp } from '../../context/AppContext'
import { categories, inr } from '../../data/products'
import ProductImage from '../../components/ProductImage'

export default function Categories() {
  const { products } = useApp()
  return (
    <div className="page py-10">
      <h1 className="text-4xl font-bold">Categories</h1><p className="muted mt-1">Pick a category to see every deal inside.</p>
      <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {categories.map((c) => {
          const items = products.filter((p) => p.category === c)
          const from = Math.min(...items.map((p) => p.price))
          return (
            <Link key={c} to={`/products?category=${encodeURIComponent(c)}`} className="card card-hover group overflow-hidden">
              <ProductImage src={items[0].image} alt={c} className="!aspect-[4/3]" />
              <div className="p-5"><h3 className="text-lg font-bold">{c}</h3><p className="muted text-sm">{items.length} products · from {inr(from)}</p></div>
            </Link>
          )
        })}
      </div>
    </div>
  )
}
