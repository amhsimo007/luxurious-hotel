import { motion, useInView } from 'framer-motion'
import { useRef, useState } from 'react'
import { Calendar, Users, BedDouble, ArrowRight } from 'lucide-react'

export default function Booking() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-100px' })
  
  const [formData, setFormData] = useState({
    checkIn: '',
    checkOut: '',
    adults: '2',
    children: '0',
    roomType: 'deluxe',
  })

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    // Handle form submission - would connect to booking system
    alert('Thank you for your booking inquiry! Our team will contact you shortly to confirm your reservation.')
  }

  return (
    <section id="booking" className="section-padding bg-[#c9a962]">
      <div className="container-custom">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <motion.div
            ref={ref}
            initial={{ opacity: 0, x: -50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8 }}
          >
            <span className="text-white/80 text-sm font-semibold tracking-widest uppercase mb-4 block">
              Reserve Your Stay
            </span>
            <h2 className="font-serif text-4xl md:text-5xl text-white font-semibold mb-6 leading-tight">
              Begin Your
              <br />
              Luxury Journey
            </h2>
            <p className="text-white/90 mb-8 leading-relaxed">
              Experience the epitome of luxury and comfort. Book directly with us for 
              exclusive benefits including complimentary upgrades, late checkout, and 
              special welcome amenities.
            </p>

            {/* Benefits */}
            <div className="space-y-4">
              {[
                'Best Rate Guarantee - We match any lower price found elsewhere',
                'Flexible Cancellation - Modify your reservation up to 24 hours before',
                'Exclusive Perks - Complimentary breakfast, spa credits, and more',
              ].map((benefit, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: -20 }}
                  animate={isInView ? { opacity: 1, x: 0 } : {}}
                  transition={{ duration: 0.5, delay: 0.3 + index * 0.1 }}
                  className="flex items-center gap-3"
                >
                  <div className="w-2 h-2 bg-white rounded-full" />
                  <span className="text-white/90">{benefit}</span>
                </motion.div>
              ))}
            </div>

            {/* Contact Info */}
            <div className="mt-8 pt-8 border-t border-white/30">
              <p className="text-white/80 text-sm mb-2">Need assistance?</p>
              <a
                href="tel:+1234567890"
                className="text-white font-semibold text-xl hover:text-white/80 transition-colors"
              >
                +1 (234) 567-890
              </a>
            </div>
          </motion.div>

          {/* Booking Form */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <form
              onSubmit={handleSubmit}
              className="bg-white rounded-lg p-8 shadow-2xl"
            >
              <h3 className="font-serif text-2xl text-[#1a1a1a] font-semibold mb-6">
                Check Availability
              </h3>

              <div className="space-y-4">
                {/* Check-in / Check-out */}
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="flex items-center gap-2 text-sm font-medium text-gray-700 mb-2">
                      <Calendar size={16} className="text-[#c9a962]" />
                      Check In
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
                    <label className="flex items-center gap-2 text-sm font-medium text-gray-700 mb-2">
                      <Calendar size={16} className="text-[#c9a962]" />
                      Check Out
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

                {/* Guests */}
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="flex items-center gap-2 text-sm font-medium text-gray-700 mb-2">
                      <Users size={16} className="text-[#c9a962]" />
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
                    <label className="flex items-center gap-2 text-sm font-medium text-gray-700 mb-2">
                      <Users size={16} className="text-[#c9a962]" />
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

                {/* Room Type */}
                <div>
                  <label className="flex items-center gap-2 text-sm font-medium text-gray-700 mb-2">
                    <BedDouble size={16} className="text-[#c9a962]" />
                    Room Type
                  </label>
                  <select
                    value={formData.roomType}
                    onChange={(e) =>
                      setFormData({ ...formData, roomType: e.target.value })
                    }
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:border-[#c9a962] focus:ring-2 focus:ring-[#c9a962]/20 outline-none transition-all"
                  >
                    <option value="deluxe">Deluxe Room</option>
                    <option value="executive">Executive Suite</option>
                    <option value="presidential">Presidential Suite</option>
                    <option value="royal">Royal Penthouse</option>
                  </select>
                </div>

                {/* Submit Button */}
                <button
                  type="submit"
                  className="w-full bg-[#1a1a1a] hover:bg-[#333] text-white py-4 font-medium flex items-center justify-center gap-2 transition-all duration-300 mt-6"
                >
                  Check Availability
                  <ArrowRight size={20} />
                </button>
              </div>

              <p className="text-gray-500 text-xs text-center mt-4">
                By proceeding, you agree to our terms and privacy policy.
              </p>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
