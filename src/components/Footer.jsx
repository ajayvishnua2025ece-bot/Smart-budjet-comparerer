import { Link } from 'react-router-dom'
import { Facebook, Instagram, Linkedin, Mail, MapPin, Phone, Twitter } from 'lucide-react'
import { Logo } from './Navbar'

export default function Footer() {
  return (
    <footer className="mt-24 bg-pista-50 dark:bg-night-card">
      <div className="page grid gap-10 py-14 md:grid-cols-4">
        <div className="space-y-4 md:col-span-1">
          <Logo />
          <p className="muted max-w-xs text-sm">Compare prices across India's top stores, plan your budget and buy at the lowest price.</p>
          <div className="flex gap-2">
            {[Facebook, Twitter, Instagram, Linkedin].map((I, i) => (
              <a key={i} href="#" aria-label="Social link" className="grid h-9 w-9 place-items-center rounded-full bg-white shadow-soft transition hover:bg-pista-500 dark:bg-white/10"><I size={16} /></a>
            ))}
          </div>
        </div>
        <div><h4 className="mb-3 font-bold">Explore</h4><ul className="muted space-y-2 text-sm">
          {[['/products', 'All products'], ['/categories', 'Categories'], ['/compare', 'Compare prices'], ['/budget', 'Budget planner']].map(([t, l]) => <li key={t}><Link className="hover:text-pista-700" to={t}>{l}</Link></li>)}</ul></div>
        <div><h4 className="mb-3 font-bold">Account</h4><ul className="muted space-y-2 text-sm">
          {[['/login', 'Login / Signup'], ['/profile', 'My profile'], ['/wishlist', 'Wishlist'], ['/admin', 'Admin dashboard']].map(([t, l]) => <li key={t}><Link className="hover:text-pista-700" to={t}>{l}</Link></li>)}</ul></div>
        <div><h4 className="mb-3 font-bold">Contact</h4><ul className="muted space-y-2.5 text-sm">
          <li className="flex gap-2"><Mail size={16} />support@smartbudgetcomparer.in</li>
          <li className="flex gap-2"><Phone size={16} />+91 98765 43210</li>
          <li className="flex gap-2"><MapPin size={16} />Pollachi, Tamil Nadu, India</li></ul></div>
      </div>
      <div className="border-t border-pista-200 py-5 text-center text-xs muted dark:border-white/10">© {new Date().getFullYear()} Smart Budget Comparer. Prices shown are sample data.</div>
    </footer>
  )
}
