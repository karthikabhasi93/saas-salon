import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import axios from 'axios'
import '../../styles/service.scss'

function NewService() {
  const navigate = useNavigate()


  // --------------------------------------------------
  // Customer
  // --------------------------------------------------

  const [customerName, setCustomerName] = useState('')
  const [customerNumber, setCustomerNumber] = useState('')


  // --------------------------------------------------
  // Services
  // --------------------------------------------------

  const [selectedServices, setSelectedServices] = useState([
    {
      categoryId: '',
      serviceId: '',
      name: '',
      amount: 0,

      providerId: '',
      providerName: '',

      serviceAmount: '',

      tip: '',
    },
  ])


  // --------------------------------------------------
  // Other Details
  // --------------------------------------------------

  const [paymentMode, setPaymentMode] = useState('')
  const [transactionId, setTransactionId] = useState('')
  const [notes, setNotes] = useState('')
  const [discount, setDiscount] = useState('')
  const [taxRate, setTaxRate] = useState('')


  // --------------------------------------------------
  // Service Categories
  // --------------------------------------------------

  const [categories, setCategories] = useState([])
  const [categoryLoading, setCategoryLoading] = useState(false)
  const [categoryError, setCategoryError] = useState('')

  useEffect(() => {
    const loadCategories = async () => {
      try {
        setCategoryLoading(true)
        setCategoryError('')

        const response = await axios.get(
          'http://localhost:8000/api/v1/service-categories'
        )

        setCategories(response.data || [])
      } catch (error) {
        console.error('Failed to load service categories:', error)
        setCategoryError('Unable to load service categories.')
      } finally {
        setCategoryLoading(false)
      }
    }

    loadCategories()
  }, [])


  // Service and provider APIs will be connected in the next step.
  const availableServices = []
  const providers = []


  // --------------------------------------------------
  // Category Change
  // --------------------------------------------------

  const handleCategoryChange = (index, categoryId) => {
    const updatedServices = [...selectedServices]

    updatedServices[index] = {
      ...updatedServices[index],
      categoryId,
      serviceId: '',
      name: '',
      amount: 0,
      providerId: '',
      providerName: '',
      serviceAmount: '',
    }

    setSelectedServices(updatedServices)
  }


  // --------------------------------------------------
  // Employee Amount
  // --------------------------------------------------

  const handleserviceAmountChange = (index, value) => {
  const updatedServices = [...selectedServices]

  updatedServices[index] = {
    ...updatedServices[index],
    serviceAmount: value === '' ? '' : Number(value),
  }

  setSelectedServices(updatedServices)
}


  // --------------------------------------------------
  // Tip
  // --------------------------------------------------

  const handleTipChange = (index, value) => {
  const updatedServices = [...selectedServices]

  updatedServices[index] = {
    ...updatedServices[index],
    tip: value === '' ? '' : Number(value),
  }

  setSelectedServices(updatedServices)
}


  // --------------------------------------------------
  // Add Service
  // --------------------------------------------------

  const addService = () => {
    setSelectedServices([
      ...selectedServices,

      {
        categoryId: '',
        serviceId: '',
        name: '',
        amount: 0,

        providerId: '',
        providerName: '',

        serviceAmount: 0,

        tip: 0,
      },
    ])
  }


  // --------------------------------------------------
  // Remove Service
  // --------------------------------------------------

  const removeService = (index) => {
    const updatedServices = selectedServices.filter(
      (_, serviceIndex) => serviceIndex !== index
    )

    setSelectedServices(updatedServices)
  }


  // --------------------------------------------------
  // Amount Calculation
  // --------------------------------------------------

  const subtotal = selectedServices.reduce(
    (total, service) =>
      total + Number(service.serviceAmount || 0),
    0
  )


  const totalTips = selectedServices.reduce(
    (total, service) =>
      total + Number(service.tip || 0),
    0
  )


  const totalserviceAmount = selectedServices.reduce(
    (total, service) =>
      total + Number(service.serviceAmount || 0),
    0
  )


  const discountAmount = Math.min(
  Number(discount || 0),
  subtotal
  )

  const taxableAmount = Math.max(
    subtotal - discountAmount,
    0
  )

  const taxAmount =
    taxableAmount * (Number(taxRate || 0) / 100)

  const totalAmount =
    taxableAmount + taxAmount


  // --------------------------------------------------
  // Save
  // --------------------------------------------------

  const handleSubmit = (event) => {
    event.preventDefault()


    const newRecord = {
      id: Date.now(),

      customerName,
      customerNumber,

      services: selectedServices,

      paymentMode,
      transactionId: paymentMode === 'UPI'
        ? transactionId
        : '',
      notes,

      discount: Number(discount),

      subtotal,
      taxRate: Number(taxRate || 0),
      taxAmount,

      totalAmount,

      totalTips,

      totalserviceAmount,

      createdAt: new Date().toISOString(),
    }


    // API integration will be added after the service-record
    // endpoint is finalized.
    console.log('Service record prepared:', newRecord)
  }


  // --------------------------------------------------
  // UI
  // --------------------------------------------------

  return (
    <>


      <main className="page-content">


      {/* Page Header */}

      <div className="page-heading">

        <div>

          <h2>New Service</h2>

          <p>
            Create a new service record for a customer.
          </p>

        </div>

      </div>


      {/* Form Card */}

      <div className="service-card">

        <form onSubmit={handleSubmit}>


          {/* ========================================
              CUSTOMER INFORMATION
          ======================================== */}

          <div className="form-section">

            <h4>Customer Information</h4>


            <div className="row g-3">


              {/* Customer Name */}

              <div className="col-md-6">

                <label className="form-label">
                  Customer Name
                </label>

                <input
                  type="text"
                  className="form-control"
                  value={customerName}
                  onChange={(event) =>
                    setCustomerName(event.target.value)
                  }
                  placeholder="Enter customer name"
                  required
                />

              </div>


              {/* Customer Number */}

              <div className="col-md-6">

                <label className="form-label">
                  Customer Number
                </label>

                <input
                  type="tel"
                  className="form-control"
                  value={customerNumber}
                  onChange={(event) =>
                    setCustomerNumber(event.target.value)
                  }
                  placeholder="Enter phone number"
                  required
                />

              </div>

            </div>

          </div>


          {/* ========================================
              SERVICES
          ======================================== */}

          <div className="form-section">

            <h4>Services</h4>


            <div className="service-items compact-service-items">


              {selectedServices.map((service, index) => (

                <div
                  className="service-item"
                  key={index}
                >

                  <div className="service-item-row">


                    {/* Category */}

                    <div className="service-field service-category-field">

                      <label className="form-label">
                        Category
                      </label>

                      <select
                        className="form-select"
                        value={service.categoryId}
                        onChange={(event) =>
                          handleCategoryChange(
                            index,
                            event.target.value
                          )
                        }
                        disabled={categoryLoading}
                        required
                      >
                        <option value="">
                          {categoryLoading
                            ? 'Loading categories...'
                            : 'Select category'}
                        </option>

                        {categories
                          .filter((category) => category.is_active !== false)
                          .map((category) => (
                            <option
                              key={category.id}
                              value={category.id}
                            >
                              {category.name}
                            </option>
                          ))}
                      </select>

                      {categoryError && (
                        <div className="text-danger small mt-1">
                          {categoryError}
                        </div>
                      )}

                    </div>


                    {/* Service */}

                    <div className="service-field service-name-field">

                      <label className="form-label">
                        Service
                      </label>

                      <select
                        className="form-select"
                        value={service.serviceId}
                        disabled={!service.categoryId}
                        onChange={() => {}}
                        required
                      >

                        <option value="">
                          Select service
                        </option>


                        {availableServices.map(
                          (item) => (

                            <option
                              key={item.id}
                              value={item.id}
                            >
                              {item.name}
                            </option>

                          )
                        )}

                      </select>

                    </div>


                    {/* Provider */}

                    <div className="service-field service-provider-field">

                      <label className="form-label">
                        Provider
                      </label>

                      <select
                        className="form-select"
                        value={service.providerId}
                        disabled
                        onChange={() => {}}
                        required
                      >

                        <option value="">
                          Select employee
                        </option>


                        {providers.map(
                          (provider) => (

                            <option
                              key={provider.id}
                              value={provider.id}
                            >
                              {provider.name}
                            </option>

                          )
                        )}

                      </select>

                    </div>


                    {/* Employee Amount */}

                    <div className="service-field service-price-field">

                      <label className="form-label">
                        Service Amount
                      </label>

                      <input
                        type="text"
                        min="0"
                        className="form-control"
                        disabled
                        readOnly
                        value={
                          service.serviceAmount
                        }
                        onChange={(event) =>
                          handleserviceAmountChange(
                            index,
                            event.target.value
                          )
                        }
                      />

                    </div>


                    {/* Tip */}

                    <div className="service-field service-tip-field">

                      <label className="form-label">
                        Tip
                      </label>

                      <input
                        type="number"
                        min="0"
                        className="form-control"
                        value={service.tip}
                        onChange={(event) =>
                          handleTipChange(
                            index,
                            event.target.value
                          )
                        }
                      />

                    </div>


                    {/* Customer Service Amount */}

                    <div className="service-field service-total-field">

                      <label className="form-label">
                        Amount
                      </label>

                      <div className="service-amount">

                        ₹
                        {(
                        Number(service.serviceAmount || 0) +
                        Number(service.tip || 0)
                        ).toFixed(2)}

                      </div>

                    </div>


                    {/* Delete */}

                    <div className="service-field service-delete-field">

                      <label className="form-label service-delete-label">
                        &nbsp;
                      </label>

                      {selectedServices.length > 1 && (

                        <button
                          type="button"
                          className="btn btn-outline-danger delete-service"
                          onClick={() =>
                            removeService(index)
                          }
                          title="Remove service"
                        >

                          <i className="bi bi-trash"></i>

                        </button>

                      )}

                    </div>

                  </div>

                </div>

              ))}

            </div>


            {/* Add Service */}

            <button
              type="button"
              className="btn btn-outline-primary add-service-btn"
              onClick={addService}
            >

              <i className="bi bi-plus-lg"></i>

              Add Service

            </button>

          </div>


          {/* ========================================
              NOTES / REMARKS
          ======================================== */}

          <div className="form-section">

            <label className="form-label">
              Notes / Remarks
            </label>


            <textarea
              className="form-control"
              rows="3"
              value={notes}
              onChange={(event) =>
                setNotes(event.target.value)
              }
              placeholder="Enter any notes or remarks"
            />

          </div>


          {/* ========================================
              PAYMENT
          ======================================== */}

          <div className="form-section">

            <h4>Payment</h4>


            <div className="row g-3">
                {/* Payment Mode */}
                <div className="col-md-6">
                    <label className="form-label">
                    Payment Mode
                    </label>

                    <select
                    className="form-select"
                    value={paymentMode}
                    onChange={(event) =>
                        setPaymentMode(event.target.value)
                    }
                    required
                    >
                    <option value="">
                        Select payment mode
                    </option>

                    <option value="Cash">
                        Cash
                    </option>

                    <option value="UPI">
                        UPI
                    </option>

                    <option value="Card">
                        Card
                    </option>
                    </select>
                </div>

                {/* UPI Transaction ID */}
                {paymentMode === 'UPI' && (
                    <div className="col-md-6">
                    <label className="form-label">
                        Transaction ID
                        <span className="text-muted ms-1">
                        (Optional)
                        </span>
                    </label>

                    <input
                        type="text"
                        className="form-control"
                        value={transactionId}
                        onChange={(event) =>
                        setTransactionId(event.target.value)
                        }
                        placeholder="Enter UPI transaction ID"
                    />
                    </div>
                )}
                </div>

          </div>


          {/* ========================================
              AMOUNT SUMMARY
          ======================================== */}

          <div className="form-section amount-section">


            {/* Subtotal */}

            <div className="amount-row">

              <span>
                Subtotal
              </span>

              <strong>
                ₹{subtotal.toFixed(2)}
              </strong>

            </div>


            {/* Discount */}

            <div className="amount-row discount-row">

              <span>
                Discount
              </span>


              <input
                type="number"
                min="0"
                className="form-control discount-input"
                value={discount}
                onChange={(event) =>
                  setDiscount(
                    event.target.value
                  )
                }
              />

            </div>

          {/* Tax */}
            <div className="amount-row">
              <span>Tax (%)</span>

              <div className="tax-input-wrapper">
                <input
                  type="number"
                  min="0"
                  step="0.01"
                  className="form-control tax-input"
                  value={taxRate}
                  onChange={(event) =>
                    setTaxRate(event.target.value)
                  }
                />

                <span>%</span>
              </div>
            </div>

            <div className="amount-row">
              <span>Tax Amount</span>

              <strong>
                ₹{taxAmount.toFixed(2)}
              </strong>
            </div>

            {/* Total */}

            <div className="amount-row total-row">

              <span>
                Total Amount
              </span>

              <strong>
                ₹{totalAmount.toFixed(2)}
              </strong>

            </div>

          </div>


          {/* ========================================
              FORM ACTIONS
          ======================================== */}

          <div className="form-actions">


            <button
              type="button"
              className="btn btn-light"
              onClick={() =>
                navigate('/services')
              }
            >
              Cancel
            </button>

            <button
              type="button"
              className="btn btn-warning"
            >
              <i></i>
              Send/Print Bill
            </button>

            <button
              type="submit"
              className="btn btn-primary"
            >

              <i className="bi bi-check-lg"></i>

              Save Service

            </button>

          </div>


        </form>

      </div>

      </main>
    </>
  )
}

export default NewService