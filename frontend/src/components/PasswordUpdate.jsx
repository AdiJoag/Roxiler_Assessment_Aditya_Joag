import { useState } from 'react'
import api from '../services/api'

function isValidPassword(value) {
  return value.length >= 8 && value.length <= 16 && /[A-Z]/.test(value) && /[!@#$%^&*(),.?":{}|<>]/.test(value)
}

export default function PasswordUpdate() {
  const [form, setForm] = useState({ oldPassword: '', newPassword: '' })
  const [message, setMessage] = useState({ type: '', text: '' })

  const onChange = (event) => {
    setForm({ ...form, [event.target.name]: event.target.value })
  }

  const onSubmit = async (event) => {
    event.preventDefault()
    setMessage({ type: '', text: '' })

    if (!isValidPassword(form.newPassword)) {
      setMessage({ type: 'error', text: 'New password must be 8-16 characters with one uppercase letter and one special character.' })
      return
    }

    try {
      const response = await api.put('/auth/update-password', form)
      setMessage({ type: 'success', text: response.data.message || 'Password updated successfully.' })
      setForm({ oldPassword: '', newPassword: '' })
    } catch (error) {
      setMessage({ type: 'error', text: error.response?.data?.message || 'Unable to update password.' })
    }
  }

  return (
    <section className="panel">
      <h3>Update Password</h3>
      {message.text && <div className={message.type === 'error' ? 'error-text' : 'success-text'}>{message.text}</div>}
      <form onSubmit={onSubmit} className="form-grid compact-form">
        <div>
          <label>Current password</label>
          <input name="oldPassword" type="password" value={form.oldPassword} onChange={onChange} />
        </div>
        <div>
          <label>New password</label>
          <input name="newPassword" type="password" value={form.newPassword} onChange={onChange} />
        </div>
        <button type="submit">Update</button>
      </form>
    </section>
  )
}
