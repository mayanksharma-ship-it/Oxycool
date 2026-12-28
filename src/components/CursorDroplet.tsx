import { useEffect } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { Droplet } from 'lucide-react';

export const CursorDroplet = () => {
  const reduce = useReducedMotion();

  useEffect(() => {
    if (reduce || window.matchMedia('(pointer: coarse)').matches) return;

    let raf = 0;
    const move = (e: MouseEvent) => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        const el = document.getElementById('cursor-droplet');
        if (el) {
          el.style.transform = `translate(${e.clientX - 14}px, ${e.clientY - 14}px)`;
          el.style.opacity = '0.6';
        }
      });
    };
    window.addEventListener('mousemove', move, { passive: true });
    return () => {
      window.removeEventListener('mousemove', move);
      cancelAnimationFrame(raf);
    };
  }, [reduce]);

  if (reduce) return null;

  return (
    <div
      id="cursor-droplet"
      aria-hidden
      className="pointer-events-none fixed top-0 left-0 z-[60] opacity-0 transition-opacity duration-300 hidden md:flex items-center justify-center"
    >
      <span className="flex h-7 w-7 items-center justify-center rounded-full bg-ocean-400/25 backdrop-blur-sm border border-ocean-300/50">
        <Droplet className="h-3.5 w-3.5 text-ocean-600" fill="currentColor" />
      </span>
    </div>
  );
};

export const ScrollProgress = () => (
  <motion.div
    aria-hidden
    className="fixed top-0 left-0 right-0 h-1 z-[55] origin-left bg-gradient-to-r from-ocean-400 via-ocean-500 to-ocean-600"
    style={{ scaleX: typeof window !== 'undefined' ? 0 : 0 }}
  />
);
