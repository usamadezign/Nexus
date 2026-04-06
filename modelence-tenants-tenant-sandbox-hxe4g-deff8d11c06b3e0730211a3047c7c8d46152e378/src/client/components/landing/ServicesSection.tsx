import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import {
  Search,
  Target,
  Share2,
  Mail,
  PenTool,
  Code,
  BarChart3,
  Megaphone,
  ArrowRight,
} from 'lucide-react';

const services = [
  {
    icon: Search,
    title: 'SEO Mastery',
    description: 'Dominate search rankings with advanced SEO strategies that deliver sustainable organic growth and qualified traffic.',
    number: '01',
  },
  {
    icon: Target,
    title: 'Performance Marketing',
    description: 'Data-driven campaigns across Google, Meta, and programmatic platforms that maximize ROI and conversions.',
    number: '02',
  },
  {
    icon: Share2,
    title: 'Social Excellence',
    description: 'Build brand loyalty and engagement across all major platforms with strategic content and community management.',
    number: '03',
  },
  {
    icon: Mail,
    title: 'Email Automation',
    description: 'Nurture leads with personalized email campaigns, automation workflows, and conversion-focused strategies.',
    number: '04',
  },
  {
    icon: PenTool,
    title: 'Content Strategy',
    description: 'Compelling content that educates, engages, and converts. From thought leadership to video production.',
    number: '05',
  },
  {
    icon: Code,
    title: 'Web Development',
    description: 'High-converting websites built for performance. SEO-optimized, mobile-first design with exceptional UX.',
    number: '06',
  },
  {
    icon: BarChart3,
    title: 'Analytics & Intelligence',
    description: 'Data-driven insights with custom dashboards, attribution modeling, and actionable recommendations.',
    number: '07',
  },
  {
    icon: Megaphone,
    title: 'Brand Strategy',
    description: 'Define your brand voice and market position with comprehensive brand development that sets you apart.',
    number: '08',
  },
];

function ServiceCard({ service, index }: { service: typeof services[0]; index: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 50 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.8, delay: index * 0.1, ease: [0.22, 1, 0.36, 1] }}
      className="service-card group"
    >
      {/* Number */}
      <div className="absolute top-6 right-6 text-6xl font-display font-bold text-white/5 group-hover:text-gold-500/10 transition-colors duration-700">
        {service.number}
      </div>

      {/* Icon */}
      <div className="relative w-14 h-14 mb-8">
        <div className="absolute inset-0 border border-gold-500/30 rotate-45 group-hover:border-gold-500/60 transition-all duration-500" />
        <div className="absolute inset-0 flex items-center justify-center">
          <service.icon className="w-6 h-6 text-gold-500" />
        </div>
      </div>

      {/* Content */}
      <h3 className="text-xl font-display font-semibold text-white mb-4 group-hover:text-gold-500 transition-colors duration-500">
        {service.title}
      </h3>
      <p className="text-white/50 leading-relaxed text-sm">
        {service.description}
      </p>

      {/* Learn more link */}
      <div className="mt-8 pt-6 border-t border-white/5">
        <a
          href="#contact"
          className="inline-flex items-center gap-2 text-gold-500/70 text-xs tracking-widest uppercase group-hover:text-gold-500 transition-colors duration-300"
        >
          <span>Explore</span>
          <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform duration-300" />
        </a>
      </div>
    </motion.div>
  );
}

export default function ServicesSection() {
  const headerRef = useRef<HTMLDivElement>(null);
  const isHeaderInView = useInView(headerRef, { once: true });

  return (
    <section id="services" className="relative py-32 overflow-hidden" style={{ background: '#050505' }}>
      {/* Background */}
      <div className="absolute inset-0 grid-pattern opacity-20" />
      <div className="absolute top-0 left-1/4 w-[500px] h-[500px] bg-gold-500/5 rounded-full blur-[150px]" />
      <div className="absolute bottom-0 right-1/4 w-[500px] h-[500px] bg-gold-500/3 rounded-full blur-[150px]" />

      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-8">
        {/* Section header */}
        <motion.div
          ref={headerRef}
          initial={{ opacity: 0, y: 40 }}
          animate={isHeaderInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
          className="max-w-3xl mb-20"
        >
          <div className="flex items-center gap-4 mb-6">
            <div className="w-12 h-px bg-gold-500" />
            <span className="text-gold-500 text-xs tracking-widest uppercase">Our Services</span>
          </div>
          <h2 className="text-4xl sm:text-5xl lg:text-6xl font-display font-bold text-white leading-tight">
            Full-Spectrum Digital{' '}
            <span className="text-gold-gradient">Marketing Solutions</span>
          </h2>
          <p className="mt-6 text-white/50 text-lg leading-relaxed max-w-2xl">
            From strategy to execution, we deliver comprehensive digital marketing services
            tailored to your unique business objectives.
          </p>
        </motion.div>

        {/* Services grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {services.map((service, index) => (
            <ServiceCard key={service.title} service={service} index={index} />
          ))}
        </div>

        {/* Bottom CTA */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="mt-20 text-center"
        >
          <div className="inline-block glass-card p-10">
            <p className="text-white/50 mb-6 text-lg">
              Need a bespoke solution? Let&apos;s craft a strategy tailored to your vision.
            </p>
            <motion.a
              href="#contact"
              className="btn-primary text-xs inline-flex items-center gap-3"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
            >
              <span className="relative z-10">Request Consultation</span>
              <ArrowRight className="relative z-10 w-4 h-4" />
            </motion.a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
