import { useEffect, useState } from 'react'
import axios from 'axios'

const BASE_URL = import.meta.env.VITE_API_URL

export default function ReceptionistHome() {
  const [queue, setQueue] = useState([])
  const [selectedDate, setSelectedDate] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  // auth setup for check role 
  const authHeaders = () => {
    const token = localStorage.getItem('auth_token') || localStorage.getItem('token')
    return token ? { Authorization: `Bearer ${token}` } : {}
  }

  const loadQueue = async (dateValue) => {
    setError('')
    setLoading(true)
    try {
      const params = dateValue ? { date: dateValue } : {}
      const urls = [
        `${BASE_URL}/queue`,
        `${BASE_URL}/receptionist/queue`,
        `${BASE_URL}/queue/manage`,
      ]
      let response = null
      let lastError = null

      for (const url of urls) {
        try {
          response = await axios.get(url, {
            headers: authHeaders(),
            params,
          })
          break
        } catch (err) {
          if (err?.response?.status === 404) {
            lastError = err
            continue
          }
          throw err
        }
      }

      if (!response) {
        throw lastError || new Error('Queue endpoint not found')
      }

      setQueue(response.data?.queue || response.data || [])
    } catch (err) {
      const data = err?.response?.data
      setError(data?.message || data?.error || err?.message || 'Failed to load queue')
    } finally {
      setLoading(false)
    }
  }

  const handleMarkInProgress = async (queueId) => {
    if (!queueId) return
    setError('')
    setLoading(true)
    try {
      await axios.patch(

        `${BASE_URL}/queue/${queueId}`,
        { status: 'in-progress' },
        { headers: authHeaders() }
      )
      setQueue((prev) =>
        prev.map((item) =>
          (item.id || item._id) === queueId
            ? { ...item, status: 'in-progress' }
            : item
        )
      )
    } catch (err) {
      const data = err?.response?.data
      setError(data?.message || data?.error || err?.message || 'Failed to update queue')
    } finally {
      setLoading(false)
    }
  }

  const handleSkip = async (queueId) => {
    if (!queueId) return

    setError('')
    setLoading(true)
    try {
      await axios.patch(
        `${BASE_URL}/queue/${queueId}`,
        { status: 'skipped' },
        { headers: authHeaders() }
      )
      setQueue((prev) =>
        prev.map((item) =>
          (item.id || item._id) === queueId
            ? { ...item, status: 'skipped' }
            : item
        )
      )
    } catch (err) {
      const data = err?.response?.data
      setError(data?.message || data?.error || err?.message || 'Failed to update queue')
    } finally {
      setLoading(false)

    }
  }

  useEffect(() => {
    const today = new Date().toISOString().slice(0, 10)
    setSelectedDate(today)
    loadQueue(today)
  }, [])

  const getStatusBadge = (status) => {
    const s = (status || 'waiting').toLowerCase();;
    if (s === 'waiting') return <span className="badge rounded-pill bg-warning bg-opacity-10 text-warning border border-warning border-opacity-25 px-3">Waiting</span>;
    if (s === 'in-progress') return <span className="badge rounded-pill bg-primary bg-opacity-10 text-primary border border-primary border-opacity-25 px-3">In Progress</span>;
    if (s === 'skipped') return <span className="badge rounded-pill bg-secondary bg-opacity-10 text-secondary border border-secondary border-opacity-25 px-3">Skipped</span>;
    return <span className="badge rounded-pill bg-success bg-opacity-10 text-success border border-success border-opacity-25 px-3">{s}</span>;
  }

  return (
    <div className="min-vh-100 bg-light">
      {/* Header for receptionlist  */}
      <div className="bg-white border-bottom py-4 mb-4 shadow-sm">
        <div className="container">
          <div className="d-flex align-items-center justify-content-between">
            <div>
              <h1 className="h3 mb-1 fw-bold text-dark">Queue Management</h1>
              <p className="text-muted small mb-0">Live patient tracking and status updates</p>
            </div>
            <div className="d-flex align-items-center gap-3">
              <div className="text-end d-none d-md-block">
                <label className="form-label small text-secondary mb-0">Select Date</label>
                <input
                  type="date"
                  className="form-control form-control-sm shadow-sm"
                  value={selectedDate}
                  onChange={(e) => {
                    setSelectedDate(e.target.value);
                    loadQueue(e.target.value);
                  }}
                />
              </div>
              {loading && <div className="spinner-border spinner-border-sm text-primary" role="status"></div>}
            </div>
          </div>
        </div>
      </div>

      <div className="container">
        {error && (
          <div className="alert alert-danger border-0 shadow-sm d-flex align-items-center" role="alert">
            <i className="bi bi-exclamation-triangle-fill me-2"></i>
            {error}
          </div>
        )}

        {/* Desktop Search/Filter (Visible on mobile) */}
        <div className="d-md-none mb-3">
          <input
            type="date"
            className="form-control shadow-sm"
            value={selectedDate}
            onChange={(e) => {
              setSelectedDate(e.target.value);
              loadQueue(e.target.value);
            }}
          />
        </div>


        <div className="card border-0 shadow-sm rounded-4 overflow-hidden">
          <div className="card-body p-0">
            {queue.length ? (
              <div className="table-responsive">
                <table className="table table-hover align-middle mb-0">
                  <thead className="table-light text-secondary small text-uppercase">
                    <tr>
                      <th className="ps-4 py-3"># Token</th>
                      <th>Patient Details</th>
                      <th>Time Slot</th>
                      <th>Status</th>
                      <th className="text-end pe-4">Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {queue.map((item, index) => {
                      const id = item.id || item._id;
                      const status = item.status || item.queueEntry?.status || 'waiting';
                      const name = item.patientName || item.patient || item.appointment?.patient?.name || '-';
                      const phone = item.phone || item.patientPhone || item.appointment?.patient?.phone || '-';
                      const time = item.timeSlot || item.time || item.appointment?.timeSlot || '-';

                      return (
                        <tr key={id || index}>
                          <td className="ps-4">
                            <span className="fw-bold text-primary">
                              {item.tokenNumber || item.queueEntry?.tokenNumber || '-'}
                            </span>
                          </td>
                          <td>
                            <div className="fw-medium text-dark">{name}</div>
                            <div className="small text-muted">{phone}</div>
                          </td>
                          <td>
                            <div className="small fw-medium"><i className="bi bi-clock me-1"></i>{time}</div>
                          </td>
                          <td>{getStatusBadge(status)}</td>
                          <td className="text-end pe-4">
                            <div className="d-flex justify-content-end gap-2">
                              {status === 'waiting' ? (
                                <>
                                  <button
                                    className="btn btn-success btn-sm px-3 rounded-pill fw-bold"
                                    onClick={() => handleMarkInProgress(id)}
                                    disabled={loading}
                                  >
                                    Call Patient
                                  </button>
                                  <button
                                    className="btn btn-outline-secondary btn-sm px-3 rounded-pill"
                                    onClick={() => handleSkip(id)}
                                    disabled={loading}
                                  >
                                    Skip
                                  </button>
                                </>
                              ) : (
                                <button className="btn btn-light btn-sm px-3 rounded-pill disabled border" disabled>
                                  Processed
                                </button>
                              )}
                            </div>
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            ) : (
              <div className="text-center py-5">
                <i className="bi bi-calendar-x text-muted display-4"></i>
                <p className="text-secondary mt-3">
                  {loading ? 'Fetching current queue...' : `No patients found for ${selectedDate}`}
                </p>
              </div>
            )}
          </div>


        </div>
      </div>
    </div>
  )
}