// Every backend call lives here. In dev, Vite proxies /api to http://localhost:5000 (see vite.config.js).
const BASE = (import.meta.env.VITE_API_URL || '') + '/api'

async function req(path, { method, body, form } = {}) {
  const token = localStorage.getItem('sbc_token')
  let res
  try {
    res = await fetch(BASE + path, {
      method: method || (body || form ? 'POST' : 'GET'),
      headers: { ...(body ? { 'Content-Type': 'application/json' } : {}), ...(token ? { Authorization: `Bearer ${token}` } : {}) },
      body: form || (body ? JSON.stringify(body) : undefined),
    })
  } catch {
    const e = new Error('Server unreachable'); e.network = true; throw e
  }
  const data = await res.json().catch(() => ({}))
  if (!res.ok) {
    const e = new Error(data.message || `Request failed (${res.status})`)
    e.status = res.status
    e.network = res.status >= 500 // proxy errors when the backend is down
    throw e
  }
  return data
}

export const api = {
  enabled: true,
  getProducts: () => req('/products'),
  getProduct: (id) => req(`/products/${id}`),
  createProduct: (body) => req('/products', { body }),
  deleteProduct: (id) => req(`/products/${id}`, { method: 'DELETE' }),
  login: (body) => req('/auth/login', { body }),
  signup: (body) => req('/auth/signup', { body }),
  me: () => req('/auth/me'),
  saveWishlist: (ids) => req('/users/wishlist', { method: 'PUT', body: { ids } }),
  saveBudget: (budget) => req('/users/budget', { method: 'PUT', body: budget }),
  updateProfile: (body) => req('/users/profile', { method: 'PUT', body }),
  uploadAvatar: (file) => { const form = new FormData(); form.append('avatar', file); return req('/users/avatar', { form }) },
  chat: (message, history) => req('/chat', { body: { message, history } }),
  stats: () => req('/admin/stats'),
}
