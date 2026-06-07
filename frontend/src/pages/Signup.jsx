import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import api from '../services/api'

function validatePassword(p) {
  if (!p) return false
  if (p.length < 8 || p.length > 16) return false
  if (!/[A-Z]/.test(p)) return false
  if (!/[!@#$%^&*(),.?":{}|<>]/.test(p)) return false
  return true
}

export default function Signup() {
  const [form, setForm] = useState({ name: '', email: '', password: '', address: '' })
  const [error, setError] = useState('')
  const navigate = useNavigate()

  const onChange = (e) => setForm({ ...form, [e.target.name]: e.target.value })

  const onSubmit = async (e) => {
    e.preventDefault()
    setError('')

    if (form.name.trim().length < 20 || form.name.trim().length > 60) {
      setError('Name must be between 20 and 60 characters.')
      return
    }
    if (!form.address.trim() || form.address.length > 400) {
      setError('Address is required and cannot exceed 400 characters.')
      return
    }
    if (!validatePassword(form.password)) {
      setError('Password must be 8-16 chars, include an uppercase and a special character.')
      return
    }

    try {
      const res = await api.post('/auth/signup', form)
      const { token, user } = res.data
      localStorage.setItem('token', token)
      localStorage.setItem('user', JSON.stringify(user))
      navigate('/dashboard')
    } catch (err) {
      setError(err?.response?.data?.message || 'Signup failed')
    }
  }

  return (
    <div style={{ maxWidth: 520, margin: '2rem auto' }}>
      <h2>Sign up</h2>
      {error && <div style={{ color: 'red' }}>{error}</div>}
      <form onSubmit={onSubmit}>
        <div>
          <label>Name</label>
          <input name="name" value={form.name} onChange={onChange} />
          <div style={{ fontSize: 12, color: '#555', marginTop: 4 }}>
            Name must be 20-60 characters.
          </div>
        </div>
        <div>
          <label>Email</label>
          <input name="email" value={form.email} onChange={onChange} type="email" />
        </div>
        <div>
          <label>Address</label>
          <textarea name="address" value={form.address} onChange={onChange} />
        </div>
        <div>
          <label>Password</label>
          <input name="password" value={form.password} onChange={onChange} type="password" />
        </div>
        <button type="submit">Sign up</button>
      </form>
    </div>
  )
}
