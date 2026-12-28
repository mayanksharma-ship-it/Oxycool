import { Droplet, Phone, Mail, MapPin } from 'lucide-react';
import { BUSINESS, whatsappLink } from '@/lib/supabase';

const quickLinks = [
  { label: 'About Us', href: '#about' },
  { label: 'Products', href: '#products' },
  { label: 'Services', href: '#services' },
  { label: 'Why Us', href: '#advantage' },
  { label: 'Contact', href: '#contact' },
];

const serviceLinks = [
  'Wholesale Distribution',
  'Retail Supply',
  'Commercial Water Supply',
  'Customized Supply Requirements',
];

export const Footer = () => (
  <footer className="relative bg-ocean-900 text-ocean-100 overflow-hidden">
    <div className="absolute -top-20 left-1/3 h-64 w-64 rounded-full bg-ocean-600/20 blur-3xl pointer-events-none" />

    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 pb-8 grid gap-12 md:grid-cols-2 lg:grid-cols-4">
      <div>
        <a href="#home" className="flex items-center gap-2.5">
          <span className="flex h-10 w-10 items-center justify-center rounded-2xl bg-gradient-to-br from-ocean-400 to-ocean-600">
            <Droplet className="h-5 w-5 text-white" fill="currentColor" />
          </span>
          <span className="leading-tight">
            <span className="block font-display font-bold text-white tracking-tight">
              OXYCOOL <span className="text-ocean-300">WATER</span>
            </span>
            <span className="block text-[10px] font-semibold tracking-[0.22em] uppercase text-ocean-300">
              by {BUSINESS.name}
            </span>
          </span>
        </a>
        <p className="mt-5 text-sm leading-relaxed text-ocean-200/80">
          Packaged drinking water and water supply services — serving retail, commercial and
          wholesale customers with dependable hydration solutions.
        </p>
      </div>

      <div>
        <h3 className="font-display text-sm font-bold uppercase tracking-wider text-white">Quick Links</h3>
        <ul className="mt-5 space-y-3">
          {quickLinks.map((l) => (
            <li key={l.href}>
              <a href={l.href} className="text-sm text-ocean-200/80 hover:text-white transition-colors">
                {l.label}
              </a>
            </li>
          ))}
        </ul>
      </div>

      <div>
        <h3 className="font-display text-sm font-bold uppercase tracking-wider text-white">Services</h3>
        <ul className="mt-5 space-y-3">
          {serviceLinks.map((s) => (
            <li key={s} className="text-sm text-ocean-200/80">
              {s}
            </li>
          ))}
        </ul>
      </div>

      <div>
        <h3 className="font-display text-sm font-bold uppercase tracking-wider text-white">Contact</h3>
        <ul className="mt-5 space-y-4 text-sm text-ocean-200/80">
          <li className="flex items-start gap-3">
            <Phone className="h-4 w-4 mt-0.5 shrink-0 text-ocean-300" />
            {BUSINESS.phoneDisplay}
          </li>
          <li className="flex items-start gap-3">
            <Mail className="h-4 w-4 mt-0.5 shrink-0 text-ocean-300" />
            {BUSINESS.email}
          </li>
          <li className="flex items-start gap-3">
            <MapPin className="h-4 w-4 mt-0.5 shrink-0 text-ocean-300" />
            {BUSINESS.address}
          </li>
        </ul>
        <a
          href={whatsappLink('Hello Oxycool Water! I would like to enquire about your water supply.')}
          target="_blank"
          rel="noreferrer"
          className="mt-6 inline-flex items-center gap-2 rounded-full bg-emerald-500/90 px-5 py-2.5 text-xs font-bold text-white hover:bg-emerald-500 transition-colors"
        >
          WhatsApp Enquiry
        </a>
      </div>
    </div>

    <div className="border-t border-ocean-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-ocean-300/70">
        <p>© {new Date().getFullYear()} {BUSINESS.name}. All rights reserved.</p>
        <p className="font-semibold tracking-wider uppercase">Oxycool Water — Pure Hydration. Everyday Trust.</p>
      </div>
    </div>
  </footer>
);
