import Navbar  from './components/Navbar'
import Footer from './components/Footer'
import './App.css'
import Home from './pages/Home'
import Location from './pages/Location'
import AboutUs from './pages/AboutUs'
import ContactUs from './pages/ContactUs'
import { Routes, Route } from 'react-router-dom'

function App()
{
  return(
    <div className="app-layout">
      <Navbar/>
      <main className="app-main">
        <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/locations" element={<Location />} />
            <Route path="/about" element={<AboutUs />} />
            <Route path="/contact" element={<ContactUs />} />
        </Routes>
      </main>
      <Footer />
    </div>
  )
}

export default App