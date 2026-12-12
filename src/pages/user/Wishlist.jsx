import { useApp } from '../../context/AppContext'
import { Empty, Grid } from '../../components/Section'

export default function Wishlist() {
  const { products, wishlist } = useApp()
  const items = wishlist.map((id) => products.find((p) => p.id === id)).filter(Boolean)
  return (
    <div className="page py-10">
      <h1 className="text-4xl font-bold">Your wishlist</h1><p className="muted mt-1">{items.length} saved items</p>
      <div className="mt-8">{items.length ? <Grid items={items} /> : <Empty title="Nothing saved yet" text="Tap the heart on any product to keep it here." to="/products" cta="Browse products" />}</div>
    </div>
  )
}
