import React, { useState, useEffect } from 'react'
import API from '../services/api'

const Card = ({ title, value }) => (
  <div style={{ padding: 12, border: '1px solid #ddd', borderRadius: 6, minWidth: 160 }}>
    <div style={{ fontSize: 12, color: '#666' }}>{title}</div>
    <div style={{ fontSize: 22, fontWeight: 700 }}>{value}</div>
  </div>
)

const AdminDashboard = () => {
  const [stats, setStats] = useState({ totalUsers: 0, totalStores: 0, totalRatings: 0 })
  const [users, setUsers] = useState([])
  const [stores, setStores] = useState([])

  const [userSearch, setUserSearch] = useState('')
  const [userRoleFilter, setUserRoleFilter] = useState('')
  const [userSort, setUserSort] = useState({ field: 'name', order: 'asc' })

  const [storeSearch, setStoreSearch] = useState('')
  const [storeSort, setStoreSort] = useState({ field: 'name', order: 'asc' })

  const [userForm, setUserForm] = useState({ name: '', email: '', password: '', address: '', role: 'User' })
  const [storeForm, setStoreForm] = useState({ name: '', email: '', address: '', ownerId: '' })
  const [formMsg, setFormMsg] = useState({ type: '', text: '' })

  const fetchMetrics = async () => {
    try {
      const res = await API.get('/admin/dashboard')
      setStats(res.data)
    } catch (err) {
      console.error(err)
    }
  }

  const fetchUsers = async () => {
    try {
      const res = await API.get(`/admin/users?search=${encodeURIComponent(userSearch)}&role=${encodeURIComponent(userRoleFilter)}&sortBy=${userSort.field}&order=${userSort.order}`)
      setUsers(res.data || [])
    } catch (err) {
      console.error(err)
    }
  }

  const fetchStores = async () => {
    try {
      const res = await API.get(`/admin/stores?search=${encodeURIComponent(storeSearch)}&sortBy=${storeSort.field}&order=${storeSort.order}`)
      setStores(res.data || [])
    } catch (err) {
      console.error(err)
    }
  }

  useEffect(() => { fetchMetrics() }, [])
  useEffect(() => { fetchUsers() }, [userSearch, userRoleFilter, userSort])
  useEffect(() => { fetchStores() }, [storeSearch, storeSort])

  const handleUserFormChange = (e) => setUserForm({ ...userForm, [e.target.name]: e.target.value })
  const handleStoreFormChange = (e) => setStoreForm({ ...storeForm, [e.target.name]: e.target.value })

  const validatePassword = (p) => {
    if (!p) return false
    if (p.length < 8 || p.length > 16) return false
    if (!/[A-Z]/.test(p)) return false
    if (!/[!@#$%^&*(),.?":{}|<>]/.test(p)) return false
    return true
  }

  const handleCreateUser = async (e) => {
    e.preventDefault()
    setFormMsg({ type: '', text: '' })

    if (userForm.name.trim().length < 20 || userForm.name.trim().length > 60) {
      return setFormMsg({ type: 'error', text: 'Name must be 20-60 characters.' })
    }
    if (!userForm.address.trim() || userForm.address.length > 400) {
      return setFormMsg({ type: 'error', text: 'Address is required and must be at most 400 characters.' })
    }
    if (!validatePassword(userForm.password)) {
      return setFormMsg({ type: 'error', text: 'Password must be 8-16 chars, include an uppercase and a special character.' })
    }

    try {
      await API.post('/admin/users', userForm)
      setFormMsg({ type: 'success', text: 'User account provisioned successfully!' })
      setUserForm({ name: '', email: '', password: '', address: '', role: 'User' })
      fetchUsers()
      fetchMetrics()
    } catch (err) {
      setFormMsg({ type: 'error', text: err.response?.data?.message || 'Failed to create user.' })
    }
  }

  const handleCreateStore = async (e) => {
    e.preventDefault()
    setFormMsg({ type: '', text: '' })

    if (!storeForm.name.trim() || storeForm.name.length > 60) {
      return setFormMsg({ type: 'error', text: 'Store name is required and must be at most 60 characters.' })
    }
    if (!storeForm.address.trim() || storeForm.address.length > 400) {
      return setFormMsg({ type: 'error', text: 'Store address is required and must be at most 400 characters.' })
    }

    try {
      await API.post('/admin/stores', storeForm)
      setFormMsg({ type: 'success', text: 'Store asset configured successfully!' })
      setStoreForm({ name: '', email: '', address: '', ownerId: '' })
      fetchStores()
      fetchMetrics()
    } catch (err) {
      setFormMsg({ type: 'error', text: err.response?.data?.message || 'Failed to create store.' })
    }
  }

  const toggleUserSort = (field) => {
    const isAsc = userSort.field === field && userSort.order === 'asc'
    setUserSort({ field, order: isAsc ? 'desc' : 'asc' })
  }

  const toggleStoreSort = (field) => {
    const isAsc = storeSort.field === field && storeSort.order === 'asc'
    setStoreSort({ field, order: isAsc ? 'desc' : 'asc' })
  }

  return (
    <div style={{ padding: 16 }}>
      <h2>Admin Dashboard</h2>

      {/* 1. DASHBOARD OVERVIEW COUNTS */}
      <div style={{ display: 'flex', gap: 12, marginBottom: 16 }}>
        <Card title="Total Registered Users" value={stats.totalUsers} />
        <Card title="Total Stores Tracked" value={stats.totalStores} />
        <Card title="Total Ratings Submitted" value={stats.totalRatings} />
      </div>

      {formMsg.text && (
        <div style={{ marginBottom: 12, color: formMsg.type === 'error' ? 'crimson' : 'green' }}>{formMsg.text}</div>
      )}

      {/* 2. CREATION MODULE */}
      <div style={{ display: 'flex', gap: 16, marginBottom: 24 }}>
        <form onSubmit={handleCreateUser} style={{ flex: 1, padding: 12, border: '1px solid #eee', borderRadius: 6 }}>
          <h3>Add New User Account</h3>
          <div>
            <label>Name</label>
            <input name="name" value={userForm.name} onChange={handleUserFormChange} style={{ width: '100%' }} />
            <div style={{ fontSize: 12, color: '#555', marginTop: 4 }}>
              Name must be 20-60 characters.
            </div>
          </div>
          <div>
            <label>Email</label>
            <input name="email" value={userForm.email} onChange={handleUserFormChange} type="email" style={{ width: '100%' }} />
          </div>
          <div>
            <label>Address</label>
            <textarea name="address" value={userForm.address} onChange={handleUserFormChange} style={{ width: '100%' }} />
          </div>
          <div>
            <label>Password</label>
            <input name="password" value={userForm.password} onChange={handleUserFormChange} type="password" style={{ width: '100%' }} />
          </div>
          <div>
            <label>Role</label>
            <select name="role" value={userForm.role} onChange={handleUserFormChange}>
              <option value="User">Normal User</option>
              <option value="StoreOwner">Store Owner</option>
              <option value="Admin">System Administrator</option>
            </select>
          </div>
          <div style={{ marginTop: 8 }}>
            <button type="submit">Provision User</button>
          </div>
        </form>

        <form onSubmit={handleCreateStore} style={{ flex: 1, padding: 12, border: '1px solid #eee', borderRadius: 6 }}>
          <h3>Register New Store Location</h3>
          <div>
            <label>Name</label>
            <input name="name" value={storeForm.name} onChange={handleStoreFormChange} style={{ width: '100%' }} />
          </div>
          <div>
            <label>Email</label>
            <input name="email" value={storeForm.email} onChange={handleStoreFormChange} type="email" style={{ width: '100%' }} />
          </div>
          <div>
            <label>Address</label>
            <textarea name="address" value={storeForm.address} onChange={handleStoreFormChange} style={{ width: '100%' }} />
          </div>
          <div>
            <label>Owner Id (optional)</label>
            <input name="ownerId" value={storeForm.ownerId} onChange={handleStoreFormChange} style={{ width: '100%' }} />
          </div>
          <div style={{ marginTop: 8 }}>
            <button type="submit">Configure Store</button>
          </div>
        </form>
      </div>

      {/* 3. FILTERABLE / SORTABLE MASTER DATA GRIDS */}
      <div style={{ display: 'flex', gap: 24 }}>
        <div style={{ flex: 1 }}>
          <h3>Global Users Registry</h3>
          <div style={{ display: 'flex', gap: 8, marginBottom: 8 }}>
            <input placeholder="Search users..." value={userSearch} onChange={(e) => setUserSearch(e.target.value)} style={{ padding: '6px 12px', width: '250px' }} />
            <select value={userRoleFilter} onChange={(e) => setUserRoleFilter(e.target.value)} style={{ padding: '6px' }}>
              <option value="">All Roles</option>
              <option value="Admin">Admin</option>
              <option value="User">User</option>
              <option value="StoreOwner">Store Owner</option>
            </select>
            <button onClick={() => { setUserSearch(''); setUserRoleFilter('') }}>Clear</button>
          </div>

          <table width="100%" style={{ borderCollapse: 'collapse' }}>
            <thead>
              <tr>
                <th onClick={() => toggleUserSort('name')} style={{ cursor: 'pointer' }}>Name</th>
                <th onClick={() => toggleUserSort('email')} style={{ cursor: 'pointer' }}>Email</th>
                <th onClick={() => toggleUserSort('address')} style={{ cursor: 'pointer' }}>Address</th>
                <th>Role</th>
                <th>Store Owner Rating Metric</th>
              </tr>
            </thead>
            <tbody>
              {users.map(u => (
                <tr key={u.id} style={{ borderTop: '1px solid #f0f0f0' }}>
                  <td>{u.name}</td>
                  <td>{u.email}</td>
                  <td>{u.address}</td>
                  <td>{u.role}</td>
                  <td>{u.role === 'StoreOwner' ? (u.rating || u.overallRating || '0.0') : 'N/A'}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div style={{ flex: 1 }}>
          <h3>Global Stores Registry</h3>
          <div style={{ marginBottom: 8 }}>
            <input placeholder="Search stores..." value={storeSearch} onChange={(e) => setStoreSearch(e.target.value)} style={{ padding: '6px 12px', width: '250px' }} />
            <button onClick={() => setStoreSearch('')}>Clear</button>
          </div>

          <table width="100%" style={{ borderCollapse: 'collapse' }}>
            <thead>
              <tr>
                <th onClick={() => toggleStoreSort('name')} style={{ cursor: 'pointer' }}>Store Name</th>
                <th onClick={() => toggleStoreSort('email')} style={{ cursor: 'pointer' }}>Email</th>
                <th onClick={() => toggleStoreSort('address')} style={{ cursor: 'pointer' }}>Address</th>
                <th>Overall Rating Aggregate</th>
              </tr>
            </thead>
            <tbody>
              {stores.map(s => (
                <tr key={s.id} style={{ borderTop: '1px solid #f0f0f0' }}>
                  <td style={{ fontWeight: 600 }}>{s.name}</td>
                  <td>{s.email}</td>
                  <td>{s.address}</td>
                  <td>{parseFloat(s.overallRating || s.rating || 0).toFixed(1)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}

export default AdminDashboard
