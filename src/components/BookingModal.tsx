import { motion, AnimatePresence } from 'framer-motion'
import { useState } from 'react'
import { X, Calendar, Users, BedDouble, ArrowRight, CheckCircle } from 'lucide-react'

interface BookingModalProps {
  isOpen: boolean
  onClose: () => void
}

export default function BookingModal({ isOpen, onClose }: BookingModalProps) {
  const [formData, setFormData] = useState({
    checkIn: '',
    checkOut: '',
    adults: '2',
    children: '0',
    roomType: 'deluxe',
    name: '',
    email: '',
    phone: '',
    specialRequests: '',
  })
  const [submitted, setSubmitted] = useState(false)

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setSubmitted(true)
    setTimeout(() => {
      setSubmitted(false)
      onClose()
      setFormData({
        checkIn: '',
        checkOut: '',
        adults: '2',
        children: '0',
        roomType: 'deluxe',
        name: '',
        email: '',
        phone: '',
        specialRequests: '',
      })
    }, 3000)
  }

  if (!isOpen) return null

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 z-50 flex items-center justify-center p-4"
      >
        {/* Backdrop */}
        <div
          className="absolute inset-0 bg-black/70 backdrop-blur-sm"
          onClick={onClose}
        />

        {/* Modal */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 20 }}
          transition={{ duration: 0.3 }}
          className="relative bg-white rounded-lg shadow-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto"
          onClick={(e) => e.stopPropagation()}
        >
          {/* Header */}
          <div className="sticky top-0 bg-[#1a1a1a] text-white p-6 flex items-center justify-between z-10">
            <div>
              <h2 className="font-serif text-2xl font-semibold">Book Your Stay</h2>
              <p className="text-gray-400 text-sm mt-1">
                Complete the form below to request your reservation
              </p>
            </div>
            <button
              onClick={onClose}
              className="p-2 hover:bg-white/10 rounded-full transition-colors"
            >
              <X size={24} />
            </button>
          </div>

          {/* Form */}
          <div className="p-6">
            {submitted ? (
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="text-center py-12"
              >
                <CheckCircle size={64} className="text-green-500 mx-auto mb-4" />
                <h3 className="font-serif text-2xl text-[#1a1a1a] font-semibold mb-2">
                  Booking Request Received!
                </h3>
                <p className="text-gray-600 mb-2">
                  Thank you for choosing The Grand Elysium.
                </p>
                <p className="text-gray-500 text-sm">
                  Our reservations team will contact you within 24 hours to confirm your booking.
                </p>
              </motion.div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6">
                {/* Stay Details */}
                <div>
                  <h3 className="font-serif text-lg text-[#1a1a1a] font-semibold mb-4 flex items-center gap-2">
                    <Calendar size={20} className="text-[#c9a962]" />
                    Stay Details
                  </h3>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Check In *
                      </label>
                      <input
                        type="date"
                        required
                        value={formData.checkIn}
                        onChange={(e) =>
                          setFormData({ ...formData, checkIn: e.target.value })
                        }
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:border-[#c9a962] focus:ring-2 focus:ring-[#c9a962]/20 outline-none transition-all"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Check Out *
                      </label>
                      <input
                        type="date"
                        required
                        value={formData.checkOut}
                        onChange={(e) =>
                          setFormData({ ...formData, checkOut: e.target.value })
                        }
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:border-[#c9a962] focus:ring-2 focus:ring-[#c9a962]/20 outline-none transition-all"
                      />
                    </div>
                  </div>
                </div>

                {/* Guests */}
                <div>
                  <h3 className="font-serif text-lg text-[#1a1a1a] font-semibold mb-4 flex items-center gap-2">
                    <Users size={20} className="text-[#c9a962]" />
                    Guests
                  </h3>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Adults
                      </label>
                      <select
                        value={formData.adults}
                        onChange={(e) =>
                          setFormData({ ...formData, adults: e.target.value })
                        }
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:border-[#c9a962] focus:ring-2 focus:ring-[#c9a962]/20 outline-none transition-all"
                      >
                        {[1, 2, 3, 4, 5, 6].map((num) => (
                          <option key={num} value={num}>
                            {num} {num === 1 ? 'Adult' : 'Adults'}
                          </option>
                        ))}
                      </select>
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Children
                      </label>
                      <select
                        value={formData.children}
                        onChange={(e) =>
                          setFormData({ ...formData, children: e.target.value })
                        }
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:border-[#c9a962] focus:ring-2 focus:ring-[#c9a962]/20 outline-none transition-all"
                      >
                        {[0, 1, 2, 3, 4].map((num) => (
                          <option key={num} value={num}>
                            {num} {num === 1 ? 'Child' : 'Children'}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>
                </div>

                {/* Room Type */}
                <div>
                  <h3 className="font-serif text-lg text-[#1a1a1a] font-semibold mb-4 flex items-center gap-2">
                    <BedDouble size={20} className="text-[#c9a962]" />
                    Room Selection
                  </h3>
                  <select
                    value={formData.roomType}
                    onChange={(e) =>
                      setFormData({ ...formData, roomType: e.target.value })
                    }
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:border-[#c9a962] focus:ring-2 focus:ring-[#c9a962]/20 outline-none transition-all"
                  >
                    <option value="deluxe">Deluxe Room - From $450/night</option>
                    <option value="executive">Executive Suite - From $750/night</option>
                    <option value="presidential">Presidential Suite - From $1,500/night</option>
                    <option value="royal">Royal Penthouse - From $3,500/night</option>
                  </select>
                </div>

                {/* Personal Information */}
                <div>
                  <h3 className="font-serif text-lg text-[#1a1a1a] font-semibold mb-4">
                    Personal Information
                  </h3>
                  <div className="space-y-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Full Name *
                      </label>
                      <input
                        type="text"
                        required
                        value={formData.name}
                        onChange={(e) =>
                          setFormData({ ...formData, name: e.target.value })
                        }
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:border-[#c9a962] focus:ring-2 focus:ring-[#c9a962]/20 outline-none transition-all"
                        placeholder="John Doe"
                      />
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          Email Address *
                        </label>
                        <input
                          type="email"
                          required
                          value={formData.email}
                          onChange={(e) =>
                            setFormData({ ...formData, email: e.target.value })
                          }
                          className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:border-[#c9a962] focus:ring-2 focus:ring-[#c9a962]/20 outline-none transition-all"
                          placeholder="john@example.com"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          Phone Number *
                        </label>
                        <input
                          type="tel"
                          required
                          value={formData.phone}
                          onChange={(e) =>
                            setFormData({ ...formData, phone: e.target.value })
                          }
                          className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:border-[#c9a962] focus:ring-2 focus:ring-[#c9a962]/20 outline-none transition-all"
                          placeholder="+1 (234) 567-890"
                        />
                      </div>
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Special Requests
                      </label>
                      <textarea
                        rows={3}
                        value={formData.specialRequests}
                        onChange={(e) =>
                          setFormData({ ...formData, specialRequests: e.target.value })
                        }
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:border-[#c9a962] focus:ring-2 focus:ring-[#c9a962]/20 outline-none transition-all resize-none"
                        placeholder="Any special requests or preferences?"
                      />
                    </div>
                  </div>
                </div>

                {/* Submit Button */}
                <button
                  type="submit"
                  className="w-full bg-[#c9a962] hover:bg-[#a08040] text-white py-4 font-medium flex items-center justify-center gap-2 transition-all duration-300"
                >
                  Request Booking
                  <ArrowRight size={20} />
                </button>

                <p className="text-gray-500 text-xs text-center">
                  By submitting this form, you agree to our terms and privacy policy. 
                  This is a booking request and does not guarantee availability until confirmed by our team.
                </p>
              </form>
            )}
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  )
}
