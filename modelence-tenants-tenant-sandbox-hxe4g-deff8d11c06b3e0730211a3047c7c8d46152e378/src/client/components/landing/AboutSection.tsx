import { useRef } from 'react';
import { motion, useInView, useScroll, useTransform } from 'framer-motion';
import { Target, Lightbulb, Rocket, Users, Crown, Diamond, Award } from 'lucide-react';

const milestones = [
  { year: '2010', title: 'Founded', description: 'Started with a vision to transform digital marketing' },
  { year: '2015', title: '100+ Clients', description: 'Reached our first major milestone' },
  { year: '2019', title: 'Global Expansion', description: 'Opened offices in 5 countries' },
  { year: '2024', title: '200+ Team', description: 'Growing stronger every day' },
];

const values = [
  {
    icon: Target,
    title: 'Results-Driven',
    description: 'Every strategy is built around measurable outcomes and real business impact.',
    number: '01',
  },
  {
    icon: Lightbulb,
    title: 'Innovation',
    description: 'We stay ahead of trends, leveraging cutting-edge tools and techniques.',
    number: '02',
  },
  {
    icon: Users,
    title: 'Partnership',
    description: 'We work as an extension of your team, fully invested in your success.',
    number: '03',
  },
  {
    icon: Rocket,
    title: 'Growth Mindset',
    description: 'Continuous improvement and learning are at our core.',
    number: '04',
  },
];

function DiamondDecoration() {
  return (
    <div className="absolute -right-20 top-1/2 -translate-y-1/2 w-64 h-64 opacity-20 hidden xl:block">
      <div className="absolute inset-0 border border-gold-500/30 rotate-45" />
      <div className="absolute inset-8 border border-gold-500/50 rotate-45" />
      <div className="absolute inset-16 border border-gold-500/70 rotate-45" />
      <div className="absolute inset-24 bg-gold-500/10 rotate-45" />
    </div>
  );
}

export default function AboutSection() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const headerRef = useRef<HTMLDivElement>(null);
  const isHeaderInView = useInView(headerRef, { once: true });

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  });

  const imageY = useTransform(scrollYProgress, [0, 1], ['10%', '-10%']);

  return (
    <section ref={sectionRef} id="about" className="relative py-32 overflow-hidden" style={{ background: '#050505' }}>
      {/* Background */}
      <div className="absolute inset-0 grid-pattern opacity-20" />
      <div className="absolute top-1/2 left-0 w-[600px] h-[600px] bg-gold-500/5 rounded-full blur-[200px]" />
      <div className="absolute bottom-0 right-0 w-[500px] h-[500px] bg-gold-500/3 rounded-full blur-[150px]" />

      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-8">
        {/* Main about content */}
        <div className="grid lg:grid-cols-2 gap-20 items-center mb-32">
          {/* Left - Image/Visual */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="relative"
          >
            <motion.div style={{ y: imageY }} className="relative">
              {/* Main visual with luxury frame */}
              <div className="relative aspect-square">
                {/* Outer frame */}
                <div className="absolute inset-0 border border-gold-500/20" />
                <div className="absolute inset-4 border border-gold-500/30" />

                {/* Inner content */}
                <div className="absolute inset-8 bg-gradient-to-br from-black-900 to-black-950 border border-gold-500/40 flex items-center justify-center">
                  <div className="text-center">
                    {/* Crown icon */}
                    <div className="relative w-20 h-20 mx-auto mb-6">
                      <div className="absolute inset-0 border border-gold-500/30 rotate-45" />
                      <div className="absolute inset-0 flex items-center justify-center">
                        <Crown className="w-10 h-10 text-gold-500" />
                      </div>
                    </div>
                    <div className="text-7xl font-display font-bold text-gold-gradient mb-2">15</div>
                    <p className="text-xl font-display text-white/80">Years of Excellence</p>
                    <p className="text-white/40 text-sm mt-1 tracking-widest uppercase">in Digital Marketing</p>
                  </div>

                  {/* Corner decorations */}
                  <div className="absolute top-0 left-0 w-8 h-8 border-t border-l border-gold-500" />
                  <div className="absolute top-0 right-0 w-8 h-8 border-t border-r border-gold-500" />
                  <div className="absolute bottom-0 left-0 w-8 h-8 border-b border-l border-gold-500" />
                  <div className="absolute bottom-0 right-0 w-8 h-8 border-b border-r border-gold-500" />
                </div>
              </div>

              {/* Floating stats card - right */}
              <motion.div
                animate={{ y: [-10, 10, -10] }}
                transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
                className="absolute -right-6 top-1/4 glass-luxury p-6"
              >
                <div className="flex items-center gap-3 mb-2">
                  <Award className="w-5 h-5 text-gold-500" />
                  <span className="text-gold-500 text-xs tracking-widest uppercase">Retention</span>
                </div>
                <div className="text-3xl font-display font-bold text-gold-gradient">98%</div>
                <div className="text-white/50 text-sm mt-1">Client Retention</div>
              </motion.div>

              {/* Floating stats card - left */}
              <motion.div
                animate={{ y: [10, -10, 10] }}
                transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
                className="absolute -left-6 bottom-1/4 glass-luxury p-6"
              >
                <div className="flex items-center gap-3 mb-2">
                  <Diamond className="w-5 h-5 text-gold-500" />
                  <span className="text-gold-500 text-xs tracking-widest uppercase">Revenue</span>
                </div>
                <div className="text-3xl font-display font-bold text-gold-gradient">$50M+</div>
                <div className="text-white/50 text-sm mt-1">Revenue Generated</div>
              </motion.div>
            </motion.div>
          </motion.div>

          {/* Right - Content */}
          <motion.div
            ref={headerRef}
            initial={{ opacity: 0, x: 50 }}
            animate={isHeaderInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="relative"
          >
            <DiamondDecoration />

            <div className="flex items-center gap-4 mb-6">
              <div className="w-12 h-px bg-gold-500" />
              <span className="text-gold-500 text-xs tracking-widest uppercase">About Us</span>
            </div>

            <h2 className="text-4xl sm:text-5xl lg:text-6xl font-display font-bold text-white leading-tight mb-6">
              We&apos;re More Than an{' '}
              <span className="text-gold-gradient">Agency</span>
            </h2>
            <p className="text-lg text-white/60 mb-6 leading-relaxed">
              For over 15 years, NexusDigital has been at the forefront of digital marketing innovation.
              We&apos;ve helped hundreds of businesses transform their online presence and achieve
              unprecedented growth.
            </p>
            <p className="text-white/40 mb-8 leading-relaxed">
              Our team of 200+ experts combines creativity with data-driven strategies to deliver
              results that matter. We don&apos;t just execute campaigns; we become partners in your success.
            </p>

            {/* Luxury checkmarks */}
            <div className="space-y-4 mb-10">
              {[
                'Data-driven strategies with proven ROI',
                'Dedicated team assigned to your account',
                'Transparent reporting and communication',
                'Cutting-edge tools and technologies',
              ].map((item, index) => (
                <motion.div
                  key={item}
                  initial={{ opacity: 0, x: 20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: index * 0.1 }}
                  className="flex items-center gap-4"
                >
                  <div className="w-2 h-2 bg-gold-500 rotate-45" />
                  <span className="text-white/70">{item}</span>
                </motion.div>
              ))}
            </div>

            <motion.a
              href="#contact"
              className="btn-primary text-xs inline-flex items-center gap-3"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
            >
              <span className="relative z-10">Learn Our Story</span>
            </motion.a>
          </motion.div>
        </div>

        {/* Our Values */}
        <div className="mb-32">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <div className="flex items-center justify-center gap-4 mb-6">
              <div className="w-12 h-px bg-gold-500" />
              <span className="text-gold-500 text-xs tracking-widest uppercase">Our Philosophy</span>
              <div className="w-12 h-px bg-gold-500" />
            </div>
            <h3 className="text-3xl sm:text-4xl font-display font-bold text-white">
              Core <span className="text-gold-gradient">Values</span>
            </h3>
            <p className="text-white/40 mt-4 max-w-2xl mx-auto">
              These principles guide everything we do and how we serve our clients.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {values.map((value, index) => (
              <motion.div
                key={value.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="service-card group"
              >
                {/* Number */}
                <div className="absolute top-6 right-6 text-5xl font-display font-bold text-white/5 group-hover:text-gold-500/10 transition-colors duration-700">
                  {value.number}
                </div>

                {/* Diamond icon */}
                <div className="relative w-14 h-14 mb-6">
                  <div className="absolute inset-0 border border-gold-500/30 rotate-45 group-hover:border-gold-500/60 transition-all duration-500" />
                  <div className="absolute inset-0 flex items-center justify-center">
                    <value.icon className="w-6 h-6 text-gold-500" />
                  </div>
                </div>

                <h4 className="text-lg font-display font-semibold text-white mb-3 group-hover:text-gold-500 transition-colors duration-500">
                  {value.title}
                </h4>
                <p className="text-white/50 text-sm leading-relaxed">{value.description}</p>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Timeline */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <div className="flex items-center justify-center gap-4 mb-6">
            <div className="w-12 h-px bg-gold-500" />
            <span className="text-gold-500 text-xs tracking-widest uppercase">Milestones</span>
            <div className="w-12 h-px bg-gold-500" />
          </div>
          <h3 className="text-3xl sm:text-4xl font-display font-bold text-white">
            Our <span className="text-gold-gradient">Journey</span>
          </h3>
          <p className="text-white/40 mt-4">Key milestones in our growth story</p>
        </motion.div>

        <div className="relative">
          {/* Timeline line */}
          <div className="absolute top-1/2 left-0 right-0 h-px bg-gradient-to-r from-transparent via-gold-500/50 to-transparent hidden lg:block" />

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {milestones.map((milestone, index) => (
              <motion.div
                key={milestone.year}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.15 }}
                className="relative text-center"
              >
                {/* Timeline diamond */}
                <div className="hidden lg:block absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2">
                  <div className="w-4 h-4 bg-gold-500 rotate-45" />
                </div>

                <div className="glass-luxury p-8 lg:mt-16">
                  <div className="text-4xl font-display font-bold text-gold-gradient mb-3">{milestone.year}</div>
                  <h4 className="text-lg font-display font-semibold text-white mb-2">{milestone.title}</h4>
                  <p className="text-white/50 text-sm">{milestone.description}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
