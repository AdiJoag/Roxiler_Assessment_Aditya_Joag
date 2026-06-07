import { useEffect, useState } from 'react'
import api from '../services/api'

export default function UserDashboard() {
  const [stores, setStores] = useState([])
  const [search, setSearch] = useState('')
  const [message, setMessage] = useState({ type: '', text: '' })

  const fetchStores = async () => {
    try {
      const response = await api.get(`/core/stores?search=${encodeURIComponent(search)}`)
      setStores(response.data || [])
    } catch (error) {
      setMessage({ type: 'error', text: error.response?.data?.message || 'Unable to load stores.' })
    }
  }

  useEffect(() => {
    fetchStores()
  }, [search])

  const submitRating = async (storeId, rating) => {
    setMessage({ type: '', text: '' })
    try {
      await api.post('/core/rate', { storeId, rating: Number(rating) })
      setMessage({ type: 'success', text: 'Rating saved.' })
      fetchStores()
    } catch (error) {
      setMessage({ type: 'error', text: error.response?.data?.message || 'Unable to save rating.' })
    }
  }

  return (
    <section className="panel">
      <div className="section-header">
        <h3>Stores</h3>
        <input
          value={search}
          onChange={(event) => setSearch(event.target.value)}
          placeholder="Search by name or address"
        />
      </div>
      {message.text && <div className={message.type === 'error' ? 'error-text' : 'success-text'}>{message.text}</div>}
      <table width="100%" style={{ borderCollapse: 'collapse' }}>
        <thead>
          <tr>
            <th>Name</th>
            <th>Address</th>
            <th>Overall rating</th>
            <th>Your rating</th>
            <th>Rate</th>
          </tr>
        </thead>
        <tbody>
          {stores.map((store) => (
            <tr key={store.id}>
              <td style={{ fontWeight: 600 }}>{store.name}</td>
              <td>{store.address}</td>
              <td>{parseFloat(store.overallRating || 0).toFixed(1)}</td>
              <td>{store.userSubmittedRating || 'Not rated'}</td>
              <td>
                <select
                  value={store.userSubmittedRating || ''}
                  onChange={(event) => submitRating(store.id, event.target.value)}
                >
                  <option value="" disabled>Select</option>
                  {[1, 2, 3, 4, 5].map((rating) => (
                    <option key={rating} value={rating}>{rating}</option>
                  ))}
                </select>
              </td>
            </tr>
          ))}
          {stores.length === 0 && (
            <tr>
              <td colSpan="5" style={{ color: '#6b7280' }}>No stores found.</td>
            </tr>
          )}
        </tbody>
      </table>
    </section>
  )
}
