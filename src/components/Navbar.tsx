import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Menu, X, Phone, Calendar } from 'lucide-react'

interface NavbarProps {
  scrolled: boolean
  openBooking: () => void
}

const navLinks = [
  { name: 'Home', href: '#home' },
  { name: 'About', href: '#about' },
  { name: 'Rooms', href: '#rooms' },
  { name: 'Services', href: '#services' },
  { name: 'Dining', href: '#dining' },
  { name: 'Spa', href: '#spa' },
  { name: 'Gallery', href: '#gallery' },
  { name: 'Contact', href: '#contact' },
]

export default function Navbar({ scrolled, openBooking }: NavbarProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  return (
    <>
      <motion.nav
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.6, ease: 'easeOut' }}
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          scrolled
            ? 'bg-white/95 backdrop-blur-md shadow-lg py-3'
            : 'bg-transparent py-6'
        }`}
      >
        <div className="container-custom px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between">
            {/* Logo */}
            <a href="#home" className="flex items-center gap-2">
              <span
                className={`font-serif text-2xl md:text-3xl font-semibold tracking-wide transition-colors ${
                  scrolled ? 'text-[#1a1a1a]' : 'text-white'
                }`}
              >
                <span className="text-[#c9a962]">The</span> Grand Elysium
              </span>
            </a>

            {/* Desktop Navigation */}
            <div className="hidden lg:flex items-center gap-8">
              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  className={`text-sm font-medium tracking-wide transition-all hover:text-[#c9a962] ${
                    scrolled ? 'text-[#1a1a1a]' : 'text-white/90'
                  }`}
                >
                  {link.name}
                </a>
              ))}
            </div>

            {/* Desktop CTA Buttons */}
            <div className="hidden lg:flex items-center gap-4">
              <a
                href="tel:+1234567890"
                className={`flex items-center gap-2 text-sm font-medium transition-colors hover:text-[#c9a962] ${
                  scrolled ? 'text-[#1a1a1a]' : 'text-white/90'
                }`}
              >
                <Phone size={16} />
                <span>+1 (234) 567-890</span>
              </a>
              <button
                onClick={openBooking}
                className="flex items-center gap-2 bg-[#c9a962] hover:bg-[#a08040] text-white px-5 py-2.5 text-sm font-medium transition-all duration-300 hover:shadow-lg"
              >
                <Calendar size={16} />
                Book Now
              </button>
            </div>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className={`lg:hidden p-2 transition-colors ${
                scrolled ? 'text-[#1a1a1a]' : 'text-white'
              }`}
            >
              {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </motion.nav>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-40 lg:hidden"
          >
            <div
              className="absolute inset-0 bg-black/60 backdrop-blur-sm"
              onClick={() => setMobileMenuOpen(false)}
            />
            <motion.div
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ duration: 0.3 }}
              className="absolute right-0 top-0 h-full w-80 bg-white shadow-2xl"
            >
              <div className="p-6 pt-20">
                <div className="flex flex-col gap-4">
                  {navLinks.map((link) => (
                    <a
                      key={link.name}
                      href={link.href}
                      onClick={() => setMobileMenuOpen(false)}
                      className="text-lg font-medium text-[#1a1a1a] hover:text-[#c9a962] transition-colors py-2 border-b border-gray-100"
                    >
                      {link.name}
                    </a>
                  ))}
                </div>
                <div className="mt-8 flex flex-col gap-4">
                  <a
                    href="tel:+1234567890"
                    className="flex items-center gap-2 text-[#1a1a1a] hover:text-[#c9a962]"
                  >
                    <Phone size={18} />
                    <span>+1 (234) 567-890</span>
                  </a>
                  <button
                    onClick={() => {
                      setMobileMenuOpen(false)
                      openBooking()
                    }}
                    className="flex items-center justify-center gap-2 bg-[#c9a962] hover:bg-[#a08040] text-white px-6 py-3 font-medium transition-all"
                  >
                    <Calendar size={18} />
                    Book Now
                  </button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
