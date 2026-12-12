import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Lock, Mail, User } from 'lucide-react'
import { api } from '../../api'
import { useApp } from '../../context/AppContext'
import { Logo } from '../../components/Navbar'

export default function Auth() {
  const [mode, setMode] = useState('login')
  const [f, setF] = useState({ name: '', email: '', password: '' })
  const [err, setErr] = useState('')
  const { setUser, notify } = useApp()
  const nav = useNavigate()
  const upd = (k) => (e) => setF({ ...f, [k]: e.target.value })

  const submit = async (e) => {
    e.preventDefault(); setErr('')
    if (f.password.length < 6) return setErr('Password must be at least 6 characters.')
    let user
    try {
      const d = await (mode === 'login' ? api.login(f) : api.signup(f))
      if (d.token) localStorage.setItem('sbc_token', d.token)
      user = d.user
    } catch (e) {
      if (!e.network) return setErr(e.message)
      // Demo fallback when no backend is connected. Use an email containing "admin" for the admin role.
      user = { name: f.name || f.email.split('@')[0], email: f.email, role: f.email.includes('admin') ? 'admin' : 'user' }
    }
    setUser(user); notify(`Welcome, ${user.name}`); nav('/profile')
  }

  const field = (I, k, type, ph) => (
    <div className="relative"><I size={17} className="absolute left-4 top-1/2 -translate-y-1/2 text-pista-700" /><input required type={type} placeholder={ph} value={f[k]} onChange={upd(k)} className="input !pl-11 !py-3" /></div>
  )
  return (
    <div className="page grid place-items-center py-16">
      <div className="card w-full max-w-md p-8">
        <Logo />
        <h1 className="mt-6 text-3xl font-bold">{mode === 'login' ? 'Welcome back' : 'Create your account'}</h1>
        <p className="muted mt-1 text-sm">{mode === 'login' ? 'Log in to sync your wishlist and budget.' : 'Save deals and track your budget across devices.'}</p>
        <form onSubmit={submit} className="mt-6 space-y-3">
          {mode === 'signup' && field(User, 'name', 'text', 'Full name')}
          {field(Mail, 'email', 'email', 'Email address')}
          {field(Lock, 'password', 'password', 'Password')}
          {err && <p className="text-sm text-rose-500" role="alert">{err}</p>}
          <button className="btn-primary w-full !py-3">{mode === 'login' ? 'Log in' : 'Sign up'}</button>
        </form>
        <p className="muted mt-5 text-center text-sm">{mode === 'login' ? 'New here?' : 'Already registered?'} <button onClick={() => setMode(mode === 'login' ? 'signup' : 'login')} className="font-semibold text-pista-700 underline">{mode === 'login' ? 'Create an account' : 'Log in'}</button></p>
      </div>
    </div>
  )
}
