import { FadeIn, SectionHeading } from '@/components/ui';
import { Droplet, MessageCircle, ClipboardCheck, Truck, Smile } from 'lucide-react';

const steps = [
  { icon: MessageCircle, title: 'Customer Enquiry', desc: 'Reach out with your water requirement.' },
  { icon: ClipboardCheck, title: 'Requirement Discussion', desc: 'We understand quantity, packaging and schedule.' },
  { icon: Droplet, title: 'Order Confirmation', desc: 'Your order is confirmed with clear details.' },
  { icon: Truck, title: 'Water Supply', desc: 'Supply delivered as arranged.' },
  { icon: Smile, title: 'Customer Satisfaction', desc: 'Consistent service you can rely on.' },
];

export const Process = () => (
  <section id="process" className="relative py-20 sm:py-28 bg-ocean-50 overflow-hidden">
    <div className="absolute top-0 right-1/4 h-72 w-72 rounded-full bg-ocean-200/50 blur-3xl pointer-events-none" />

    <SectionHeading
      eyebrow="Distribution & Supply"
      title="From Supply to Satisfaction"
      subtitle="A simple, dependable journey from your first enquiry to ongoing supply."
    />

    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="relative grid sm:grid-cols-3 lg:grid-cols-5 gap-10 sm:gap-6">
        {/* Connecting line (desktop) */}
        <div className="hidden lg:block absolute top-10 left-[10%] right-[10%] h-0.5 bg-gradient-to-r from-ocean-200 via-ocean-400 to-ocean-200" />

        {steps.map((s, i) => (
          <FadeIn key={s.title} delay={i * 0.14} className="relative text-center">
            <div className="relative mx-auto flex h-20 w-20 items-center justify-center">
              <span className="absolute inset-0 rounded-full border-2 border-ocean-300/60 animate-ripple" style={{ animationDelay: `${i * 0.5}s` }} />
              <span className="relative flex h-16 w-16 items-center justify-center rounded-full bg-white border-2 border-ocean-200 shadow-aqua-sm">
                <s.icon className="h-7 w-7 text-ocean-600" />
              </span>
              <span className="absolute -top-2 -right-2 flex h-7 w-7 items-center justify-center rounded-full bg-gradient-to-br from-ocean-500 to-ocean-600 text-[11px] font-bold text-white shadow-aqua-sm">
                {i + 1}
              </span>
            </div>
            <h3 className="mt-5 font-display text-sm sm:text-base font-bold text-ocean-900">{s.title}</h3>
            <p className="mt-2 text-xs sm:text-sm text-slate-500 leading-relaxed max-w-[16rem] mx-auto">{s.desc}</p>
          </FadeIn>
        ))}
      </div>
    </div>
  </section>
);
