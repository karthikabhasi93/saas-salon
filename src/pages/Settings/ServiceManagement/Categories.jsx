import { useEffect, useState } from 'react'
import axios from 'axios'

function Categories({
  onAddCategory,
  onViewCategory,
  onEditCategory,
  refreshKey,
}) {
  // Listing
  const [categories, setCategories] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  // Search / Filter
  const [searchTerm, setSearchTerm] = useState('')
  const [selectedStatus, setSelectedStatus] = useState('')

  const fetchCategories = async () => {
    try {
      setLoading(true)
      setError('')

      const response = await axios.get(
        'http://localhost:8000/api/v1/service-categories'
      )

      setCategories(response.data)
    } catch (error) {
      console.error('Failed to fetch categories:', error)

      setError('Unable to load categories.')
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchCategories()
  }, [refreshKey])

  // Search + Status filtering
  const filteredCategories = categories.filter((category) => {
    const search = searchTerm.toLowerCase().trim()

    const matchesSearch =
      category.name?.toLowerCase().includes(search) ||
      category.description?.toLowerCase().includes(search)

    const matchesStatus =
      !selectedStatus ||
      (selectedStatus === 'active' && category.is_active) ||
      (selectedStatus === 'inactive' && !category.is_active)

    return matchesSearch && matchesStatus
  })

  return (
    <div className="service-management-card">

      {/* Header */}
      <div className="management-card-header">
        <div>
          <h4>Service Categories</h4>
          <p>
            Manage categories used to organize salon services.
          </p>
        </div>

        <button
          type="button"
          className="btn btn-primary"
          onClick={onAddCategory}
        >
          <i className="bi bi-plus-lg"></i>
          Add Category
        </button>
      </div>

      {/* Search and Filters */}
      <div className="management-filters">

        <div className="search-box">
          <i className="bi bi-search"></i>

          <input
            type="text"
            className="form-control"
            placeholder="Search categories..."
            value={searchTerm}
            onChange={(event) =>
              setSearchTerm(event.target.value)
            }
          />
        </div>

        <select
          className="form-select"
          value={selectedStatus}
          onChange={(event) =>
            setSelectedStatus(event.target.value)
          }
        >
          <option value="">
            All Status
          </option>

          <option value="active">
            Active
          </option>

          <option value="inactive">
            Inactive
          </option>
        </select>

      </div>

      {/* Table */}
      <div className="table-responsive">

        {loading && (
          <div className="management-loading">
            Loading categories...
          </div>
        )}

        {error && (
          <div className="management-error">
            <p>{error}</p>

            <button
              type="button"
              className="btn btn-outline-primary"
              onClick={fetchCategories}
            >
              Try Again
            </button>
          </div>
        )}

        {!loading && !error && (
          <table className="table management-table">

            <thead>
              <tr>
                <th>Category</th>
                <th>Description</th>
                <th>Status</th>
                <th className="text-end">Action</th>
              </tr>
            </thead>

            <tbody>

              {filteredCategories.length === 0 ? (

                <tr>
                  <td
                    colSpan="4"
                    className="text-center py-4"
                  >
                    {categories.length === 0
                      ? 'No categories found.'
                      : 'No categories match your search.'}
                  </td>
                </tr>

              ) : (

                filteredCategories.map((category) => (

                  <tr key={category.id}>

                    <td>
                      <strong>
                        {category.name}
                      </strong>
                    </td>

                    <td>
                      {category.description || '-'}
                    </td>

                    <td>
                      <span
                        className={
                          category.is_active
                            ? 'status-badge active'
                            : 'status-badge inactive'
                        }
                      >
                        {category.is_active
                          ? 'Active'
                          : 'Inactive'}
                      </span>
                    </td>

                    <td className="text-end">

                      {/* View */}
                      <button
                        type="button"
                        className="btn btn-sm btn-light me-1"
                        title="View"
                        onClick={() =>
                          onViewCategory(category.id)
                        }
                      >
                        <i className="bi bi-eye"></i>
                      </button>

                      {/* Edit */}
                      <button
                        type="button"
                        className="btn btn-sm btn-light me-1"
                        title="Edit"
                        onClick={() =>
                          onEditCategory(category.id)
                        }
                      >
                        <i className="bi bi-pencil"></i>
                      </button>

                      {/* Delete - functionality later */}
                      <button
                        type="button"
                        className="btn btn-sm btn-light"
                        title="Delete"
                      >
                        <i className="bi bi-trash"></i>
                      </button>

                    </td>

                  </tr>

                ))

              )}

            </tbody>

          </table>
        )}

      </div>
    </div>
  )
}

export default Categories