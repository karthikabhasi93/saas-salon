import { useEffect, useMemo, useState } from 'react'
import axios from 'axios'

const DEMO_EMPLOYEE = {
    id: 'demo-employee-001',
    employee_code: 'EMP-0001',
    name: 'Anjali Thomas',
    phone: '9876543210',
    email: 'anjali@example.com',
    gender: 'female',
    date_of_birth: '1998-06-15',
    address: 'Kochi, Kerala',
    joining_date: '2026-10-01',
    designation: 'Hair Stylist',
    employment_type: 'full_time',
    department: 'Hair',
    branch: 'Main Branch',
    is_active: true,
    assigned_services: ['Hair Cut', 'Hair Spa'],
    salary_type: 'fixed',
    base_salary: '25000',
    commission: '10',
    id_proof_type: 'aadhaar',
    id_proof_number: 'XXXX XXXX 1234',
    document_notes: 'Demo record',
    emergency_contact_name: 'Thomas Joseph',
    emergency_contact_relationship: 'Father',
    emergency_contact_phone: '9876501234',
    emergency_contact_address: 'Kochi, Kerala',
}

const EMPTY_FORM = {
    employeeCode: '',
    name: '',
    gender: '',
    dob: '',
    phone: '',
    email: '',
    address: '',
    joiningDate: '',
    designation: '',
    employmentType: '',
    department: '',
    branch: '',
    status: 'active',
    assignedServices: [],
    salaryType: '',
    baseSalary: '',
    commission: '',
    idProofType: '',
    idProofNumber: '',
    idProofDocument: null,
    employeePhoto: null,
    documentNotes: '',
    emergencyContactName: '',
    emergencyContactRelationship: '',
    emergencyContactPhone: '',
    emergencyContactAddress: '',
}

const SECTIONS = [
    ['personal', 'Personal Information', 'bi-person'],
    ['employment', 'Employment Details', 'bi-briefcase'],
    ['services', 'Assigned Services', 'bi-scissors'],
    ['compensation', 'Compensation', 'bi-cash-stack'],
    ['documents', 'Documents & Identification', 'bi-card-text'],
    ['emergency', 'Emergency Contact', 'bi-telephone'],
]


const STAFF_ACCORDION_STYLES = `
.staff-accordion {
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.staff-accordion-section {
  border: 1px solid #e4e7ec;
  border-radius: 8px;
  background: #fff;
  overflow: hidden;
}

.staff-accordion-header {
  width: 100%;
  min-height: 48px;
  padding: 12px 16px;
  border: 0;
  border-radius: 0;
  background: #fff;
  color: #344054;
  display: flex;
  align-items: center;
  justify-content: space-between;
  font-family: Arial, sans-serif;
  font-size: 14px;
  font-weight: 600;
  line-height: 1.4;
  text-align: left;
  cursor: pointer;
  appearance: none;
  -webkit-appearance: none;
  box-shadow: none;
}

.staff-accordion-header:hover {
  background: #f9fafb;
  color: #344054;
}

.staff-accordion-header.open {
  background: #f9fafb;
  color: var(--primary-color, #344054);
  border-bottom: 1px solid #e4e7ec;
}

.staff-accordion-header:focus,
.staff-accordion-header:active {
  outline: none;
  box-shadow: none;
}

.staff-accordion-title {
  display: flex;
  align-items: center;
  gap: 10px;
}

.staff-accordion-title i {
  width: 18px;
  font-size: 16px;
  text-align: center;
}

.staff-accordion-header > i {
  width: 18px;
  font-size: 12px;
  text-align: center;
}

.staff-accordion-body {
  padding: 20px;
  background: #fff;
}

.staff-accordion-body .form-label {
  margin-bottom: 6px;
  color: #344054;
  font-size: 13px;
  font-weight: 500;
}

.staff-accordion-body .form-control,
.staff-accordion-body .form-select {
  min-height: 42px;
  font-size: 14px;
}

.staff-accordion-body textarea.form-control {
  min-height: auto;
}

.staff-accordion-body input:disabled,
.staff-accordion-body select:disabled,
.staff-accordion-body textarea:disabled {
  opacity: 1;
  background-color: #eef1f4;
  color: #344054;
}

.staff-accordion-body .form-check-label {
  font-size: 14px;
  color: #344054;
}
`;

function AccordionSection({ id, title, icon, openSection, setOpenSection, children }) {
    const isOpen = openSection === id

    return (
        <div className="staff-accordion-section">
            <button
                type="button"
                className={`staff-accordion-header ${isOpen ? 'open' : ''}`}
                onClick={() => setOpenSection(isOpen ? '' : id)}
            >
                <span className="staff-accordion-title">
                    <i className={`bi ${icon}`}></i>
                    {title}
                </span>
                <i className={`bi ${isOpen ? 'bi-chevron-up' : 'bi-chevron-down'}`}></i>
            </button>

            {isOpen && <div className="staff-accordion-body">{children}</div>}
        </div>
    )
}

function StaffManagement() {
    const [employees, setEmployees] = useState([])
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState('')

    const [searchTerm, setSearchTerm] = useState('')
    const [selectedDesignation, setSelectedDesignation] = useState('')
    const [selectedStatus, setSelectedStatus] = useState('')

    const [showStaffForm, setShowStaffForm] = useState(false)
    const [formMode, setFormMode] = useState('add')
    const [viewMode, setViewMode] = useState(false)
    const [staffForm, setStaffForm] = useState(EMPTY_FORM)
    const [openSection, setOpenSection] = useState('personal')
    const [employeePhotoPreview, setEmployeePhotoPreview] = useState('')

    const fetchEmployees = async () => {
        try {
            setLoading(true)
            setError('')
            const response = await axios.get('http://localhost:8000/api/v1/employees')
            setEmployees(Array.isArray(response.data) ? response.data : [])
        } catch (err) {
            console.error('Failed to fetch employees:', err)
            setError('Unable to load staff from API. Demo staff is shown below.')
            setEmployees([])
        } finally {
            setLoading(false)
        }
    }

    useEffect(() => {
        fetchEmployees()
    }, [])

    const displayEmployees = useMemo(() => {
        const apiEmployees = employees.filter((employee) => employee.id !== DEMO_EMPLOYEE.id)
        return [DEMO_EMPLOYEE, ...apiEmployees]
    }, [employees])

    const designations = useMemo(
        () => [...new Set(displayEmployees.map((employee) => employee.designation).filter(Boolean))],
        [displayEmployees]
    )

    const filteredEmployees = displayEmployees.filter((employee) => {
        const search = searchTerm.toLowerCase().trim()
        const matchesSearch =
            !search ||
            employee.name?.toLowerCase().includes(search) ||
            employee.phone?.toLowerCase().includes(search) ||
            employee.email?.toLowerCase().includes(search) ||
            employee.designation?.toLowerCase().includes(search)

        const matchesDesignation = !selectedDesignation || employee.designation === selectedDesignation
        const matchesStatus =
            !selectedStatus ||
            (selectedStatus === 'active' && employee.is_active) ||
            (selectedStatus === 'inactive' && !employee.is_active)

        return matchesSearch && matchesDesignation && matchesStatus
    })

    const handleFormChange = (event) => {
        const { name, value } = event.target
        setStaffForm((previous) => ({ ...previous, [name]: value }))
    }

    const handleFileChange = (event) => {
        const { name, files } = event.target
        const file = files?.[0] || null
        setStaffForm((previous) => ({ ...previous, [name]: file }))

        if (name === 'employeePhoto' && file) {
            setEmployeePhotoPreview(URL.createObjectURL(file))
        }
    }

    const handleServiceChange = (event) => {
        const { value, checked } = event.target
        setStaffForm((previous) => ({
            ...previous,
            assignedServices: checked
                ? [...previous.assignedServices, value]
                : previous.assignedServices.filter((service) => service !== value),
        }))
    }

    const resetPhotoPreview = () => {
        setEmployeePhotoPreview('')
    }

    const openAddStaffForm = () => {
        setFormMode('add')
        setViewMode(false)
        setStaffForm({ ...EMPTY_FORM, assignedServices: [] })
        resetPhotoPreview()
        setOpenSection('personal')
        setShowStaffForm(true)
    }

    const mapEmployeeToForm = (employee) => ({
        employeeCode: employee.employee_code || '',
        name: employee.name || '',
        gender: employee.gender || '',
        dob: employee.date_of_birth || employee.dob || '',
        phone: employee.phone || '',
        email: employee.email || '',
        address: employee.address || '',
        joiningDate: employee.joining_date || '',
        designation: employee.designation || '',
        employmentType: employee.employment_type || '',
        department: employee.department || '',
        branch: employee.branch || '',
        status: employee.is_active ? 'active' : 'inactive',
        assignedServices: employee.assigned_services || [],
        salaryType: employee.salary_type || '',
        baseSalary: employee.base_salary || '',
        commission: employee.commission || '',
        idProofType: employee.id_proof_type || '',
        idProofNumber: employee.id_proof_number || '',
        idProofDocument: null,
        employeePhoto: null,
        documentNotes: employee.document_notes || '',
        emergencyContactName: employee.emergency_contact_name || '',
        emergencyContactRelationship: employee.emergency_contact_relationship || '',
        emergencyContactPhone: employee.emergency_contact_phone || '',
        emergencyContactAddress: employee.emergency_contact_address || '',
    })

    const openEditStaffForm = (employee) => {
        setFormMode('edit')
        setViewMode(false)
        setStaffForm(mapEmployeeToForm(employee))
        setEmployeePhotoPreview(employee.employee_photo_url || '')
        setOpenSection('personal')
        setShowStaffForm(true)
    }

    const openViewStaffForm = (employee) => {
        setFormMode('view')
        setViewMode(true)
        setStaffForm(mapEmployeeToForm(employee))
        setEmployeePhotoPreview(employee.employee_photo_url || '')
        setOpenSection('personal')
        setShowStaffForm(true)
    }

    const handleSaveStaff = () => {
        console.log('Staff form data:', staffForm)
        setShowStaffForm(false)
    }

    const renderPersonal = () => (
        <div className="row g-3">
            <div className="col-md-6">
                <label className="form-label">Employee Code</label>
                <input
                    className="form-control"
                    value={formMode === 'add' ? 'Auto-generated' : staffForm.employeeCode}
                    readOnly
                    disabled
                />
                {formMode === 'add' && <small className="text-muted">Employee code will be generated automatically.</small>}
            </div>
            <div className="col-md-6">
                <label className="form-label">Name</label>
                <input name="name" className="form-control" value={staffForm.name} onChange={handleFormChange} disabled={viewMode} placeholder="Enter full name" />
            </div>
            <div className="col-md-6">
                <label className="form-label">Gender</label>
                <select name="gender" className="form-select" value={staffForm.gender} onChange={handleFormChange} disabled={viewMode}>
                    <option value="">Select gender</option><option value="male">Male</option><option value="female">Female</option><option value="other">Other</option>
                </select>
            </div>
            <div className="col-md-6">
                <label className="form-label">Date of Birth</label>
                <input type="date" name="dob" className="form-control" value={staffForm.dob} onChange={handleFormChange} disabled={viewMode} />
            </div>
            <div className="col-md-6">
                <label className="form-label">Phone</label>
                <input name="phone" className="form-control" value={staffForm.phone} onChange={handleFormChange} disabled={viewMode} placeholder="Enter phone number" />
            </div>
            <div className="col-md-6">
                <label className="form-label">Email</label>
                <input type="email" name="email" className="form-control" value={staffForm.email} onChange={handleFormChange} disabled={viewMode} placeholder="Enter email" />
            </div>
            <div className="col-12">
                <label className="form-label">Address</label>
                <textarea name="address" className="form-control" rows="2" value={staffForm.address} onChange={handleFormChange} disabled={viewMode} placeholder="Enter address" />
            </div>
        </div>
    )

    const renderEmployment = () => (
        <div className="row g-3">
            <div className="col-md-6"><label className="form-label">Joining Date</label><input type="date" name="joiningDate" className="form-control" value={staffForm.joiningDate} onChange={handleFormChange} disabled={viewMode} /></div>
            <div className="col-md-6"><label className="form-label">Designation</label><input name="designation" className="form-control" value={staffForm.designation} onChange={handleFormChange} disabled={viewMode} placeholder="e.g. Hair Stylist" /></div>
            <div className="col-md-6">
                <label className="form-label">Employment Type</label>
                <select name="employmentType" className="form-select" value={staffForm.employmentType} onChange={handleFormChange} disabled={viewMode}>
                    <option value="">Select employment type</option><option value="full_time">Full Time</option><option value="part_time">Part Time</option><option value="contract">Contract</option>
                </select>
            </div>
            <div className="col-md-6"><label className="form-label">Department</label><input name="department" className="form-control" value={staffForm.department} onChange={handleFormChange} disabled={viewMode} placeholder="e.g. Hair, Skin" /></div>
            <div className="col-md-6">
                <label className="form-label">Branch</label>
                <select name="branch" className="form-select" value={staffForm.branch} onChange={handleFormChange} disabled={viewMode}>
                    <option value="">Select branch</option><option value="Main Branch">Main Branch</option>
                </select>
            </div>
            <div className="col-md-6">
                <label className="form-label">Status</label>
                <select name="status" className="form-select" value={staffForm.status} onChange={handleFormChange} disabled={viewMode}>
                    <option value="active">Active</option><option value="inactive">Inactive</option>
                </select>
            </div>
        </div>
    )

    const renderServices = () => {
        const services = ['Hair Cut', 'Hair Spa', 'Skin Care', 'Facial']
        return (
            <div className="row g-3">
                {services.map((service) => (
                    <div className="col-md-6" key={service}>
                        <div className="form-check">
                            <input className="form-check-input" type="checkbox" value={service} id={`service-${service.replace(/\s+/g, '-').toLowerCase()}`} checked={staffForm.assignedServices.includes(service)} onChange={handleServiceChange} disabled={viewMode} />
                            <label className="form-check-label" htmlFor={`service-${service.replace(/\s+/g, '-').toLowerCase()}`}>{service}</label>
                        </div>
                    </div>
                ))}
                <div className="col-12"><small className="text-muted">Services can be connected to the service management API later.</small></div>
            </div>
        )
    }

    const renderCompensation = () => (
        <div className="row g-3">
            <div className="col-md-6">
                <label className="form-label">Salary Type</label>
                <select name="salaryType" className="form-select" value={staffForm.salaryType} onChange={handleFormChange} disabled={viewMode}>
                    <option value="">Select salary type</option><option value="fixed">Fixed Salary</option><option value="commission">Commission Based</option><option value="hybrid">Fixed + Commission</option>
                </select>
            </div>
            <div className="col-md-6">
                <label className="form-label">Base Salary</label>
                <div className="input-group"><span className="input-group-text">₹</span><input type="number" name="baseSalary" className="form-control" min="0" step="0.01" value={staffForm.baseSalary} onFocus={(e) => { if (e.target.value === '0') setStaffForm((p) => ({ ...p, baseSalary: '' })) }} onChange={handleFormChange} disabled={viewMode} placeholder="0.00" /></div>
            </div>
            <div className="col-md-6">
                <label className="form-label">Commission</label>
                <div className="input-group"><input type="number" name="commission" className="form-control" min="0" value={staffForm.commission} onFocus={(e) => { if (e.target.value === '0') setStaffForm((p) => ({ ...p, commission: '' })) }} onChange={handleFormChange} disabled={viewMode} placeholder="0" /><span className="input-group-text">%</span></div>
            </div>
        </div>
    )

    const renderDocuments = () => (
        <div className="row g-3">
            <div className="col-md-6">
                <label className="form-label">ID Proof Type</label>
                <select name="idProofType" className="form-select" value={staffForm.idProofType} onChange={handleFormChange} disabled={viewMode}>
                    <option value="">Select ID proof</option><option value="aadhaar">Aadhaar Card</option><option value="pan">PAN Card</option><option value="passport">Passport</option><option value="driving_license">Driving Licence</option><option value="voter_id">Voter ID</option><option value="other">Other</option>
                </select>
            </div>
            <div className="col-md-6"><label className="form-label">ID Proof Number</label><input name="idProofNumber" className="form-control" value={staffForm.idProofNumber} onChange={handleFormChange} disabled={viewMode} placeholder="Enter ID proof number" /></div>
            <div className="col-md-6">
                <label className="form-label">ID Proof Document</label>
                {viewMode ? <div className="form-control bg-light">{staffForm.idProofDocument?.name || 'No document attached'}</div> : <input type="file" name="idProofDocument" className="form-control" accept=".pdf,.jpg,.jpeg,.png" onChange={handleFileChange} />}
                {!viewMode && <small className="text-muted">PDF, JPG or PNG.</small>}
            </div>
            <div className="col-md-6">
                <label className="form-label">Employee Photo</label>
                {!viewMode && <input type="file" name="employeePhoto" className="form-control" accept="image/*" onChange={handleFileChange} />}
                {employeePhotoPreview ? <div className="mt-2"><img src={employeePhotoPreview} alt="Employee preview" style={{ width: 72, height: 72, objectFit: 'cover', borderRadius: 8, border: '1px solid #e5e7eb' }} /></div> : <small className="text-muted">No photo selected.</small>}
            </div>
            <div className="col-12"><label className="form-label">Document Notes</label><textarea name="documentNotes" className="form-control" rows="2" value={staffForm.documentNotes} onChange={handleFormChange} disabled={viewMode} placeholder="Optional notes about employee documents" /></div>
        </div>
    )

    const renderEmergency = () => (
        <div className="row g-3">
            <div className="col-md-6"><label className="form-label">Contact Name</label><input name="emergencyContactName" className="form-control" value={staffForm.emergencyContactName} onChange={handleFormChange} disabled={viewMode} placeholder="Enter contact name" /></div>
            <div className="col-md-6"><label className="form-label">Relationship</label><input name="emergencyContactRelationship" className="form-control" value={staffForm.emergencyContactRelationship} onChange={handleFormChange} disabled={viewMode} placeholder="e.g. Spouse, Parent" /></div>
            <div className="col-md-6"><label className="form-label">Phone</label><input name="emergencyContactPhone" className="form-control" value={staffForm.emergencyContactPhone} onChange={handleFormChange} disabled={viewMode} placeholder="Enter phone number" /></div>
            <div className="col-12"><label className="form-label">Address</label><textarea name="emergencyContactAddress" className="form-control" rows="2" value={staffForm.emergencyContactAddress} onChange={handleFormChange} disabled={viewMode} placeholder="Enter emergency contact address" /></div>
        </div>
    )

    const renderAccordion = () => (
        <div className="staff-accordion">
            <AccordionSection id="personal" title="Personal Information" icon="bi-person" openSection={openSection} setOpenSection={setOpenSection}>{renderPersonal()}</AccordionSection>
            <AccordionSection id="employment" title="Employment Details" icon="bi-briefcase" openSection={openSection} setOpenSection={setOpenSection}>{renderEmployment()}</AccordionSection>
            <AccordionSection id="services" title="Assigned Services" icon="bi-scissors" openSection={openSection} setOpenSection={setOpenSection}>{renderServices()}</AccordionSection>
            <AccordionSection id="compensation" title="Compensation" icon="bi-cash-stack" openSection={openSection} setOpenSection={setOpenSection}>{renderCompensation()}</AccordionSection>
            <AccordionSection id="documents" title="Documents & Identification" icon="bi-card-text" openSection={openSection} setOpenSection={setOpenSection}>{renderDocuments()}</AccordionSection>
            <AccordionSection id="emergency" title="Emergency Contact" icon="bi-telephone" openSection={openSection} setOpenSection={setOpenSection}>{renderEmergency()}</AccordionSection>
        </div>
    )

    return (
        <>
            <style>{STAFF_ACCORDION_STYLES}</style>
            <main className="page-content">
                <div className="page-heading"><div><h2>Staff Management</h2><p>Manage the staff members working at your salon.</p></div></div>

                <div className="service-management-card">
                    <div className="management-card-header">
                        <div><h4>Staff</h4><p>Manage employees and their information.</p></div>
                        <button type="button" className="btn btn-primary" onClick={openAddStaffForm}><i className="bi bi-plus-lg"></i> Add Staff</button>
                    </div>

                    <div className="management-filters">
                        <div className="search-box"><i className="bi bi-search"></i><input type="text" className="form-control" placeholder="Search staff..." value={searchTerm} onChange={(e) => setSearchTerm(e.target.value)} /></div>
                        <select className="form-select" value={selectedDesignation} onChange={(e) => setSelectedDesignation(e.target.value)}><option value="">All Specialisations</option>{designations.map((designation) => <option key={designation} value={designation}>{designation}</option>)}</select>
                        <select className="form-select" value={selectedStatus} onChange={(e) => setSelectedStatus(e.target.value)}><option value="">All Status</option><option value="active">Active</option><option value="inactive">Inactive</option></select>
                    </div>

                    {error && <div className="px-4 pt-3"><div className="alert alert-warning mb-0 py-2">{error}</div></div>}

                    <div className="table-responsive">
                        <table className="table management-table">
                            <thead><tr><th>Staff</th><th>Employee Code</th><th>Contact</th><th>Designation</th><th>Joining Date</th><th>Status</th><th className="text-end">Action</th></tr></thead>
                            <tbody>
                                {filteredEmployees.length === 0 ? (
                                    <tr><td colSpan="7" className="text-center py-4">No staff members match your search or filters.</td></tr>
                                ) : filteredEmployees.map((employee) => (
                                    <tr key={employee.id}>
                                        <td><strong>{employee.name}</strong>{employee.id === DEMO_EMPLOYEE.id && <span className="badge bg-light text-secondary ms-2">Demo</span>}</td>
                                        <td>{employee.employee_code || '-'}</td>
                                        <td><div>{employee.phone || '-'}</div>{employee.email && <small className="text-muted">{employee.email}</small>}</td>
                                        <td>{employee.designation || '-'}</td>
                                        <td>{employee.joining_date || '-'}</td>
                                        <td><span className={employee.is_active ? 'status-badge active' : 'status-badge inactive'}>{employee.is_active ? 'Active' : 'Inactive'}</span></td>
                                        <td className="text-end">
                                            <button type="button" className="btn btn-sm btn-light me-1" title="View" onClick={() => openViewStaffForm(employee)}><i className="bi bi-eye"></i></button>
                                            <button type="button" className="btn btn-sm btn-light me-1" title="Edit" onClick={() => openEditStaffForm(employee)}><i className="bi bi-pencil"></i></button>
                                            <button type="button" className="btn btn-sm btn-light" title="Delete"><i className="bi bi-trash"></i></button>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </div>

                {showStaffForm && (
                    <div className="template-modal-overlay">
                        <div className="template-modal">
                            <div className="template-modal-header">
                                <div><h4>{viewMode ? 'View Staff' : formMode === 'add' ? 'Add Staff' : 'Edit Staff'}</h4><p>{viewMode ? 'View staff member information.' : formMode === 'add' ? 'Add a new staff member to your salon.' : 'Update staff member information.'}</p></div>
                                <button type="button" className="modal-close-btn" onClick={() => setShowStaffForm(false)}><i className="bi bi-x-lg"></i></button>
                            </div>
                            <div className="template-modal-body">{renderAccordion()}</div>
                            <div className="template-modal-footer">
                                <button type="button" className="btn btn-light" onClick={() => setShowStaffForm(false)}>Close</button>
                                {!viewMode && <button type="button" className="btn btn-primary" onClick={handleSaveStaff}><i className="bi bi-check-lg"></i>{formMode === 'add' ? 'Save Staff' : 'Update Staff'}</button>}
                            </div>
                        </div>
                    </div>
                )}
            </main>
        </>
    )
}

export default StaffManagement
