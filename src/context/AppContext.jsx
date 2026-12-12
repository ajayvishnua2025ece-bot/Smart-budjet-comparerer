import { createContext, useCallback, useContext, useEffect, useRef, useState } from 'react'
import { products as seed } from '../data/products'
import { api } from '../api'
import useLocalStorage from '../hooks/useLocalStorage'
import { applyTheme } from '../lib/theme'

const Ctx = createContext(null)
export const useApp = () => useContext(Ctx)

export function AppProvider({ children }) {
  const [dark, setDark] = useLocalStorage('sbc_dark', false)
  const [products, setProducts] = useState(seed)
  const [wishlist, setWishlist] = useLocalStorage('sbc_wish', [])
  const [recent, setRecent] = useLocalStorage('sbc_recent', [])
  const [budget, setBudget] = useLocalStorage('sbc_budget', { total: 150000, items: [] })
  const [user, setUser] = useLocalStorage('sbc_user', null)
  const [toast, setToast] = useState(null)
  const hydrated = useRef(false)

  useEffect(() => {
    applyTheme(dark)
  }, [dark])
  // Load the catalogue from the API; keep sample data if the backend is offline.
  useEffect(() => { api.getProducts().then((d) => Array.isArray(d) && d.length && setProducts(d)).catch(() => {}) }, [])

  // After login, pull the saved wishlist/budget from the server, then keep them in sync.
  useEffect(() => {
    hydrated.current = false
    if (!user || !localStorage.getItem('sbc_token')) return
    api.me().then(({ user: u }) => {
      if (u.wishlist?.length) setWishlist(u.wishlist)
      if (u.budget?.items?.length) setBudget(u.budget)
      hydrated.current = true
    }).catch(() => {})
  }, [user?.email]) // eslint-disable-line
  useEffect(() => { if (hydrated.current) api.saveWishlist(wishlist).catch(() => {}) }, [wishlist])
  useEffect(() => { if (hydrated.current) api.saveBudget(budget).catch(() => {}) }, [budget])

  const notify = useCallback((msg) => { setToast(msg); clearTimeout(window.__t); window.__t = setTimeout(() => setToast(null), 2400) }, [])
  const toggleWish = (p) => {
    const on = wishlist.includes(p.id)
    setWishlist(on ? wishlist.filter((i) => i !== p.id) : [...wishlist, p.id])
    notify(on ? 'Removed from wishlist' : 'Saved to wishlist')
  }
  const addRecent = (id) => setRecent((r) => [id, ...r.filter((i) => i !== id)].slice(0, 8))
  const addBudgetItem = (item) => { setBudget((b) => ({ ...b, items: [...b.items, { uid: Date.now() + Math.random(), ...item }] })); notify('Added to budget list') }
  const removeBudgetItem = (uid) => setBudget((b) => ({ ...b, items: b.items.filter((i) => i.uid !== uid) }))
  const setTotal = (total) => setBudget((b) => ({ ...b, total }))
  const logout = () => { setUser(null); hydrated.current = false; localStorage.removeItem('sbc_token'); notify('Logged out') }

  return (
    <Ctx.Provider value={{ dark, setDark, products, setProducts, wishlist, toggleWish, recent, addRecent, budget, addBudgetItem, removeBudgetItem, setTotal, user, setUser, logout, toast, notify }}>
      {children}
    </Ctx.Provider>
  )
}
