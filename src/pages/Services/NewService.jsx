import { useState } from 'react'
import { useNavigate } from 'react-router-dom'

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
  const [discount, setDiscount] = useState(0)


  // --------------------------------------------------
  // Temporary Service Catalog
  // --------------------------------------------------

  // Later this will come from Python API.

  const availableServices = [
    {
      id: 1,
      name: 'Hair Cut',
      price: 500,
    },
    {
      id: 2,
      name: 'Hair Spa',
      price: 1200,
    },
    {
      id: 3,
      name: 'Facial',
      price: 800,
    },
    {
      id: 4,
      name: 'Hair Coloring',
      price: 2000,
    },
    {
      id: 5,
      name: 'Pedicure',
      price: 700,
    },
    {
      id: 6,
      name: 'Manicure',
      price: 600,
    },
  ]


  // --------------------------------------------------
  // Temporary Employee List
  // --------------------------------------------------

  // Later this will come from Python API.

  const providers = [
    {
      id: 1,
      name: 'Priya',
    },
    {
      id: 2,
      name: 'Anjali',
    },
    {
      id: 3,
      name: 'Meera',
    },
  ]


  // --------------------------------------------------
  // Service Change
  // --------------------------------------------------

  const handleServiceChange = (index, serviceId) => {
    const service = availableServices.find(
      (item) => item.id === Number(serviceId)
    )

    const updatedServices = [...selectedServices]

    updatedServices[index] = {
      ...updatedServices[index],

      serviceId: service ? service.id : '',
      name: service ? service.name : '',
      amount: service ? service.price : 0,
    }

    setSelectedServices(updatedServices)
  }


  // --------------------------------------------------
  // Provider Change
  // --------------------------------------------------

  const handleProviderChange = (index, providerId) => {
    const provider = providers.find(
      (item) => item.id === Number(providerId)
    )

    const updatedServices = [...selectedServices]

    updatedServices[index] = {
      ...updatedServices[index],

      providerId: provider ? provider.id : '',
      providerName: provider ? provider.name : '',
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


  const totalAmount = Math.max(
    subtotal - Number(discount || 0),
    0
  )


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

      totalAmount,

      totalTips,

      totalserviceAmount,

      createdAt: new Date().toISOString(),
    }


    // Temporary local storage.
    // This will later be replaced with
    // Python REST API.

    const existingRecords = JSON.parse(
      localStorage.getItem('serviceRecords') || '[]'
    )


    localStorage.setItem(
      'serviceRecords',
      JSON.stringify([
        newRecord,
        ...existingRecords,
      ])
    )


    // Return to service records.

    navigate('/services')
  }


  // --------------------------------------------------
  // UI
  // --------------------------------------------------

  return (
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


            <div className="service-items">


              {selectedServices.map((service, index) => (

                <div
                  className="service-item"
                  key={index}
                >

                  <div className="row g-3">


                    {/* Service */}

                    <div className="col-lg-3 col-md-6">

                      <label className="form-label">
                        Service
                      </label>

                      <select
                        className="form-select"
                        value={service.serviceId}
                        onChange={(event) =>
                          handleServiceChange(
                            index,
                            event.target.value
                          )
                        }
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

                    <div className="col-lg-3 col-md-6">

                      <label className="form-label">
                        Provider
                      </label>

                      <select
                        className="form-select"
                        value={service.providerId}
                        onChange={(event) =>
                          handleProviderChange(
                            index,
                            event.target.value
                          )
                        }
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

                    <div className="col-lg-2 col-md-6">

                      <label className="form-label">
                        Service Amount
                      </label>

                      <input
                        type="number"
                        min="0"
                        className="form-control"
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

                    <div className="col-lg-2 col-md-6">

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

                    <div className="col-lg-1 col-md-6">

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

                    <div className="col-lg-1 col-md-6 d-flex align-items-end">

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
  )
}

export default NewService