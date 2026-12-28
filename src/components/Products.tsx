import { motion } from 'framer-motion';
import { FadeIn, SectionHeading } from '@/components/ui';
import { whatsappLink } from '@/lib/supabase';
import { MessageCircle } from 'lucide-react';

const products = [
  {
    name: 'Small Water Bottles',
    desc: 'Handy single-serve bottles, ideal for shops, events and on-the-go hydration.',
    img: 'https://images.pexels.com/photos/8217434/pexels-photo-8217434.jpeg?auto=compress&cs=tinysrgb&w=800',
    tag: 'Retail Packs',
  },
  {
    name: 'Medium Water Bottles',
    desc: 'Everyday table-size bottles suited to offices, restaurants and gatherings.',
    img: 'https://images.pexels.com/photos/17755959/pexels-photo-17755959.jpeg?auto=compress&cs=tinysrgb&w=800',
    tag: 'Everyday Use',
  },
  {
    name: 'Large Water Bottles',
    desc: 'Bigger formats for homes, canteens and high-usage commercial settings.',
    img: 'https://images.pexels.com/photos/35020123/pexels-photo-35020123.jpeg?auto=compress&cs=tinysrgb&w=800',
    tag: 'Family & Office',
  },
  {
    name: 'Bulk Water Supply',
    desc: 'Wholesale packaged drinking water supply for distributors and businesses.',
    img: 'https://images.pexels.com/photos/17546509/pexels-photo-17546509.jpeg?auto=compress&cs=tinysrgb&w=800',
    tag: 'Wholesale',
  },
];

export const Products = () => (
  <section id="products" className="relative py-20 sm:py-28 bg-white overflow-hidden">
    <div className="absolute top-1/4 -left-24 h-80 w-80 rounded-full bg-ocean-100 blur-3xl pointer-events-none" />

    <SectionHeading
      eyebrow="Our Products"
      title="Water Solutions for Every Requirement"
      subtitle="A range of packaging options across retail, commercial and wholesale supply. Reach out for sizes, quantities and current availability."
    />

    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
      {products.map((p, i) => (
        <FadeIn key={p.name} delay={i * 0.1}>
          <motion.article
            whileHover={{ y: -10 }}
            transition={{ type: 'spring', stiffness: 260, damping: 22 }}
            className="group h-full flex flex-col overflow-hidden rounded-3xl bg-ocean-50 border border-ocean-100 shadow-aqua-sm hover:shadow-aqua transition-shadow"
          >
            <div className="relative h-56 overflow-hidden">
              <img
                src={p.img}
                alt={`${p.name} – Oxycool Water`}
                loading="lazy"
                className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
              />
              <span className="absolute top-4 left-4 rounded-full bg-white/85 backdrop-blur px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-ocean-700">
                {p.tag}
              </span>
            </div>
            <div className="flex flex-1 flex-col p-6">
              <h3 className="font-display text-lg font-bold text-ocean-900">{p.name}</h3>
              <p className="mt-2 flex-1 text-sm text-slate-500 leading-relaxed">{p.desc}</p>
              <a
                href={whatsappLink(`Hello Oxycool Water! I'm interested in: ${p.name}. Please share details.`)}
                target="_blank"
                rel="noreferrer"
                className="mt-5 inline-flex items-center justify-center gap-2 rounded-full border-2 border-ocean-600/15 bg-white px-4 py-2.5 text-sm font-bold text-ocean-700 transition-all hover:bg-ocean-600 hover:text-white hover:border-ocean-600"
              >
                <MessageCircle className="h-4 w-4" />
                Enquire
              </a>
            </div>
          </motion.article>
        </FadeIn>
      ))}
    </div>

    <FadeIn className="mt-10 text-center text-xs text-slate-400 max-w-xl mx-auto px-4">
      Packaging sizes, specifications and pricing are shared on enquiry. Contact us for details
      tailored to your requirement.
    </FadeIn>
  </section>
);
