import { motion } from 'framer-motion'
import { useInView } from 'framer-motion'
import { useRef } from 'react'
import { Award, Users, Clock, MapPin } from 'lucide-react'

const features = [
  {
    icon: Award,
    title: 'Award Winning',
    description: 'Recognized globally for exceptional service and luxury accommodations.',
  },
  {
    icon: Users,
    title: 'Expert Staff',
    description: 'Our team of 500+ professionals ensures your every need is met.',
  },
  {
    icon: Clock,
    title: '24/7 Service',
    description: 'Round-the-clock concierge and room service at your disposal.',
  },
  {
    icon: MapPin,
    title: 'Prime Location',
    description: 'Located in the heart of the city with stunning skyline views.',
  },
]

export default function About() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-100px' })

  return (
    <section id="about" className="section-padding bg-white">
      <div className="container-custom">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* Image Grid */}
          <motion.div
            ref={ref}
            initial={{ opacity: 0, x: -50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8 }}
            className="relative"
          >
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-4">
                <div className="hover-zoom rounded-lg overflow-hidden h-64">
                  <img
                    src="https://images.unsplash.com/photo-1582719508461-905c673771fd?auto=format&fit=crop&w=800&q=80"
                    alt="Hotel Lobby"
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="hover-zoom rounded-lg overflow-hidden h-48">
                  <img
                    src="https://images.unsplash.com/photo-1590490360182-c33d57733427?auto=format&fit=crop&w=800&q=80"
                    alt="Hotel Interior"
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>
              <div className="space-y-4 pt-8">
                <div className="hover-zoom rounded-lg overflow-hidden h-48">
                  <img
                    src="https://images.unsplash.com/photo-1571896349842-33c89424de2d?auto=format&fit=crop&w=800&q=80"
                    alt="Luxury Suite"
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="hover-zoom rounded-lg overflow-hidden h-64">
                  <img
                    src="https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?auto=format&fit=crop&w=800&q=80"
                    alt="Hotel Exterior"
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>
            </div>
            
            {/* Experience Badge */}
            <div className="absolute -bottom-6 -right-6 bg-[#c9a962] text-white p-6 rounded-lg shadow-xl">
              <div className="font-serif text-4xl font-bold">25+</div>
              <div className="text-sm">Years of<br />Excellence</div>
            </div>
          </motion.div>

          {/* Content */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <span className="text-[#c9a962] text-sm font-semibold tracking-widest uppercase mb-4 block">
              About Us
            </span>
            <h2 className="font-serif text-4xl md:text-5xl text-[#1a1a1a] font-semibold mb-6 leading-tight">
              A Legacy of
              <span className="text-[#c9a962]"> Luxury </span>
              & Excellence
            </h2>
            <p className="text-gray-600 mb-6 leading-relaxed">
              Since 1999, The Grand Elysium has stood as a beacon of sophistication 
              in the hospitality industry. Our commitment to providing unparalleled 
              luxury experiences has earned us numerous accolades and the loyalty of 
              discerning guests from around the world.
            </p>
            <p className="text-gray-600 mb-8 leading-relaxed">
              From our meticulously designed rooms and suites to our world-class 
              dining venues and rejuvenating spa, every aspect of your stay is 
              crafted to exceed expectations. Our dedicated team of hospitality 
              professionals ensures that your visit is nothing short of extraordinary.
            </p>

            {/* Signature */}
            <div className="flex items-center gap-4 mb-10">
              <img
                src="https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&w=100&q=80"
                alt="Hotel Manager"
                className="w-16 h-16 rounded-full object-cover"
              />
              <div>
                <div className="font-serif text-lg text-[#1a1a1a]">Alexander Sterling</div>
                <div className="text-[#c9a962] text-sm">General Manager</div>
              </div>
            </div>

            {/* Features Grid */}
            <div className="grid grid-cols-2 gap-6">
              {features.map((feature, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  animate={isInView ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 0.5, delay: 0.4 + index * 0.1 }}
                  className="flex items-start gap-3"
                >
                  <div className="p-2 bg-[#c9a962]/10 rounded-lg">
                    <feature.icon size={20} className="text-[#c9a962]" />
                  </div>
                  <div>
                    <div className="font-semibold text-[#1a1a1a] mb-1">{feature.title}</div>
                    <div className="text-sm text-gray-500">{feature.description}</div>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
