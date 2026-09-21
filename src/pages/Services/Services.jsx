import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'

function Services() {
  const navigate = useNavigate()

  const [records, setRecords] = useState([])

  const loadRecords = () => {
    const savedRecords = JSON.parse(
      localStorage.getItem('serviceRecords') || '[]'
    )

    setRecords(savedRecords)
  }

  useEffect(() => {
    loadRecords()
  }, [])

  const formatDate = (date) => {
    return new Date(date).toLocaleDateString('en-IN', {
      day: '2-digit',
      month: 'short',
      year: 'numeric',
    })
  }

  return (
    <main className="page-content">

      {/* Page Header */}

      <div className="page-heading">

        <div>
          <h2>Services</h2>

          <p>
            View and manage customer service records.
          </p>
        </div>

        <button
          type="button"
          className="btn btn-primary"
          onClick={() => navigate('/services/new')}
        >
          <i className="bi bi-plus-lg"></i>

          <span>New Service</span>
        </button>

      </div>


      {/* Service Records */}

      <div className="service-list-card">

        {records.length === 0 ? (

          /* Empty State */

          <div className="empty-state">

            <i className="bi bi-scissors"></i>

            <h4>No service records</h4>

            <p>
              No service records have been created yet.
            </p>

            <button
              type="button"
              className="btn btn-primary"
              onClick={() => navigate('/services/new')}
            >
              <i className="bi bi-plus-lg"></i>
              Create First Service
            </button>

          </div>

        ) : (

          /* Records Table */

          <div className="table-responsive">

            <table className="table service-table">

              <thead>

                <tr>

                  <th>Date</th>

                  <th>Customer</th>

                  <th>Services</th>

                  <th>Provider</th>

                  <th>Payment</th>

                  <th>Total</th>

                  <th>Action</th>

                </tr>

              </thead>


              <tbody>

                {records.map((record) => (

                  <tr key={record.id}>

                    {/* Date */}

                    <td>
                      {formatDate(record.createdAt)}
                    </td>


                    {/* Customer */}

                    <td>

                      <div className="customer-name">
                        {record.customerName}
                      </div>

                      <small>
                        {record.customerNumber}
                      </small>

                    </td>


                    {/* Services */}

                    <td>

                      <div className="service-names">

                        {record.services
                          ?.filter((service) => service.name)
                          .map((service) => service.name)
                          .join(', ') || '-'
                        }

                      </div>

                    </td>


                    {/* Provider */}

                    <td>

                      {record.services
                        ?.filter((service) => service.providerName)
                        .map((service) => service.providerName)
                        .filter(
                          (provider, index, providers) =>
                            providers.indexOf(provider) === index
                        )
                        .join(', ') || '-'
                      }

                    </td>


                    {/* Payment */}

                    <td>
                      {record.paymentMode || '-'}
                    </td>


                    {/* Total */}

                    <td>

                      <strong>
                        ₹{Number(record.totalAmount || 0).toFixed(2)}
                      </strong>

                    </td>


                    {/* Action */}

                    <td>

                      <button
                        type="button"
                        className="btn btn-sm btn-light"
                        title="View service"
                      >
                        <i className="bi bi-eye"></i>
                      </button>

                    </td>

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