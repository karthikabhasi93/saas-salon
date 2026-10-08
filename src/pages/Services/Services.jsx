import { useState } from 'react'
import { useNavigate } from 'react-router-dom'

function Services() {
  const navigate = useNavigate()
  const [records] = useState([])

  const formatDate = (date) => {
    return new Date(date).toLocaleDateString('en-IN', {
      day: '2-digit',
      month: 'short',
      year: 'numeric',
    })
  }

  return (
    <main className="page-content">
      <div className="page-heading">
        <div>
          <h2>Services</h2>
          <p>View and manage customer service records.</p>
        </div>

        <button type="button" className="btn btn-primary" onClick={() => navigate('/services/new')}>
          <i className="bi bi-plus-lg"></i>
          <span>New Service</span>
        </button>
      </div>

      <div className="service-list-card">
        {records.length === 0 ? (
          <div className="empty-state">
            <i className="bi bi-scissors"></i>
            <h4>No service records</h4>
            <p>Service records will appear here after the service-record API is connected.</p>
            <button type="button" className="btn btn-primary" onClick={() => navigate('/services/new')}>
              <i className="bi bi-plus-lg"></i>
              Create First Service
            </button>
          </div>
        ) : (
          <div className="table-responsive">
            <table className="table service-table">
              <thead><tr><th>Date</th><th>Customer</th><th>Services</th><th>Provider</th><th>Payment</th><th>Total</th><th>Action</th></tr></thead>
              <tbody>
                {records.map((record) => (
                  <tr key={record.id}>
                    <td>{formatDate(record.createdAt)}</td>
                    <td><div className="customer-name">{record.customerName}</div><small>{record.customerNumber}</small></td>
                    <td>{record.services?.filter((service) => service.name).map((service) => service.name).join(', ') || '-'}</td>
                    <td>{record.services?.filter((service) => service.providerName).map((service) => service.providerName).filter((provider, index, providers) => providers.indexOf(provider) === index).join(', ') || '-'}</td>
                    <td>{record.paymentMode || '-'}</td>
                    <td><strong>₹{Number(record.totalAmount || 0).toFixed(2)}</strong></td>
                    <td><button type="button" className="btn btn-sm btn-light" title="View service"><i className="bi bi-eye"></i></button></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </main>
  )
}

export default Services
