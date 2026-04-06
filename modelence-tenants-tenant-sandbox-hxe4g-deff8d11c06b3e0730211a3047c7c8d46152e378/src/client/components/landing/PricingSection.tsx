import { useState, useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { Crown, ArrowRight } from 'lucide-react';
import { openWhatsApp } from '@/client/lib/whatsapp';

const plans = [
  {
    name: 'Starter',
    description: 'Perfect for small businesses just getting started with digital marketing.',
    monthlyPrice: 1499,
    yearlyPrice: 1199,
    features: [
      'SEO Audit & Basic Optimization',
      'Google Ads Management (up to $5k spend)',
      'Social Media Management (2 platforms)',
      'Monthly Performance Reports',
      'Email Support',
      'Basic Analytics Dashboard',
      'Basic Template Website Design',
    ],
    cta: 'Start Growing',
    popular: false,
  },
  {
    name: 'Growth',
    description: 'Ideal for scaling businesses ready to accelerate their digital presence.',
    monthlyPrice: 3499,
    yearlyPrice: 2799,
    features: [
      'Everything in Starter, plus:',
      'Advanced SEO & Content Strategy',
      'Google & Meta Ads (up to $20k spend)',
      'Social Media Management (4 platforms)',
      'Email Marketing Automation',
      'Bi-weekly Strategy Calls',
      'Conversion Rate Optimization',
      'Priority Support',
      'Custom Responsive Website Design',
    ],
    cta: 'Accelerate Growth',
    popular: true,
  },
  {
    name: 'Enterprise',
    description: 'Full-service solution for established brands seeking market dominance.',
    monthlyPrice: 7999,
    yearlyPrice: 6399,
    features: [
      'Everything in Growth, plus:',
      'Dedicated Account Team',
      'Unlimited Ad Spend Management',
      'Omnichannel Campaign Strategy',
      'Custom Analytics & Attribution',
      'Weekly Strategy Sessions',
      'Brand & Creative Services',
      'Executive Quarterly Reviews',
      '24/7 Priority Support',
      'Premium Web & App Development',
    ],
    cta: 'Dominate Market',
    popular: false,
  },
];

function PricingCard({
  plan,
  isYearly,
  index,
}: {
  plan: typeof plans[0];
  isYearly: boolean;
  index: number;
}) {
  const cardRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(cardRef, { once: true, margin: '-50px' });

  const price = isYearly ? plan.yearlyPrice : plan.monthlyPrice;
  const savings = plan.monthlyPrice - plan.yearlyPrice;

  return (
    <motion.div
      ref={cardRef}
      initial={{ opacity: 0, y: 50 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.8, delay: index * 0.15, ease: [0.22, 1, 0.36, 1] }}
      className={`relative group ${plan.popular ? 'lg:-mt-6 lg:mb-6' : ''}`}
    >
      {/* Popular badge */}
      {plan.popular && (
        <div className="absolute -top-5 left-1/2 -translate-x-1/2 z-10">
          <div className="flex items-center gap-2 px-6 py-2 bg-gold-500 text-black-950 text-xs font-medium tracking-widest uppercase shadow-[0_0_20px_rgba(212,175,55,0.4)]">
            <Crown className="w-4 h-4" />
            <span>Most Popular</span>
          </div>
        </div>
      )}

      {/* Card */}
      <div
        className={`h-full p-8 ${
          plan.popular
            ? 'bg-gradient-to-br from-black-900 to-black-950 border-2 border-gold-500/50 shadow-gold'
            : 'bg-gradient-to-br from-black-900 to-black-950 border border-white/5 hover:border-gold-500/30'
        } transition-all duration-700`}
      >
        {/* Gold top border */}
        {plan.popular && (
          <div className="absolute top-0 left-0 right-0 h-px bg-gold-500" />
        )}

        {/* Header */}
        <div className="text-center mb-8 pt-4">
          <h3 className={`text-2xl font-display font-bold mb-3 ${plan.popular ? 'text-gold-500' : 'text-white'}`}>
            {plan.name}
          </h3>
          <p className="text-white/50 text-sm">{plan.description}</p>
        </div>

        {/* Price */}
        <div className="text-center mb-10">
          <div className="flex items-baseline justify-center gap-1">
            <span className="text-xl text-white/40">$</span>
            <span className="text-6xl font-display font-bold text-gold-gradient">{price.toLocaleString()}</span>
            <span className="text-white/40">/mo</span>
          </div>
          {isYearly && (
            <p className="text-gold-500/80 text-sm mt-3">
              Save ${savings}/mo with annual billing
            </p>
          )}
        </div>

        {/* Features */}
        <ul className="space-y-4 mb-10">
          {plan.features.map((feature, i) => (
            <li key={i} className="flex items-start gap-4">
              <div className="w-2 h-2 bg-gold-500 rotate-45 flex-shrink-0 mt-2" />
              <span className="text-white/60 text-sm">{feature}</span>
            </li>
          ))}
        </ul>

        {/* CTA */}
        <motion.button
          onClick={() => {
            openWhatsApp(`Hi! I'm interested in the *${plan.name} Plan* for $${price}/mo (billed ${isYearly ? 'yearly' : 'monthly'}).
Can we discuss this further?`);
          }}
          className={`w-full inline-flex items-center justify-center gap-3 py-4 text-xs tracking-widest uppercase font-medium transition-all duration-500 ${
            plan.popular
              ? 'bg-gold-500 text-black-950 hover:bg-gold-400'
              : 'border border-gold-500/50 text-gold-500 hover:bg-gold-500 hover:text-black-950'
          }`}
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
        >
          <span>{plan.cta}</span>
          <ArrowRight className="w-4 h-4" />
        </motion.button>

        {/* Corner accents */}
        {!plan.popular && (
          <>
            <div className="absolute top-0 left-0 w-8 h-8 border-t border-l border-gold-500/20 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
            <div className="absolute bottom-0 right-0 w-8 h-8 border-b border-r border-gold-500/20 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
          </>
        )}
      </div>
    </motion.div>
  );
}

export default function PricingSection() {
  const [isYearly, setIsYearly] = useState(true);
  const headerRef = useRef<HTMLDivElement>(null);
  const isHeaderInView = useInView(headerRef, { once: true });

  return (
    <section id="pricing" className="relative py-32 overflow-hidden" style={{ background: '#0a0a0a' }}>
      {/* Background */}
      <div className="absolute inset-0 grid-pattern opacity-20" />
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[600px] bg-gold-500/5 rounded-full blur-[200px]" />

      {/* Decorative line */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-gold-500/30 to-transparent" />

      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-8">
        {/* Header */}
        <motion.div
          ref={headerRef}
          initial={{ opacity: 0, y: 40 }}
          animate={isHeaderInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
          className="text-center max-w-3xl mx-auto mb-16"
        >
          <div className="flex items-center justify-center gap-4 mb-6">
            <div className="w-12 h-px bg-gold-500" />
            <span className="text-gold-500 text-xs tracking-widest uppercase">Pricing</span>
            <div className="w-12 h-px bg-gold-500" />
          </div>
          <h2 className="text-4xl sm:text-5xl lg:text-6xl font-display font-bold text-white leading-tight">
            Transparent Pricing,{' '}
            <span className="text-gold-gradient">Exceptional Value</span>
          </h2>
          <p className="mt-6 text-white/50 text-lg">
            Choose a plan that fits your business goals. All plans include our
            core marketing expertise and commitment to your success.
          </p>
        </motion.div>

        {/* Billing toggle */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="flex items-center justify-center gap-6 mb-16"
        >
          <span className={`text-sm font-medium tracking-wider uppercase ${!isYearly ? 'text-gold-500' : 'text-white/40'}`}>
            Monthly
          </span>
          <button
            onClick={() => setIsYearly(!isYearly)}
            className="relative w-20 h-10 border border-gold-500/50 transition-colors"
          >
            <motion.div
              animate={{ x: isYearly ? 42 : 4 }}
              transition={{ type: 'spring', stiffness: 500, damping: 30 }}
              className="absolute top-1 w-8 h-8 bg-gold-500"
            />
          </button>
          <div className="flex items-center gap-3">
            <span className={`text-sm font-medium tracking-wider uppercase ${isYearly ? 'text-gold-500' : 'text-white/40'}`}>
              Yearly
            </span>
            {isYearly && (
              <span className="px-3 py-1 bg-gold-500/10 border border-gold-500/30 text-gold-500 text-xs tracking-widest uppercase">
                Save 20%
              </span>
            )}
          </div>
        </motion.div>

        {/* Pricing cards */}
        <div className="grid lg:grid-cols-3 gap-12 lg:gap-8 items-start">
          {plans.map((plan, index) => (
            <PricingCard
              key={plan.name}
              plan={plan}
              isYearly={isYearly}
              index={index}
            />
          ))}
        </div>

        {/* Custom pricing CTA */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="text-center mt-20"
        >
          <div className="glass-luxury inline-block p-10 max-w-2xl">
            <h3 className="text-2xl font-display font-bold text-white mb-4">
              Need a <span className="text-gold-gradient">Custom Solution</span>?
            </h3>
            <p className="text-white/50 mb-8">
              Every business is unique. Let&apos;s create a tailored marketing strategy
              that fits your specific needs and budget.
            </p>
            <motion.button
              onClick={() => openWhatsApp(`Hi! I need a *Custom Solution* for my business. Can we discuss custom pricing?`)}
              className="btn-primary text-xs inline-flex items-center gap-3"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
            >
              <span className="relative z-10">Contact for Custom Pricing</span>
              <ArrowRight className="relative z-10 w-4 h-4" />
            </motion.button>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
