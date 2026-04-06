import { useRef, useEffect, useState } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { ArrowRight, Award } from 'lucide-react';
import { openWhatsApp } from '@/client/lib/whatsapp';

// Floating gold particles
function GoldParticles() {
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      {[...Array(30)].map((_, i) => (
        <motion.div
          key={i}
          className="absolute w-1 h-1 rounded-full"
          style={{
            left: `${Math.random() * 100}%`,
            top: `${Math.random() * 100}%`,
            background: `rgba(212, 175, 55, ${0.2 + Math.random() * 0.4})`,
          }}
          animate={{
            y: [-20, -100],
            opacity: [0, 1, 0],
          }}
          transition={{
            duration: 3 + Math.random() * 4,
            repeat: Infinity,
            delay: Math.random() * 5,
            ease: 'easeOut',
          }}
        />
      ))}
    </div>
  );
}

// Luxury geometric decorations
function LuxuryDecorations() {
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      {/* Gold gradient orbs */}
      <div className="absolute top-1/4 -left-48 w-96 h-96 bg-gold-500/10 rounded-full blur-[100px]" />
      <div className="absolute bottom-1/4 -right-48 w-96 h-96 bg-gold-500/5 rounded-full blur-[100px]" />

      {/* Rotating diamond frame */}
      <motion.div
        animate={{ rotate: 360 }}
        transition={{ duration: 60, repeat: Infinity, ease: 'linear' }}
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px]"
      >
        <div className="absolute inset-0 border border-gold-500/10 rotate-45" />
      </motion.div>

      {/* Floating elements */}
      <motion.div
        animate={{ y: [-30, 30, -30] }}
        transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute top-32 right-[20%] w-2 h-2 bg-gold-500/60"
        style={{ clipPath: 'polygon(50% 0%, 100% 50%, 50% 100%, 0% 50%)' }}
      />
      <motion.div
        animate={{ y: [20, -20, 20] }}
        transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute bottom-40 left-[15%] w-3 h-3 border border-gold-500/40 rotate-45"
      />
      <motion.div
        animate={{ y: [-20, 20, -20], rotate: [0, 180, 360] }}
        transition={{ duration: 12, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute top-1/2 left-[10%] w-16 h-16 border border-gold-500/20 rounded-full"
      />

      {/* Grid pattern */}
      <div className="absolute inset-0 grid-pattern opacity-30" />
    </div>
  );
}

// Animated text reveal
function AnimatedText({ children, delay = 0 }: { children: string; delay?: number }) {
  return (
    <motion.span
      initial={{ opacity: 0, y: 50 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 1, delay, ease: [0.22, 1, 0.36, 1] }}
      className="inline-block"
    >
      {children}
    </motion.span>
  );
}

// Stats counter with animation
function StatItem({ value, label, suffix = '', delay }: { value: number; label: string; suffix?: string; delay: number }) {
  const [count, setCount] = useState(0);
  const [hasAnimated, setHasAnimated] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !hasAnimated) {
          setHasAnimated(true);
          const duration = 2000;
          const startTime = performance.now();

          const animate = (currentTime: number) => {
            const elapsed = currentTime - startTime;
            const progress = Math.min(elapsed / duration, 1);
            const eased = 1 - Math.pow(1 - progress, 4);
            setCount(Math.floor(eased * value));
            if (progress < 1) requestAnimationFrame(animate);
          };
          requestAnimationFrame(animate);
        }
      },
      { threshold: 0.5 }
    );

    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, [value, hasAnimated]);

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8, delay }}
      className="text-center"
    >
      <div className="text-4xl md:text-5xl font-display font-bold text-gold-gradient">
        {count}{suffix}
      </div>
      <div className="text-white/40 text-sm tracking-widest uppercase mt-2">{label}</div>
    </motion.div>
  );
}

export default function HeroSection() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end start'],
  });

  const y = useTransform(scrollYProgress, [0, 1], ['0%', '30%']);
  const opacity = useTransform(scrollYProgress, [0, 0.5], [1, 0]);

  return (
    <section
      ref={containerRef}
      id="home"
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
      style={{ background: 'linear-gradient(180deg, #050505 0%, #0a0a0a 50%, #050505 100%)' }}
    >
      {/* Background elements */}
      <LuxuryDecorations />
      <GoldParticles />

      {/* Content */}
      <motion.div style={{ y, opacity }} className="relative z-10 w-full">
        <div className="max-w-7xl mx-auto px-6 lg:px-8 py-32 lg:py-40">
          <div className="text-center max-w-5xl mx-auto">
            {/* Badge */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="badge mb-8"
            >
              <Award className="w-4 h-4" />
              <span>Award-Winning Digital Agency</span>
            </motion.div>

            {/* Main heading */}
            <h1 className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-display font-bold leading-[0.9] tracking-tight">
              <div className="overflow-hidden">
                <AnimatedText delay={0.3}>We Craft</AnimatedText>
              </div>
              <div className="overflow-hidden">
                <motion.span
                  initial={{ opacity: 0, y: 80 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 1, delay: 0.5, ease: [0.22, 1, 0.36, 1] }}
                  className="inline-block text-gold-gradient"
                >
                  Digital Excellence
                </motion.span>
              </div>
            </h1>

            {/* Decorative line */}
            <motion.div
              initial={{ scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{ duration: 1.5, delay: 0.8, ease: [0.22, 1, 0.36, 1] }}
              className="w-32 h-px mx-auto my-10 bg-gradient-to-r from-transparent via-gold-500 to-transparent"
            />

            {/* Subheading */}
            <motion.p
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, delay: 0.9 }}
              className="text-lg md:text-xl text-white/50 max-w-2xl mx-auto leading-relaxed font-light"
            >
              Transforming visionary brands through strategic digital marketing,
              bespoke web development, and data-driven growth strategies that deliver
              exceptional results.
            </motion.p>

            {/* CTA Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 1.1 }}
              className="mt-12 flex flex-col sm:flex-row gap-6 justify-center"
            >
              <motion.button
                onClick={() => openWhatsApp("Hi! I'm ready to begin my digital journey. Please provide more information about your services.")}
                className="btn-primary text-xs inline-flex items-center justify-center gap-3"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
              >
                <span className="relative z-10">Begin Your Journey</span>
                <ArrowRight className="relative z-10 w-4 h-4" />
              </motion.button>
              <motion.a
                href="#portfolio"
                className="btn-secondary text-xs inline-flex items-center justify-center gap-3"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
              >
                <span>View Our Work</span>
              </motion.a>
            </motion.div>

            {/* Stats */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 1, delay: 1.3 }}
              className="mt-24 grid grid-cols-3 gap-8 max-w-2xl mx-auto"
            >
              <StatItem value={500} suffix="%" label="Avg. ROI" delay={1.4} />
              <StatItem value={200} suffix="+" label="Clients" delay={1.5} />
              <StatItem value={15} suffix="+" label="Years" delay={1.6} />
            </motion.div>
          </div>
        </div>

        {/* Scroll indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 1.8 }}
          className="absolute bottom-12 left-1/2 -translate-x-1/2"
        >
          <div className="flex flex-col items-center gap-4">
            <span className="text-white/30 text-xs tracking-widest uppercase">Scroll</span>
            <div className="scroll-indicator" />
          </div>
        </motion.div>
      </motion.div>

      {/* Bottom gradient */}
      <div className="absolute bottom-0 left-0 right-0 h-40 bg-gradient-to-t from-[#050505] to-transparent pointer-events-none" />
    </section>
  );
}
