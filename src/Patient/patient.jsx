import { Link } from 'react-router-dom'

export default function PatientHome() {
  const actions = [
    {
      title: "Book Appointment",
      desc: "Choose a preferred doctor and time slot.",
      icon: "bi-calendar-plus",
      link: "/patient/book",
      color: "primary"
    },
    {
      title: "My Appointments",
      desc: "View, reschedule, or cancel your visits.",
      icon: "bi-calendar-check",
      link: "/patient/appointments",
      color: "info"
    },
    {
      title: "My Prescriptions",
      desc: "Access your medication history and notes.",
      icon: "bi-capsule",
      link: "/patient/prescriptions",
      color: "success"
    },
    {
      title: "My Reports",
      desc: "Download or view your latest lab results.",
      icon: "bi-file-earmark-medical",
      link: "/patient/reports",
      color: "warning"
    }
  ];

  return (
    <div className="min-vh-100 bg-light">
      {/* Header Section */}
      <div className="bg-white border-bottom py-4 mb-4">
        <div className="container">
          <div className="d-flex align-items-center justify-content-between">
            <div>
              <h1 className="h3 mb-1 fw-bold text-dark">Patient Dashboard</h1>
              <p className="text-muted small mb-0">Welcome back! Manage your health records below.</p>
            </div>
            <span className="badge rounded-pill bg-info bg-opacity-10 text-info px-3 py-2 border border-info border-opacity-25 text-uppercase">
              <i className="bi bi-person-fill me-1"></i> Patient
            </span>
          </div>
        </div>
      </div>

      <div className="container pb-5">
        <div className="row g-4">
          {actions.map((item, index) => (
            <div key={index} className="col-12 col-md-6 col-lg-3">
              <div className="card h-100 border-0 shadow-sm rounded-4 hover-translate">
                <div className="card-body p-4 d-flex flex-column">
                  <div className={`bg-${item.color} bg-opacity-10 rounded-3 d-flex align-items-center justify-content-center mb-3`} style={{ width: '50px', height: '50px' }}>
                    <i className={`bi ${item.icon} fs-3 text-${item.color}`}></i>
                  </div>
                  
                  <h2 className="h5 fw-bold text-dark">{item.title}</h2>
                  <p className="text-secondary small flex-grow-1">
                    {item.desc}
                  </p>
                  
                  <Link 
                    className={`btn btn-outline-${item.color} border-2 rounded-pill fw-bold mt-3`} 
                    to={item.link}
                  >
                    Manage <i className="bi bi-arrow-right ms-1"></i>
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* CSS for the hover effect - you can add this to your index.css or a <style> tag */}
      <style>{`
        .hover-translate {
          transition: transform 0.3s ease, shadow 0.3s ease;
        }
        .hover-translate:hover {
          transform: translateY(-8px);
          box-shadow: 0 1rem 3rem rgba(0,0,0,.1) !important;
        }
      `}</style>
    </div>
  )
}