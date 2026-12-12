import { useState } from 'react'
import { Link, NavLink, useNavigate } from 'react-router-dom'
import { Heart, Menu, Moon, Search, Sun, User, X, LogOut } from 'lucide-react'
import { useApp } from '../context/AppContext'

const links = [['/', 'Home'], ['/products', 'Products'], ['/categories', 'Categories'], ['/compare', 'Compare Prices'], ['/budget', 'Budget Planner'], ['/wishlist', 'Wishlist']]

export function Logo() {
  return (
    <Link to="/" className="flex items-center gap-2.5">
      <span className="grid h-10 w-10 place-items-center rounded-2xl bg-pista-500 font-display text-xl font-extrabold text-ink shadow-soft">₹</span>
      <span className="font-display text-lg font-extrabold leading-none">Smart Budget<br /><span className="text-pista-700 dark:text-pista-400">Comparer</span></span>
    </Link>
  )
}

export default function Navbar() {
  const { dark, setDark, wishlist, user, logout } = useApp()
  const [open, setOpen] = useState(false)
  const [q, setQ] = useState('')
  const nav = useNavigate()
  const search = (e) => { e.preventDefault(); nav(`/products?q=${encodeURIComponent(q.trim())}`); setOpen(false) }
  const cls = ({ isActive }) => `rounded-full px-4 py-2 text-sm font-semibold transition ${isActive ? 'bg-pista-100 text-pista-900 dark:bg-pista-500/20 dark:text-pista-200' : 'hover:bg-pista-50 dark:hover:bg-white/5'}`

  return (
    <header className="sticky top-0 z-40 border-b border-pista-100 bg-white/90 backdrop-blur-xl dark:border-white/10 dark:bg-night/90">
      <div className="page flex items-center gap-3 py-3">
        <Logo />
        <form onSubmit={search} className="relative mx-auto hidden max-w-xl flex-1 md:block">
          <Search size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-pista-700" />
          <input value={q} onChange={(e) => setQ(e.target.value)} className="input !pl-11 !py-3" placeholder="Search phones, laptops, shoes, brands…" />
          <button className="btn-primary absolute right-1.5 top-1/2 -translate-y-1/2 !py-1.5">Search</button>
        </form>
        <div className="ml-auto flex items-center gap-1.5 md:ml-0">
          <button onClick={() => setDark(!dark)} className="grid h-10 w-10 place-items-center rounded-full border border-pista-200 hover:bg-pista-50 dark:border-white/15 dark:hover:bg-white/5" aria-label="Toggle theme">
            {dark ? <Sun size={18} /> : <Moon size={18} />}
          </button>
          <Link to="/wishlist" className="relative grid h-10 w-10 place-items-center rounded-full border border-pista-200 hover:bg-pista-50 dark:border-white/15" aria-label="Wishlist">
            <Heart size={18} />
            {wishlist.length > 0 && <span className="absolute -right-1 -top-1 grid h-5 min-w-5 place-items-center rounded-full bg-pista-500 px-1 text-[11px] font-bold text-ink">{wishlist.length}</span>}
          </Link>
          {user ? (
            <>
              <Link to="/profile" className="btn-ghost hidden !py-2 sm:inline-flex"><User size={16} />{user.name.split(' ')[0]}</Link>
              <button onClick={logout} className="grid h-10 w-10 place-items-center rounded-full border border-pista-200 dark:border-white/15" aria-label="Log out"><LogOut size={17} /></button>
            </>
          ) : (
            <Link to="/login" className="btn-primary hidden sm:inline-flex">Login / Signup</Link>
          )}
          <button onClick={() => setOpen(!open)} className="grid h-10 w-10 place-items-center rounded-full border border-pista-200 lg:hidden dark:border-white/15" aria-label="Menu">{open ? <X size={18} /> : <Menu size={18} />}</button>
        </div>
      </div>
      <nav className="page hidden items-center gap-1 pb-2.5 lg:flex">
        {links.map(([to, label]) => <NavLink key={to} to={to} end={to === '/'} className={cls}>{label}</NavLink>)}
      </nav>
      {open && (
        <div className="page animate-pop space-y-3 pb-4 lg:hidden">
          <form onSubmit={search} className="md:hidden"><input value={q} onChange={(e) => setQ(e.target.value)} className="input" placeholder="Search products…" /></form>
          <div className="grid grid-cols-2 gap-2">
            {links.map(([to, label]) => <NavLink key={to} to={to} end={to === '/'} onClick={() => setOpen(false)} className={cls}>{label}</NavLink>)}
          </div>
          {!user && <Link to="/login" onClick={() => setOpen(false)} className="btn-primary w-full">Login / Signup</Link>}
          {user && <Link to="/profile" onClick={() => setOpen(false)} className="btn-ghost w-full">My profile</Link>}
        </div>
      )}
    </header>
  )
}
