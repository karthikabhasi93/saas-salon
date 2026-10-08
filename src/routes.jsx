import { createBrowserRouter } from 'react-router-dom'

import Layout from './components/layout/Layout'
import Dashboard from './pages/Dashboard/Dashboard'
import Services from './pages/Services/Services'
import NewService from './pages/Services/NewService'
import Appointments from './pages/Appointment/Appointments'
import ServiceManagement from './pages/Settings/ServiceManagement/ServiceManagement'
import StaffManagement from './pages/Staff/StaffManagement'
import Attendance from './pages/Staff/Attendance'

function PlaceholderPage({ title }) {
  return (
    <main className="page-content">
      <h2>{title}</h2>
      <p>This page is under development.</p>
    </main>
  )
}

const router = createBrowserRouter([
  {
    path: '/',
    element: <Layout />,
    children: [
      {
        index: true,
        element: <Dashboard />,
      },
      {
        path: 'dashboard',
        element: <Dashboard />,
      },
      {
        path: 'services',
        element: <Services />,
      },
      {
        path: 'services/new',
        element: <NewService />,
      },
      {
        path: 'appointments',
        element: <Appointments />,
      },
      {
        path: 'customers',
        element: <PlaceholderPage title="Customers" />,
      },
      {
        path: 'staff',
        element: <StaffManagement />,
      },
      {
        path: 'staff/attendance',
        element: <Attendance />,
      },
      {
        path: 'payments',
        element: <PlaceholderPage title="Payments" />,
      },
      {
        path: 'reports',
        element: <PlaceholderPage title="Reports" />,
      },
      {
        path: 'settings',
        element: <PlaceholderPage title="Settings" />,
      },
      {
        path: 'settings/service-management',
        element: <ServiceManagement />,
      },

      
    ],
  },
])

export default router