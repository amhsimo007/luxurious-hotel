import { motion, useInView } from 'framer-motion'
import { useRef, useState } from 'react'
import { Bed, Users, Maximize, Wifi, Coffee, Wind } from 'lucide-react'

interface RoomsProps {
  openBooking: () => void
}

const rooms = [
  {
    id: 1,
    name: 'Deluxe Room',
    description: 'Elegant comfort with city views and premium amenities.',
    price: 450,
    size: '35 m²',
    guests: 2,
    image: 'https://images.unsplash.com/photo-1631049307264-da0ec9d70304?auto=format&fit=crop&w=800&q=80',
    amenities: ['King Bed', 'City View', 'Free WiFi', 'Mini Bar'],
  },
  {
    id: 2,
    name: 'Executive Suite',
    description: 'Spacious luxury with separate living area and panoramic views.',
    price: 750,
    size: '55 m²',
    guests: 3,
    image: 'https://images.unsplash.com/photo-1590490360182-c33d57733427?auto=format&fit=crop&w=800&q=80',
    amenities: ['King Bed', 'Living Room', 'Ocean View', 'Butler Service'],
  },
  {
    id: 3,
    name: 'Presidential Suite',
    description: 'The epitome of luxury with private terrace and jacuzzi.',
    price: 1500,
    size: '120 m²',
    guests: 4,
    image: 'https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?auto=format&fit=crop&w=800&q=80',
    amenities: ['2 Bedrooms', 'Private Terrace', 'Jacuzzi', 'Personal Chef'],
  },
  {
    id: 4,
    name: 'Royal Penthouse',
    description: 'Exclusive top-floor residence with unmatched luxury.',
    price: 3500,
    size: '250 m²',
    guests: 6,
    image: 'https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?auto=format&fit=crop&w=800&q=80',
    amenities: ['3 Bedrooms', 'Private Pool', 'Sky Lounge', 'Helipad Access'],
  },
]

const amenityIcons: Record<string, React.ReactNode> = {
  'King Bed': <Bed size={16} />,
  'Living Room': <Maximize size={16} />,
  '2 Bedrooms': <Bed size={16} />,
  '3 Bedrooms': <Bed size={16} />,
  'Free WiFi': <Wifi size={16} />,
  'Mini Bar': <Coffee size={16} />,
}

export default function Rooms({ openBooking }: RoomsProps) {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-100px' })
  const [hoveredRoom, setHoveredRoom] = useState<number | null>(null)

  return (
    <section id="rooms" className="section-padding bg-[#faf8f5]">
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
            Accommodations
          </span>
          <h2 className="font-serif text-4xl md:text-5xl text-[#1a1a1a] font-semibold mb-6">
            Luxury Rooms & Suites
          </h2>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Each of our meticulously designed rooms offers a sanctuary of comfort and elegance, 
            featuring premium amenities and breathtaking views.
          </p>
        </motion.div>

        {/* Rooms Grid */}
        <div className="grid md:grid-cols-2 gap-8">
          {rooms.map((room, index) => (
            <motion.div
              key={room.id}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="room-card bg-white rounded-lg overflow-hidden shadow-lg"
              onMouseEnter={() => setHoveredRoom(room.id)}
              onMouseLeave={() => setHoveredRoom(null)}
            >
              {/* Image */}
              <div className="relative h-72 overflow-hidden">
                <img
                  src={room.image}
                  alt={room.name}
                  className={`w-full h-full object-cover transition-transform duration-700 ${
                    hoveredRoom === room.id ? 'scale-110' : 'scale-100'
                  }`}
                />
                <div className="absolute top-4 left-4 bg-[#c9a962] text-white px-4 py-1 text-sm font-medium">
                  From ${room.price}/night
                </div>
              </div>

              {/* Content */}
              <div className="p-6">
                <div className="flex items-center gap-4 text-sm text-gray-500 mb-3">
                  <span className="flex items-center gap-1">
                    <Maximize size={16} />
                    {room.size}
                  </span>
                  <span className="flex items-center gap-1">
                    <Users size={16} />
                    Up to {room.guests} guests
                  </span>
                </div>

                <h3 className="font-serif text-2xl text-[#1a1a1a] font-semibold mb-2">
                  {room.name}
                </h3>
                <p className="text-gray-600 mb-4">{room.description}</p>

                {/* Amenities */}
                <div className="flex flex-wrap gap-2 mb-6">
                  {room.amenities.slice(0, 4).map((amenity) => (
                    <span
                      key={amenity}
                      className="flex items-center gap-1 text-xs text-gray-500 bg-gray-100 px-2 py-1 rounded"
                    >
                      {amenityIcons[amenity] || <Wind size={14} />}
                      {amenity}
                    </span>
                  ))}
                </div>

                {/* Actions */}
                <div className="flex gap-3">
                  <button
                    onClick={openBooking}
                    className="flex-1 bg-[#c9a962] hover:bg-[#a08040] text-white py-3 font-medium transition-all duration-300"
                  >
                    Book Now
                  </button>
                  <a
                    href="#contact"
                    className="px-6 py-3 border border-gray-300 hover:border-[#c9a962] text-gray-700 hover:text-[#c9a962] font-medium transition-all duration-300"
                  >
                    Details
                  </a>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* View All Button */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ duration: 0.6, delay: 0.6 }}
          className="text-center mt-12"
        >
          <a
            href="#contact"
            className="inline-flex items-center gap-2 text-[#c9a962] hover:text-[#a08040] font-medium transition-colors"
          >
            View All Rooms
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
            </svg>
          </a>
        </motion.div>
      </div>
    </section>
  )
}
