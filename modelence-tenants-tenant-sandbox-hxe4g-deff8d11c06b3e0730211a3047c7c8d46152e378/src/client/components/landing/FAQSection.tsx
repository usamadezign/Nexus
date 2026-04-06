import { useState, useRef } from 'react';
import { motion, AnimatePresence, useInView } from 'framer-motion';
import { Plus, Minus, ArrowRight } from 'lucide-react';

const faqs = [
  {
    question: 'How long does it take to see results from digital marketing?',
    answer: 'Results vary by channel. PPC campaigns can show results within days, while SEO typically takes 3-6 months for significant improvements. We provide monthly reports so you can track progress from day one. Our data-driven approach ensures we optimize continuously for the best possible outcomes.',
  },
  {
    question: 'What makes NexusDigital different from other agencies?',
    answer: 'We combine 15+ years of experience with cutting-edge technology and a results-first mindset. Unlike traditional agencies, we operate as an extension of your team, with transparent reporting, dedicated account managers, and a 98% client retention rate. We don\'t just execute campaigns; we build long-term partnerships focused on your growth.',
  },
  {
    question: 'Do you work with businesses in my industry?',
    answer: 'We work across diverse industries including SaaS, e-commerce, healthcare, finance, real estate, and more. Our team includes specialists with deep expertise in various verticals. During our discovery call, we\'ll discuss your specific industry challenges and share relevant case studies demonstrating our success in your sector.',
  },
  {
    question: 'What is the minimum contract length?',
    answer: 'Our standard engagement is 6 months, which allows enough time to implement strategies and measure meaningful results. However, we offer flexible arrangements based on your needs. We\'re confident in our ability to deliver value, which is why most clients stay with us for years, not months.',
  },
  {
    question: 'How do you measure and report on campaign performance?',
    answer: 'We provide comprehensive dashboards with real-time data on all key metrics: traffic, conversions, ROI, and more. You\'ll receive detailed monthly reports with actionable insights, plus access to our client portal 24/7. We focus on metrics that matter to your business, not vanity numbers.',
  },
  {
    question: 'Can you work with our existing marketing team?',
    answer: 'Absolutely! We frequently collaborate with in-house teams, acting as specialists in areas where you need additional expertise. Whether you need us to lead specific channels or support your broader strategy, we adapt to your needs. Our goal is to complement and enhance your existing capabilities.',
  },
  {
    question: 'What happens during the onboarding process?',
    answer: 'Our onboarding includes a deep-dive discovery session to understand your business, goals, and target audience. We conduct comprehensive audits of your current digital presence, competitor analysis, and develop a customized strategy. Typically, we\'re fully ramped up and executing within 2-3 weeks of signing.',
  },
  {
    question: 'Do you offer any guarantees?',
    answer: 'While we can\'t guarantee specific rankings or results (be wary of anyone who does), we guarantee our commitment to your success. We set realistic expectations, provide transparent reporting, and continuously optimize based on data. Our 98% retention rate and numerous case studies speak to our track record.',
  },
];

function FAQItem({ faq, index, isOpen, onToggle }: {
  faq: typeof faqs[0];
  index: number;
  isOpen: boolean;
  onToggle: () => void;
}) {
  const itemRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(itemRef, { once: true, margin: '-50px' });

  return (
    <motion.div
      ref={itemRef}
      initial={{ opacity: 0, y: 20 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      className={`border-b border-white/5 last:border-b-0 ${isOpen ? 'bg-gold-500/5' : ''} transition-colors duration-300`}
    >
      <button
        onClick={onToggle}
        className="w-full flex items-center justify-between py-6 px-6 text-left group"
      >
        <div className="flex items-center gap-4">
          <div className="w-2 h-2 bg-gold-500 rotate-45 opacity-60 group-hover:opacity-100 transition-opacity" />
          <span className={`text-lg font-display font-medium pr-8 ${isOpen ? 'text-gold-500' : 'text-white group-hover:text-gold-500'} transition-colors duration-300`}>
            {faq.question}
          </span>
        </div>
        <motion.div
          animate={{ rotate: isOpen ? 45 : 0 }}
          transition={{ duration: 0.3 }}
          className={`flex-shrink-0 w-10 h-10 flex items-center justify-center border ${isOpen ? 'border-gold-500 bg-gold-500' : 'border-white/20 group-hover:border-gold-500/50'} transition-all duration-300`}
        >
          {isOpen ? (
            <Minus className="w-4 h-4 text-black-950" />
          ) : (
            <Plus className="w-4 h-4 text-white/60 group-hover:text-gold-500" />
          )}
        </motion.div>
      </button>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="overflow-hidden"
          >
            <p className="pb-6 px-6 pl-12 text-white/50 leading-relaxed">
              {faq.answer}
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}

export default function FAQSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);
  const headerRef = useRef<HTMLDivElement>(null);
  const isHeaderInView = useInView(headerRef, { once: true });

  return (
    <section id="faq" className="relative py-32 overflow-hidden" style={{ background: '#050505' }}>
      {/* Background */}
      <div className="absolute inset-0 grid-pattern opacity-20" />
      <div className="absolute top-1/2 left-0 w-[500px] h-[500px] bg-gold-500/5 rounded-full blur-[200px]" />
      <div className="absolute bottom-0 right-0 w-[400px] h-[400px] bg-gold-500/3 rounded-full blur-[150px]" />

      <div className="relative z-10 max-w-4xl mx-auto px-6 lg:px-8">
        {/* Header */}
        <motion.div
          ref={headerRef}
          initial={{ opacity: 0, y: 40 }}
          animate={isHeaderInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
          className="text-center mb-16"
        >
          <div className="flex items-center justify-center gap-4 mb-6">
            <div className="w-12 h-px bg-gold-500" />
            <span className="text-gold-500 text-xs tracking-widest uppercase">FAQ</span>
            <div className="w-12 h-px bg-gold-500" />
          </div>
          <h2 className="text-4xl sm:text-5xl lg:text-6xl font-display font-bold text-white leading-tight">
            Frequently Asked{' '}
            <span className="text-gold-gradient">Questions</span>
          </h2>
          <p className="mt-6 text-white/50 text-lg max-w-2xl mx-auto">
            Got questions? We&apos;ve got answers. If you don&apos;t find what you&apos;re
            looking for, feel free to reach out to our team.
          </p>
        </motion.div>

        {/* FAQ list */}
        <div className="glass-luxury overflow-hidden">
          {faqs.map((faq, index) => (
            <FAQItem
              key={index}
              faq={faq}
              index={index}
              isOpen={openIndex === index}
              onToggle={() => setOpenIndex(openIndex === index ? null : index)}
            />
          ))}
        </div>

        {/* Still have questions */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="text-center mt-16"
        >
          <p className="text-white/40 mb-6 tracking-wider uppercase text-sm">Still have questions?</p>
          <motion.a
            href="#contact"
            className="btn-primary text-xs inline-flex items-center gap-3"
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
          >
            <span className="relative z-10">Contact Our Team</span>
            <ArrowRight className="relative z-10 w-4 h-4" />
          </motion.a>
        </motion.div>
      </div>
    </section>
  );
}
