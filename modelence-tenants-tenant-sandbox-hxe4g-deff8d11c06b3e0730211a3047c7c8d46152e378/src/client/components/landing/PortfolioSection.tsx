import { useState, useRef } from 'react';
import { motion, AnimatePresence, useInView } from 'framer-motion';
import { ExternalLink, TrendingUp, Users, DollarSign, ArrowRight } from 'lucide-react';

const categories = ['All', 'E-commerce', 'SaaS', 'Healthcare', 'Finance', 'Real Estate'];

const projects = [
  {
    id: 1,
    title: 'TechFlow SaaS',
    category: 'SaaS',
    description: 'Complete digital transformation resulting in 340% increase in qualified leads.',
    stats: { leads: '+340%', revenue: '+$2.1M', roi: '520%' },
    services: ['SEO', 'PPC', 'Content'],
  },
  {
    id: 2,
    title: 'LuxeStyle Fashion',
    category: 'E-commerce',
    description: 'Omnichannel strategy that drove 280% increase in online sales.',
    stats: { leads: '+280%', revenue: '+$4.2M', roi: '430%' },
    services: ['Social Media', 'Email', 'PPC'],
  },
  {
    id: 3,
    title: 'HealthFirst Clinic',
    category: 'Healthcare',
    description: 'Local SEO campaign achieving #1 rankings in all target markets.',
    stats: { leads: '+450%', revenue: '+$1.8M', roi: '380%' },
    services: ['Local SEO', 'Content', 'PPC'],
  },
  {
    id: 4,
    title: 'WealthWise Finance',
    category: 'Finance',
    description: 'B2B lead generation strategy that reduced CAC by 60%.',
    stats: { leads: '+210%', revenue: '+$3.5M', roi: '620%' },
    services: ['LinkedIn Ads', 'Content', 'Email'],
  },
  {
    id: 5,
    title: 'HomeNest Realty',
    category: 'Real Estate',
    description: 'Hyperlocal targeting strategy generating 200+ qualified leads monthly.',
    stats: { leads: '+320%', revenue: '+$5.1M', roi: '480%' },
    services: ['Google Ads', 'Facebook', 'SEO'],
  },
  {
    id: 6,
    title: 'CloudStack Platform',
    category: 'SaaS',
    description: 'Enterprise marketing automation increasing trial-to-paid by 85%.',
    stats: { leads: '+185%', revenue: '+$2.8M', roi: '540%' },
    services: ['ABM', 'Content', 'Webinars'],
  },
];

function ProjectCard({ project, index }: { project: typeof projects[0]; index: number }) {
  const [isHovered, setIsHovered] = useState(false);
  const cardRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(cardRef, { once: true, margin: '-50px' });

  return (
    <motion.div
      ref={cardRef}
      initial={{ opacity: 0, y: 50 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.8, delay: index * 0.1, ease: [0.22, 1, 0.36, 1] }}
      className="group relative overflow-hidden"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {/* Card */}
      <div className="relative h-[420px] bg-gradient-to-br from-black-900 to-black-950 border border-white/5 hover:border-gold-500/30 transition-all duration-700">
        {/* Gold top border on hover */}
        <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-gold-500 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

        {/* Category number */}
        <div className="absolute top-6 right-6 text-7xl font-display font-bold text-white/3 group-hover:text-gold-500/10 transition-colors duration-700">
          {String(project.id).padStart(2, '0')}
        </div>

        {/* Content */}
        <div className="relative p-8 h-full flex flex-col justify-between">
          {/* Top section */}
          <div>
            {/* Category badge */}
            <div className="flex items-center gap-3 mb-6">
              <div className="w-2 h-2 bg-gold-500 rotate-45" />
              <span className="text-gold-500 text-xs tracking-widest uppercase">
                {project.category}
              </span>
            </div>

            {/* Title and description */}
            <h3 className="text-2xl font-display font-bold text-white mb-4 group-hover:text-gold-500 transition-colors duration-500">
              {project.title}
            </h3>
            <p className="text-white/50 leading-relaxed">{project.description}</p>

            {/* Services tags */}
            <div className="flex flex-wrap gap-2 mt-6">
              {project.services.map((service) => (
                <span
                  key={service}
                  className="px-3 py-1 text-xs border border-white/10 text-white/50 hover:border-gold-500/30 hover:text-gold-500/80 transition-all duration-300"
                >
                  {service}
                </span>
              ))}
            </div>
          </div>

          {/* Stats - visible on hover */}
          <AnimatePresence>
            {isHovered && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 20 }}
                transition={{ duration: 0.3 }}
                className="grid grid-cols-3 gap-4"
              >
                <div className="text-center p-4 border border-gold-500/20 bg-gold-500/5">
                  <TrendingUp className="w-5 h-5 text-gold-500 mx-auto mb-2" />
                  <div className="text-gold-500 font-display font-bold text-lg">{project.stats.leads}</div>
                  <div className="text-white/40 text-xs tracking-wider uppercase">Leads</div>
                </div>
                <div className="text-center p-4 border border-gold-500/20 bg-gold-500/5">
                  <DollarSign className="w-5 h-5 text-gold-500 mx-auto mb-2" />
                  <div className="text-gold-500 font-display font-bold text-lg">{project.stats.revenue}</div>
                  <div className="text-white/40 text-xs tracking-wider uppercase">Revenue</div>
                </div>
                <div className="text-center p-4 border border-gold-500/20 bg-gold-500/5">
                  <Users className="w-5 h-5 text-gold-500 mx-auto mb-2" />
                  <div className="text-gold-500 font-display font-bold text-lg">{project.stats.roi}</div>
                  <div className="text-white/40 text-xs tracking-wider uppercase">ROI</div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          {/* View case study button */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: isHovered ? 1 : 0 }}
            className="absolute top-6 right-6"
          >
            <button className="w-10 h-10 flex items-center justify-center border border-gold-500/50 text-gold-500 hover:bg-gold-500 hover:text-black-950 transition-all duration-300">
              <ExternalLink className="w-5 h-5" />
            </button>
          </motion.div>
        </div>

        {/* Corner accents */}
        <div className="absolute bottom-0 left-0 w-16 h-16 border-b border-l border-gold-500/20 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
        <div className="absolute bottom-0 right-0 w-16 h-16 border-b border-r border-gold-500/20 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
      </div>
    </motion.div>
  );
}

export default function PortfolioSection() {
  const [activeCategory, setActiveCategory] = useState('All');
  const headerRef = useRef<HTMLDivElement>(null);
  const isHeaderInView = useInView(headerRef, { once: true });

  const filteredProjects =
    activeCategory === 'All'
      ? projects
      : projects.filter((p) => p.category === activeCategory);

  return (
    <section id="portfolio" className="relative py-32 overflow-hidden" style={{ background: '#0a0a0a' }}>
      {/* Background */}
      <div className="absolute inset-0 grid-pattern opacity-20" />
      <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-gold-500/5 rounded-full blur-[200px]" />
      <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-gold-500/3 rounded-full blur-[150px]" />

      {/* Decorative line */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-gold-500/30 to-transparent" />

      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-8">
        {/* Header */}
        <motion.div
          ref={headerRef}
          initial={{ opacity: 0, y: 40 }}
          animate={isHeaderInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
          className="max-w-3xl mb-16"
        >
          <div className="flex items-center gap-4 mb-6">
            <div className="w-12 h-px bg-gold-500" />
            <span className="text-gold-500 text-xs tracking-widest uppercase">Our Work</span>
          </div>
          <h2 className="text-4xl sm:text-5xl lg:text-6xl font-display font-bold text-white leading-tight">
            Case Studies That{' '}
            <span className="text-gold-gradient">Speak Results</span>
          </h2>
          <p className="mt-6 text-white/50 text-lg leading-relaxed max-w-2xl">
            Real projects, real results. See how we&apos;ve helped businesses like yours
            achieve exceptional growth through strategic digital marketing.
          </p>
        </motion.div>

        {/* Category filters */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="flex flex-wrap gap-3 mb-12"
        >
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setActiveCategory(category)}
              className={`px-6 py-3 text-xs font-medium tracking-widest uppercase transition-all duration-500 ${
                activeCategory === category
                  ? 'bg-gold-500 text-black-950 border border-gold-500'
                  : 'bg-transparent text-white/60 border border-white/10 hover:border-gold-500/50 hover:text-gold-500'
              }`}
            >
              {category}
            </button>
          ))}
        </motion.div>

        {/* Projects grid */}
        <motion.div layout className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project, index) => (
              <motion.div
                key={project.id}
                layout
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.4 }}
              >
                <ProjectCard project={project} index={index} />
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

        {/* View all CTA */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="mt-20 text-center"
        >
          <div className="inline-block glass-luxury p-10">
            <p className="text-white/50 mb-6 text-lg">
              Discover more success stories from our portfolio.
            </p>
            <motion.a
              href="#contact"
              className="btn-primary text-xs inline-flex items-center gap-3"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
            >
              <span className="relative z-10">View All Case Studies</span>
              <ArrowRight className="relative z-10 w-4 h-4" />
            </motion.a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
