import { useState, type FormEvent } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FadeIn } from '@/components/ui';
import { supabase, BUSINESS, whatsappLink } from '@/lib/supabase';
import { Phone, Mail, MapPin, MessageCircle, Send, CheckCircle2, AlertCircle, Droplet } from 'lucide-react';

const requirements = [
  'Retail Purchase',
  'Wholesale / Distribution',
  'Office / Commercial Supply',
  'Customized Requirement',
];

type Status = 'idle' | 'sending' | 'success' | 'error';

const fieldCls =
  'w-full rounded-xl border border-ocean-200 bg-white px-4 py-3 text-sm text-ocean-900 placeholder:text-slate-400 outline-none transition-all focus:border-ocean-500 focus:ring-4 focus:ring-ocean-100';

export const Contact = () => {
  const [status, setStatus] = useState<Status>('idle');
  const [form, setForm] = useState({
    name: '',
    phone: '',
    email: '',
    requirement: requirements[0],
    message: '',
  });

  const set = (key: keyof typeof form) => (e: { target: { value: string } }) =>
    setForm((f) => ({ ...f, [key]: e.target.value }));

  const submit = async (e: FormEvent) => {
    e.preventDefault();
    if (status === 'sending') return;
    if (!supabase) {
      setStatus('error');
      return;
    }
    setStatus('sending');
    const { error } = await supabase.from('enquiries').insert({
      name: form.name.trim(),
      phone: form.phone.trim(),
      email: form.email.trim() || null,
      requirement: form.requirement,
      message: form.message.trim() || null,
    });
    if (error) {
      setStatus('error');
      return;
    }
    setStatus('success');
    setForm({ name: '', phone: '', email: '', requirement: requirements[0], message: '' });
  };

  const waMessage = `Hello Oxycool Water! I would like to enquire about water supply.%0A%0AName: ${encodeURIComponent(form.name || '-')}%0ARequirement: ${encodeURIComponent(form.requirement)}`;

  return (
    <section id="contact" className="relative py-20 sm:py-28 bg-white overflow-hidden">
      <div className="absolute -bottom-24 -left-24 h-96 w-96 rounded-full bg-ocean-100 blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 items-start">
          {/* Info panel */}
          <FadeIn>
            <span className="inline-block text-xs font-semibold tracking-[0.25em] uppercase mb-4 text-ocean-600">
              Contact & Enquiry
            </span>
            <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold leading-tight text-ocean-900">
              Let&apos;s Connect
            </h2>
            <p className="mt-4 text-base text-slate-500 leading-relaxed max-w-md">
              Tell us what you need — retail packs, wholesale supply or a commercial arrangement.
              We&apos;ll get back to you with the right solution.
            </p>

            <div className="mt-10 space-y-5">
              {[
                { icon: Droplet, label: 'Business Name', value: BUSINESS.name, sub: `Brand: ${BUSINESS.brand}` },
                { icon: Phone, label: 'Phone', value: BUSINESS.phoneDisplay },
                { icon: Mail, label: 'Email', value: BUSINESS.email },
                { icon: MapPin, label: 'Address', value: BUSINESS.address },
              ].map((row) => (
                <div key={row.label} className="flex items-start gap-4">
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-ocean-50 border border-ocean-100">
                    <row.icon className="h-5 w-5 text-ocean-600" />
                  </span>
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wider text-slate-400">{row.label}</p>
                    <p className="text-sm sm:text-base font-semibold text-ocean-900">{row.value}</p>
                    {row.sub && <p className="text-xs text-slate-400">{row.sub}</p>}
                  </div>
                </div>
              ))}
            </div>

            <motion.a
              href={whatsappLink('Hello Oxycool Water! I would like to enquire about your water supply.')}
              target="_blank"
              rel="noreferrer"
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              className="mt-10 inline-flex items-center gap-3 rounded-full bg-gradient-to-r from-emerald-500 to-emerald-600 px-7 py-4 text-sm font-bold text-white shadow-[0_16px_40px_-12px_rgba(16,185,129,0.5)]"
            >
              <MessageCircle className="h-5 w-5" />
              Enquire on WhatsApp
            </motion.a>
          </FadeIn>

          {/* Form */}
          <FadeIn delay={0.15}>
            <form
              onSubmit={submit}
              className="relative rounded-[2rem] bg-ocean-50/70 backdrop-blur border border-ocean-100 shadow-aqua p-6 sm:p-9"
            >
              <div className="grid sm:grid-cols-2 gap-5">
                <label className="block">
                  <span className="mb-2 block text-xs font-bold uppercase tracking-wider text-ocean-800">Customer Name *</span>
                  <input required value={form.name} onChange={set('name')} className={fieldCls} placeholder="Your full name" />
                </label>
                <label className="block">
                  <span className="mb-2 block text-xs font-bold uppercase tracking-wider text-ocean-800">Mobile Number *</span>
                  <input
                    required
                    type="tel"
                    value={form.phone}
                    onChange={set('phone')}
                    className={fieldCls}
                    placeholder="Your mobile number"
                  />
                </label>
              </div>

              <label className="block mt-5">
                <span className="mb-2 block text-xs font-bold uppercase tracking-wider text-ocean-800">Email Address</span>
                <input type="email" value={form.email} onChange={set('email')} className={fieldCls} placeholder="you@example.com" />
              </label>

              <label className="block mt-5">
                <span className="mb-2 block text-xs font-bold uppercase tracking-wider text-ocean-800">Requirement Type *</span>
                <select value={form.requirement} onChange={set('requirement')} className={fieldCls}>
                  {requirements.map((r) => (
                    <option key={r} value={r}>
                      {r}
                    </option>
                  ))}
                </select>
              </label>

              <label className="block mt-5">
                <span className="mb-2 block text-xs font-bold uppercase tracking-wider text-ocean-800">Message</span>
                <textarea
                  rows={4}
                  value={form.message}
                  onChange={set('message')}
                  className={`${fieldCls} resize-none`}
                  placeholder="Tell us about your requirement — quantity, packaging, location, schedule..."
                />
              </label>

              <motion.button
                type="submit"
                disabled={status === 'sending'}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.97 }}
                className="mt-7 w-full inline-flex items-center justify-center gap-2 rounded-full bg-gradient-to-r from-ocean-600 to-ocean-500 px-6 py-4 text-sm font-bold text-white shadow-aqua disabled:opacity-60 disabled:cursor-not-allowed"
              >
                <Send className="h-4 w-4" />
                {status === 'sending' ? 'Sending...' : 'Submit Enquiry'}
              </motion.button>

              <a
                href={`https://wa.me/${BUSINESS.whatsapp}?text=${waMessage}`}
                target="_blank"
                rel="noreferrer"
                className="mt-3 w-full inline-flex items-center justify-center gap-2 rounded-full border-2 border-emerald-500/30 bg-white px-6 py-3.5 text-sm font-bold text-emerald-600 transition-colors hover:bg-emerald-50"
              >
                <MessageCircle className="h-4 w-4" />
                Or send via WhatsApp
              </a>

              <AnimatePresence>
                {status === 'success' && (
                  <motion.p
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0 }}
                    className="mt-5 flex items-center gap-2 rounded-xl bg-emerald-50 border border-emerald-200 px-4 py-3 text-sm font-semibold text-emerald-700"
                  >
                    <CheckCircle2 className="h-4 w-4" />
                    Thank you! Your enquiry has been received — we&apos;ll be in touch soon.
                  </motion.p>
                )}
                {status === 'error' && (
                  <motion.p
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0 }}
                    className="mt-5 flex items-center gap-2 rounded-xl bg-red-50 border border-red-200 px-4 py-3 text-sm font-semibold text-red-600"
                  >
                    <AlertCircle className="h-4 w-4" />
                    Something went wrong. Please try again or reach us on WhatsApp.
                  </motion.p>
                )}
              </AnimatePresence>
            </form>
          </FadeIn>
        </div>
      </div>
    </section>
  );
};
