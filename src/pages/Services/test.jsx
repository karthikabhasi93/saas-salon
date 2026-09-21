function Services() {
  return (
    <main className="page-content">

      <div className="page-heading">
        <div>
          <h2>Services</h2>
          <p>Manage salon services and customer transactions.</p>
        </div>

        <button className="btn btn-primary">
          <i className="bi bi-plus-lg"></i>
          <span>New Service</span>
        </button>
      </div>


      <div className="service-card">

        <h3>New Service</h3>

        <form>

          {/* Customer Information */}

          <div className="form-section">

            <h4>Customer Information</h4>

            <div className="row g-3">

              <div className="col-md-6">
                <label className="form-label">
                  Customer Name
                </label>

                <input
                  type="text"
                  className="form-control"
                  placeholder="Enter customer name"
                />
              </div>


              <div className="col-md-6">
                <label className="form-label">
                  Customer Number
                </label>

                <input
                  type="tel"
                  className="form-control"
                  placeholder="Enter phone number"
                />
              </div>

            </div>

          </div>


          {/* Services */}

          <div className="form-section">

            <h4>Services</h4>

            <div className="service-selector">

              <div className="service-row">

                <select className="form-select">
                  <option value="">Select service</option>
                  <option>Hair Cut</option>
                  <option>Hair Spa</option>
                  <option>Facial</option>
                  <option>Hair Coloring</option>
                </select>

                <input
                  type="number"
                  className="form-control"
                  value="500"
                  readOnly
                />

                <button
                  type="button"
                  className="btn btn-outline-danger"
                >
                  <i className="bi bi-trash"></i>
                </button>

              </div>


              <button
                type="button"
                className="btn btn-outline-primary add-service-btn"
              >
                <i className="bi bi-plus-lg"></i>
                Add Service
              </button>

            </div>

          </div>


          {/* Provider */}

          <div className="form-section">

            <h4>Service Details</h4>

            <div className="row g-3">

              <div className="col-md-6">

                <label className="form-label">
                  Provider
                </label>

                <select className="form-select">
                  <option value="">
                    Select employee
                  </option>
                  <option>Priya</option>
                  <option>Anjali</option>
                  <option>Meera</option>
                </select>

              </div>


              <div className="col-md-6">

                <label className="form-label">
                  Payment Mode
                </label>

                <select className="form-select">
                  <option value="">
                    Select payment mode
                  </option>
                  <option>Cash</option>
                  <option>UPI</option>
                  <option>Card</option>
                </select>

              </div>

            </div>

          </div>


          {/* Notes */}

          <div className="form-section">

            <label className="form-label">
              Notes / Remarks
            </label>

            <textarea
              className="form-control"
              rows="3"
              placeholder="Enter any notes or remarks"
            ></textarea>

          </div>


          {/* Amount */}

          <div className="form-section amount-section">

            <div className="amount-row">
              <span>Subtotal</span>
              <strong>₹500.00</strong>
            </div>

            <div className="amount-row discount-row">

              <span>Discount</span>

              <input
                type="number"
                className="form-control discount-input"
                placeholder="0"
              />

            </div>

            <div className="amount-row total-row">

              <span>Total Amount</span>

              <strong>₹500.00</strong>

            </div>

          </div>


          {/* Actions */}

          <div className="form-actions">

            <button
              type="button"
              className="btn btn-light"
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

export default Services