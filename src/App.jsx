import Layout from './components/layout/Layout'
import Sidebar from './components/layout/Sidebar'
import Header from './components/layout/Header'
import Dashboard from './pages/Dashboard/Dashboard'

function App() {
  return (
    <Layout>
      <Sidebar />

      <div className="main-area">
        <Header />

        <Dashboard />
      </div>
    </Layout>
  )
}

export default App