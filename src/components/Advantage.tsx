import { FadeIn, SectionHeading } from '@/components/ui';
import { HeartHandshake, Package, RefreshCcw, Building2, MessageSquareText } from 'lucide-react';

const advantages = [
  { icon: HeartHandshake, title: 'Customer-focused service', desc: 'Responsive support for every enquiry, big or small.' },
  { icon: Package, title: 'Multiple packaging options', desc: 'Bottle formats to suit retail, office and bulk needs.' },
  { icon: RefreshCcw, title: 'Wholesale and retail availability', desc: 'One source for distributors, shops and individuals.' },
  { icon: Building2, title: 'Commercial supply solutions', desc: 'Dependable arrangements for offices and establishments.' },
  { icon: MessageSquareText, title: 'Convenient ordering and enquiries', desc: 'Reach us easily by form, phone or WhatsApp.' },
];

export const Advantage = () => (
  <section id="advantage" className="relative py-20 sm:py-28 overflow-hidden bg-gradient-to-br from-ocean-800 via-ocean-700 to-ocean-900">
    {/* soft glows */}
    <div className="absolute -top-24 left-1/4 h-96 w-96 rounded-full bg-ocean-400/20 blur-3xl pointer-events-none" />
    <div className="absolute bottom-0 right-0 h-80 w-80 rounded-full bg-ocean-300/15 blur-3xl pointer-events-none" />

    <SectionHeading light eyebrow="Why Choose Us" title="The Oxycool Advantage" subtitle="What makes businesses and households choose Oxycool Water by Daksh Enterprises." />

    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid sm:grid-cols-2 lg:grid-cols-5 gap-5">
      {advantages.map((a, i) => (
        <FadeIn key={a.title} delay={i * 0.09}>
          <div className="group h-full rounded-3xl bg-white/10 backdrop-blur-md border border-white/20 p-6 text-center transition-all duration-300 hover:bg-white/15 hover:-translate-y-2 hover:shadow-aqua">
            <span className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-ocean-300 to-ocean-400 transition-transform group-hover:scale-110 group-hover:-rotate-3">
              <a.icon className="h-7 w-7 text-ocean-900" />
            </span>
            <h3 className="mt-5 font-display text-base font-bold text-white">{a.title}</h3>
            <p className="mt-2 text-xs sm:text-sm text-ocean-100/80 leading-relaxed">{a.desc}</p>
          </div>
        </FadeIn>
      ))}
    </div>
  </section>
);
