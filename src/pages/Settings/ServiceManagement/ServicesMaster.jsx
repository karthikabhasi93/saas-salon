import { useEffect, useState } from 'react'
import axios from 'axios'

function ServicesMaster({ onAddService, refreshKey  })  {

  //For saving the service
  const [services, setServices] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  // Service categories
  const [categories, setCategories] = useState([])
  const [selectedCategory, setSelectedCategory] = useState('')

  //for search items
  const [searchTerm, setSearchTerm] = useState('')

  //For Viewing the single service data
  const [viewingService, setViewingService] = useState(null)
  const [viewLoading, setViewLoading] = useState(false)
  const [viewError, setViewError] = useState('')


  //for updating the service
  const [editingService, setEditingService] = useState(null)
  const [editName, setEditName] = useState('')
  const [editDescription, setEditDescription] = useState('')
  const [editBasePrice, setEditBasePrice] = useState('')
  const [editGstRate, setEditGstRate] = useState('')
  const [editCategoryId, setEditCategoryId] = useState('')
  const [savingEdit, setSavingEdit] = useState(false)
  const [editError, setEditError] = useState('')


  // Fetch service categories
  const fetchCategories = async () => {
    try {
      const response = await axios.get(
        'http://localhost:8000/api/v1/service-categories'
      )

      setCategories(response.data)
    } catch (error) {
      console.error('Failed to fetch service categories:', error)
    }
  }

  // Listing the data record
  const fetchServices = async () => 
    {
      try {
        setLoading(true)
        setError('')

        const response = await axios.get(
          'http://localhost:8000/api/v1/services'
        )

        setServices(response.data)
      } catch (error) {
        console.error('Failed to fetch services:', error)

        setError('Unable to load services.')
      } finally {
        setLoading(false)
      }
    }

  useEffect(() => {
    fetchServices()
    fetchCategories()
  }, [refreshKey])


  // Searching and listing records
  const categoryMap = categories.reduce((map, category) => {
    map[category.id] = category.name
    return map
  }, {})

  const filteredServices = services.filter((service) => {
    const matchesSearch = service.name
      ?.toLowerCase()
      .includes(searchTerm.toLowerCase())

    const matchesCategory =
      !selectedCategory || service.category_id === selectedCategory

    return matchesSearch && matchesCategory
  })

  const handleEditClick = (service) => 
    {
        setEditingService(service)

        setEditName(service.name)
        setEditDescription(service.description || '')
        setEditBasePrice(service.base_price)
        setEditGstRate(service.gst_rate)
        setEditCategoryId(service.category_id || '')

        setEditError('')
    }

  // Viewing the single record
  const handleViewClick = async (service) => 
    {
      try {
        setViewLoading(true)
        setViewError('')

        const response = await axios.get(
          `http://localhost:8000/api/v1/services/${service.id}`
        )

        setViewingService(response.data)
      } catch (error) {
        console.error('Failed to fetch service:', error)

        setViewError(
          error.response?.data?.detail ||
          'Unable to load service details.'
        )
      } finally {
        setViewLoading(false)
      }
    }

  // Updating the single record
  const handleUpdateService = async (event) => 
    {
        event.preventDefault()

        try {
          setSavingEdit(true)
          setEditError('')

          await axios.patch(
            `http://localhost:8000/api/v1/services/${editingService.id}`,
            {
              name: editName.trim(),
              description: editDescription.trim(),
              base_price: Number(editBasePrice),
              gst_rate: Number(editGstRate),
              category_id: editCategoryId || null,
            }
          )

          setEditingService(null)

          await fetchServices()
        } catch (error) {
          console.error('Failed to update service:', error)

          setEditError(
            error.response?.data?.detail ||
            'Unable to update service.'
          )
        } finally {
          setSavingEdit(false)
        }
    }


   
  //Page content starting here...
  return (
    <div className="service-management-card">
      <div className="management-card-header">
        <div>
          <h4>Services</h4>
          <p>Manage the services offered by your salon.</p>
        </div>

        <button
            type="button"
            className="btn btn-primary"
            onClick={onAddService}
            >
            <i className="bi bi-plus-lg"></i>
            Add Service
        </button>
      </div>

      <div className="management-filters">
        <div className="search-box">
          <i className="bi bi-search"></i>

          <input
            type="text"
            className="form-control"
            placeholder="Search services..."
            value={searchTerm}
            onChange={(event) => setSearchTerm(event.target.value)}
          />
        </div>

        <select
          className="form-select"
          value={selectedCategory}
          onChange={(event) => setSelectedCategory(event.target.value)}
        >
          <option value="">All Categories</option>
          {categories.map((category) => (
            <option key={category.id} value={category.id}>
              {category.name}
            </option>
          ))}
        </select>

        <select className="form-select">
          <option value="">All Status</option>
          <option value="Active">Active</option>
          <option value="Inactive">Inactive</option>
        </select>
      </div>

      <div className="table-responsive">
        {loading && (
          <div className="management-loading">
            Loading services...
          </div>
        )}

        {error && (
          <div className="management-error">
            <p>{error}</p>

            <button
              type="button"
              className="btn btn-outline-primary"
              onClick={fetchServices}
            >
              Try Again
            </button>
          </div>
        )}

        {!loading && !error && (
        <table className="table management-table">
          <thead>
            <tr>
              <th>Service</th>
              <th>Category</th>
              <th>Description</th>
              <th>Base Price</th>
              <th>GST Rate</th>
              {/* <th>Duration</th> */}
              <th>Status</th>
              <th className="text-end">Action</th>
            </tr>
          </thead>

          <tbody>
            {filteredServices.map((service) => (
              <tr key={service.id}>
                <td>
                  <strong>{service.name}</strong>
                </td>

                <td>{categoryMap[service.category_id] || '-'}</td>
                <td>{service.description || '-'}</td>

                <td>
                  ₹{Number(service.base_price).toFixed(2)}
                </td>
                <td>
                  {Number(service.gst_rate).toFixed(2)}%
                </td>
                {/* <td>{service.duration}</td> */}

                <td>
                  <span
                    className={
                      service.is_active
                        ? 'status-badge active'
                        : 'status-badge inactive'
                    }
                  >
                    {service.is_active ? 'Active' : 'Inactive'}
                  </span>
                </td>

                <td className="text-end">
                  <button
                    type="button"
                    className="btn btn-sm btn-light me-1"
                    title="View"
                    onClick={() => handleViewClick(service)}
                  >
                    <i className="bi bi-eye"></i>
                  </button>
                  <button
                    type="button"
                    className="btn btn-sm btn-light me-1"
                    title="Edit"
                    onClick={() => handleEditClick(service)}
                  >
                    <i className="bi bi-pencil"></i>
                  </button>
                  <button
                    type="button"
                    className="btn btn-sm btn-light"
                    title="Delete"
                    onClick={() => handleDeleteClick(service)}
                  >
                    <i className="bi bi-trash"></i>
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        )}
      </div>

      {viewingService && (
          <div className="template-modal-overlay">
            <div className="template-modal template-modal-small">

              <div className="template-modal-header">
                <div>
                  <h4>Service Details</h4>
                  <p>View service information.</p>
                </div>

                <button
                  type="button"
                  className="modal-close-btn"
                  onClick={() => {
                    setViewingService(null)
                    setViewError('')
                  }}
                >
                  <i className="bi bi-x-lg"></i>
                </button>
              </div>

              <div className="template-modal-body">

                {viewLoading && (
                  <div className="text-center py-4">
                    Loading service details...
                  </div>
                )}

                {viewError && (
                  <div className="alert alert-danger">
                    {viewError}
                  </div>
                )}

                {!viewLoading && !viewError && (
                  <>
                    <div className="mb-3">
                      <label className="form-label text-muted">
                        Service Name : 
                        <span className="fw-semibold">
                        &nbsp;{viewingService.name}
                        </span>
                      </label>    
                    </div>

                    <div className="mb-3">
                      <label className="form-label text-muted">
                        Description :
                        <span>
                        &nbsp;{viewingService.description || '-'}
                      </span>
                      </label>
                    </div>

                    <div className="row">

                      <div className="col-md-4 mb-3">
                        <label className="form-label text-muted">
                          Base Price
                        </label>

                        <div className="fw-semibold">
                          ₹{Number(viewingService.base_price).toFixed(2)}
                        </div>
                      </div>

                      <div className="col-md-4 mb-3">
                        <label className="form-label text-muted">
                          GST Rate
                        </label>

                        <div className="fw-semibold">
                          {Number(viewingService.gst_rate).toFixed(2)}%
                        </div>
                      </div>

                      <div className="col-md-4 mb-3">
                        <label className="form-label text-muted">
                          Status
                        </label>

                        <div>
                          <span
                            className={
                              viewingService.is_active
                                ? 'status-badge active'
                                : 'status-badge inactive'
                            }
                          >
                            {viewingService.is_active
                              ? 'Active'
                              : 'Inactive'}
                          </span>
                        </div>
                      </div>

                    </div>

                    

                    <div>
                      <label className="form-label text-muted">
                        Service ID
                      </label>

                      <div className="small text-muted">
                        {viewingService.id}
                      </div>
                    </div>
                  </>
                )}

              </div>

              <div className="template-modal-footer">
                <button
                  type="button"
                  className="btn btn-light"
                  onClick={() => {
                    setViewingService(null)
                    setViewError('')
                  }}
                >
                  Close
                </button>
              </div>

            </div>
          </div>
      )}

    
      {editingService && 
        (
          <div className="template-modal-overlay">
            <div className="template-modal">
              <div className="template-modal-header">
                <div>
                  <h4>Edit Service</h4>
                  <p>Update the service details.</p>
                </div>

                <button
                  type="button"
                  className="modal-close-btn"
                  onClick={() => setEditingService(null)}
                >
                  <i className="bi bi-x-lg"></i>
                </button>
              </div>

              <form onSubmit={handleUpdateService}>
                <div className="template-modal-body">

                  {editError && (
                    <div className="alert alert-danger">
                      {editError}
                    </div>
                  )}

                  <div className="row g-3">

                    <div className="col-md-6">
                      <label className="form-label">
                        Service Name
                      </label>

                      <input
                        type="text"
                        className="form-control"
                        value={editName}
                        onChange={(event) =>
                          setEditName(event.target.value)
                        }
                        required
                      />
                    </div>

                    <div className="col-md-6">
                      <label className="form-label">
                        Category
                      </label>

                      <select
                        className="form-select"
                        value={editCategoryId}
                        onChange={(event) =>
                          setEditCategoryId(event.target.value)
                        }
                      >
                        <option value="">
                          Select category
                        </option>

                        {categories.map((category) => (
                          <option
                            key={category.id}
                            value={category.id}
                          >
                            {category.name}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div className="col-md-6">
                      <label className="form-label">
                        Base Price (₹)
                      </label>

                      <input
                        type="number"
                        min="0"
                        step="0.01"
                        className="form-control"
                        value={editBasePrice}
                        onChange={(event) =>
                          setEditBasePrice(event.target.value)
                        }
                        required
                      />
                    </div>

                    <div className="col-md-6">
                      <label className="form-label">
                        GST (%)
                      </label>

                      <input
                        type="number"
                        min="0"
                        max="100"
                        step="0.01"
                        className="form-control"
                        value={editGstRate}
                        onChange={(event) =>
                          setEditGstRate(event.target.value)
                        }
                        required
                      />
                    </div>

                    <div className="col-12">
                      <label className="form-label">
                        Description
                      </label>

                      <textarea
                        className="form-control"
                        rows="3"
                        value={editDescription}
                        onChange={(event) =>
                          setEditDescription(event.target.value)
                        }
                      />
                    </div>

                  </div>
                </div>

                <div className="template-modal-footer">
                  <button
                    type="button"
                    className="btn btn-light"
                    onClick={() => setEditingService(null)}
                  >
                    Cancel
                  </button>

                  <button
                    type="submit"
                    className="btn btn-primary"
                    disabled={savingEdit}
                  >
                    <i className="bi bi-check-lg"></i>
                    {savingEdit ? 'Saving...' : 'Save Changes'}
                  </button>
                </div>
              </form>
            </div>
          </div>
        )}


  </div>//service-management-card end
  )
}

export default ServicesMaster