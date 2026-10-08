import { useMemo, useState } from 'react'

const INITIAL_APPOINTMENTS = [
    { id: 1, time: '09:00 AM', customer: 'Anjali Thomas', phone: '9876543210', service: 'Hair Cut', staff: 'Meera', date: '2026-10-07', duration: '30', amount: 500, discount: 0, advance: 0, paymentMode: 'Cash', status: 'Confirmed', notes: '' },
    { id: 2, time: '10:00 AM', customer: 'Priya Nair', phone: '9876543211', service: 'Hair Spa', staff: 'Anu', date: '2026-10-07', duration: '60', amount: 1200, discount: 0, advance: 0, paymentMode: 'UPI', status: 'Scheduled', notes: '' },
    { id: 3, time: '11:30 AM', customer: 'Rahul Menon', phone: '9876543212', service: 'Beard Trim', staff: 'Sree', date: '2026-10-07', duration: '30', amount: 300, discount: 0, advance: 300, paymentMode: 'Cash', status: 'Completed', notes: '' },
    { id: 4, time: '12:00 PM', customer: 'Neha Joseph', phone: '9876543213', service: 'Hair Coloring', staff: 'Meera', date: '2026-10-07', duration: '120', amount: 2000, discount: 0, advance: 0, paymentMode: 'Cash', status: 'Cancelled', notes: '' },
    { id: 5, time: '01:30 PM', customer: 'Arjun Kumar', phone: '9876543214', service: 'Facial', staff: 'Anu', date: '2026-10-07', duration: '60', amount: 900, discount: 0, advance: 0, paymentMode: 'UPI', status: 'Confirmed', notes: '' },
    { id: 6, time: '02:30 PM', customer: 'Lakshmi Raj', phone: '9876543215', service: 'Manicure', staff: 'Sree', date: '2026-10-07', duration: '45', amount: 600, discount: 0, advance: 0, paymentMode: 'Cash', status: 'Scheduled', notes: '' },
    { id: 7, time: '03:30 PM', customer: 'Vishnu Das', phone: '9876543216', service: 'Pedicure', staff: 'Meera', date: '2026-10-07', duration: '60', amount: 700, discount: 0, advance: 0, paymentMode: 'Card', status: 'In Progress', notes: '' },
    { id: 8, time: '04:30 PM', customer: 'Divya Suresh', phone: '9876543217', service: 'Hair Cut', staff: 'Anu', date: '2026-10-07', duration: '30', amount: 500, discount: 0, advance: 0, paymentMode: 'Cash', status: 'No Show', notes: '' },
    { id: 9, time: '05:30 PM', customer: 'Fathima Ali', phone: '9876543218', service: 'Hair Spa', staff: 'Sree', date: '2026-10-07', duration: '60', amount: 1200, discount: 0, advance: 0, paymentMode: 'UPI', status: 'Confirmed', notes: '' },
    { id: 10, time: '06:30 PM', customer: 'Nikhil Raj', phone: '9876543219', service: 'Facial', staff: 'Meera', date: '2026-10-07', duration: '60', amount: 900, discount: 0, advance: 0, paymentMode: 'Cash', status: 'Scheduled', notes: '' },
    { id: 11, time: '07:00 PM', customer: 'Sneha Mohan', phone: '9876543220', service: 'Hair Coloring', staff: 'Anu', date: '2026-10-07', duration: '120', amount: 2000, discount: 0, advance: 500, paymentMode: 'UPI', status: 'Confirmed', notes: '' },
    { id: 12, time: '07:30 PM', customer: 'Akhil Babu', phone: '9876543221', service: 'Beard Trim', staff: 'Sree', date: '2026-10-07', duration: '30', amount: 300, discount: 0, advance: 0, paymentMode: 'Cash', status: 'Scheduled', notes: '' },
]

const STAFF_LIST = ['Meera', 'Anu', 'Sree']
const SERVICE_LIST = ['Hair Cut', 'Hair Spa', 'Beard Trim', 'Hair Coloring', 'Facial', 'Manicure', 'Pedicure']
const STATUS_LIST = ['Scheduled', 'Confirmed', 'In Progress', 'Completed', 'Cancelled', 'No Show']

const EMPTY_FORM = {
    customer: '', phone: '', date: '2026-10-07', time: '', duration: '30',
    service: '', staff: '', amount: '', discount: '0', advance: '0',
    paymentMode: 'Cash', status: 'Scheduled', notes: '',
}

function toInputTime(value) {
    if (!value) return ''
    const match = value.match(/^(\d{1,2}):(\d{2})\s?(AM|PM)$/i)
    if (!match) return value
    let hours = Number(match[1])
    if (match[3].toUpperCase() === 'AM' && hours === 12) hours = 0
    if (match[3].toUpperCase() === 'PM' && hours !== 12) hours += 12
    return `${String(hours).padStart(2, '0')}:${match[2]}`
}

function displayTime(value) {
    if (!value) return ''
    const [h, m] = value.split(':')
    let hours = Number(h)
    const period = hours >= 12 ? 'PM' : 'AM'
    hours = hours % 12 || 12
    return `${String(hours).padStart(2, '0')}:${m} ${period}`
}

function Appointments() {
    const [appointments, setAppointments] = useState(INITIAL_APPOINTMENTS)
    const [searchTerm, setSearchTerm] = useState('')
    const [selectedDate, setSelectedDate] = useState('')
    const [selectedStaff, setSelectedStaff] = useState('')
    const [selectedService, setSelectedService] = useState('')
    const [selectedStatus, setSelectedStatus] = useState('')
    const [currentPage, setCurrentPage] = useState(1)
    const [itemsPerPage, setItemsPerPage] = useState(10)
    const [modalMode, setModalMode] = useState(null)
    const [selectedAppointment, setSelectedAppointment] = useState(null)
    const [formData, setFormData] = useState(EMPTY_FORM)

    const filteredAppointments = useMemo(() => appointments.filter((a) => {
        const search = searchTerm.trim().toLowerCase()
        return (
            (!search || a.customer.toLowerCase().includes(search) || a.phone.includes(search)) &&
            (!selectedDate || a.date === selectedDate) &&
            (!selectedStaff || a.staff === selectedStaff) &&
            (!selectedService || a.service === selectedService) &&
            (!selectedStatus || a.status === selectedStatus)
        )
    }), [appointments, searchTerm, selectedDate, selectedStaff, selectedService, selectedStatus])

    const totalPages = Math.max(1, Math.ceil(filteredAppointments.length / itemsPerPage))
    const safePage = Math.min(currentPage, totalPages)
    const paginated = filteredAppointments.slice((safePage - 1) * itemsPerPage, safePage * itemsPerPage)

    const setFilter = (setter, value) => {
        setter(value)
        setCurrentPage(1)
    }

    const resetFilters = () => {
        setSearchTerm('')
        setSelectedDate('')
        setSelectedStaff('')
        setSelectedService('')
        setSelectedStatus('')
        setCurrentPage(1)
    }

    const openNew = () => {
        setSelectedAppointment(null)
        setFormData({ ...EMPTY_FORM, date: new Date().toISOString().slice(0, 10) })
        setModalMode('new')
    }

    const openExisting = (appointment, mode) => {
        setSelectedAppointment(appointment)
        setFormData({
            customer: appointment.customer, phone: appointment.phone, date: appointment.date,
            time: toInputTime(appointment.time), duration: appointment.duration || '30',
            service: appointment.service, staff: appointment.staff, amount: String(appointment.amount),
            discount: String(appointment.discount || 0), advance: String(appointment.advance || 0),
            paymentMode: appointment.paymentMode || 'Cash', status: appointment.status,
            notes: appointment.notes || '',
        })
        setModalMode(mode)
    }

    const closeModal = () => {
        setModalMode(null)
        setSelectedAppointment(null)
        setFormData(EMPTY_FORM)
    }

    const updateField = (event) => {
        const { name, value } = event.target
        setFormData((old) => ({ ...old, [name]: value }))
    }

    const save = (event) => {
        event.preventDefault()
        const record = {
            id: Date.now(), ...formData, time: displayTime(formData.time),
            amount: Number(formData.amount) || 0, discount: Number(formData.discount) || 0,
            advance: Number(formData.advance) || 0,
        }
        setAppointments((old) => [...old, record])
        closeModal()
        setCurrentPage(1)
    }

    const update = (event) => {
        event.preventDefault()
        if (!selectedAppointment) return
        const record = {
            ...selectedAppointment, ...formData, time: displayTime(formData.time),
            amount: Number(formData.amount) || 0, discount: Number(formData.discount) || 0,
            advance: Number(formData.advance) || 0,
        }
        setAppointments((old) => old.map((a) => a.id === selectedAppointment.id ? record : a))
        closeModal()
    }

    const statusClass = (status) => status.toLowerCase().replace(/\s+/g, '-')

    const isView = modalMode === 'view'
    const total = Math.max((Number(formData.amount) || 0) - (Number(formData.discount) || 0), 0)
    const balance = Math.max(total - (Number(formData.advance) || 0), 0)

    return (
        <main className="page-content">
            <div className="appointments-page-header">
                <div>
                    <h2>Appointments</h2>
                    <p className="text-muted mb-0">Manage and track salon appointments.</p>
                </div>
                <button type="button" className="btn btn-primary appointments-new-button" onClick={openNew}>
                    <i className="bi bi-plus-lg me-2"></i>New Appointment
                </button>
            </div>

            <div className="card shadow-sm mb-4 appointments-filter-card">
                <div className="card-body">
                    <div className="row g-3">
                        <div className="col-12 col-lg-4">
                            <label className="form-label">Search</label>
                            <div className="input-group">
                                <span className="input-group-text"><i className="bi bi-search"></i></span>
                                <input className="form-control" placeholder="Customer name or phone" value={searchTerm}
                                    onChange={(e) => setFilter(setSearchTerm, e.target.value)} />
                            </div>
                        </div>
                        <div className="col-12 col-sm-6 col-lg-2">
                            <label className="form-label">Date</label>
                            <input type="date" className="form-control" value={selectedDate}
                                onChange={(e) => setFilter(setSelectedDate, e.target.value)} />
                        </div>
                        <div className="col-12 col-sm-6 col-lg-2">
                            <label className="form-label">Staff</label>
                            <select className="form-select" value={selectedStaff} onChange={(e) => setFilter(setSelectedStaff, e.target.value)}>
                                <option value="">All Staff</option>
                                {STAFF_LIST.map((x) => <option key={x}>{x}</option>)}
                            </select>
                        </div>
                        <div className="col-12 col-sm-6 col-lg-2">
                            <label className="form-label">Service</label>
                            <select className="form-select" value={selectedService} onChange={(e) => setFilter(setSelectedService, e.target.value)}>
                                <option value="">All Services</option>
                                {SERVICE_LIST.map((x) => <option key={x}>{x}</option>)}
                            </select>
                        </div>
                        <div className="col-12 col-sm-6 col-lg-2">
                            <label className="form-label">Status</label>
                            <select className="form-select" value={selectedStatus} onChange={(e) => setFilter(setSelectedStatus, e.target.value)}>
                                <option value="">All Status</option>
                                {STATUS_LIST.map((x) => <option key={x}>{x}</option>)}
                            </select>
                        </div>
                    </div>
                    {(searchTerm || selectedDate || selectedStaff || selectedService || selectedStatus) && (
                        <button type="button" className="btn btn-sm btn-outline-secondary mt-3" onClick={resetFilters}>
                            <i className="bi bi-x-circle me-1"></i>Clear Filters
                        </button>
                    )}
                </div>
            </div>

            <div className="appointments-result-count">
                Showing <strong>{filteredAppointments.length}</strong> appointments
            </div>

            {paginated.length ? (
                <div className="row g-4 appointments-grid">
                    {paginated.map((appointment) => (
                        <div className="col-12 col-sm-6 col-lg-4 col-xl-3" key={appointment.id}>
                            <div className="appointment-card">
                                <div className="appointment-card-top">
                                    <div className="appointment-time"><i className="bi bi-clock me-1"></i>{appointment.time}</div>
                                    <span className={`appointment-status ${statusClass(appointment.status)}`}>{appointment.status}</span>
                                </div>
                                <div className="appointment-customer">
                                    <div className="appointment-avatar"><i className="bi bi-person"></i></div>
                                    <div className="appointment-customer-info">
                                        <h5>{appointment.customer}</h5><span>{appointment.phone}</span>
                                    </div>
                                </div>
                                <div className="appointment-details">
                                    <div className="appointment-detail"><span><i className="bi bi-scissors"></i>Service</span><strong>{appointment.service}</strong></div>
                                    <div className="appointment-detail"><span><i className="bi bi-person-badge"></i>Staff</span><strong>{appointment.staff}</strong></div>
                                    <div className="appointment-detail"><span><i className="bi bi-currency-rupee"></i>Amount</span><strong>₹{appointment.amount.toLocaleString('en-IN')}</strong></div>
                                </div>
                                <div className="appointment-actions">
                                    <button type="button" className="btn btn-sm btn-outline-primary" onClick={() => openExisting(appointment, 'view')}>
                                        <i className="bi bi-eye me-1"></i>View
                                    </button>
                                    <button type="button" className="btn btn-sm btn-outline-secondary" onClick={() => openExisting(appointment, 'edit')}>
                                        <i className="bi bi-pencil me-1"></i>Edit
                                    </button>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            ) : (
                <div className="appointments-empty">
                    <i className="bi bi-calendar-x"></i><h5>No appointments found</h5>
                    <p>Try changing your search or filter options.</p>
                    <button type="button" className="btn btn-outline-secondary" onClick={resetFilters}>Clear Filters</button>
                </div>
            )}

            {filteredAppointments.length > 0 && (
                <div className="appointments-pagination">
                    <div className="appointments-page-size">
                        <span>Show</span>
                        <select className="form-select form-select-sm" value={itemsPerPage} onChange={(e) => { setItemsPerPage(Number(e.target.value)); setCurrentPage(1) }}>
                            <option value="10">10</option><option value="25">25</option><option value="50">50</option><option value="100">100</option>
                        </select>
                        <span>per page</span>
                    </div>
                    {totalPages > 1 && (
                        <nav><ul className="pagination pagination-sm mb-0">
                            <li className={`page-item ${safePage === 1 ? 'disabled' : ''}`}>
                                <button className="page-link" type="button" onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}>Previous</button>
                            </li>
                            {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => (
                                <li key={page} className={`page-item ${safePage === page ? 'active' : ''}`}>
                                    <button className="page-link" type="button" onClick={() => setCurrentPage(page)}>{page}</button>
                                </li>
                            ))}
                            <li className={`page-item ${safePage === totalPages ? 'disabled' : ''}`}>
                                <button className="page-link" type="button" onClick={() => setCurrentPage((p) => Math.min(totalPages, p + 1))}>Next</button>
                            </li>
                        </ul></nav>
                    )}
                </div>
            )}

            {modalMode && (
                <div className="appointment-modal-overlay" onClick={closeModal}>
                    <div className="appointment-modal" onClick={(e) => e.stopPropagation()}>
                        <div className="appointment-modal-header">
                            <div>
                                <h4>{modalMode === 'new' ? 'New Appointment' : modalMode === 'edit' ? 'Edit Appointment' : 'Appointment Details'}</h4>
                                {modalMode === 'view' && <p>Appointment #{selectedAppointment?.id}</p>}
                            </div>
                            <button type="button" className="appointment-modal-close" onClick={closeModal}><i className="bi bi-x-lg"></i></button>
                        </div>

                        <form onSubmit={modalMode === 'new' ? save : update}>
                            <div className="appointment-modal-body">
                                <div className="appointment-form-section">
                                    <h6><i className="bi bi-person me-2"></i>Customer Information</h6>
                                    <div className="row g-3">
                                        <div className="col-12 col-md-7">
                                            <label className="form-label">Customer Name <span>*</span></label>
                                            <input name="customer" className="form-control" value={formData.customer} onChange={updateField} disabled={isView} required />
                                        </div>
                                        <div className="col-12 col-md-5">
                                            <label className="form-label">Phone Number <span>*</span></label>
                                            <input name="phone" type="tel" className="form-control" value={formData.phone} onChange={updateField} disabled={isView} required />
                                        </div>
                                    </div>
                                </div>

                                <div className="appointment-form-section">
                                    <h6><i className="bi bi-calendar-check me-2"></i>Appointment Details</h6>
                                    <div className="row g-3">
                                        <div className="col-12 col-md-4">
                                            <label className="form-label">Date <span>*</span></label>
                                            <input name="date" type="date" className="form-control" value={formData.date} onChange={updateField} disabled={isView} required />
                                        </div>
                                        <div className="col-6 col-md-4">
                                            <label className="form-label">Start Time <span>*</span></label>
                                            <input name="time" type="time" className="form-control" value={formData.time} onChange={updateField} disabled={isView} required />
                                        </div>
                                        <div className="col-6 col-md-4">
                                            <label className="form-label">Duration</label>
                                            <select name="duration" className="form-select" value={formData.duration} onChange={updateField} disabled={isView}>
                                                <option value="15">15 minutes</option><option value="30">30 minutes</option><option value="45">45 minutes</option><option value="60">1 hour</option><option value="90">1.5 hours</option><option value="120">2 hours</option><option value="180">3 hours</option>
                                            </select>
                                        </div>
                                        <div className="col-12 col-md-6">
                                            <label className="form-label">Service <span>*</span></label>
                                            <select name="service" className="form-select" value={formData.service} onChange={updateField} disabled={isView} required>
                                                <option value="">Select service</option>{SERVICE_LIST.map((x) => <option key={x}>{x}</option>)}
                                            </select>
                                        </div>
                                        <div className="col-12 col-md-6">
                                            <label className="form-label">Staff <span>*</span></label>
                                            <select name="staff" className="form-select" value={formData.staff} onChange={updateField} disabled={isView} required>
                                                <option value="">Select staff</option>{STAFF_LIST.map((x) => <option key={x}>{x}</option>)}
                                            </select>
                                        </div>
                                    </div>
                                </div>

                                <div className="appointment-form-section">
                                    <h6><i className="bi bi-credit-card me-2"></i>Payment Details</h6>
                                    <div className="row g-3">
                                        <div className="col-12 col-md-4">
                                            <label className="form-label">Amount <span>*</span></label>
                                            <div className="input-group"><span className="input-group-text">₹</span><input name="amount" type="number" min="0" step="0.01" className="form-control" value={formData.amount} onChange={updateField} disabled={isView} required /></div>
                                        </div>
                                        <div className="col-12 col-md-4">
                                            <label className="form-label">Discount</label>
                                            <div className="input-group"><span className="input-group-text">₹</span><input name="discount" type="number" min="0" step="0.01" className="form-control" value={formData.discount} onChange={updateField} disabled={isView} /></div>
                                        </div>
                                        <div className="col-12 col-md-4">
                                            <label className="form-label">Advance Payment</label>
                                            <div className="input-group"><span className="input-group-text">₹</span><input name="advance" type="number" min="0" step="0.01" className="form-control" value={formData.advance} onChange={updateField} disabled={isView} /></div>
                                        </div>
                                        <div className="col-12 col-md-6">
                                            <label className="form-label">Payment Mode</label>
                                            <select name="paymentMode" className="form-select" value={formData.paymentMode} onChange={updateField} disabled={isView}>
                                                <option>Cash</option><option>UPI</option><option>Card</option>
                                            </select>
                                        </div>
                                        <div className="col-12 col-md-6">
                                            <label className="form-label">Status</label>
                                            <select name="status" className="form-select" value={formData.status} onChange={updateField} disabled={isView}>
                                                {STATUS_LIST.map((x) => <option key={x}>{x}</option>)}
                                            </select>
                                        </div>
                                    </div>

                                    <div className="appointment-payment-summary">
                                        <div><span>Service Amount</span><strong>₹{(Number(formData.amount) || 0).toLocaleString('en-IN')}</strong></div>
                                        <div><span>Discount</span><strong>- ₹{(Number(formData.discount) || 0).toLocaleString('en-IN')}</strong></div>
                                        <div className="total"><span>Total</span><strong>₹{total.toLocaleString('en-IN')}</strong></div>
                                        <div><span>Advance</span><strong>₹{(Number(formData.advance) || 0).toLocaleString('en-IN')}</strong></div>
                                        <div className="balance"><span>Balance</span><strong>₹{balance.toLocaleString('en-IN')}</strong></div>
                                    </div>
                                </div>

                                <div className="appointment-form-section">
                                    <h6><i className="bi bi-chat-left-text me-2"></i>Notes</h6>
                                    <textarea name="notes" className="form-control" rows="3" placeholder="Add notes or special instructions..." value={formData.notes} onChange={updateField} disabled={isView}></textarea>
                                </div>
                            </div>

                            <div className="appointment-modal-footer">
                                <button
                                    type="button"
                                    className="btn btn-light"
                                    onClick={closeModal}
                                >
                                    Cancel
                                </button>

                                {modalMode === 'new' && (
                                    <button
                                    type="button"
                                    className="btn btn-primary"
                                    onClick={save}
                                    >
                                    <i className="bi bi-check-lg me-2"></i>
                                    Save Appointment
                                    </button>
                                )}

                                {modalMode === 'edit' && (
                                    <button
                                    type="button"
                                    className="btn btn-primary"
                                    onClick={update}
                                    >
                                    <i className="bi bi-check-lg me-2"></i>
                                    Update Appointment
                                    </button>
                                )}
                                </div>
                        </form>
                    </div>
                </div>
            )}
        </main>
    )
}

export default Appointments
