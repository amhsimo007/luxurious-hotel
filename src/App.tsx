import { useState, useEffect } from 'react'
import { AnimatePresence } from 'framer-motion'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import About from './components/About'
import Rooms from './components/Rooms'
import Services from './components/Services'
import Dining from './components/Dining'
import Spa from './components/Spa'
import Gallery from './components/Gallery'
import Testimonials from './components/Testimonials'
import Booking from './components/Booking'
import Contact from './components/Contact'
import Footer from './components/Footer'
import BookingModal from './components/BookingModal'

function App() {
  const [showBookingModal, setShowBookingModal] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50)
    }
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const openBooking = () => setShowBookingModal(true)
  const closeBooking = () => setShowBookingModal(false)

  return (
    <div className="min-h-screen bg-[#faf8f5]">
      <Navbar scrolled={scrolled} openBooking={openBooking} />
      <main>
        <Hero openBooking={openBooking} />
        <About />
        <Rooms openBooking={openBooking} />
        <Services />
        <Dining />
        <Spa />
        <Gallery />
        <Testimonials />
        <Booking />
        <Contact />
      </main>
      <Footer />
      
      <AnimatePresence>
        {showBookingModal && (
          <BookingModal isOpen={showBookingModal} onClose={closeBooking} />
        )}
      </AnimatePresence>
    </div>
  )
}

export default App
