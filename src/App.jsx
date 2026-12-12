import { Outlet, Route, Routes, useLocation } from 'react-router-dom'
import { useEffect } from 'react'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import Chatbot from './components/Chatbot'
import { useApp } from './context/AppContext'
import Home from './pages/public/Home'
import Products from './pages/public/Products'
import Categories from './pages/public/Categories'
import Compare from './pages/public/Compare'
import Budget from './pages/user/Budget'
import Wishlist from './pages/user/Wishlist'
import ProductDetail from './pages/public/ProductDetail'
import Profile from './pages/user/Profile'
import Admin from './pages/admin/Admin'
import Auth from './pages/public/Auth'

function Layout() {
  const { toast } = useApp()
  const { pathname } = useLocation()
  useEffect(() => {
    window.scrollTo(0, 0)
  }, [pathname])
  return (
    <>
      <Navbar />
      <main className="min-h-[70vh]"><Outlet /></main>
      <Footer />
      <Chatbot />
      {toast && <div role="status" className="fixed bottom-24 left-1/2 z-50 -translate-x-1/2 animate-pop rounded-full bg-ink px-5 py-2.5 text-sm font-semibold text-white shadow-lift">{toast}</div>}
    </>
  )
}

export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route index element={<Home />} />
        <Route path="products" element={<Products />} />
        <Route path="categories" element={<Categories />} />
        <Route path="compare/:id?" element={<Compare />} />
        <Route path="budget" element={<Budget />} />
        <Route path="wishlist" element={<Wishlist />} />
        <Route path="product/:id" element={<ProductDetail />} />
        <Route path="profile" element={<Profile />} />
        <Route path="admin" element={<Admin />} />
        <Route path="login" element={<Auth />} />
        <Route path="*" element={<div className="page py-24 text-center"><h1 className="text-4xl font-bold">Page not found</h1></div>} />
      </Route>
    </Routes>
  )
}
