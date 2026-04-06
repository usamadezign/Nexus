import { useState, useRef } from 'react';
import { motion, AnimatePresence, useInView } from 'framer-motion';
import { ChevronLeft, ChevronRight, Quote, Star } from 'lucide-react';

const testimonials = [
  {
    id: 1,
    name: 'Sarah Johnson',
    role: 'CMO',
    company: 'TechFlow Inc.',
    initials: 'SJ',
    content: 'NexusDigital transformed our entire digital strategy. Within 6 months, we saw a 340% increase in qualified leads and our cost per acquisition dropped by 65%. Their data-driven approach and transparent reporting made all the difference.',
    rating: 5,
    results: { metric: '+340%', label: 'Lead Growth' },
  },
  {
    id: 2,
    name: 'Michael Chen',
    role: 'Founder',
    company: 'LuxeStyle Fashion',
    initials: 'MC',
    content: 'Working with NexusDigital has been a game-changer for our e-commerce business. Their social media strategy alone generated $2M in additional revenue. They truly understand the fashion industry and our target audience.',
    rating: 5,
    results: { metric: '$2M+', label: 'Revenue Added' },
  },
  {
    id: 3,
    name: 'Dr. Emily Roberts',
    role: 'Director of Marketing',
    company: 'HealthFirst Network',
    initials: 'ER',
    content: 'The local SEO campaign NexusDigital implemented put us at the top of search results in all our target markets. Patient inquiries increased by 450% and our reputation online has never been stronger.',
    rating: 5,
    results: { metric: '#1', label: 'Search Rankings' },
  },
  {
    id: 4,
    name: 'David Thompson',
    role: 'VP of Growth',
    company: 'CloudStack Platform',
    initials: 'DT',
    content: 'Their B2B marketing expertise is unmatched. The account-based marketing strategy they developed helped us close enterprise deals worth $5M. NexusDigital is now an essential part of our growth team.',
    rating: 5,
    results: { metric: '$5M', label: 'Enterprise Deals' },
  },
  {
    id: 5,
    name: 'Jennifer Martinez',
    role: 'CEO',
    company: 'HomeNest Realty',
    initials: 'JM',
    content: 'In the competitive real estate market, standing out is everything. NexusDigital\'s hyperlocal targeting strategy generates over 200 qualified leads monthly. Our ROI has been exceptional.',
    rating: 5,
    results: { metric: '200+', label: 'Monthly Leads' },
  },
];

export default function TestimonialsSection() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const headerRef = useRef<HTMLDivElement>(null);
  const isHeaderInView = useInView(headerRef, { once: true });

  const next = () => {
    setCurrentIndex((prev) => (prev + 1) % testimonials.length);
  };

  const prev = () => {
    setCurrentIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  };

  const currentTestimonial = testimonials[currentIndex];

  return (
    <section id="testimonials" className="relative py-32 overflow-hidden" style={{ background: '#0a0a0a' }}>
      {/* Background */}
      <div className="absolute inset-0 grid-pattern opacity-20" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-gold-500/5 rounded-full blur-[200px]" />

      {/* Decorative lines */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-gold-500/30 to-transparent" />

      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-8">
        {/* Header */}
        <motion.div
          ref={headerRef}
          initial={{ opacity: 0, y: 40 }}
          animate={isHeaderInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
          className="text-center max-w-3xl mx-auto mb-20"
        >
          <div className="flex items-center justify-center gap-4 mb-6">
            <div className="w-12 h-px bg-gold-500" />
            <span className="text-gold-500 text-xs tracking-widest uppercase">Testimonials</span>
            <div className="w-12 h-px bg-gold-500" />
          </div>
          <h2 className="text-4xl sm:text-5xl lg:text-6xl font-display font-bold text-white leading-tight">
            What Our <span className="text-gold-gradient">Clients Say</span>
          </h2>
          <p className="mt-6 text-white/50 text-lg">
            Don&apos;t just take our word for it. Here&apos;s what industry leaders
            have to say about working with NexusDigital.
          </p>
        </motion.div>

        {/* Main testimonial display */}
        <div className="max-w-4xl mx-auto">
          <AnimatePresence mode="wait">
            <motion.div
              key={currentTestimonial.id}
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -50 }}
              transition={{ duration: 0.5 }}
              className="relative"
            >
              {/* Quote icon - diamond shape */}
              <div className="absolute -top-8 left-8 z-10">
                <div className="relative w-16 h-16">
                  <div className="absolute inset-0 bg-gold-500 rotate-45" />
                  <div className="absolute inset-0 flex items-center justify-center">
                    <Quote className="w-6 h-6 text-black-950" />
                  </div>
                </div>
              </div>

              {/* Main card */}
              <div className="glass-luxury p-10 pt-14">
                {/* Rating */}
                <div className="flex gap-1 mb-8">
                  {[...Array(currentTestimonial.rating)].map((_, i) => (
                    <Star key={i} className="w-5 h-5 text-gold-500 fill-gold-500" />
                  ))}
                </div>

                {/* Quote */}
                <p className="text-xl text-white/80 leading-relaxed mb-10 font-display italic">
                  &ldquo;{currentTestimonial.content}&rdquo;
                </p>

                {/* Author info and result */}
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-8 pt-8 border-t border-white/10">
                  <div className="flex items-center gap-5">
                    {/* Avatar - diamond style */}
                    <div className="relative">
                      <div className="w-16 h-16 border border-gold-500/50 flex items-center justify-center">
                        <span className="text-lg font-display font-bold text-gold-500">
                          {currentTestimonial.initials}
                        </span>
                      </div>
                      <div className="absolute -bottom-1 -right-1 w-4 h-4 bg-gold-500 rotate-45" />
                    </div>
                    <div>
                      <h4 className="font-display font-bold text-white text-lg">{currentTestimonial.name}</h4>
                      <p className="text-white/50 text-sm">
                        {currentTestimonial.role} at <span className="text-gold-500/80">{currentTestimonial.company}</span>
                      </p>
                    </div>
                  </div>

                  {/* Result metric */}
                  <div className="text-center sm:text-right">
                    <div className="text-4xl font-display font-bold text-gold-gradient">
                      {currentTestimonial.results.metric}
                    </div>
                    <div className="text-white/40 text-xs tracking-widest uppercase mt-1">
                      {currentTestimonial.results.label}
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>

          {/* Navigation */}
          <div className="flex items-center justify-center gap-6 mt-10">
            <motion.button
              onClick={prev}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="w-12 h-12 flex items-center justify-center border border-gold-500/50 text-gold-500 hover:bg-gold-500 hover:text-black-950 transition-all duration-300"
            >
              <ChevronLeft className="w-5 h-5" />
            </motion.button>

            {/* Dots - diamond style */}
            <div className="flex gap-3">
              {testimonials.map((_, index) => (
                <button
                  key={index}
                  onClick={() => setCurrentIndex(index)}
                  className={`w-3 h-3 rotate-45 transition-all duration-500 ${
                    index === currentIndex
                      ? 'bg-gold-500 scale-125'
                      : 'bg-white/20 hover:bg-white/40'
                  }`}
                />
              ))}
            </div>

            <motion.button
              onClick={next}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="w-12 h-12 flex items-center justify-center border border-gold-500/50 text-gold-500 hover:bg-gold-500 hover:text-black-950 transition-all duration-300"
            >
              <ChevronRight className="w-5 h-5" />
            </motion.button>
          </div>
        </div>

        {/* Logos cloud */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="mt-24 text-center"
        >
          <div className="flex items-center justify-center gap-4 mb-8">
            <div className="w-20 h-px bg-gradient-to-r from-transparent to-gold-500/30" />
            <p className="text-gold-500/60 text-xs tracking-widest uppercase">
              Trusted by Industry Leaders
            </p>
            <div className="w-20 h-px bg-gradient-to-l from-transparent to-gold-500/30" />
          </div>
          <div className="flex flex-wrap justify-center items-center gap-10 md:gap-16">
            {['TechFlow', 'LuxeStyle', 'HealthFirst', 'CloudStack', 'HomeNest', 'WealthWise'].map((company, index) => (
              <motion.div
                key={company}
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: index * 0.1 }}
                className="text-2xl font-display font-bold text-white/10 hover:text-gold-500/40 transition-colors duration-500 cursor-default"
              >
                {company}
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
