import { useEffect, useState } from 'react'
import axios from 'axios'

import Categories from './Categories'
import ServicesMaster from './ServicesMaster'

function ServiceManagement() {

  const [activeTab, setActiveTab] = useState('services')

  // --------------------------------------------------
  // SERVICE
  // --------------------------------------------------

  const [showServiceForm, setShowServiceForm] = useState(false)

  const [serviceName, setServiceName] = useState('')
  const [serviceDescription, setServiceDescription] = useState('')
  const [serviceBasePrice, setServiceBasePrice] = useState('')
  const [serviceGstRate, setServiceGstRate] = useState('')

  // Service categories for Add Service dropdown
  const [categories, setCategories] = useState([])
  const [selectedCategory, setSelectedCategory] = useState('')

  const [savingService, setSavingService] = useState(false)
  const [serviceFormError, setServiceFormError] = useState('')

  const [serviceRefreshKey, setServiceRefreshKey] = useState(0)

  // --------------------------------------------------
  // CATEGORY
  // --------------------------------------------------

  const [showCategoryForm, setShowCategoryForm] = useState(false)

  const [categoryName, setCategoryName] = useState('')
  const [categoryDescription, setCategoryDescription] = useState('')

  const [savingCategory, setSavingCategory] = useState(false)
  const [categoryFormError, setCategoryFormError] = useState('')

  const [categoryRefreshKey, setCategoryRefreshKey] = useState(0)

  // --------------------------------------------------
  // CATEGORY VIEW
  // --------------------------------------------------

  const [showCategoryView, setShowCategoryView] = useState(false)
  const [viewCategory, setViewCategory] = useState(null)
  const [loadingCategoryView, setLoadingCategoryView] = useState(false)

  // --------------------------------------------------
  // CATEGORY EDIT
  // --------------------------------------------------

  const [showCategoryEdit, setShowCategoryEdit] = useState(false)

  const [editCategoryId, setEditCategoryId] = useState(null)
  const [editCategoryName, setEditCategoryName] = useState('')
  const [editCategoryDescription, setEditCategoryDescription] =
    useState('')

  const [loadingCategoryEdit, setLoadingCategoryEdit] =
    useState(false)

  const [savingCategoryEdit, setSavingCategoryEdit] =
    useState(false)

  const [categoryEditError, setCategoryEditError] =
    useState('')

  // ==================================================
  // SERVICE CATEGORIES
  // ==================================================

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

  useEffect(() => {
    fetchCategories()
  }, [])


  // ==================================================
  // SERVICE SAVE
  // ==================================================

  const handleSaveService = async (event) => {
    event.preventDefault()

    try {
      setSavingService(true)
      setServiceFormError('')

      await axios.post(
        'http://localhost:8000/api/v1/services',
        {
          name: serviceName,
          description: serviceDescription,
          base_price: Number(serviceBasePrice),
          gst_rate: Number(serviceGstRate),
        }
      )

      setServiceName('')
      setServiceDescription('')
      setServiceBasePrice('')
      setServiceGstRate('')
      setSelectedCategory('')

      setShowServiceForm(false)

      setServiceRefreshKey((value) => value + 1)

    } catch (error) {

      console.error(
        'Failed to create service:',
        error
      )

      setServiceFormError(
        error.response?.data?.detail ||
        'Unable to create service.'
      )

    } finally {
      setSavingService(false)
    }
  }


  // ==================================================
  // CATEGORY SAVE
  // ==================================================

  const handleSaveCategory = async () => {

    if (!categoryName.trim()) {
      setCategoryFormError(
        'Category name is required.'
      )
      return
    }

    try {

      setSavingCategory(true)
      setCategoryFormError('')

      await axios.post(
        'http://localhost:8000/api/v1/service-categories',
        {
          name: categoryName.trim(),
          description: categoryDescription.trim(),
        }
      )

      // Clear form
      setCategoryName('')
      setCategoryDescription('')

      // Close modal
      setShowCategoryForm(false)

      // Refresh category listing
      setCategoryRefreshKey(
        (value) => value + 1
      )

    } catch (error) {

      console.error(
        'Failed to create category:',
        error
      )

      setCategoryFormError(
        error.response?.data?.detail ||
        'Unable to create category.'
      )

    } finally {
      setSavingCategory(false)
    }
  }


  // ==================================================
  // OPEN VIEW CATEGORY
  // ==================================================

  const handleViewCategory = async (categoryId) => {

    try {

      setLoadingCategoryView(true)
      setViewCategory(null)
      setShowCategoryView(true)

      const response = await axios.get(
        `http://localhost:8000/api/v1/service-categories/${categoryId}`
      )

      setViewCategory(response.data)

    } catch (error) {

      console.error(
        'Failed to fetch category:',
        error
      )

      setViewCategory({
        error:
          error.response?.data?.detail ||
          'Unable to load category.'
      })

    } finally {
      setLoadingCategoryView(false)
    }
  }


  // ==================================================
  // OPEN EDIT CATEGORY
  // ==================================================

  const handleEditCategory = async (categoryId) => {

    try {

      setLoadingCategoryEdit(true)
      setCategoryEditError('')

      const response = await axios.get(
        `http://localhost:8000/api/v1/service-categories/${categoryId}`
      )

      const category = response.data

      setEditCategoryId(category.id)
      setEditCategoryName(category.name || '')
      setEditCategoryDescription(
        category.description || ''
      )

      setShowCategoryEdit(true)

    } catch (error) {

      console.error(
        'Failed to fetch category for edit:',
        error
      )

      setCategoryEditError(
        error.response?.data?.detail ||
        'Unable to load category.'
      )

    } finally {
      setLoadingCategoryEdit(false)
    }
  }


  // ==================================================
  // SAVE EDITED CATEGORY
  // ==================================================

  const handleUpdateCategory = async () => {

    if (!editCategoryName.trim()) {
      setCategoryEditError(
        'Category name is required.'
      )
      return
    }

    try {

      setSavingCategoryEdit(true)
      setCategoryEditError('')

      await axios.patch(
        `http://localhost:8000/api/v1/service-categories/${editCategoryId}`,
        {
          name: editCategoryName.trim(),
          description:
            editCategoryDescription.trim(),
        }
      )

      // Close edit modal
      setShowCategoryEdit(false)

      // Clear edit form
      setEditCategoryId(null)
      setEditCategoryName('')
      setEditCategoryDescription('')

      // Refresh listing
      setCategoryRefreshKey(
        (value) => value + 1
      )

    } catch (error) {

      console.error(
        'Failed to update category:',
        error
      )

      setCategoryEditError(
        error.response?.data?.detail ||
        'Unable to update category.'
      )

    } finally {
      setSavingCategoryEdit(false)
    }
  }


  return (

    <main className="page-content">

      {/* ============================================
          PAGE HEADER
      ============================================ */}

      <div className="page-heading">

        <div>

          <h2>
            Service Management
          </h2>

          <p>
            Manage the services and categories
            offered by your salon.
          </p>

        </div>

      </div>


      {/* ============================================
          TABS
      ============================================ */}

      <div className="service-management-tabs">

        <button
          type="button"
          className={
            activeTab === 'services'
              ? 'management-tab active'
              : 'management-tab'
          }
          onClick={() =>
            setActiveTab('services')
          }
        >
          <i className="bi bi-scissors"></i>
          Services
        </button>


        <button
          type="button"
          className={
            activeTab === 'categories'
              ? 'management-tab active'
              : 'management-tab'
          }
          onClick={() =>
            setActiveTab('categories')
          }
        >
          <i className="bi bi-tags"></i>
          Categories
        </button>

      </div>


      {/* ============================================
          SERVICES
      ============================================ */}

      {activeTab === 'services' && (

        <ServicesMaster
          onAddService={() => {
            setServiceFormError('')
            setSelectedCategory('')
            setShowServiceForm(true)
          }}
          refreshKey={serviceRefreshKey}
        />

      )}


      {/* ============================================
          CATEGORIES
      ============================================ */}

      {activeTab === 'categories' && (

        <Categories
          onAddCategory={() => {
            setCategoryName('')
            setCategoryDescription('')
            setCategoryFormError('')
            setShowCategoryForm(true)
          }}

          onViewCategory={handleViewCategory}

          onEditCategory={handleEditCategory}

          refreshKey={categoryRefreshKey}
        />

      )}


      {/* ============================================
          ADD SERVICE MODAL
      ============================================ */}

      {showServiceForm && (

        <div className="template-modal-overlay">

          <div className="template-modal">

            <div className="template-modal-header">

              <div>

                <h4>
                  Add Service
                </h4>

                <p>
                  Add a service offered by the salon.
                </p>

              </div>

              <button
                type="button"
                className="modal-close-btn"
                onClick={() =>
                  setShowServiceForm(false)
                }
              >
                <i className="bi bi-x-lg"></i>
              </button>

            </div>


            <div className="template-modal-body">

              {serviceFormError && (
                <div className="alert alert-danger">
                  {serviceFormError}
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
                    placeholder="Enter service name"
                    value={serviceName}
                    onChange={(event) =>
                      setServiceName(
                        event.target.value
                      )
                    }
                  />

                </div>


                <div className="col-md-6">

                  <label className="form-label">
                    Category
                  </label>

                  <select
                    className="form-select"
                    value={selectedCategory}
                    onChange={(event) =>
                      setSelectedCategory(event.target.value)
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
                    Base Price
                  </label>

                  <input
                    type="number"
                    min="0"
                    className="form-control"
                    placeholder="Enter price"
                    value={serviceBasePrice}
                    onChange={(event) =>
                      setServiceBasePrice(
                        event.target.value
                      )
                    }
                  />

                </div>


                <div className="col-md-6">

                  <label className="form-label">
                    GST (%)
                  </label>

                  <input
                    type="number"
                    min="0"
                    className="form-control"
                    placeholder="Enter GST rate"
                    value={serviceGstRate}
                    onChange={(event) =>
                      setServiceGstRate(
                        event.target.value
                      )
                    }
                  />

                </div>


                <div className="col-12">

                  <label className="form-label">
                    Description
                  </label>

                  <textarea
                    className="form-control"
                    rows="3"
                    placeholder="Enter service description"
                    value={serviceDescription}
                    onChange={(event) =>
                      setServiceDescription(
                        event.target.value
                      )
                    }
                  />

                </div>

              </div>

            </div>


            <div className="template-modal-footer">

              <button
                type="button"
                className="btn btn-light"
                onClick={() =>
                  setShowServiceForm(false)
                }
              >
                Cancel
              </button>


              <button
                type="button"
                className="btn btn-primary"
                onClick={handleSaveService}
                disabled={savingService}
              >

                <i className="bi bi-check-lg"></i>

                {savingService
                  ? 'Saving...'
                  : 'Save Service'}

              </button>

            </div>

          </div>

        </div>

      )}


      {/* ============================================
          ADD CATEGORY MODAL
      ============================================ */}

      {showCategoryForm && (

        <div className="template-modal-overlay">

          <div className="template-modal template-modal-small">

            <div className="template-modal-header">

              <div>

                <h4>
                  Add Category
                </h4>

                <p>
                  Add a category for salon services.
                </p>

              </div>

              <button
                type="button"
                className="modal-close-btn"
                onClick={() =>
                  setShowCategoryForm(false)
                }
              >
                <i className="bi bi-x-lg"></i>
              </button>

            </div>


            <div className="template-modal-body">

              {categoryFormError && (

                <div className="alert alert-danger">
                  {categoryFormError}
                </div>

              )}


              <div className="mb-3">

                <label className="form-label">
                  Category Name
                </label>

                <input
                  type="text"
                  className="form-control"
                  placeholder="Enter category name"
                  value={categoryName}
                  onChange={(event) =>
                    setCategoryName(
                      event.target.value
                    )
                  }
                />

              </div>


              <div>

                <label className="form-label">
                  Description
                </label>

                <textarea
                  className="form-control"
                  rows="3"
                  placeholder="Enter category description"
                  value={categoryDescription}
                  onChange={(event) =>
                    setCategoryDescription(
                      event.target.value
                    )
                  }
                />

              </div>

            </div>


            <div className="template-modal-footer">

              <button
                type="button"
                className="btn btn-light"
                onClick={() =>
                  setShowCategoryForm(false)
                }
              >
                Cancel
              </button>


              <button
                type="button"
                className="btn btn-primary"
                onClick={handleSaveCategory}
                disabled={savingCategory}
              >

                <i className="bi bi-check-lg"></i>

                {savingCategory
                  ? 'Saving...'
                  : 'Save Category'}

              </button>

            </div>

          </div>

        </div>

      )}


      {/* ============================================
          VIEW CATEGORY MODAL
      ============================================ */}

      {showCategoryView && (

        <div className="template-modal-overlay">

          <div className="template-modal template-modal-small">

            <div className="template-modal-header">

              <div>

                <h4>
                  Category Details
                </h4>

                <p>
                  View category information.
                </p>

              </div>

              <button
                type="button"
                className="modal-close-btn"
                onClick={() =>
                  setShowCategoryView(false)
                }
              >
                <i className="bi bi-x-lg"></i>
              </button>

            </div>


            <div className="template-modal-body">

              {loadingCategoryView ? (

                <div className="management-loading">
                  Loading category...
                </div>

              ) : viewCategory?.error ? (

                <div className="alert alert-danger">
                  {viewCategory.error}
                </div>

              ) : viewCategory ? (

                <>

                  <div className="mb-3">

                    <label className="form-label">
                      Category Name
                    </label>

                    <div className="form-control bg-light">
                      {viewCategory.name || '-'}
                    </div>

                  </div>


                  <div className="mb-3">

                    <label className="form-label">
                      Description
                    </label>

                    <div className="form-control bg-light">
                      {viewCategory.description || '-'}
                    </div>

                  </div>


                  <div>

                    <label className="form-label">
                      Status
                    </label>

                    <div>
                      <span
                        className={
                          viewCategory.is_active
                            ? 'status-badge active'
                            : 'status-badge inactive'
                        }
                      >
                        {viewCategory.is_active
                          ? 'Active'
                          : 'Inactive'}
                      </span>
                    </div>

                  </div>

                </>

              ) : null}

            </div>


            <div className="template-modal-footer">

              <button
                type="button"
                className="btn btn-light"
                onClick={() =>
                  setShowCategoryView(false)
                }
              >
                Close
              </button>

            </div>

          </div>

        </div>

      )}


      {/* ============================================
          EDIT CATEGORY MODAL
      ============================================ */}

      {showCategoryEdit && (

        <div className="template-modal-overlay">

          <div className="template-modal template-modal-small">

            <div className="template-modal-header">

              <div>

                <h4>
                  Edit Category
                </h4>

                <p>
                  Update category information.
                </p>

              </div>

              <button
                type="button"
                className="modal-close-btn"
                onClick={() =>
                  setShowCategoryEdit(false)
                }
              >
                <i className="bi bi-x-lg"></i>
              </button>

            </div>


            <div className="template-modal-body">

              {loadingCategoryEdit ? (

                <div className="management-loading">
                  Loading category...
                </div>

              ) : (

                <>

                  {categoryEditError && (

                    <div className="alert alert-danger">
                      {categoryEditError}
                    </div>

                  )}


                  <div className="mb-3">

                    <label className="form-label">
                      Category Name
                    </label>

                    <input
                      type="text"
                      className="form-control"
                      value={editCategoryName}
                      onChange={(event) =>
                        setEditCategoryName(
                          event.target.value
                        )
                      }
                    />

                  </div>


                  <div>

                    <label className="form-label">
                      Description
                    </label>

                    <textarea
                      className="form-control"
                      rows="3"
                      value={editCategoryDescription}
                      onChange={(event) =>
                        setEditCategoryDescription(
                          event.target.value
                        )
                      }
                    />

                  </div>

                </>

              )}

            </div>


            <div className="template-modal-footer">

              <button
                type="button"
                className="btn btn-light"
                onClick={() =>
                  setShowCategoryEdit(false)
                }
              >
                Cancel
              </button>


              <button
                type="button"
                className="btn btn-primary"
                onClick={handleUpdateCategory}
                disabled={
                  loadingCategoryEdit ||
                  savingCategoryEdit
                }
              >

                <i className="bi bi-check-lg"></i>

                {savingCategoryEdit
                  ? 'Saving...'
                  : 'Save Changes'}

              </button>

            </div>

          </div>

        </div>

      )}

    </main>
  )
}

export default ServiceManagement