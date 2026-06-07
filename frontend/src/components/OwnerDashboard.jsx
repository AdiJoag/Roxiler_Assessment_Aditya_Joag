import { useEffect, useState } from 'react'
import api from '../services/api'

export default function OwnerDashboard() {
  const [dashboard, setDashboard] = useState(null)
  const [error, setError] = useState('')

  useEffect(() => {
    const loadDashboard = async () => {
      try {
        const response = await api.get('/core/owner-dashboard')
        setDashboard(response.data)
      } catch (err) {
        setError(err.response?.data?.message || 'Unable to load owner dashboard.')
      }
    }
    loadDashboard()
  }, [])

  if (error) {
    return <section className="panel"><div className="error-text">{error}</div></section>
  }

  if (!dashboard) {
    return <section className="panel">Loading owner dashboard...</section>
  }

  return (
    <section className="panel">
      <div className="section-header">
        <div>
          <h3>{dashboard.storeName}</h3>
          <p className="muted-text">{dashboard.storeAddress}</p>
        </div>
        <div className="metric-row">
          <div className="metric">
            <span>Average rating</span>
            <strong>{parseFloat(dashboard.averageRating || 0).toFixed(1)}</strong>
          </div>
          <div className="metric">
            <span>Total ratings</span>
            <strong>{dashboard.totalRatingsCount}</strong>
          </div>
        </div>
      </div>
      <table width="100%" style={{ borderCollapse: 'collapse' }}>
        <thead>
          <tr>
            <th>User name</th>
            <th>Email</th>
            <th>Address</th>
            <th>Rating</th>
          </tr>
        </thead>
        <tbody>
          {dashboard.ratingsReceived.map((item) => (
            <tr key={`${item.User.id}-${item.createdAt}`}>
              <td>{item.User.name}</td>
              <td>{item.User.email}</td>
              <td>{item.User.address}</td>
              <td>{item.rating}</td>
            </tr>
          ))}
          {dashboard.ratingsReceived.length === 0 && (
            <tr>
              <td colSpan="4" style={{ color: '#6b7280' }}>No ratings submitted yet.</td>
            </tr>
          )}
        </tbody>
      </table>
    </section>
  )
}
