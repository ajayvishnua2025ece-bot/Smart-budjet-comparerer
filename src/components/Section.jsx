import { Link } from 'react-router-dom'
import ProductCard from './ProductCard'

export function SectionHead({ title, sub, to, cta = 'View all' }) {
  return (
    <div className="mb-6 flex items-end justify-between gap-4">
      <div><h2 className="text-2xl font-bold sm:text-3xl">{title}</h2>{sub && <p className="muted mt-1 text-sm">{sub}</p>}</div>
      {to && <Link to={to} className="btn-ghost shrink-0 !py-2">{cta}</Link>}
    </div>
  )
}
export const Grid = ({ items }) => (
  <div className="grid grid-cols-2 gap-3 sm:gap-5 md:grid-cols-3 lg:grid-cols-4">{items.map((p) => <ProductCard key={p.id} p={p} />)}</div>
)
export const Empty = ({ title, text, to, cta }) => (
  <div className="card mx-auto max-w-md p-10 text-center">
    <h3 className="text-xl font-bold">{title}</h3><p className="muted mt-2 text-sm">{text}</p>
    {to && <Link to={to} className="btn-primary mt-5">{cta}</Link>}
  </div>
)
