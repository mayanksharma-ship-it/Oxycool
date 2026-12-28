import { useMemo } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { Droplets, ArrowRight, PhoneCall } from 'lucide-react';
import { Bubbles } from '@/components/ui';
import { BUSINESS, whatsappLink } from '@/lib/supabase';

const ease = [0.22, 1, 0.36, 1] as const;

const stagger = {
  hidden: {},
  show: { transition: { staggerChildren: 0.14, delayChildren: 0.2 } },
};

const item = {
  hidden: { opacity: 0, y: 40 },
  show: { opacity: 1, y: 0, transition: { duration: 0.8, ease } },
};

export const Hero = () => {
  const reduce = useReducedMotion();

  const bubbles = useMemo(
    () =>
      Array.from({ length: 14 }, (_, i) => ({
        left: `${(i * 7.3 + 3) % 100}%`,
        size: 8 + ((i * 13) % 28),
        duration: 9 + ((i * 7) % 10),
        delay: (i * 1.7) % 12,
      })),
    []
  );

  return (
    <section id="home" className="relative min-h-screen flex items-center overflow-hidden">
      {/* Animated gradient background */}
      <div className="absolute inset-0 bg-[linear-gradient(160deg,#EAF8FF_0%,#ffffff_35%,#D3F0FF_70%,#EAF8FF_100%)]">
        <motion.div
          className="absolute -top-32 -left-32 h-[34rem] w-[34rem] rounded-full bg-ocean-300/40 blur-3xl"
          animate={reduce ? undefined : { x: [0, 60, 0], y: [0, 40, 0] }}
          transition={{ duration: 14, repeat: Infinity, ease: 'easeInOut' }}
        />
        <motion.div
          className="absolute top-1/3 -right-40 h-[30rem] w-[30rem] rounded-full bg-ocean-400/30 blur-3xl"
          animate={reduce ? undefined : { x: [0, -50, 0], y: [0, 60, 0] }}
          transition={{ duration: 17, repeat: Infinity, ease: 'easeInOut' }}
        />
        <motion.div
          className="absolute bottom-0 left-1/4 h-72 w-72 rounded-full bg-ocean-200/50 blur-3xl"
          animate={reduce ? undefined : { scale: [1, 1.25, 1] }}
          transition={{ duration: 11, repeat: Infinity, ease: 'easeInOut' }}
        />
      </div>

      {/* Floating bubbles */}
      {!reduce && <Bubbles specs={bubbles} />}

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-28 pb-20 grid lg:grid-cols-2 gap-14 items-center w-full">
        {/* Copy */}
        <motion.div variants={stagger} initial="hidden" animate="show" className="text-center lg:text-left">
          <motion.div variants={item} className="inline-flex items-center gap-2 rounded-full border border-ocean-200 bg-white/70 backdrop-blur px-4 py-2 shadow-aqua-sm">
            <Droplets className="h-4 w-4 text-ocean-600" />
            <span className="text-xs font-semibold tracking-widest uppercase text-ocean-700">
              by {BUSINESS.name}
            </span>
          </motion.div>

          <motion.h1
            variants={item}
            className="mt-6 font-display text-4xl sm:text-5xl xl:text-6xl font-extrabold leading-[1.12] text-ocean-900"
          >
            Pure Hydration.{' '}
            <span className="bg-gradient-to-r from-ocean-600 via-ocean-500 to-ocean-400 bg-clip-text text-transparent">
              Everyday Trust.
            </span>
          </motion.h1>

          <motion.p variants={item} className="mt-5 text-lg sm:text-xl font-semibold text-ocean-700">
            Refreshing Drinking Water Solutions for Every Need.
          </motion.p>

          <motion.p variants={item} className="mt-4 max-w-xl mx-auto lg:mx-0 text-base sm:text-lg text-slate-500 leading-relaxed">
            Discover Oxycool Water by Daksh Enterprises – your trusted partner for packaged drinking
            water and reliable water supply solutions.
          </motion.p>

          <motion.div variants={item} className="mt-9 flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
            <motion.a
              href="#products"
              whileHover={{ scale: 1.04, y: -2 }}
              whileTap={{ scale: 0.96 }}
              className="group inline-flex items-center justify-center gap-2 rounded-full bg-gradient-to-r from-ocean-600 to-ocean-500 px-8 py-4 text-sm font-bold text-white shadow-aqua"
            >
              Explore Our Services
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </motion.a>
            <motion.a
              href={whatsappLink('Hello Oxycool Water! I would like to enquire about your water supply.')}
              target="_blank"
              rel="noreferrer"
              whileHover={{ scale: 1.04, y: -2 }}
              whileTap={{ scale: 0.96 }}
              className="inline-flex items-center justify-center gap-2 rounded-full border-2 border-ocean-600/20 bg-white/80 backdrop-blur px-8 py-4 text-sm font-bold text-ocean-700 hover:border-ocean-600/50 transition-colors"
            >
              <PhoneCall className="h-4 w-4" />
              Contact Us
            </motion.a>
          </motion.div>
        </motion.div>

        {/* Bottle visual */}
        <motion.div
          initial={reduce ? false : { opacity: 0, scale: 0.8, y: 60 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 1.1, delay: 0.35, ease }}
          className="relative flex justify-center items-end"
        >
          {/* Ripple rings behind bottle */}
          <div className="absolute bottom-6 left-1/2 -translate-x-1/2">
            <span className="block h-40 w-40 rounded-full border-2 border-ocean-400/50 animate-ripple" />
            <span className="absolute inset-0 rounded-full border-2 border-ocean-400/40 animate-ripple" style={{ animationDelay: '0.8s' }} />
            <span className="absolute inset-0 rounded-full border-2 border-ocean-400/30 animate-ripple" style={{ animationDelay: '1.6s' }} />
          </div>

          <motion.div
            animate={reduce ? undefined : { y: [-10, 10, -10], rotate: [-1, 1, -1] }}
            transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
            className="relative z-10"
          >
            <div className="relative rounded-[3rem] overflow-hidden shadow-aqua border-4 border-white bg-gradient-to-b from-ocean-100 to-ocean-300">
              <img
                src="https://images.pexels.com/photos/35020123/pexels-photo-35020123.jpeg?auto=compress&cs=tinysrgb&w=800"
                alt="Oxycool Water premium packaged drinking water bottle"
                className="h-[26rem] sm:h-[32rem] w-auto object-cover"
                loading="eager"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-ocean-900/30 via-transparent to-transparent" />
              <div className="absolute bottom-4 inset-x-4 rounded-2xl bg-white/25 backdrop-blur-md border border-white/40 px-4 py-3 text-center">
                <p className="font-display font-bold text-white text-lg drop-shadow">OXYCOOL WATER</p>
                <p className="text-[11px] font-semibold tracking-widest uppercase text-ocean-50">
                  Packaged Drinking Water
                </p>
              </div>
            </div>
          </motion.div>

          {/* Floating droplets around bottle */}
          {[
            { c: 'top-10 left-6', d: 0, s: 'h-5 w-5' },
            { c: 'top-24 right-8', d: 1.2, s: 'h-3.5 w-3.5' },
            { c: 'bottom-24 left-2', d: 2.1, s: 'h-4 w-4' },
            { c: 'bottom-40 right-4', d: 0.6, s: 'h-6 w-6' },
          ].map((d, i) => (
            <motion.span
              key={i}
              className={`absolute ${d.c} ${d.s} rounded-full bg-gradient-to-br from-ocean-300 to-ocean-500 opacity-80`}
              animate={reduce ? undefined : { y: [-8, 8, -8], scale: [1, 1.15, 1] }}
              transition={{ duration: 4 + d.d, repeat: Infinity, ease: 'easeInOut', delay: d.d }}
            />
          ))}
        </motion.div>
      </div>

      {/* Bottom wave */}
      <div className="absolute bottom-0 inset-x-0 leading-none">
        <svg viewBox="0 0 1440 90" className="w-full h-14 sm:h-20" preserveAspectRatio="none">
          <path
            fill="#ffffff"
            d="M0,48 C240,90 480,10 720,42 C960,74 1200,20 1440,54 L1440,90 L0,90 Z"
          />
        </svg>
      </div>
    </section>
  );
};
