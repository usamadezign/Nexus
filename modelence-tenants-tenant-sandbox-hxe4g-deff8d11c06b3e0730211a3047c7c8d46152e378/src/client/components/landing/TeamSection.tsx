import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { Linkedin, Twitter, Mail, ArrowRight } from 'lucide-react';

const team = [
  {
    name: 'Alexandra Chen',
    role: 'Founder & CEO',
    bio: '15+ years leading digital transformation for Fortune 500 companies.',
    initials: 'AC',
    social: { linkedin: '#', twitter: '#', email: 'alex@nexusdigital.com' },
  },
  {
    name: 'Marcus Thompson',
    role: 'Chief Strategy Officer',
    bio: 'Former Google exec with expertise in global marketing strategies.',
    initials: 'MT',
    social: { linkedin: '#', twitter: '#', email: 'marcus@nexusdigital.com' },
  },
  {
    name: 'Sophia Rodriguez',
    role: 'Head of SEO',
    bio: 'Recovered 10M+ organic visits for clients across industries.',
    initials: 'SR',
    social: { linkedin: '#', twitter: '#', email: 'sophia@nexusdigital.com' },
  },
  {
    name: 'David Kim',
    role: 'Creative Director',
    bio: 'Award-winning creative with campaigns featured in AdAge.',
    initials: 'DK',
    social: { linkedin: '#', twitter: '#', email: 'david@nexusdigital.com' },
  },
  {
    name: 'Emily Watson',
    role: 'Head of Performance',
    bio: 'Managed $100M+ in ad spend with consistent 5x+ ROAS.',
    initials: 'EW',
    social: { linkedin: '#', twitter: '#', email: 'emily@nexusdigital.com' },
  },
  {
    name: 'James Mitchell',
    role: 'Director of Analytics',
    bio: 'Data scientist turned marketer with PhD in predictive modeling.',
    initials: 'JM',
    social: { linkedin: '#', twitter: '#', email: 'james@nexusdigital.com' },
  },
  {
    name: 'Olivia Park',
    role: 'Head of Social Media',
    bio: 'Built communities of 10M+ followers for global brands.',
    initials: 'OP',
    social: { linkedin: '#', twitter: '#', email: 'olivia@nexusdigital.com' },
  },
  {
    name: 'Ryan Foster',
    role: 'Technical Director',
    bio: 'Full-stack expert specializing in marketing automation.',
    initials: 'RF',
    social: { linkedin: '#', twitter: '#', email: 'ryan@nexusdigital.com' },
  },
];

function TeamCard({ member, index }: { member: typeof team[0]; index: number }) {
  const cardRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(cardRef, { once: true, margin: '-50px' });

  return (
    <motion.div
      ref={cardRef}
      initial={{ opacity: 0, y: 50 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.8, delay: index * 0.1, ease: [0.22, 1, 0.36, 1] }}
      className="group relative"
    >
      <div className="relative overflow-hidden bg-gradient-to-br from-black-900 to-black-950 border border-white/5 hover:border-gold-500/30 transition-all duration-700">
        {/* Gold top border on hover */}
        <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-gold-500 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

        {/* Profile image area */}
        <div className="relative h-56 bg-gradient-to-br from-black-800 to-black-900 overflow-hidden flex items-center justify-center">
          {/* Diamond avatar frame */}
          <div className="relative">
            <div className="absolute inset-0 w-28 h-28 border border-gold-500/30 rotate-45 transform -translate-x-1/2 -translate-y-1/2 left-1/2 top-1/2" />
            <div className="w-24 h-24 flex items-center justify-center border border-gold-500/50">
              <span className="text-2xl font-display font-bold text-gold-500">
                {member.initials}
              </span>
            </div>
          </div>

          {/* Hover overlay with social links */}
          <div className="absolute inset-0 bg-black-950/90 backdrop-blur-sm flex items-center justify-center gap-3 opacity-0 group-hover:opacity-100 transition-opacity duration-500">
            <motion.a
              href={member.social.linkedin}
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.95 }}
              className="w-10 h-10 flex items-center justify-center border border-gold-500/50 text-gold-500 hover:bg-gold-500 hover:text-black-950 transition-all duration-300"
            >
              <Linkedin className="w-4 h-4" />
            </motion.a>
            <motion.a
              href={member.social.twitter}
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.95 }}
              className="w-10 h-10 flex items-center justify-center border border-gold-500/50 text-gold-500 hover:bg-gold-500 hover:text-black-950 transition-all duration-300"
            >
              <Twitter className="w-4 h-4" />
            </motion.a>
            <motion.a
              href={`mailto:${member.social.email}`}
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.95 }}
              className="w-10 h-10 flex items-center justify-center border border-gold-500/50 text-gold-500 hover:bg-gold-500 hover:text-black-950 transition-all duration-300"
            >
              <Mail className="w-4 h-4" />
            </motion.a>
          </div>
        </div>

        {/* Info */}
        <div className="p-6">
          <h3 className="text-lg font-display font-bold text-white group-hover:text-gold-500 transition-colors duration-500">
            {member.name}
          </h3>
          <p className="text-gold-500/80 text-xs tracking-widest uppercase mt-1 mb-3">{member.role}</p>
          <p className="text-white/50 text-sm leading-relaxed">{member.bio}</p>
        </div>

        {/* Corner accent */}
        <div className="absolute bottom-0 right-0 w-12 h-12 border-b border-r border-gold-500/20 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
      </div>
    </motion.div>
  );
}

export default function TeamSection() {
  const headerRef = useRef<HTMLDivElement>(null);
  const isHeaderInView = useInView(headerRef, { once: true });

  return (
    <section id="team" className="relative py-32 overflow-hidden" style={{ background: '#050505' }}>
      {/* Background */}
      <div className="absolute inset-0 grid-pattern opacity-20" />
      <div className="absolute top-1/4 right-0 w-[500px] h-[500px] bg-gold-500/5 rounded-full blur-[200px]" />
      <div className="absolute bottom-1/4 left-0 w-[400px] h-[400px] bg-gold-500/3 rounded-full blur-[150px]" />

      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-8">
        {/* Header */}
        <motion.div
          ref={headerRef}
          initial={{ opacity: 0, y: 40 }}
          animate={isHeaderInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
          className="max-w-3xl mb-20"
        >
          <div className="flex items-center gap-4 mb-6">
            <div className="w-12 h-px bg-gold-500" />
            <span className="text-gold-500 text-xs tracking-widest uppercase">Our Team</span>
          </div>
          <h2 className="text-4xl sm:text-5xl lg:text-6xl font-display font-bold text-white leading-tight">
            Meet the <span className="text-gold-gradient">Experts</span> Behind Your Success
          </h2>
          <p className="mt-6 text-white/50 text-lg leading-relaxed max-w-2xl">
            Our diverse team of 200+ specialists brings together expertise from
            the world&apos;s leading brands and agencies.
          </p>
        </motion.div>

        {/* Team grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {team.map((member, index) => (
            <TeamCard key={member.name} member={member} index={index} />
          ))}
        </div>

        {/* Join the team CTA */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="mt-20 text-center"
        >
          <div className="glass-luxury p-10 inline-block max-w-2xl">
            <h3 className="text-2xl font-display font-bold text-white mb-4">
              Join Our Growing <span className="text-gold-gradient">Team</span>
            </h3>
            <p className="text-white/50 mb-8">
              We&apos;re always looking for talented individuals who share our passion
              for digital marketing excellence. View our open positions.
            </p>
            <motion.a
              href="#contact"
              className="btn-primary text-xs inline-flex items-center gap-3"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
            >
              <span className="relative z-10">View Careers</span>
              <ArrowRight className="relative z-10 w-4 h-4" />
            </motion.a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
