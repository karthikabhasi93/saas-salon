function Dashboard() {
  return (
    <main className="dashboard">
      <div className="dashboard-header">
        <h2>Welcome back!</h2>
        <p>Here is what's happening in your salon today.</p>
      </div>

      <div className="row g-4">

        <div className="col-md-4">
          <div className="stat-card">
            <p>Today's Appointments</p>
            <h3>24</h3>
          </div>
        </div>

        <div className="col-md-4">
          <div className="stat-card">
            <p>Today's Revenue</p>
            <h3>₹18,450</h3>
          </div>
        </div>

        <div className="col-md-4">
          <div className="stat-card">
            <p>Pending Payments</p>
            <h3>6</h3>
          </div>
        </div>

      </div>
    </main>
  )
}

export default Dashboard