import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import AdminDashboard from '../components/AdminDashboard'
import UserDashboard from '../components/UserDashboard'
import OwnerDashboard from '../components/OwnerDashboard'
import PasswordUpdate from '../components/PasswordUpdate'

export default function Dashboard() {
  const [user, setUser] = useState(null)
  const navigate = useNavigate()

  useEffect(() => {
    const s = localStorage.getItem('user')
    if (!s) return navigate('/login')
    setUser(JSON.parse(s))
  }, [navigate])

  if (!user) return null

  return (
    <div className="dashboard-shell">
      <div className="topbar">
        <div>
          <h2>Dashboard</h2>
          <p className="muted-text">Welcome, {user.name} ({user.role})</p>
        </div>
        <button onClick={() => { localStorage.removeItem('token'); localStorage.removeItem('user'); navigate('/login') }}>
          Log out
        </button>
      </div>

      {user.role === 'Admin' && <AdminDashboard />}

      {user.role === 'StoreOwner' && (
        <>
          <OwnerDashboard />
          <PasswordUpdate />
        </>
      )}

      {user.role === 'User' && (
        <>
          <UserDashboard />
          <PasswordUpdate />
        </>
      )}
    </div>
  )
}
