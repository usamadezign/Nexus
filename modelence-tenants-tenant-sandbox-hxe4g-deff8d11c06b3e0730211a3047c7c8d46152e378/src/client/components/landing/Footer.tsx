import { motion } from 'framer-motion';
import { Facebook, Twitter, Linkedin, Instagram, Youtube, ArrowUp, Mail } from 'lucide-react';

const footerLinks = {
  services: {
    title: 'Services',
    links: [
      { name: 'SEO Optimization', href: '#services' },
      { name: 'Performance Marketing', href: '#services' },
      { name: 'Social Media', href: '#services' },
      { name: 'Email Automation', href: '#services' },
      { name: 'Content Strategy', href: '#services' },
      { name: 'Web Development', href: '#services' },
    ],
  },
  company: {
    title: 'Company',
    links: [
      { name: 'About Us', href: '#about' },
      { name: 'Our Team', href: '#team' },
      { name: 'Case Studies', href: '#portfolio' },
      { name: 'Blog', href: '#blog' },
      { name: 'Careers', href: '#' },
      { name: 'Contact', href: '#contact' },
    ],
  },
  resources: {
    title: 'Resources',
    links: [
      { name: 'Marketing Guides', href: '#' },
      { name: 'Free SEO Audit', href: '#contact' },
      { name: 'ROI Calculator', href: '#' },
      { name: 'Industry Reports', href: '#' },
    ],
  },
  legal: {
    title: 'Legal',
    links: [
      { name: 'Privacy Policy', href: '#' },
      { name: 'Terms of Service', href: '#' },
      { name: 'Cookie Policy', href: '#' },
    ],
  },
};

const socialLinks = [
  { icon: Facebook, href: '#', label: 'Facebook' },
  { icon: Twitter, href: '#', label: 'Twitter' },
  { icon: Linkedin, href: '#', label: 'LinkedIn' },
  { icon: Instagram, href: '#', label: 'Instagram' },
  { icon: Youtube, href: '#', label: 'YouTube' },
];

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="relative" style={{ background: '#050505' }}>
      {/* Top border */}
      <div className="line-gold" />

      {/* Newsletter section */}
      <div className="border-b border-white/5">
        <div className="max-w-7xl mx-auto px-6 lg:px-8 py-20">
          <div className="flex flex-col lg:flex-row items-center justify-between gap-10">
            <div className="text-center lg:text-left">
              <h3 className="text-3xl font-display font-bold text-white mb-3">
                Stay <span className="text-gold-gradient">Informed</span>
              </h3>
              <p className="text-white/40 max-w-md">
                Receive exclusive marketing insights and strategies delivered to your inbox.
              </p>
            </div>
            <form className="flex flex-col sm:flex-row gap-4 w-full lg:w-auto">
              <div className="relative flex-grow lg:w-80">
                <Mail className="absolute left-5 top-1/2 -translate-y-1/2 w-5 h-5 text-white/30" />
                <input
                  type="email"
                  placeholder="YOUR EMAIL ADDRESS"
                  className="form-input pl-14 text-xs tracking-widest"
                />
              </div>
              <motion.button
                type="submit"
                className="btn-primary text-xs whitespace-nowrap"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
              >
                <span className="relative z-10">Subscribe</span>
              </motion.button>
            </form>
          </div>
        </div>
      </div>

      {/* Main footer content */}
      <div className="max-w-7xl mx-auto px-6 lg:px-8 py-20">
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-12 lg:gap-8">
          {/* Logo and description */}
          <div className="col-span-2 md:col-span-3 lg:col-span-2">
            {/* Logo */}
            <a href="#home" className="inline-flex items-center gap-3 mb-8">
              <div className="relative w-12 h-12">
                <div className="absolute inset-0 border border-gold-500/30 rotate-45" />
                <div className="absolute inset-2 border border-gold-500 rotate-45" />
                <span className="absolute inset-0 flex items-center justify-center text-gold-500 font-display font-bold text-xl">
                  N
                </span>
              </div>
              <div>
                <span className="text-xl font-display tracking-wider text-white">NEXUS</span>
                <span className="text-xl font-display tracking-wider text-gold-500">DIGITAL</span>
              </div>
            </a>

            <p className="text-white/40 mb-8 max-w-sm leading-relaxed">
              Transforming visionary brands through strategic digital marketing
              and data-driven growth solutions.
            </p>

            {/* Social links */}
            <div className="flex gap-3">
              {socialLinks.map((social) => (
                <motion.a
                  key={social.label}
                  href={social.href}
                  aria-label={social.label}
                  className="w-10 h-10 flex items-center justify-center border border-white/10 text-white/40 hover:text-gold-500 hover:border-gold-500/50 transition-all duration-300"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <social.icon className="w-4 h-4" />
                </motion.a>
              ))}
            </div>
          </div>

          {/* Link columns */}
          {Object.values(footerLinks).map((section) => (
            <div key={section.title}>
              <h4 className="text-white font-display font-semibold mb-6 text-sm tracking-wider">
                {section.title}
              </h4>
              <ul className="space-y-4">
                {section.links.map((link) => (
                  <li key={link.name}>
                    <a
                      href={link.href}
                      className="text-white/40 hover:text-gold-500 text-sm transition-colors duration-300"
                    >
                      {link.name}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-white/5">
        <div className="max-w-7xl mx-auto px-6 lg:px-8 py-8">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <p className="text-white/30 text-sm text-center md:text-left">
              © {new Date().getFullYear()} NexusDigital. All rights reserved.
            </p>
            <div className="flex items-center gap-8 text-sm text-white/30">
              <a href="#" className="hover:text-gold-500 transition-colors duration-300">
                Privacy
              </a>
              <a href="#" className="hover:text-gold-500 transition-colors duration-300">
                Terms
              </a>
              <a href="#" className="hover:text-gold-500 transition-colors duration-300">
                Cookies
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll to top button */}
      <motion.button
        onClick={scrollToTop}
        className="fixed bottom-8 right-8 w-12 h-12 flex items-center justify-center border border-gold-500/50 text-gold-500 hover:bg-gold-500 hover:text-black-950 transition-all duration-300 z-50"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
      >
        <ArrowUp className="w-5 h-5" />
      </motion.button>
    </footer>
  );
}
