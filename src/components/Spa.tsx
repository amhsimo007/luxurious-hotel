import { motion, useInView } from 'framer-motion'
import { useRef } from 'react'
import { Sparkles, Heart, Leaf, Droplets, Sun, Moon } from 'lucide-react'

const treatments = [
  {
    icon: Droplets,
    name: 'Hydrotherapy',
    description: 'Revitalize with our signature water-based treatments including Vichy showers and mineral baths.',
    duration: '60-90 min',
    price: '$180',
  },
  {
    icon: Leaf,
    name: 'Aromatherapy Massage',
    description: 'Essential oil massage therapy customized to your needs for ultimate relaxation.',
    duration: '60-120 min',
    price: '$220',
  },
  {
    icon: Heart,
    name: 'Couples Retreat',
    description: 'Intimate spa experience for two in our private couples suite with champagne.',
    duration: '120 min',
    price: '$450',
  },
  {
    icon: Sparkles,
    name: 'Diamond Facial',
    description: 'Luxurious anti-aging facial using diamond-infused products for radiant skin.',
    duration: '90 min',
    price: '$350',
  },
  {
    icon: Sun,
    name: 'Detox Body Wrap',
    description: 'Purifying treatment combining seaweed, mud, and essential oils.',
    duration: '75 min',
    price: '$200',
  },
  {
    icon: Moon,
    name: 'Sleep Therapy',
    description: 'Relaxing treatment designed to improve sleep quality and reduce stress.',
    duration: '90 min',
    price: '$280',
  },
]

const facilities = [
  {
    name: 'Infinity Pool',
    description: 'Heated outdoor pool with panoramic city views',
  },
  {
    name: 'Steam Room',
    description: 'Traditional steam room with aromatherapy',
  },
  {
    name: 'Sauna',
    description: 'Finnish and infrared sauna options',
  },
  {
    name: 'Jacuzzi',
    description: 'Private Jacuzzi suites for relaxation',
  },
  {
    name: 'Yoga Studio',
    description: 'Daily yoga and meditation classes',
  },
  {
    name: 'Fitness Center',
    description: 'State-of-the-art equipment with trainers',
  },
]

export default function Spa() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-100px' })

  return (
    <section id="spa" className="section-padding bg-[#faf8f5]">
      <div className="container-custom">
        {/* Header with Image */}
        <div className="grid lg:grid-cols-2 gap-12 items-center mb-20">
          <motion.div
            ref={ref}
            initial={{ opacity: 0, x: -50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8 }}
          >
            <span className="text-[#c9a962] text-sm font-semibold tracking-widest uppercase mb-4 block">
              Wellness & Spa
            </span>
            <h2 className="font-serif text-4xl md:text-5xl text-[#1a1a1a] font-semibold mb-6 leading-tight">
              Serenity
              <span className="text-[#c9a962]"> Spa </span>
              & Wellness
            </h2>
            <p className="text-gray-600 mb-6 leading-relaxed">
              Escape to our award-winning spa sanctuary, where ancient healing traditions 
              meet modern luxury. Our expert therapists and state-of-the-art facilities 
              ensure a transformative wellness experience.
            </p>
            <p className="text-gray-600 mb-8 leading-relaxed">
              Indulge in our comprehensive menu of treatments designed to rejuvenate 
              your body, mind, and spirit. From therapeutic massages to advanced skincare, 
              every treatment is tailored to your individual needs.
            </p>

            <div className="flex flex-wrap gap-4">
              <a
                href="#contact"
                className="bg-[#c9a962] hover:bg-[#a08040] text-white px-8 py-4 font-medium transition-all duration-300"
              >
                Book Treatment
              </a>
              <a
                href="#contact"
                className="border-2 border-[#1a1a1a] hover:border-[#c9a962] text-[#1a1a1a] hover:text-[#c9a962] px-8 py-4 font-medium transition-all duration-300"
              >
                View Spa Menu
              </a>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="relative"
          >
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-4">
                <div className="hover-zoom rounded-lg overflow-hidden h-64">
                  <img
                    src="https://images.unsplash.com/photo-1544161515-4ab6ce6db874?auto=format&fit=crop&w=800&q=80"
                    alt="Spa Treatment"
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="hover-zoom rounded-lg overflow-hidden h-48">
                  <img
                    src="https://images.unsplash.com/photo-1600334129128-685c5582fd35?auto=format&fit=crop&w=800&q=80"
                    alt="Massage"
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>
              <div className="space-y-4 pt-8">
                <div className="hover-zoom rounded-lg overflow-hidden h-48">
                  <img
                    src="https://images.unsplash.com/photo-1519823551278-64ac92734fb1?auto=format&fit=crop&w=800&q=80"
                    alt="Spa Pool"
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="hover-zoom rounded-lg overflow-hidden h-64">
                  <img
                    src="https://images.unsplash.com/photo-1552693673-1bf958298935?auto=format&fit=crop&w=800&q=80"
                    alt="Wellness"
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Facilities */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="mb-16"
        >
          <h3 className="font-serif text-3xl text-[#1a1a1a] font-semibold text-center mb-10">
            Spa Facilities
          </h3>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {facilities.map((facility, index) => (
              <div
                key={index}
                className="bg-white p-6 rounded-lg shadow-sm hover:shadow-md transition-shadow"
              >
                <h4 className="font-serif text-xl text-[#1a1a1a] font-semibold mb-2">
                  {facility.name}
                </h4>
                <p className="text-gray-600 text-sm">{facility.description}</p>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Treatments */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.6 }}
        >
          <h3 className="font-serif text-3xl text-[#1a1a1a] font-semibold text-center mb-10">
            Signature Treatments
          </h3>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {treatments.map((treatment, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.5, delay: 0.6 + index * 0.05 }}
                className="group bg-white p-6 rounded-lg shadow-sm hover:shadow-lg transition-all duration-300"
              >
                <div className="w-12 h-12 bg-[#c9a962]/10 rounded-full flex items-center justify-center mb-4 group-hover:bg-[#c9a962] transition-colors">
                  <treatment.icon
                    size={24}
                    className="text-[#c9a962] group-hover:text-white transition-colors"
                  />
                </div>
                <h4 className="font-serif text-xl text-[#1a1a1a] font-semibold mb-2">
                  {treatment.name}
                </h4>
                <p className="text-gray-600 text-sm mb-4">{treatment.description}</p>
                <div className="flex items-center justify-between pt-4 border-t border-gray-100">
                  <span className="text-sm text-gray-500">{treatment.duration}</span>
                  <span className="font-semibold text-[#c9a962]">{treatment.price}</span>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Membership CTA */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.8 }}
          className="mt-16 bg-[#1a1a1a] rounded-2xl p-8 md:p-12 text-center"
        >
          <h3 className="font-serif text-3xl text-white font-semibold mb-4">
            Serenity Spa Membership
          </h3>
          <p className="text-gray-400 max-w-2xl mx-auto mb-8">
            Join our exclusive membership program for unlimited access to spa facilities, 
            priority booking, and special member rates on all treatments.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <div className="text-center">
              <div className="font-serif text-3xl text-[#c9a962] font-bold">20%</div>
              <div className="text-gray-400 text-sm">Off Treatments</div>
            </div>
            <div className="w-px bg-gray-700" />
            <div className="text-center">
              <div className="font-serif text-3xl text-[#c9a962] font-bold">Free</div>
              <div className="text-gray-400 text-sm">Facility Access</div>
            </div>
            <div className="w-px bg-gray-700" />
            <div className="text-center">
              <div className="font-serif text-3xl text-[#c9a962] font-bold">Priority</div>
              <div className="text-gray-400 text-sm">Booking</div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
