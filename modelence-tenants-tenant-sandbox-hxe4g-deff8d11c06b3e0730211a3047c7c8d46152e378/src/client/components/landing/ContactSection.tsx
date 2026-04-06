import { useState, useRef, FormEvent } from 'react';
import { motion, useInView } from 'framer-motion';
import { Send, MapPin, Phone, Mail, Clock, CheckCircle2 } from 'lucide-react';
import { openWhatsApp } from '@/client/lib/whatsapp';

const contactInfo = [
  {
    icon: MapPin,
    title: 'Visit Us',
    lines: ['123 Innovation Drive, Suite 500', 'San Francisco, CA 94102'],
  },
  {
    icon: Phone,
    title: 'Call Us',
    lines: ['+1 (555) 123-4567', '+1 (555) 987-6543'],
  },
  {
    icon: Mail,
    title: 'Email Us',
    lines: ['hello@nexusdigital.com', 'support@nexusdigital.com'],
  },
  {
    icon: Clock,
    title: 'Working Hours',
    lines: ['Monday - Friday: 9AM - 6PM', 'Weekend: By Appointment'],
  },
];

const services = [
  'SEO & Content',
  'PPC Advertising',
  'Social Media',
  'Email Marketing',
  'Web Development',
  'Brand Strategy',
  'Other',
];

export default function ContactSection() {
  const [formState, setFormState] = useState({
    name: '',
    email: '',
    company: '',
    phone: '',
    service: '',
    budget: '',
    message: '',
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const headerRef = useRef<HTMLDivElement>(null);
  const isHeaderInView = useInView(headerRef, { once: true });

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    const message = `*New Customer Inquiry*
------------------------
*Name:* ${formState.name}
*Email:* ${formState.email}
*Company:* ${formState.company || 'N/A'}
*Phone:* ${formState.phone || 'N/A'}
*Service Needed:* ${formState.service}
*Monthly Budget:* ${formState.budget || 'Not specified'}

*Project Details:*
${formState.message}`;

    openWhatsApp(message);

    setIsSubmitting(false);
    setIsSubmitted(true);
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    setFormState((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  return (
    <section id="contact" className="relative py-32 overflow-hidden" style={{ background: '#050505' }}>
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
            <span className="text-gold-500 text-xs tracking-widest uppercase">Get In Touch</span>
            <div className="w-12 h-px bg-gold-500" />
          </div>
          <h2 className="text-4xl sm:text-5xl lg:text-6xl font-display font-bold text-white leading-tight">
            Let&apos;s Start Your{' '}
            <span className="text-gold-gradient">Growth Journey</span>
          </h2>
          <p className="mt-6 text-white/50 text-lg">
            Ready to transform your digital presence? Fill out the form below and
            our team will get back to you within 24 hours.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-5 gap-12">
          {/* Contact info */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-2 space-y-8"
          >
            {contactInfo.map((item, index) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: index * 0.1 }}
                className="flex items-start gap-5 group"
              >
                {/* Diamond icon container */}
                <div className="relative w-14 h-14 flex-shrink-0">
                  <div className="absolute inset-0 border border-gold-500/30 rotate-45 group-hover:border-gold-500/60 transition-all duration-500" />
                  <div className="absolute inset-0 flex items-center justify-center">
                    <item.icon className="w-6 h-6 text-gold-500" />
                  </div>
                </div>
                <div>
                  <h3 className="font-display font-semibold text-white mb-2 group-hover:text-gold-500 transition-colors duration-300">
                    {item.title}
                  </h3>
                  {item.lines.map((line, i) => (
                    <p key={i} className="text-white/50 text-sm">
                      {line}
                    </p>
                  ))}
                </div>
              </motion.div>
            ))}

            {/* Social proof */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: 0.5 }}
              className="glass-luxury p-8 mt-10"
            >
              <div className="flex items-center gap-4 mb-4">
                <div className="flex -space-x-2">
                  {['A', 'B', 'C', 'D'].map((letter, index) => (
                    <div
                      key={letter}
                      className="w-10 h-10 flex items-center justify-center border border-gold-500/50 text-gold-500 font-display font-bold text-sm"
                      style={{
                        backgroundColor: '#0d0d0d',
                        marginLeft: index > 0 ? '-8px' : 0,
                        zIndex: 4 - index
                      }}
                    >
                      {letter}
                    </div>
                  ))}
                </div>
                <span className="text-white/40 text-xs tracking-widest uppercase">+50 this month</span>
              </div>
              <p className="text-white/60 text-sm">
                <span className="text-gold-500 font-display font-bold">200+</span> businesses have started their
                growth journey with us
              </p>
            </motion.div>
          </motion.div>

          {/* Contact form */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="lg:col-span-3"
          >
            <div className="glass-luxury p-10">
              {isSubmitted ? (
                <motion.div
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="text-center py-16"
                >
                  {/* Success diamond */}
                  <div className="relative w-24 h-24 mx-auto mb-8">
                    <div className="absolute inset-0 bg-gold-500 rotate-45" />
                    <div className="absolute inset-0 flex items-center justify-center">
                      <CheckCircle2 className="w-12 h-12 text-black-950" />
                    </div>
                  </div>
                  <h3 className="text-3xl font-display font-bold text-white mb-4">
                    Thank You!
                  </h3>
                  <p className="text-white/50 max-w-md mx-auto">
                    Your message has been received. Our team will review your
                    inquiry and get back to you within 24 hours.
                  </p>
                </motion.div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="grid md:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-white/60 text-xs tracking-widest uppercase mb-3">
                        Full Name *
                      </label>
                      <input
                        type="text"
                        name="name"
                        value={formState.name}
                        onChange={handleChange}
                        required
                        placeholder="John Smith"
                        className="w-full px-5 py-4 bg-black-900 border border-white/10 text-white placeholder-white/30 focus:border-gold-500/50 focus:outline-none transition-all duration-300"
                      />
                    </div>
                    <div>
                      <label className="block text-white/60 text-xs tracking-widest uppercase mb-3">
                        Email Address *
                      </label>
                      <input
                        type="email"
                        name="email"
                        value={formState.email}
                        onChange={handleChange}
                        required
                        placeholder="john@company.com"
                        className="w-full px-5 py-4 bg-black-900 border border-white/10 text-white placeholder-white/30 focus:border-gold-500/50 focus:outline-none transition-all duration-300"
                      />
                    </div>
                  </div>

                  <div className="grid md:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-white/60 text-xs tracking-widest uppercase mb-3">
                        Company Name
                      </label>
                      <input
                        type="text"
                        name="company"
                        value={formState.company}
                        onChange={handleChange}
                        placeholder="Your Company"
                        className="w-full px-5 py-4 bg-black-900 border border-white/10 text-white placeholder-white/30 focus:border-gold-500/50 focus:outline-none transition-all duration-300"
                      />
                    </div>
                    <div>
                      <label className="block text-white/60 text-xs tracking-widest uppercase mb-3">
                        Phone Number
                      </label>
                      <input
                        type="tel"
                        name="phone"
                        value={formState.phone}
                        onChange={handleChange}
                        placeholder="+1 (555) 000-0000"
                        className="w-full px-5 py-4 bg-black-900 border border-white/10 text-white placeholder-white/30 focus:border-gold-500/50 focus:outline-none transition-all duration-300"
                      />
                    </div>
                  </div>

                  <div className="grid md:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-white/60 text-xs tracking-widest uppercase mb-3">
                        Service Interested In *
                      </label>
                      <select
                        name="service"
                        value={formState.service}
                        onChange={handleChange}
                        required
                        className="w-full px-5 py-4 bg-black-900 border border-white/10 text-white focus:border-gold-500/50 focus:outline-none transition-all duration-300 appearance-none"
                        style={{ backgroundImage: "url(\"data:image/svg+xml,%3csvg xmlns='http://www.w3.org/2000/svg' fill='none' viewBox='0 0 20 20'%3e%3cpath stroke='%23d4af37' stroke-linecap='round' stroke-linejoin='round' stroke-width='1.5' d='M6 8l4 4 4-4'/%3e%3c/svg%3e\")", backgroundPosition: "right 16px center", backgroundRepeat: "no-repeat", backgroundSize: "16px" }}
                      >
                        <option value="">Select a service</option>
                        {services.map((service) => (
                          <option key={service} value={service}>
                            {service}
                          </option>
                        ))}
                      </select>
                    </div>
                    <div>
                      <label className="block text-white/60 text-xs tracking-widest uppercase mb-3">
                        Monthly Budget
                      </label>
                      <select
                        name="budget"
                        value={formState.budget}
                        onChange={handleChange}
                        className="w-full px-5 py-4 bg-black-900 border border-white/10 text-white focus:border-gold-500/50 focus:outline-none transition-all duration-300 appearance-none"
                        style={{ backgroundImage: "url(\"data:image/svg+xml,%3csvg xmlns='http://www.w3.org/2000/svg' fill='none' viewBox='0 0 20 20'%3e%3cpath stroke='%23d4af37' stroke-linecap='round' stroke-linejoin='round' stroke-width='1.5' d='M6 8l4 4 4-4'/%3e%3c/svg%3e\")", backgroundPosition: "right 16px center", backgroundRepeat: "no-repeat", backgroundSize: "16px" }}
                      >
                        <option value="">Select budget range</option>
                        <option value="< $2,500">Less than $2,500</option>
                        <option value="$2,500 - $5,000">$2,500 - $5,000</option>
                        <option value="$5,000 - $10,000">$5,000 - $10,000</option>
                        <option value="$10,000+">$10,000+</option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label className="block text-white/60 text-xs tracking-widest uppercase mb-3">
                      Tell Us About Your Project *
                    </label>
                    <textarea
                      name="message"
                      value={formState.message}
                      onChange={handleChange}
                      required
                      placeholder="Describe your goals, challenges, and what you're hoping to achieve..."
                      className="w-full px-5 py-4 bg-black-900 border border-white/10 text-white placeholder-white/30 focus:border-gold-500/50 focus:outline-none transition-all duration-300 resize-none"
                      rows={5}
                    />
                  </div>

                  <motion.button
                    type="submit"
                    disabled={isSubmitting}
                    className="btn-primary w-full flex items-center justify-center gap-3 text-xs"
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                  >
                    <span className="relative z-10">
                      {isSubmitting ? 'Sending...' : 'Send Message'}
                    </span>
                    {!isSubmitting && <Send className="relative z-10 w-4 h-4" />}
                  </motion.button>

                  <p className="text-white/30 text-xs text-center tracking-wider">
                    By submitting this form, you agree to our Privacy Policy and Terms of Service.
                  </p>
                </form>
              )}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
