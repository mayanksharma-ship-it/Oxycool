import { FadeIn } from '@/components/ui';
import { CheckCircle2, Droplet } from 'lucide-react';

const points = [
  'Wholesale and retail distribution networks',
  'Serving retail outlets and commercial establishments',
  'Reliable supply for individual customers',
];

export const About = () => (
  <section id="about" className="relative py-20 sm:py-28 bg-white overflow-hidden">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid lg:grid-cols-2 gap-14 items-center">
      {/* Copy */}
      <FadeIn>
        <span className="inline-block text-xs font-semibold tracking-[0.25em] uppercase mb-4 text-ocean-600">
          About Us
        </span>
        <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold leading-tight text-ocean-900">
          About {`Daksh Enterprises`}
        </h2>
        <p className="mt-6 text-base sm:text-lg text-slate-500 leading-relaxed">
          Daksh Enterprises, operating under the brand Oxycool Water, is engaged in packaged
          drinking water and water supply services. We focus on delivering quality drinking water
          through wholesale and retail distribution networks, serving retail outlets, commercial
          establishments and individual customers.
        </p>
        <ul className="mt-8 space-y-4">
          {points.map((p, i) => (
            <FadeIn key={p} delay={0.1 * (i + 1)}>
              <li className="flex items-start gap-3">
                <CheckCircle2 className="h-5 w-5 mt-0.5 shrink-0 text-ocean-500" />
                <span className="text-sm sm:text-base font-semibold text-ocean-900/80">{p}</span>
              </li>
            </FadeIn>
          ))}
        </ul>
      </FadeIn>

      {/* Visual */}
      <FadeIn delay={0.15} className="relative">
        <div className="relative rounded-[2.5rem] overflow-hidden shadow-aqua">
          <img
            src="https://images.pexels.com/photos/144238/water-wave-macro-photography-144238.jpeg?auto=compress&cs=tinysrgb&w=1200"
            alt="Fresh blue water splash representing Oxycool Water quality"
            className="h-[24rem] sm:h-[30rem] w-full object-cover"
            loading="lazy"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-ocean-900/60 via-ocean-900/10 to-transparent" />
          <div className="absolute bottom-6 inset-x-6 flex items-center gap-4 rounded-2xl bg-white/15 backdrop-blur-md border border-white/30 p-4">
            <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-white/90">
              <Droplet className="h-6 w-6 text-ocean-600" fill="currentColor" />
            </span>
            <div>
              <p className="font-display font-bold text-white">OXYCOOL WATER</p>
              <p className="text-xs font-semibold tracking-wider uppercase text-ocean-100">
                Packaged Drinking Water & Supply Services
              </p>
            </div>
          </div>
        </div>

        {/* Floating accent card */}
        <FadeIn
          delay={0.3}
          className="absolute -top-6 -right-2 sm:-right-6 rounded-2xl bg-white/90 backdrop-blur border border-ocean-100 shadow-aqua-sm px-5 py-4 animate-float-slow"
        >
          <p className="font-display text-2xl font-bold text-ocean-600">Aqua</p>
          <p className="text-xs font-semibold text-slate-500">Fresh & Reliable</p>
        </FadeIn>
      </FadeIn>
    </div>
  </section>
);
