import { NavLink } from 'react-router-dom'
import tenantConfig from '../../config/tenantConfig'

function Sidebar() {

  const menuItems = [
    {
      name: 'Dashboard',
      path: '/dashboard',
      icon: 'bi-grid',
    },
    {
      name: 'Services',
      path: '/services',
      icon: 'bi-scissors',
    },
    {
      name: 'Appointments',
      path: '/appointments',
      icon: 'bi-calendar-check',
    },
    {
      name: 'Customers',
      path: '/customers',
      icon: 'bi-people',
    },
    {
      name: 'Staff',
      path: '/staff',
      icon: 'bi-person-badge',
    },
    {
      name: 'Payments',
      path: '/payments',
      icon: 'bi-credit-card',
    },
    {
      name: 'Reports',
      path: '/reports',
      icon: 'bi-bar-chart',
    },
    {
      name: 'Settings',
      path: '/settings',
      icon: 'bi-gear',
    },
  ]

  return (
    <aside
      className="sidebar"
      style={{
        '--sidebar-bg': tenantConfig.theme.sidebar,
        '--sidebar-text': tenantConfig.theme.sidebarText,
        '--primary-color': tenantConfig.theme.primary,
      }}
    >

      {/* Salon Branding */}

      <div className="sidebar-brand">

        <img
          src={tenantConfig.logo}
          alt={tenantConfig.salonName}
          className="salon-logo"
        />

        <div className="salon-name">
          {tenantConfig.salonName}
        </div>

      </div>


      {/* Navigation */}

      <nav className="sidebar-nav">

        {menuItems.map((item) => (
          <NavLink
            key={item.path}
            to={item.path}
            className={({ isActive }) =>
              `nav-item ${isActive ? 'active' : ''}`
            }
          >
            <i className={`bi ${item.icon}`}></i>

            <span>{item.name}</span>
          </NavLink>
        ))}

      </nav>


      {/* Footer */}

      <div className="sidebar-footer">

        <span>Built by</span>

        <strong>blackVOID</strong>

        <small>Salon Management Platform</small>

      </div>

    </aside>
  )
}

export default Sidebar