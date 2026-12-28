import { motion, useReducedMotion } from 'framer-motion';
import type { ReactNode } from 'react';

type Props = {
  children: ReactNode;
  className?: string;
  delay?: number;
};

export const FadeIn = ({ children, className, delay = 0 }: Props) => {
  const reduce = useReducedMotion();
  return (
    <motion.div
      className={className}
      initial={reduce ? false : { opacity: 0, y: 32 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-80px' }}
      transition={{ duration: 0.7, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  );
};

export const SectionHeading = ({
  eyebrow,
  title,
  subtitle,
  light = false,
}: {
  eyebrow: string;
  title: string;
  subtitle?: string;
  light?: boolean;
}) => (
  <div className="max-w-2xl mx-auto text-center mb-14 px-4">
    <FadeIn>
      <span
        className={`inline-block text-xs font-semibold tracking-[0.25em] uppercase mb-4 ${
          light ? 'text-ocean-300' : 'text-ocean-600'
        }`}
      >
        {eyebrow}
      </span>
      <h2
        className={`font-display text-3xl sm:text-4xl lg:text-5xl font-bold leading-tight ${
          light ? 'text-white' : 'text-ocean-900'
        }`}
      >
        {title}
      </h2>
      {subtitle && (
        <p className={`mt-4 text-base sm:text-lg ${light ? 'text-ocean-100' : 'text-slate-500'}`}>
          {subtitle}
        </p>
      )}
    </FadeIn>
  </div>
);

type BubbleSpec = { left: string; size: number; duration: number; delay: number; opacity?: number };

export const Bubbles = ({ specs }: { specs: BubbleSpec[] }) => (
  <>
    {specs.map((b, i) => (
      <span
        key={i}
        className="bubble animate-bubble-rise"
        style={{
          left: b.left,
          width: b.size,
          height: b.size,
          animationDuration: `${b.duration}s`,
          animationDelay: `${b.delay}s`,
          opacity: b.opacity ?? 0.7,
        }}
      />
    ))}
  </>
);
