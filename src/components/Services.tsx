import { motion } from 'framer-motion';
import { FadeIn, SectionHeading } from '@/components/ui';
import { ShoppingBasket, Store, Building2, Sparkles, ArrowUpRight } from 'lucide-react';

const services = [
  {
    icon: ShoppingBasket,
    title: 'Wholesale Distribution',
    desc: 'Bulk packaged drinking water supply for distributors and retailers.',
  },
  {
    icon: Store,
    title: 'Retail Supply',
    desc: 'Convenient drinking water supply for shops and local customers.',
  },
  {
    icon: Building2,
    title: 'Commercial Water Supply',
    desc: 'Water supply solutions for offices and commercial establishments.',
  },
  {
    icon: Sparkles,
    title: 'Customized Supply Requirements',
    desc: 'Flexible supply arrangements based on customer requirements.',
  },
];

export const Services = () => (
  <section id="services" className="relative py-20 sm:py-28 bg-ocean-50 overflow-hidden">
    <div className="absolute -top-24 right-0 h-80 w-80 rounded-full bg-ocean-200/40 blur-3xl pointer-events-none" />
    <div className="absolute bottom-0 left-0 h-72 w-72 rounded-full bg-ocean-300/30 blur-3xl pointer-events-none" />

    <SectionHeading
      eyebrow="Our Services"
      title="What We Deliver"
      subtitle="Dependable water supply arrangements designed around how your business or household needs them."
    />

    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
      {services.map((s, i) => (
        <FadeIn key={s.title} delay={i * 0.1}>
          <motion.div
            whileHover={{ y: -10, scale: 1.02 }}
            transition={{ type: 'spring', stiffness: 300, damping: 22 }}
            className="group relative h-full rounded-3xl bg-white/80 backdrop-blur border border-ocean-100 p-7 shadow-aqua-sm hover:shadow-aqua transition-shadow"
          >
            <span className="inline-flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-ocean-400 to-ocean-600 shadow-aqua-sm transition-transform group-hover:scale-110 group-hover:rotate-3">
              <s.icon className="h-7 w-7 text-white" />
            </span>
            <h3 className="mt-6 font-display text-lg font-bold text-ocean-900">{s.title}</h3>
            <p className="mt-3 text-sm text-slate-500 leading-relaxed">{s.desc}</p>
            <span className="absolute top-6 right-6 text-ocean-200 opacity-0 group-hover:opacity-100 transition-opacity">
              <ArrowUpRight className="h-5 w-5" />
            </span>
          </motion.div>
        </FadeIn>
      ))}
    </div>
  </section>
);
