import { useLocation } from 'react-router-dom'

function Header({ onMenuToggle }) {
  const location = useLocation()

  const pageTitles = {
    '/': 'Dashboard',
    '/dashboard': 'Dashboard',
    '/services': 'Services',
    '/services/new': 'New Service',
    '/appointments': 'Appointments',
    '/customers': 'Customers',
    '/staff': 'Staff',
    '/staff/attendance': 'Staff',
    '/staff/shifts': 'Staff',
    '/staff/leave': 'Staff',
    '/staff/commission': 'Staff',
    '/staff/payroll': 'Staff',
    '/staff/permissions': 'Staff',
    '/payments': 'Staff',
    '/reports': 'Staff',
    
    '/settings': 'Settings',
    '/settings/service-management': 'Service Management',
  }

  const pageTitle = pageTitles[location.pathname] || 'Dashboard'

  return (
    <header className="header">
      <div className="header-left">
        <button
          type="button"
          className="mobile-menu-button"
          onClick={onMenuToggle}
          aria-label="Open navigation menu"
        >
          <i className="bi bi-list"></i>
        </button>

        <div>
          <h1>{pageTitle}</h1>
        </div>
      </div>

      <div className="header-user dropdown">
        <button
          type="button"
          className="header-user-button dropdown-toggle"
          data-bs-toggle="dropdown"
          aria-expanded="false"
        >
          <span className="header-user-icon">
            <i className="bi bi-person"></i>
          </span>

          <span className="header-user-name">
            Admin
          </span>
        </button>

        <ul className="dropdown-menu dropdown-menu-end">
          <li>
            <button
              type="button"
              className="dropdown-item"
            >
              <i className="bi bi-person me-2"></i>
              Profile
            </button>
          </li>

          <li>
            <hr className="dropdown-divider" />
          </li>

          <li>
            <button
              type="button"
              className="dropdown-item text-danger"
            >
              <i className="bi bi-box-arrow-right me-2"></i>
              Logout
            </button>
          </li>
        </ul>
      </div>
    </header>
  )
}

export default Header
