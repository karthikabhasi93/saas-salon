import { useMemo, useState } from 'react'
import '../../styles/staff.scss'

const DEMO_ATTENDANCE = [
  {
    id: 1,
    name: 'Anjali Thomas',
    designation: 'Hair Stylist',
    date: '2026-10-07',
    checkIn: '09:02 AM',
    checkOut: '06:05 PM',
    hours: '8h 33m',
    status: 'Present',
  },
  {
    id: 2,
    name: 'Rahul Kumar',
    designation: 'Skin Specialist',
    date: '2026-10-07',
    checkIn: '09:15 AM',
    checkOut: '06:10 PM',
    hours: '8h 25m',
    status: 'Late',
  },
  {
    id: 3,
    name: 'Meera Joseph',
    designation: 'Hair Stylist',
    date: '2026-10-07',
    checkIn: '08:58 AM',
    checkOut: '05:55 PM',
    hours: '8h 27m',
    status: 'Present',
  },
  {
    id: 4,
    name: 'Priya Nair',
    designation: 'Beautician',
    date: '2026-10-07',
    checkIn: '-',
    checkOut: '-',
    hours: '-',
    status: 'Leave',
  },
  {
    id: 5,
    name: 'Arun Mathew',
    designation: 'Hair Stylist',
    date: '2026-10-07',
    checkIn: '-',
    checkOut: '-',
    hours: '-',
    status: 'Absent',
  },
  {
    id: 6,
    name: 'Sneha Menon',
    designation: 'Beautician',
    date: '2026-10-07',
    checkIn: '09:06 AM',
    checkOut: '06:02 PM',
    hours: '8h 26m',
    status: 'Present',
  },
  {
    id: 7,
    name: 'Vishnu Raj',
    designation: 'Receptionist',
    date: '2026-10-07',
    checkIn: '09:18 AM',
    checkOut: '06:00 PM',
    hours: '8h 12m',
    status: 'Late',
  },
  {
    id: 8,
    name: 'Fathima Salim',
    designation: 'Nail Technician',
    date: '2026-10-07',
    checkIn: '08:55 AM',
    checkOut: '05:50 PM',
    hours: '8h 25m',
    status: 'Present',
  },
  {
    id: 9,
    name: 'Nikhil Das',
    designation: 'Hair Stylist',
    date: '2026-10-07',
    checkIn: '09:01 AM',
    checkOut: '06:08 PM',
    hours: '8h 37m',
    status: 'Present',
  },
  {
    id: 10,
    name: 'Asha George',
    designation: 'Beautician',
    date: '2026-10-07',
    checkIn: '09:20 AM',
    checkOut: '06:05 PM',
    hours: '8h 15m',
    status: 'Late',
  },
  {
    id: 11,
    name: 'Joseph Thomas',
    designation: 'Receptionist',
    date: '2026-10-07',
    checkIn: '08:57 AM',
    checkOut: '05:58 PM',
    hours: '8h 31m',
    status: 'Present',
  },
  {
    id: 12,
    name: 'Neha Krishnan',
    designation: 'Nail Technician',
    date: '2026-10-07',
    checkIn: '-',
    checkOut: '-',
    hours: '-',
    status: 'Leave',
  },
]

const STATUS_CLASS = {
  Present: 'present',
  Late: 'late',
  Absent: 'absent',
  Leave: 'leave',
  'Weekly Off': 'weekly-off',
  Holiday: 'holiday',
}

const MONTH_NAMES = [
  'January',
  'February',
  'March',
  'April',
  'May',
  'June',
  'July',
  'August',
  'September',
  'October',
  'November',
  'December',
]

const WEEK_DAYS = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun']

function Attendance() {
  const [selectedDate, setSelectedDate] = useState('2026-10-07')
  const [searchTerm, setSearchTerm] = useState('')
  const [selectedStatus, setSelectedStatus] = useState('')
  const [currentPage, setCurrentPage] = useState(1)
  const [pageSize, setPageSize] = useState(10)

  const [calendarStaff, setCalendarStaff] = useState(null)
  const [calendarMonth, setCalendarMonth] = useState(9)
  const [calendarYear, setCalendarYear] = useState(2026)
  const [selectedCalendarDate, setSelectedCalendarDate] = useState(null)

  const filteredAttendance = useMemo(() => {
    const search = searchTerm.trim().toLowerCase()

    return DEMO_ATTENDANCE.filter((record) => {
      const matchesDate = record.date === selectedDate

      const matchesSearch =
        !search ||
        record.name.toLowerCase().includes(search) ||
        record.designation.toLowerCase().includes(search)

      const matchesStatus =
        !selectedStatus || record.status === selectedStatus

      return matchesDate && matchesSearch && matchesStatus
    })
  }, [selectedDate, searchTerm, selectedStatus])

  const totalPages = Math.max(
    1,
    Math.ceil(filteredAttendance.length / pageSize)
  )

  const safeCurrentPage = Math.min(currentPage, totalPages)

  const paginatedAttendance = filteredAttendance.slice(
    (safeCurrentPage - 1) * pageSize,
    safeCurrentPage * pageSize
  )

  const showingFrom =
    filteredAttendance.length === 0
      ? 0
      : (safeCurrentPage - 1) * pageSize + 1

  const showingTo = Math.min(
    safeCurrentPage * pageSize,
    filteredAttendance.length
  )

  const resetPage = () => {
    setCurrentPage(1)
  }

  const formatDate = (value) => {
    if (!value) return '-'

    const date = new Date(`${value}T00:00:00`)

    return date.toLocaleDateString('en-IN', {
      day: '2-digit',
      month: 'short',
      year: 'numeric',
    })
  }

  const getCalendarDays = () => {
    const firstDay = new Date(calendarYear, calendarMonth, 1)
    const lastDay = new Date(calendarYear, calendarMonth + 1, 0)

    // Convert Sunday = 0 into Monday = 0
    const startingDay = (firstDay.getDay() + 6) % 7

    const days = []

    for (let i = 0; i < startingDay; i += 1) {
      days.push(null)
    }

    for (let day = 1; day <= lastDay.getDate(); day += 1) {
      days.push(day)
    }

    return days
  }

  const getDemoCalendarStatus = (staff, day) => {
    if (!staff || !day) return null

    const date = new Date(calendarYear, calendarMonth, day)
    const dayOfWeek = date.getDay()

    // Sunday as weekly off for demo
    if (dayOfWeek === 0) {
      return {
        status: 'Weekly Off',
        checkIn: '-',
        checkOut: '-',
        hours: '-',
      }
    }

    /*
      Demo pattern for monthly calendar.
      Later this will come from the attendance API.
    */
    const patterns = {
      1: 'Present',
      2: 'Present',
      3: 'Late',
      4: 'Present',
      5: 'Present',
      6: 'Present',
      7: 'Present',
      8: 'Present',
      9: 'Absent',
      10: 'Leave',
      11: 'Present',
      12: 'Present',
      13: 'Weekly Off',
      14: 'Present',
      15: 'Present',
      16: 'Present',
      17: 'Late',
      18: 'Present',
      19: 'Present',
      20: 'Present',
      21: 'Present',
      22: 'Present',
      23: 'Present',
      24: 'Present',
      25: 'Leave',
      26: 'Present',
      27: 'Present',
      28: 'Present',
      29: 'Late',
      30: 'Present',
      31: 'Present',
    }

    const status = patterns[day] || 'Present'

    const checkIn =
      status === 'Present'
        ? '09:02 AM'
        : status === 'Late'
          ? '09:18 AM'
          : '-'

    const checkOut =
      status === 'Present'
        ? '06:05 PM'
        : status === 'Late'
          ? '06:10 PM'
          : '-'

    const hours =
      status === 'Present'
        ? '8h 33m'
        : status === 'Late'
          ? '8h 22m'
          : '-'

    return {
      status,
      checkIn,
      checkOut,
      hours,
    }
  }

  const openAttendanceCalendar = (employee) => {
    setCalendarStaff(employee)

    const date = new Date(`${selectedDate}T00:00:00`)

    setCalendarYear(date.getFullYear())
    setCalendarMonth(date.getMonth())
    setSelectedCalendarDate(null)
  }

  const closeAttendanceCalendar = () => {
    setCalendarStaff(null)
    setSelectedCalendarDate(null)
  }

  const moveCalendarMonth = (direction) => {
    setSelectedCalendarDate(null)

    if (direction === 'next') {
      if (calendarMonth === 11) {
        setCalendarMonth(0)
        setCalendarYear((year) => year + 1)
      } else {
        setCalendarMonth((month) => month + 1)
      }
    }

    if (direction === 'previous') {
      if (calendarMonth === 0) {
        setCalendarMonth(11)
        setCalendarYear((year) => year - 1)
      } else {
        setCalendarMonth((month) => month - 1)
      }
    }
  }



  const calendarDays = getCalendarDays()

  const monthlySummary = useMemo(() => {
    if (!calendarStaff) {
      return {
        present: 0,
        late: 0,
        absent: 0,
        leave: 0,
        weeklyOff: 0,
      }
    }

    const daysInMonth = new Date(
      calendarYear,
      calendarMonth + 1,
      0
    ).getDate()

    const summary = {
      present: 0,
      late: 0,
      absent: 0,
      leave: 0,
      weeklyOff: 0,
    }

    for (let day = 1; day <= daysInMonth; day += 1) {
      const attendance = getDemoCalendarStatus(calendarStaff, day)

      if (attendance?.status === 'Present') summary.present += 1
      if (attendance?.status === 'Late') summary.late += 1
      if (attendance?.status === 'Absent') summary.absent += 1
      if (attendance?.status === 'Leave') summary.leave += 1
      if (attendance?.status === 'Weekly Off') summary.weeklyOff += 1
    }

    return summary
  }, [calendarStaff, calendarMonth, calendarYear])

  const selectedDayDetails = selectedCalendarDate
    ? getDemoCalendarStatus(calendarStaff, selectedCalendarDate)
    : null

  return (
    <>


      <div className="page-content">
        <div className="page-heading">
          <div>
            <h2>Attendance</h2>
            <p className="text-muted mb-0">
              Track daily staff attendance and working hours.
            </p>
          </div>
        </div>

        <div className="attendance-card">
          <div className="attendance-filters">
            <div className="attendance-date">
              <input
                type="date"
                className="form-control"
                value={selectedDate}
                onChange={(event) => {
                  setSelectedDate(event.target.value)
                  resetPage()
                }}
              />
            </div>

            <div className="attendance-search">
              <i className="bi bi-search"></i>

              <input
                type="text"
                className="form-control"
                placeholder="Search staff..."
                value={searchTerm}
                onChange={(event) => {
                  setSearchTerm(event.target.value)
                  resetPage()
                }}
              />
            </div>

            <select
              className="form-select attendance-status-filter"
              value={selectedStatus}
              onChange={(event) => {
                setSelectedStatus(event.target.value)
                resetPage()
              }}
            >
              <option value="">All Status</option>
              <option value="Present">Present</option>
              <option value="Late">Late</option>
              <option value="Absent">Absent</option>
              <option value="Leave">Leave</option>
            </select>
          </div>

          <div className="table-responsive">
            {paginatedAttendance.length === 0 ? (
              <div className="attendance-empty">
                <i className="bi bi-calendar-x"></i>
                <h5>No attendance records found</h5>
                <p>
                  Try changing the date, search term, or status filter.
                </p>
              </div>
            ) : (
              <table className="table attendance-table">
                <thead>
                  <tr>
                    <th>Staff</th>
                    <th>Date</th>
                    <th>Check In</th>
                    <th>Check Out</th>
                    <th>Working Hours</th>
                    <th>Status</th>
                    <th className="text-end">Action</th>
                  </tr>
                </thead>

                <tbody>
                  {paginatedAttendance.map((record) => (
                    <tr key={record.id}>
                      <td>
                        <strong>{record.name}</strong>

                        <div className="attendance-designation">
                          {record.designation}
                        </div>
                      </td>

                      <td>{formatDate(record.date)}</td>
                      <td>{record.checkIn}</td>
                      <td>{record.checkOut}</td>
                      <td>{record.hours}</td>

                      <td>
                        <span
                          className={`attendance-status ${
                            STATUS_CLASS[record.status]
                          }`}
                        >
                          {record.status}
                        </span>
                      </td>

                      <td className="text-end">
                        <button
                          type="button"
                          className="btn btn-sm btn-light"
                          title="View Monthly Attendance"
                          onClick={() => openAttendanceCalendar(record)}
                        >
                          <i className="bi bi-eye"></i>
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            )}
          </div>

          {filteredAttendance.length > 0 && (
            <div className="attendance-pagination">
              <div className="attendance-pagination-info">
                Showing {showingFrom}–{showingTo} of{' '}
                {filteredAttendance.length}
              </div>

              <div className="attendance-pagination-right">
                <div className="attendance-page-size">
                  <span>Rows per page:</span>

                  <select
                    className="form-select form-select-sm"
                    value={pageSize}
                    onChange={(event) => {
                      setPageSize(Number(event.target.value))
                      setCurrentPage(1)
                    }}
                  >
                    <option value="10">10</option>
                    <option value="25">25</option>
                    <option value="50">50</option>
                  </select>
                </div>

                <div className="attendance-page-buttons">
                  <button
                    type="button"
                    className="btn btn-sm btn-light"
                    disabled={safeCurrentPage === 1}
                    onClick={() =>
                      setCurrentPage((page) => page - 1)
                    }
                  >
                    <i className="bi bi-chevron-left"></i>
                  </button>

                  {Array.from(
                    { length: totalPages },
                    (_, index) => index + 1
                  ).map((page) => (
                    <button
                      key={page}
                      type="button"
                      className={`btn btn-sm ${
                        page === safeCurrentPage
                          ? 'btn-primary'
                          : 'btn-light'
                      }`}
                      onClick={() => setCurrentPage(page)}
                    >
                      {page}
                    </button>
                  ))}

                  <button
                    type="button"
                    className="btn btn-sm btn-light"
                    disabled={safeCurrentPage === totalPages}
                    onClick={() =>
                      setCurrentPage((page) => page + 1)
                    }
                  >
                    <i className="bi bi-chevron-right"></i>
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Monthly Attendance Calendar */}
      {calendarStaff && (
        <div
          className="attendance-calendar-overlay"
          onClick={closeAttendanceCalendar}
        >
          <div
            className="attendance-calendar-modal"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="attendance-calendar-header">
              <div className="attendance-calendar-staff">
                <div className="attendance-avatar">
                  {calendarStaff.name
                    .split(' ')
                    .map((part) => part[0])
                    .join('')
                    .slice(0, 2)}
                </div>

                <div>
                  <h4>{calendarStaff.name}</h4>
                  <p>{calendarStaff.designation}</p>
                </div>
              </div>

              <button
                type="button"
                className="attendance-calendar-close"
                onClick={closeAttendanceCalendar}
                title="Close"
              >
                <i className="bi bi-x-lg"></i>
              </button>
            </div>

            <div className="attendance-calendar-body">
              <div className="attendance-calendar-toolbar">
                <h3>
                  {MONTH_NAMES[calendarMonth]} {calendarYear}
                </h3>

                <div className="attendance-calendar-toolbar-actions">
                    <button
                        type="button"
                        className="btn btn-sm btn-light"
                        onClick={() => moveCalendarMonth('previous')}
                        title="Previous Month"
                    >
                        <i className="bi bi-chevron-left"></i>
                    </button>

                    <button
                        type="button"
                        className="btn btn-sm btn-light"
                        onClick={() => moveCalendarMonth('next')}
                        title="Next Month"
                    >
                        <i className="bi bi-chevron-right"></i>
                    </button>
                </div>
              </div>

              <div className="attendance-calendar-grid">
                {WEEK_DAYS.map((day) => (
                  <div
                    key={day}
                    className="attendance-weekday"
                  >
                    {day}
                  </div>
                ))}

                {calendarDays.map((day, index) => {
                  if (!day) {
                    return (
                      <div
                        key={`empty-${index}`}
                        className="attendance-day-cell empty"
                      />
                    )
                  }

                  const attendance = getDemoCalendarStatus(
                    calendarStaff,
                    day
                  )

                  const statusClass =
                    STATUS_CLASS[attendance?.status] || 'weekly-off'

                  return (
                    <button
                      type="button"
                      key={day}
                      className={`attendance-day-cell ${statusClass}`}
                      onClick={() => setSelectedCalendarDate(day)}
                    >
                      <div className="attendance-day-number">
                        {day}
                      </div>

                      <div className="attendance-day-status">
                        {attendance?.status}
                      </div>

                      {attendance?.checkIn !== '-' && (
                        <div className="attendance-day-time">
                          {attendance.checkIn}
                        </div>
                      )}
                    </button>
                  )
                })}
              </div>

              <div className="attendance-calendar-legend">
                <div className="attendance-legend-item">
                  <span className="attendance-legend-color legend-present" />
                  Present
                </div>

                <div className="attendance-legend-item">
                  <span className="attendance-legend-color legend-late" />
                  Late
                </div>

                <div className="attendance-legend-item">
                  <span className="attendance-legend-color legend-absent" />
                  Absent
                </div>

                <div className="attendance-legend-item">
                  <span className="attendance-legend-color legend-leave" />
                  Leave
                </div>

                <div className="attendance-legend-item">
                  <span className="attendance-legend-color legend-off" />
                  Weekly Off
                </div>
              </div>

              <div className="attendance-summary">
                <div className="attendance-summary-card">
                  <span>Present</span>
                  <strong>{monthlySummary.present}</strong>
                </div>

                <div className="attendance-summary-card">
                  <span>Late</span>
                  <strong>{monthlySummary.late}</strong>
                </div>

                <div className="attendance-summary-card">
                  <span>Absent</span>
                  <strong>{monthlySummary.absent}</strong>
                </div>

                <div className="attendance-summary-card">
                  <span>Leave</span>
                  <strong>{monthlySummary.leave}</strong>
                </div>

                <div className="attendance-summary-card">
                  <span>Weekly Off</span>
                  <strong>{monthlySummary.weeklyOff}</strong>
                </div>
              </div>

              {selectedCalendarDate && selectedDayDetails && (
                <div className="attendance-date-detail">
                  <h5>
                    {selectedCalendarDate}{' '}
                    {MONTH_NAMES[calendarMonth]} {calendarYear}
                  </h5>

                  <div className="attendance-detail-grid">
                    <div className="attendance-detail-item">
                      <span>Status</span>
                      <strong>{selectedDayDetails.status}</strong>
                    </div>

                    <div className="attendance-detail-item">
                      <span>Check In</span>
                      <strong>{selectedDayDetails.checkIn}</strong>
                    </div>

                    <div className="attendance-detail-item">
                      <span>Check Out</span>
                      <strong>{selectedDayDetails.checkOut}</strong>
                    </div>

                    <div className="attendance-detail-item">
                      <span>Working Hours</span>
                      <strong>{selectedDayDetails.hours}</strong>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </>
  )
}

export default Attendance