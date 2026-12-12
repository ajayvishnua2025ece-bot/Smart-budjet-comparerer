import { useState } from 'react'
import { api } from '../../api'
import { Link } from 'react-router-dom'
import { Heart, LayoutDashboard, PiggyBank, Eye } from 'lucide-react'
import { useApp } from '../../context/AppContext'
import { inr } from '../../data/products'
import { Empty } from '../../components/Section'

export default function Profile() {
  const { user, setUser, wishlist, recent, budget, logout, notify } = useApp()
  const [name, setName] = useState(user?.name || '')
  if (!user) return <div className="page py-20"><Empty title="You're not logged in" text="Log in to view your profile." to="/login" cta="Login / Signup" /></div>
  const spent = budget.items.reduce((s, i) => s + i.price, 0)
  const stats = [[Heart, 'Wishlist items', wishlist.length], [Eye, 'Recently viewed', recent.length], [PiggyBank, 'Budget spent', inr(spent)]]
  return (
    <div className="page max-w-3xl py-10">
      <div className="card flex flex-col items-center gap-5 p-8 text-center sm:flex-row sm:text-left">
        <label className="group relative cursor-pointer" title="Change photo">
          {user.avatar ? <img src={user.avatar} alt="" className="h-20 w-20 rounded-full object-cover" /> : <span className="grid h-20 w-20 place-items-center rounded-full bg-pista-500 font-display text-3xl font-extrabold">{user.name[0]?.toUpperCase()}</span>}
          <input type="file" accept="image/*" className="sr-only" onChange={async (e) => { const f = e.target.files[0]; if (!f) return; try { const d = await api.uploadAvatar(f); setUser(d.user); notify('Photo updated') } catch (err) { notify(err.network ? 'Connect the backend to upload photos' : err.message) } }} />
        </label>
        <div className="flex-1"><h1 className="text-3xl font-bold">{user.name}</h1><p className="muted">{user.email}</p><span className="mt-2 inline-block rounded-full bg-pista-100 px-3 py-1 text-xs font-bold capitalize text-pista-800">{user.role}</span></div>
        <button onClick={logout} className="btn-ghost">Log out</button>
      </div>
      <div className="mt-4 grid gap-4 sm:grid-cols-3">{stats.map(([I, l, v]) => <div key={l} className="card p-5"><I className="text-pista-700" /><p className="muted mt-2 text-sm">{l}</p><p className="font-display text-2xl font-bold">{v}</p></div>)}</div>
      <form onSubmit={async (e) => { e.preventDefault(); setUser({ ...user, name }); try { await api.updateProfile({ name }) } catch { /* offline: saved locally */ } notify('Profile updated') }} className="card mt-4 space-y-3 p-6">
        <h2 className="text-xl font-bold">Edit profile</h2>
        <label className="block text-sm font-semibold">Full name<input className="input mt-1" value={name} onChange={(e) => setName(e.target.value)} required /></label>
        <label className="block text-sm font-semibold">Email<input className="input mt-1 opacity-60" value={user.email} disabled /></label>
        <button className="btn-primary">Save changes</button>
      </form>
      <div className="mt-4 flex flex-wrap gap-3"><Link to="/wishlist" className="btn-ghost">My wishlist</Link><Link to="/budget" className="btn-ghost">My budget</Link>{user.role === 'admin' && <Link to="/admin" className="btn-dark"><LayoutDashboard size={16} />Admin dashboard</Link>}</div>
    </div>
  )
}
