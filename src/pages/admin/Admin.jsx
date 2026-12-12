import { useEffect, useState } from 'react'
import { Package, Plus, Trash2, Users, Store, TrendingDown } from 'lucide-react'
import { api } from '../../api'
import { useApp } from '../../context/AppContext'
import { categories, inr } from '../../data/products'
import { Empty } from '../../components/Section'

export default function Admin() {
  const { user, products, setProducts, notify } = useApp()
  const [f, setF] = useState({ name: '', brand: '', category: categories[0], price: '' })
  const [server, setServer] = useState(null)
  useEffect(() => { if (user?.role === 'admin') api.stats().then(setServer).catch(() => {}) }, [user])
  if (user?.role !== 'admin') return <div className="page py-20"><Empty title="Admins only" text="Log in with an admin account. Create one with `npm run seed` in the backend." to="/login" cta="Go to login" /></div>

  const stats = [[Package, 'Products', server?.products ?? products.length], [Users, 'Registered users', server?.users ?? '—'], [Store, 'Platforms tracked', 6], [TrendingDown, 'Avg. discount', (server?.avgDiscount ?? Math.round(products.reduce((s, p) => s + p.discount, 0) / products.length)) + '%']]

  const add = async (e) => {
    e.preventDefault()
    const price = +f.price
    const body = { ...f, price, mrp: Math.round(price * 1.2) }
    try {
      const created = await api.createProduct(body)
      setProducts([created, ...products]); notify('Product added')
    } catch (err) {
      if (!err.network) return notify(err.message)
      const id = Math.max(...products.map((p) => p.id)) + 1
      const offers = ['Amazon', 'Flipkart', 'Croma'].map((platform, i) => ({ platform, price: Math.round(price * (1 + i * 0.03)), delivery: 'Free · 3 days', rating: 4.2 }))
      setProducts([{ id, ...body, platform: 'Amazon', offers, discount: 17, rating: 4.2, reviews: 0, image: `https://loremflickr.com/520/520/${encodeURIComponent(f.category)}?lock=${id}`, description: `${f.brand} ${f.name}` }, ...products])
      notify('Added locally (backend offline)')
    }
    setF({ ...f, name: '', brand: '', price: '' })
  }
  const remove = async (p) => {
    try { await api.deleteProduct(p.id) } catch (err) { if (!err.network) return notify(err.message) }
    setProducts(products.filter((x) => x.id !== p.id)); notify('Product removed')
  }

  return (
    <div className="page py-10">
      <h1 className="text-4xl font-bold">Admin dashboard</h1><p className="muted mt-1">Manage the catalogue. Changes are saved through the API.</p>
      <div className="mt-8 grid grid-cols-2 gap-4 lg:grid-cols-4">{stats.map(([I, l, v]) => <div key={l} className="card p-5"><I className="text-pista-700" /><p className="muted mt-2 text-sm">{l}</p><p className="font-display text-3xl font-bold">{v}</p></div>)}</div>
      <form onSubmit={add} className="card mt-4 grid gap-3 p-5 md:grid-cols-5">
        <input required className="input md:col-span-2" placeholder="Product name" value={f.name} onChange={(e) => setF({ ...f, name: e.target.value })} />
        <input required className="input" placeholder="Brand" value={f.brand} onChange={(e) => setF({ ...f, brand: e.target.value })} />
        <select className="input" value={f.category} onChange={(e) => setF({ ...f, category: e.target.value })}>{categories.map((c) => <option key={c}>{c}</option>)}</select>
        <div className="flex gap-2"><input required type="number" min="1" className="input" placeholder="₹ price" value={f.price} onChange={(e) => setF({ ...f, price: e.target.value })} /><button className="btn-primary !px-4" aria-label="Add product"><Plus size={17} /></button></div>
      </form>
      <div className="card mt-4 overflow-x-auto">
        <table className="w-full min-w-[600px] text-left text-sm">
          <thead className="bg-pista-50 dark:bg-white/5"><tr>{['Product', 'Category', 'Best price', 'Platform', ''].map((h) => <th key={h} className="px-5 py-3.5">{h}</th>)}</tr></thead>
          <tbody>{products.slice(0, 20).map((p) => (
            <tr key={p.id} className="border-t border-pista-100 dark:border-white/10"><td className="px-5 py-3 font-semibold">{p.brand} {p.name}</td><td className="px-5 py-3">{p.category}</td><td className="px-5 py-3 font-bold">{inr(p.price)}</td><td className="px-5 py-3">{p.platform}</td>
              <td className="px-5 py-3 text-right"><button aria-label="Delete" onClick={() => remove(p)} className="rounded-full p-2 text-rose-500 hover:bg-rose-50"><Trash2 size={16} /></button></td></tr>))}</tbody>
        </table>
      </div>
      <p className="muted mt-3 text-xs">Showing the first 20 of {products.length} products.</p>
    </div>
  )
}
