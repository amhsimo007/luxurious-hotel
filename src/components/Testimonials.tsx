import { motion, useInView } from 'framer-motion'
import { useRef, useEffect, useState, useCallback } from 'react'
import { Star, Quote } from 'lucide-react'
import useEmblaCarousel from 'embla-carousel-react'
import Autoplay from 'embla-carousel-autoplay'

const testimonials = [
  {
    id: 1,
    name: 'Elizabeth Worthington',
    role: 'Business Executive',
    avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=200&q=80',
    rating: 5,
    text: 'An absolutely impeccable experience. The attention to detail is extraordinary, from the personalized welcome amenities to the turndown service. The Grand Elysium sets the standard for luxury hospitality.',
    date: 'December 2025',
  },
  {
    id: 2,
    name: 'James Harrison',
    role: 'Travel Journalist',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=200&q=80',
    rating: 5,
    text: "I've stayed at luxury hotels across six continents, and The Grand Elysium stands among the very best. The Presidential Suite offers unmatched elegance, and the concierge service anticipated my every need.",
    date: 'November 2025',
  },
  {
    id: 3,
    name: 'Sophie Chen',
    role: 'Fashion Designer',
    avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=crop&w=200&q=80',
    rating: 5,
    text: 'The spa experience here is transcendent. The Diamond Facial left my skin radiant, and the infinity pool at sunset is simply magical. This is my sanctuary whenever Im in the city.',
    date: 'October 2025',
  },
  {
    id: 4,
    name: 'Richard Blackwood',
    role: 'Investment Banker',
    avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=200&q=80',
    rating: 5,
    text: "From the moment the Rolls Royce picked me up at the airport, I knew this would be special. L'Étoile restaurant rivals anything in Paris. A truly five-star experience in every respect.",
    date: 'September 2025',
  },
  {
    id: 5,
    name: 'Maria Santos',
    role: 'Wedding Planner',
    avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=200&q=80',
    rating: 5,
    text: 'We hosted a destination wedding here, and the staff exceeded every expectation. The ballroom was transformed into a fairytale setting. My clients were absolutely thrilled.',
    date: 'August 2025',
  },
]

export default function Testimonials() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-100px' })
  
  const [emblaRef, emblaApi] = useEmblaCarousel(
    { loop: true, align: 'start', skipSnaps: false },
    [Autoplay({ delay: 5000, stopOnInteraction: false })]
  )

  const [selectedIndex, setSelectedIndex] = useState(0)

  const onSelect = useCallback(() => {
    if (!emblaApi) return
    setSelectedIndex(emblaApi.selectedScrollSnap())
  }, [emblaApi])

  useEffect(() => {
    if (!emblaApi) return
    onSelect()
    emblaApi.on('select', onSelect)
    return () => {
      emblaApi.off('select', onSelect)
    }
  }, [emblaApi, onSelect])

  return (
    <section className="section-padding bg-[#1a1a1a]">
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
            Guest Experiences
          </span>
          <h2 className="font-serif text-4xl md:text-5xl text-white font-semibold mb-6">
            What Our Guests Say
          </h2>
          <p className="text-gray-400 max-w-2xl mx-auto">
            Read authentic reviews from our distinguished guests who have experienced 
            the pinnacle of luxury hospitality at The Grand Elysium.
          </p>
        </motion.div>

        {/* Testimonials Carousel */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="relative"
        >
          <div className="overflow-hidden" ref={emblaRef}>
            <div className="flex gap-6">
              {testimonials.map((testimonial) => (
                <div
                  key={testimonial.id}
                  className="flex-[0_0_100%] md:flex-[0_0_50%] lg:flex-[0_0_33.333%] min-w-0"
                >
                  <div className="bg-white/5 backdrop-blur-sm rounded-lg p-8 h-full">
                    <Quote size={32} className="text-[#c9a962]/30 mb-4" />
                    
                    {/* Rating */}
                    <div className="flex gap-1 mb-4">
                      {[...Array(testimonial.rating)].map((_, i) => (
                        <Star
                          key={i}
                          size={16}
                          className="text-[#c9a962] fill-[#c9a962]"
                        />
                      ))}
                    </div>

                    {/* Text */}
                    <p className="text-gray-300 mb-6 leading-relaxed">
                      "{testimonial.text}"
                    </p>

                    {/* Author */}
                    <div className="flex items-center gap-4">
                      <img
                        src={testimonial.avatar}
                        alt={testimonial.name}
                        className="w-12 h-12 rounded-full object-cover"
                      />
                      <div>
                        <div className="text-white font-semibold">
                          {testimonial.name}
                        </div>
                        <div className="text-[#c9a962] text-sm">
                          {testimonial.role}
                        </div>
                      </div>
                    </div>

                    {/* Date */}
                    <div className="mt-4 text-gray-500 text-xs">
                      {testimonial.date}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Dots Navigation */}
          <div className="flex justify-center gap-2 mt-8">
            {testimonials.map((_, index) => (
              <button
                key={index}
                onClick={() => emblaApi?.scrollTo(index)}
                className={`w-2 h-2 rounded-full transition-all ${
                  selectedIndex === index
                    ? 'bg-[#c9a962] w-6'
                    : 'bg-white/30 hover:bg-white/50'
                }`}
              />
            ))}
          </div>
        </motion.div>

        {/* Trust Badges */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="mt-16 flex flex-wrap justify-center items-center gap-8 md:gap-16"
        >
          <div className="text-center">
            <div className="font-serif text-4xl text-[#c9a962] font-bold">4.9</div>
            <div className="flex gap-1 justify-center my-1">
              {[...Array(5)].map((_, i) => (
                <Star key={i} size={12} className="text-[#c9a962] fill-[#c9a962]" />
              ))}
            </div>
            <div className="text-gray-500 text-sm">Google Reviews</div>
          </div>
          <div className="w-px h-12 bg-gray-700 hidden md:block" />
          <div className="text-center">
            <div className="font-serif text-4xl text-[#c9a962] font-bold">#1</div>
            <div className="text-gray-500 text-sm mt-1">Luxury Hotel</div>
            <div className="text-gray-500 text-xs">in City</div>
          </div>
          <div className="w-px h-12 bg-gray-700 hidden md:block" />
          <div className="text-center">
            <div className="font-serif text-4xl text-[#c9a962] font-bold">15k+</div>
            <div className="text-gray-500 text-sm mt-1">Happy Guests</div>
            <div className="text-gray-500 text-xs">This Year</div>
          </div>
          <div className="w-px h-12 bg-gray-700 hidden md:block" />
          <div className="text-center">
            <div className="font-serif text-4xl text-[#c9a962] font-bold">98%</div>
            <div className="text-gray-500 text-sm mt-1">Would Return</div>
            <div className="text-gray-500 text-xs">Guest Satisfaction</div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
