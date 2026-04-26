import { motion, useInView } from 'framer-motion'
import { useRef, useState } from 'react'
import { Clock, ChefHat, Wine, UtensilsCrossed } from 'lucide-react'

const restaurants = [
  {
    id: 1,
    name: "L'Étoile",
    cuisine: 'Fine French Dining',
    description: 'Michelin-starred chef Jean-Pierre Laurent presents an exquisite journey through French gastronomy.',
    hours: '6:00 PM - 11:00 PM',
    image: 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=800&q=80',
    specialty: 'Tasting Menu',
    awards: ['2 Michelin Stars', "Forbes 5-Star"],
  },
  {
    id: 2,
    name: 'Sakura',
    cuisine: 'Japanese Fusion',
    description: 'Authentic Japanese flavors meet contemporary innovation in an elegant setting.',
    hours: '12:00 PM - 2:30 PM, 6:00 PM - 10:30 PM',
    image: 'https://images.unsplash.com/photo-1552566626-52f8b828add9?auto=format&fit=crop&w=800&q=80',
    specialty: 'Omakase Experience',
    awards: ['James Beard Nominee'],
  },
  {
    id: 3,
    name: 'The Terrace',
    cuisine: 'International Buffet',
    description: 'A lavish culinary journey featuring live cooking stations and global flavors.',
    hours: '6:30 AM - 10:30 PM',
    image: 'https://images.unsplash.com/photo-1414235077428-338989a2e8c0?auto=format&fit=crop&w=800&q=80',
    specialty: 'Sunday Champagne Brunch',
    awards: ['Best Buffet Award 2024'],
  },
]

const bars = [
  {
    name: 'Sky Lounge',
    type: 'Rooftop Bar',
    description: 'Cocktails with panoramic city views',
    hours: '4:00 PM - 1:00 AM',
  },
  {
    name: 'The Cellar',
    type: 'Wine Bar',
    description: 'Over 500 curated international wines',
    hours: '5:00 PM - 12:00 AM',
  },
  {
    name: 'Jazz & Co.',
    type: 'Live Music Bar',
    description: 'Live jazz performances nightly',
    hours: '7:00 PM - 2:00 AM',
  },
]

export default function Dining() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-100px' })
  const [activeTab, setActiveTab] = useState<'restaurants' | 'bars'>('restaurants')

  return (
    <section id="dining" className="section-padding bg-[#1a1a1a]">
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
            Culinary Excellence
          </span>
          <h2 className="font-serif text-4xl md:text-5xl text-white font-semibold mb-6">
            World-Class Dining
          </h2>
          <p className="text-gray-400 max-w-2xl mx-auto">
            Embark on a gastronomic journey at our award-winning restaurants and bars, 
            where master chefs create unforgettable culinary experiences.
          </p>
        </motion.div>

        {/* Tabs */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="flex justify-center gap-4 mb-12"
        >
          <button
            onClick={() => setActiveTab('restaurants')}
            className={`px-8 py-3 font-medium transition-all ${
              activeTab === 'restaurants'
                ? 'bg-[#c9a962] text-white'
                : 'bg-white/10 text-white hover:bg-white/20'
            }`}
          >
            <UtensilsCrossed size={18} className="inline mr-2" />
            Restaurants
          </button>
          <button
            onClick={() => setActiveTab('bars')}
            className={`px-8 py-3 font-medium transition-all ${
              activeTab === 'bars'
                ? 'bg-[#c9a962] text-white'
                : 'bg-white/10 text-white hover:bg-white/20'
            }`}
          >
            <Wine size={18} className="inline mr-2" />
            Bars & Lounges
          </button>
        </motion.div>

        {/* Restaurants Content */}
        {activeTab === 'restaurants' && (
          <div className="grid lg:grid-cols-3 gap-8">
            {restaurants.map((restaurant, index) => (
              <motion.div
                key={restaurant.id}
                initial={{ opacity: 0, y: 30 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="group"
              >
                <div className="relative h-80 overflow-hidden rounded-lg mb-6">
                  <img
                    src={restaurant.image}
                    alt={restaurant.name}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
                  <div className="absolute bottom-0 left-0 right-0 p-6">
                    <div className="flex items-center gap-2 mb-2">
                      <ChefHat size={18} className="text-[#c9a962]" />
                      <span className="text-[#c9a962] text-sm">{restaurant.cuisine}</span>
                    </div>
                    <h3 className="font-serif text-2xl text-white font-semibold">
                      {restaurant.name}
                    </h3>
                  </div>
                </div>

                <p className="text-gray-400 mb-4">{restaurant.description}</p>

                <div className="flex items-center gap-2 text-gray-500 text-sm mb-4">
                  <Clock size={16} />
                  {restaurant.hours}
                </div>

                <div className="flex flex-wrap gap-2 mb-4">
                  {restaurant.awards.map((award, i) => (
                    <span
                      key={i}
                      className="text-xs bg-[#c9a962]/20 text-[#c9a962] px-3 py-1 rounded-full"
                    >
                      {award}
                    </span>
                  ))}
                </div>

                <a
                  href="#contact"
                  className="inline-flex items-center text-[#c9a962] hover:text-white font-medium transition-colors"
                >
                  Reserve a Table
                  <svg className="w-4 h-4 ml-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                  </svg>
                </a>
              </motion.div>
            ))}
          </div>
        )}

        {/* Bars Content */}
        {activeTab === 'bars' && (
          <div className="grid md:grid-cols-3 gap-8">
            {bars.map((bar, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="bg-white/5 backdrop-blur-sm rounded-lg p-8 hover:bg-white/10 transition-all"
              >
                <Wine size={32} className="text-[#c9a962] mb-4" />
                <h3 className="font-serif text-2xl text-white font-semibold mb-2">
                  {bar.name}
                </h3>
                <p className="text-[#c9a962] text-sm mb-3">{bar.type}</p>
                <p className="text-gray-400 mb-4">{bar.description}</p>
                <div className="flex items-center gap-2 text-gray-500 text-sm">
                  <Clock size={16} />
                  {bar.hours}
                </div>
              </motion.div>
            ))}
          </div>
        )}

        {/* Private Dining CTA */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.6 }}
          className="mt-16 text-center bg-gradient-to-r from-[#c9a962]/20 to-transparent rounded-2xl p-8 md:p-12"
        >
          <h3 className="font-serif text-3xl text-white font-semibold mb-4">
            Private Dining Experiences
          </h3>
          <p className="text-gray-400 max-w-2xl mx-auto mb-6">
            Celebrate special occasions in our exclusive private dining rooms. 
            Our culinary team will create a bespoke menu tailored to your preferences.
          </p>
          <a
            href="#contact"
            className="inline-flex items-center gap-2 bg-[#c9a962] hover:bg-[#a08040] text-white px-8 py-4 font-medium transition-all duration-300"
          >
            Inquire Now
          </a>
        </motion.div>
      </div>
    </section>
  )
}
