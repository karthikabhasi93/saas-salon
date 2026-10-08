import { useState } from 'react'
import { Outlet } from 'react-router-dom'
import Sidebar from './Sidebar'
import Header from './Header'

function Layout() {
  const [mobileSidebarOpen, setMobileSidebarOpen] = useState(false)

  const openMobileSidebar = () => {
    setMobileSidebarOpen(true)
  }

  const closeMobileSidebar = () => {
    setMobileSidebarOpen(false)
  }

  return (
    <div className={`app-layout ${mobileSidebarOpen ? 'mobile-sidebar-open' : ''}`}>
      <Sidebar
        isMobileOpen={mobileSidebarOpen}
        onClose={closeMobileSidebar}
      />

      <div
        className="mobile-sidebar-overlay"
        onClick={closeMobileSidebar}
        aria-hidden="true"
      ></div>

      <div className="main-area">
        <Header onMenuToggle={openMobileSidebar} />

        <Outlet />
      </div>
    </div>
  )
}

export default Layout
