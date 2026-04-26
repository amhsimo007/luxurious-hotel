import { motion, useInView } from 'framer-motion'
import { useRef } from 'react'
import {
  Car,
  Utensils,
  Wifi,
  Dumbbell,
  Sparkles,
  Briefcase,
  Baby,
  PawPrint,
  Plane,
  Shirt,
  Coffee,
  Clock,
  Shield,
} from 'lucide-react'

const services = [
  {
    icon: Car,
    title: 'Airport Transfer',
    description: 'Complimentary luxury vehicle pickup and drop-off service for all suite guests.',
  },
  {
    icon: Utensils,
    title: '24/7 Room Service',
    description: 'Gourmet dining delivered to your room any time of day or night.',
  },
  {
    icon: Wifi,
    title: 'High-Speed WiFi',
    description: 'Complimentary premium WiFi throughout the entire property.',
  },
  {
    icon: Dumbbell,
    title: 'Fitness Center',
    description: 'State-of-the-art gym with personal trainers available 24/7.',
  },
  {
    icon: Sparkles,
    title: 'Concierge Service',
    description: 'Expert assistance for reservations, tours, and special arrangements.',
  },
  {
    icon: Briefcase,
    title: 'Business Center',
    description: 'Fully equipped with meeting rooms, printers, and secretarial services.',
  },
  {
    icon: Baby,
    title: 'Childcare Services',
    description: 'Professional babysitting and kids club with supervised activities.',
  },
  {
    icon: PawPrint,
    title: 'Pet-Friendly',
    description: 'Special amenities and services for your furry companions.',
  },
  {
    icon: Plane,
    title: 'Travel Desk',
    description: 'Flight bookings, visa assistance, and itinerary planning.',
  },
  {
    icon: Shirt,
    title: 'Laundry & Valet',
    description: 'Same-day laundry, dry cleaning, and pressing services.',
  },
  {
    icon: Coffee,
    title: 'Welcome Amenities',
    description: 'Complimentary refreshments, fruits, and artisan chocolates upon arrival.',
  },
  {
    icon: Clock,
    title: 'Express Checkout',
    description: 'Quick and seamless departure with digital invoicing.',
  },
]

export default function Services() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-100px' })

  return (
    <section id="services" className="section-padding bg-white">
      <div className="container-custom">
        {/* Header */}
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <span className="text-[#c9a962] text-sm font-semibold tracking-widest uppercase mb-4 block">
            Amenities
          </span>
          <h2 className="font-serif text-4xl md:text-5xl text-[#1a1a1a] font-semibold mb-6">
            World-Class Services
          </h2>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Every detail of your stay is thoughtfully curated. From the moment you arrive 
            until your departure, experience our comprehensive range of premium services.
          </p>
        </motion.div>

        {/* Services Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {services.map((service, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: index * 0.05 }}
              className="service-card group p-6 bg-[#faf8f5] rounded-lg hover:bg-white hover:shadow-xl transition-all duration-300"
            >
              <div className="service-icon w-14 h-14 bg-[#c9a962]/10 rounded-full flex items-center justify-center mb-4 transition-all duration-300 group-hover:bg-[#c9a962]">
                <service.icon
                  size={24}
                  className="text-[#c9a962] transition-colors duration-300 group-hover:text-white"
                />
              </div>
              <h3 className="font-serif text-xl text-[#1a1a1a] font-semibold mb-2">
                {service.title}
              </h3>
              <p className="text-gray-600 text-sm leading-relaxed">
                {service.description}
              </p>
            </motion.div>
          ))}
        </div>

        {/* Additional Info */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.8 }}
          className="mt-16 bg-[#1a1a1a] rounded-2xl p-8 md:p-12"
        >
          <div className="grid md:grid-cols-3 gap-8 text-center">
            <div>
              <div className="text-[#c9a962] text-4xl mb-3">
                <Clock size={40} className="mx-auto" />
              </div>
              <h4 className="font-serif text-xl text-white font-semibold mb-2">
                24/7 Reception
              </h4>
              <p className="text-gray-400 text-sm">
                Our front desk is always open to assist you with any request.
              </p>
            </div>
            <div>
              <div className="text-[#c9a962] text-4xl mb-3">
                <Sparkles size={40} className="mx-auto" />
              </div>
              <h4 className="font-serif text-xl text-white font-semibold mb-2">
                Personalized Service
              </h4>
              <p className="text-gray-400 text-sm">
                Dedicated staff to cater to your unique preferences and needs.
              </p>
            </div>
            <div>
              <div className="text-[#c9a962] text-4xl mb-3">
                <Shield size={40} className="mx-auto" />
              </div>
              <h4 className="font-serif text-xl text-white font-semibold mb-2">
                Secure Environment
              </h4>
              <p className="text-gray-400 text-sm">
                24-hour security and advanced surveillance systems for your safety.
              </p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
