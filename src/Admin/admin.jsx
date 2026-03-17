import { useState, useEffect } from 'react'
import axios from 'axios'

const BASE_URL = import.meta.env.VITE_API_URL

export default function AdminHome() {
  const [users, setUsers] = useState([])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  const [form, setForm] = useState({
    name: '',
    email: '',
    password: '',
    role: 'doctor',
  })

  const authHeaders = () => {
    const token = localStorage.getItem('auth_token')
    return token ? { Authorization: `Bearer ${token}` } : {}
  }

  // --- Load all user from a api  ---
  useEffect(() => {
    handleFetchUsers()
  }, []) 

  const handleFetchUsers = async () => {
    setError('')
    setLoading(true)
    try {
      const response = await axios.get(`${BASE_URL}/admin/users`, {
        headers: authHeaders(),
      })
      setUsers(response.data?.users || response.data || [])
    } catch (err) {
      setError(err?.response?.data?.message || err?.message || 'Failed to fetch users')
    } finally {
      setLoading(false)
    }
  }

  const handleCreateUser = async (event) => {

    event.preventDefault()
    setError('')
    setLoading(true)
    try {
      const payload = { ...form }
      const response = await axios.post(`${BASE_URL}/admin/users`, payload, {
        headers: authHeaders(),
      })
      
      // Refresh list after creatio n
      handleFetchUsers() 
      setForm({ name: '', email: '', password: '', role: 'doctor' })
    } catch (err) {

      setError(err?.response?.data?.message || 'Failed to create user')
    } finally {
      setLoading(false);
    }

  }

  return (

    <div className="min-vh-100 bg-light">
      <div className="container py-4">
        {/* Headers fo r admin */}
        <div className="d-flex align-items-center justify-content-between mb-4">
          <div>
            <h1 className="h3 mb-0">Admin Dashboard</h1>
            <p className="text-muted small mb-0">Manage system users and roles</p>
          </div>
          <span className="badge rounded-pill bg-primary px-3">System Admin</span>
        </div>

        {error && (
          <div className="alert alert-danger shadow-sm" role="alert">
            <i className="bi bi-exclamation-triangle-fill me-2"></i>
            {error}
          </div>
        )}

        <div className="row g-4">
          {/* Create User  Form */}
          <div className="col-12 col-lg-4">
            <div className="card border-0 shadow-sm">
              <div className="card-body p-4">
                <h2 className="h5 mb-4">Create New User</h2>
                <form onSubmit={handleCreateUser}>
                  <div className="mb-3">
                    <label className="form-label small fw-bold">Full Name</label>
                    <input
                      className="form-control form-control-sm"
                      value={form.name}
                      onChange={(e) => setForm({ ...form, name: e.target.value })}
                      placeholder="e.g. John Doe"
                      required
                    />
                  </div>
                  <div className="mb-3">
                    <label className="form-label small fw-bold">Email Address</label>
                    <input
                      type="email"
                      className="form-control form-control-sm"
                      value={form.email}
                      onChange={(e) => setForm({ ...form, email: e.target.value })}
                      placeholder="name@hospital.com"
                      required
                    />
                  </div>
                  <div className="mb-3">
                    <label className="form-label small fw-bold">Password</label>
                    <input
                      type="password"
                      className="form-control form-control-sm"
                      value={form.password}
                      onChange={(e) => setForm({ ...form, password: e.target.value })}
                      required
                    />
                  </div>
                  <div className="mb-4">
                    <label className="form-label small fw-bold">Assign Role</label>
                    <select
                      className="form-select form-select-sm"
                      value={form.role}
                      onChange={(e) => setForm({ ...form, role: e.target.value })}
                    >
                      <option value="doctor">Doctor</option>
                      <option value="receptionist">Receptionist</option>
                      <option value="patient">Patient</option>
                    </select>
                  </div>
                  <button className="btn btn-primary w-100 shadow-sm" disabled={loading}>
                    {loading ? 'Processing...' : 'Add User'}
                  </button>
                </form>
              </div>
            </div>
          </div>

          {/* User List Table */}
          <div className="col-12 col-lg-8">
            <div className="card border-0 shadow-sm">
              <div className="card-header bg-white py-3 d-flex justify-content-between align-items-center">
                <h2 className="h5 mb-0">Registered Users</h2>
                {loading && <div className="spinner-border spinner-border-sm text-primary" role="status"></div>}
              </div>
              <div className="card-body p-0">
                <div className="table-responsive">
                  <table className="table table-hover align-middle mb-0">
                    <thead className="table-light">
                      <tr>
                        <th className="ps-4">Name</th>
                        <th>Email</th>
                        <th>Role</th>
                        <th className="text-center">Status</th>
                      </tr>
                    </thead>
                    <tbody>
                      {users.length > 0 ? (
                        users.map((user, index) => (
                          <tr key={user.id || user._id || index}>
                            <td className="ps-4 fw-medium">{user.name || user.fullName || '-'}</td>
                            <td className="text-muted">{user.email || '-'}</td>
                            <td>
                              <span className={`badge ${
                                user.role === 'doctor' ? 'text-bg-info' : 
                                user.role === 'admin' ? 'text-bg-dark' : 'text-bg-light border'
                              } text-capitalize`}>
                                {user.role || '-'}
                              </span>
                            </td>
                            <td className="text-center">
                              <span className="text-success small">● Active</span>
                            </td>
                          </tr>
                        ))
                      ) : (
                        <tr>
                          <td colSpan="4" className="text-center py-5 text-muted">
                            {loading ? 'Loading users...' : 'No users found in the system.'}
                          </td>
                        </tr>
                      )}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}