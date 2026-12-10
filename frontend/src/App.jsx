import { useEffect } from 'react'
import { Route, Routes, useLocation } from 'react-router-dom'

import Layout from './components/layout/Layout'
import ProtectedRoute from './components/common/ProtectedRoute'
import { MessageState } from './components/common/PageState'

import Home from './pages/Home'
import Careers from './pages/Careers'
import CareerDetail from './pages/CareerDetail'
import Roadmap from './pages/Roadmap'
import Discover from './pages/Discover'
import Dashboard from './pages/Dashboard'
import Login from './pages/Login'
import Register from './pages/Register'
import Bookmarks from './pages/Bookmarks'

// Start each new page at the top instead of keeping the old scroll position
function ScrollToTop() {
  const { pathname } = useLocation()
  useEffect(() => {
    window.scrollTo(0, 0)
  }, [pathname])
  return null
}

function App() {
  return (
    <Layout>
      <ScrollToTop />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/careers" element={<Careers />} />
        <Route path="/careers/:slug" element={<CareerDetail />} />
        <Route path="/roadmaps/:slug" element={<Roadmap />} />
        <Route path="/discover" element={<Discover />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />

        <Route
          path="/dashboard"
          element={
            <ProtectedRoute>
              <Dashboard />
            </ProtectedRoute>
          }
        />
        <Route
          path="/bookmarks"
          element={
            <ProtectedRoute>
              <Bookmarks />
            </ProtectedRoute>
          }
        />

        <Route
          path="*"
          element={
            <MessageState
              title="Page not found"
              text="The page you're looking for doesn't exist."
              linkTo="/"
              linkText="Go home"
            />
          }
        />
      </Routes>
    </Layout>
  )
}

export default App
