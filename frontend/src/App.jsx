import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Header from './components/Header'
import Footer from './components/Footer'
import HomePage from './pages/HomePage'
import ServicesPage from './pages/ServicesPage'
import GalleryPage from './pages/GalleryPage'
import BookingPage from './pages/BookingPage'
import './App.css'
import CabinetPage from './pages/CabinetPage'
import AdminPage from './pages/AdminPage'


function App() {
  return (
    <BrowserRouter>
      <Header />
      <Routes>
        <Route path="/cabinet" element={<CabinetPage />} />
        <Route path="/" element={<HomePage />} />
        <Route path="/services" element={<ServicesPage />} />
        <Route path="/gallery" element={<GalleryPage />} />
        <Route path="/booking" element={<BookingPage />} />
        <Route path="/admin" element={<AdminPage />} />
      </Routes>
      <Footer />
    </BrowserRouter>
  )
}

export default App