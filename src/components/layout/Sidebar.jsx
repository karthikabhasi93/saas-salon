import { useState } from 'react'
import { NavLink } from 'react-router-dom'
import tenantConfig from '../../config/tenantConfig'

function Sidebar({ isMobileOpen, onClose }) {
  const [openMenus, setOpenMenus] = useState({})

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

    // Staff menu with sub-items
    {
      name: 'Staff',
      icon: 'bi-person-badge',
      children: [
        { name: 'Staff Management', path: '/staff' },
        { name: 'Attendance', path: '/staff/attendance' },
        { name: 'Shifts & Roster', path: '/staff/shifts' },
        { name: 'Leave Management', path: '/staff/leave' },
        { name: 'Commission', path: '/staff/commission' },
        { name: 'Payroll', path: '/staff/payroll' },
        { name: 'Staff Permissions', path: '/staff/permissions' },
      ],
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

    // Settings
    {
      name: 'Settings',
      icon: 'bi-gear',
      children: [
        {
          name: 'Service Management',
          path: '/settings/service-management',
        },
      ],
    },
  ]

  const toggleMenu = (menuName) => {
    setOpenMenus((previous) => ({
      ...previous,
      [menuName]: !previous[menuName],
    }))
  }

  const handleNavigation = () => {
    if (onClose) {
      onClose()
    }
  }

  return (
    <aside
      className={`sidebar ${isMobileOpen ? 'mobile-open' : ''}`}
      style={{
        '--sidebar-bg': tenantConfig.theme.sidebar,
        '--sidebar-text': tenantConfig.theme.sidebarText,
        '--primary-color': tenantConfig.theme.primary,
      }}
    >
      <div className="sidebar-mobile-header">
        <button
          type="button"
          className="sidebar-mobile-close"
          onClick={onClose}
          aria-label="Close navigation menu"
        >
          <i className="bi bi-x-lg"></i>
        </button>
      </div>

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
        {menuItems.map((item) => {
          // Parent menu with children
          if (item.children) {
            const isOpen = openMenus[item.name]

            return (
              <div
                key={item.name}
                className="sidebar-menu-group"
              >
                <button
                  type="button"
                  className="nav-item sidebar-parent"
                  onClick={() => toggleMenu(item.name)}
                >
                  <i className={`bi ${item.icon}`}></i>

                  <span>{item.name}</span>

                  <i
                    className={`bi ${
                      isOpen
                        ? 'bi-chevron-down'
                        : 'bi-chevron-right'
                    } menu-arrow`}
                  ></i>
                </button>

                {isOpen && (
                  <div className="sidebar-submenu">
                    {item.children.map((child) => (
                      <NavLink
                        key={child.path}
                        to={child.path}
                        end
                        onClick={handleNavigation}
                        className={({ isActive }) =>
                          `nav-item nav-sub-item ${
                            isActive ? 'active' : ''
                          }`
                        }
                      >
                        <span>{child.name}</span>
                      </NavLink>
                    ))}
                  </div>
                )}
              </div>
            )
          }

          // Normal menu item
          return (
            <NavLink
              key={item.path}
              to={item.path}
              end
              onClick={handleNavigation}
              className={({ isActive }) =>
                `nav-item ${isActive ? 'active' : ''}`
              }
            >
              <i className={`bi ${item.icon}`}></i>

              <span>{item.name}</span>
            </NavLink>
          )
        })}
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
