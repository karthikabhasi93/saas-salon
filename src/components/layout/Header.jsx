import { useLocation } from 'react-router-dom'

function Header() {
  const location = useLocation()

  const pageTitles = {
    '/': 'Dashboard',
    '/dashboard': 'Dashboard',
    '/services': 'Services',
    '/appointments': 'Appointments',
    '/customers': 'Customers',
    '/staff': 'Staff',
    '/payments': 'Payments',
    '/reports': 'Reports',
    '/settings': 'Settings',
  }

  const pageTitle = pageTitles[location.pathname] || 'Dashboard'

  return (
    <header className="header">
      <div>
        <h1>{pageTitle}</h1>
      </div>

      <div className="header-user">
        <span>Admin</span>
      </div>
    </header>
  )
}

export default Header