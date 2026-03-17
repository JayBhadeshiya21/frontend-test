import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import axios from 'axios'

const BASE_URL = import.meta.env.VITE_API_URL
const LOGIN_URL = `${BASE_URL}/auth/login`

export default function Login() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)
  const navigate = useNavigate()

  const handleSubmit = async (event) => {
    event.preventDefault()
    setError('')
    setLoading(true)

    // setup basic auth 
    try {
      const res = await axios.post(LOGIN_URL, { email, password })
      const token = res?.data?.token || res?.data?.accessToken
      const role = res?.data?.user?.role || res?.data?.role

      if (token) {
        localStorage.setItem('token', token)
        localStorage.setItem('auth_token', token)
      }

      if (role) {
        localStorage.setItem('role', role)
        // Redirect logic for all roles 
        const routes = {
          admin: '/adminhome',
          doctor: '/doctorhome',
          patient: '/patienthome',
          receptionist: '/receptionisthome'
        }
        navigate(routes[role] || '/login')
      }
    } catch (err) {
      setError('Invalid credentials. Please try again.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-vh-100 d-flex align-items-center justify-content-center bg-primary bg-opacity-10">
      <div className="container">
        <div className="row justify-content-center">
          <div className="col-md-6 col-lg-4">
            
            {/* Login Card */}
            <div className="card border-0 shadow-lg rounded-4">
              <div className="card-body p-5">
                
                {/* Brand Header */}
                <div className="text-center mb-4">
                  <i className="bi bi-shield-lock-fill text-primary display-4"></i>
                  <h2 className="fw-bold mt-2">Welcome Back</h2>
                  <p className="text-muted small">Please  enter your details</p>
                </div>

                <form onSubmit={handleSubmit}>
                  {/* Email Field */}
                  <div className="mb-3">
                    <label className="form-label fw-medium small">Email Address</label>
                    <div className="input-group">
                      <span className="input-group-text bg-transparent"><i className="bi bi-envelope"></i></span>
                      <input
                        type="email"
                        className="form-control"
                        placeholder="Your email here"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        required
                      />
                    </div>
                  </div>

                  {/* Password Field */}
                  <div className="mb-4">
                    <label className="form-label fw-medium small">Password</label>
                    <div className="input-group">
                      <span className="input-group-text bg-transparent"><i className="bi bi-key"></i></span>
                      <input
                        type="password"
                        className="form-control"
                        placeholder="••••••••"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        required
                      />
                    </div>
                  </div>

                  {error && (
                    <div className="alert alert-danger py-2 small text-center" role="alert">
                      {error}
                    </div>
                  )}

                  {/* Submit Button */}
                  <button
                    type="submit"
                    className="btn btn-primary w-100 py-2 fw-bold"
                    disabled={loading}
                  >
                    {loading ? (
                      <span className="spinner-border spinner-border-sm me-2"></span>
                    ) : 'Sign In'}
                  </button>
                </form>

              </div>
            </div>

            {/* Footer Note */}
            <p className="text-center text-muted mt-4 small">
              Secure Login for Hospital Staff & Patients
            </p>

          </div>
        </div>
      </div>
    </div>
  )
}