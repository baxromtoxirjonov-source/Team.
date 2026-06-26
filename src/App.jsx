import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import Header from './components/Header'
import Footer from './components/Footer'
import HomePage from './pages/HomePage'
import BenzinPage from './pages/BenzinPage'
import GazPage from './pages/GazPage'
import GibridPage from './pages/GibridPage'
import ElektromobilPage from './pages/ElektromobilPage'
import KirishPage from './pages/KirishPage'

function App() {
  return (
    <BrowserRouter>
      <div className="min-h-screen bg-white text-gray-900 flex flex-col">
        <Header />
        <div className="flex-1">
          <Routes>
            <Route path="/" element={<Navigate to="/home" replace />} />
            <Route path="/home" element={<HomePage />} />
            <Route path="/benzin" element={<BenzinPage />} />
            <Route path="/gaz" element={<GazPage />} />
            <Route path="/gibrid" element={<GibridPage />} />
            <Route path="/elektromobil" element={<ElektromobilPage />} />
            <Route path="/kirish" element={<KirishPage />} />
          </Routes>
        </div>
        <Footer />
      </div>
    </BrowserRouter>
  )
}

export default App
