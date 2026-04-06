import { useRef, useEffect, useState } from 'react';
import { motion, useInView } from 'framer-motion';
import { TrendingUp, Users, Award, Target, Globe, Zap } from 'lucide-react';

const stats = [
  {
    icon: TrendingUp,
    value: 500,
    suffix: '%',
    label: 'Average ROI',
    description: 'Return on investment for our clients',
    number: '01',
  },
  {
    icon: Users,
    value: 200,
    suffix: '+',
    label: 'Happy Clients',
    description: 'Businesses transformed globally',
    number: '02',
  },
  {
    icon: Award,
    value: 45,
    suffix: '+',
    label: 'Awards Won',
    description: 'Industry recognition received',
    number: '03',
  },
  {
    icon: Target,
    value: 98,
    suffix: '%',
    label: 'Client Retention',
    description: 'Clients who stay with us',
    number: '04',
  },
  {
    icon: Globe,
    value: 30,
    suffix: '+',
    label: 'Countries Served',
    description: 'Global reach and expertise',
    number: '05',
  },
  {
    icon: Zap,
    value: 1000,
    suffix: '+',
    label: 'Campaigns Launched',
    description: 'Successful marketing campaigns',
    number: '06',
  },
];

function AnimatedCounter({ value, suffix, duration = 2 }: { value: number; suffix: string; duration?: number }) {
  const [count, setCount] = useState(0);
  const ref = useRef<HTMLSpanElement>(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  useEffect(() => {
    if (!isInView) return;

    let startTime: number;
    let animationFrame: number;

    const animate = (timestamp: number) => {
      if (!startTime) startTime = timestamp;
      const progress = Math.min((timestamp - startTime) / (duration * 1000), 1);

      // Easing function for smooth animation
      const easeOutQuart = 1 - Math.pow(1 - progress, 4);
      setCount(Math.floor(easeOutQuart * value));

      if (progress < 1) {
        animationFrame = requestAnimationFrame(animate);
      }
    };

    animationFrame = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(animationFrame);
  }, [isInView, value, duration]);

  return (
    <span ref={ref} className="text-5xl font-display font-bold text-gold-gradient">
      {count.toLocaleString()}{suffix}
    </span>
  );
}

function StatCard({ stat, index }: { stat: typeof stats[0]; index: number }) {
  const cardRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(cardRef, { once: true, margin: '-50px' });

  return (
    <motion.div
      ref={cardRef}
      initial={{ opacity: 0, y: 50 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.8, delay: index * 0.1, ease: [0.22, 1, 0.36, 1] }}
      className="relative text-center group"
    >
      {/* Card */}
      <div className="relative bg-gradient-to-br from-black-900 to-black-950 border border-white/5 hover:border-gold-500/30 p-10 h-full transition-all duration-700">
        {/* Gold top border on hover */}
        <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-gold-500 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

        {/* Number watermark */}
        <div className="absolute top-4 right-4 text-6xl font-display font-bold text-white/3 group-hover:text-gold-500/10 transition-colors duration-700">
          {stat.number}
        </div>

        {/* Diamond Icon */}
        <div className="relative w-16 h-16 mx-auto mb-8">
          <div className="absolute inset-0 border border-gold-500/30 rotate-45 group-hover:border-gold-500/60 transition-all duration-500" />
          <div className="absolute inset-0 flex items-center justify-center">
            <stat.icon className="w-7 h-7 text-gold-500" />
          </div>
        </div>

        {/* Counter */}
        <div className="mb-4">
          <AnimatedCounter value={stat.value} suffix={stat.suffix} />
        </div>

        {/* Label */}
        <h3 className="text-lg font-display font-semibold text-white mb-2 group-hover:text-gold-500 transition-colors duration-500">
          {stat.label}
        </h3>
        <p className="text-white/40 text-sm">{stat.description}</p>

        {/* Corner accent */}
        <div className="absolute bottom-0 right-0 w-12 h-12 border-b border-r border-gold-500/20 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
      </div>
    </motion.div>
  );
}

export default function StatsSection() {
  const headerRef = useRef<HTMLDivElement>(null);
  const isHeaderInView = useInView(headerRef, { once: true });

  return (
    <section className="relative py-32 overflow-hidden" style={{ background: '#050505' }}>
      {/* Background */}
      <div className="absolute inset-0 grid-pattern opacity-20" />
      <div className="absolute top-0 left-1/4 w-[600px] h-[600px] bg-gold-500/5 rounded-full blur-[200px]" />
      <div className="absolute bottom-0 right-1/4 w-[500px] h-[500px] bg-gold-500/3 rounded-full blur-[150px]" />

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
            <span className="text-gold-500 text-xs tracking-widest uppercase">Our Impact</span>
            <div className="w-12 h-px bg-gold-500" />
          </div>
          <h2 className="text-4xl sm:text-5xl lg:text-6xl font-display font-bold text-white leading-tight">
            Numbers That <span className="text-gold-gradient">Speak Volumes</span>
          </h2>
          <p className="mt-6 text-white/50 text-lg">
            Our track record of success spans industries and geographies.
            These aren&apos;t just metrics; they&apos;re proof of our commitment to results.
          </p>
        </motion.div>

        {/* Stats grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {stats.map((stat, index) => (
            <StatCard key={stat.label} stat={stat} index={index} />
          ))}
        </div>

        {/* Bottom highlight */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="mt-20 text-center"
        >
          <div className="inline-block glass-luxury p-10">
            <div className="flex flex-col md:flex-row items-center justify-center gap-8 md:gap-16">
              <div className="text-center">
                <div className="text-4xl font-display font-bold text-gold-gradient">$150M+</div>
                <div className="text-white/40 text-xs tracking-widest uppercase mt-2">Revenue Generated</div>
              </div>
              <div className="hidden md:block w-px h-16 bg-gold-500/20" />
              <div className="text-center">
                <div className="text-4xl font-display font-bold text-gold-gradient">15+ Years</div>
                <div className="text-white/40 text-xs tracking-widest uppercase mt-2">Industry Experience</div>
              </div>
              <div className="hidden md:block w-px h-16 bg-gold-500/20" />
              <div className="text-center">
                <div className="text-4xl font-display font-bold text-gold-gradient">24/7</div>
                <div className="text-white/40 text-xs tracking-widest uppercase mt-2">Support & Monitoring</div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
