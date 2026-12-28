import { motion, useScroll, useSpring } from 'framer-motion';

export const ScrollProgress = () => {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 120, damping: 26, mass: 0.4 });

  return (
    <motion.div
      aria-hidden
      className="fixed top-0 left-0 right-0 h-1 z-[55] origin-left bg-gradient-to-r from-ocean-400 via-ocean-500 to-ocean-600"
      style={{ scaleX }}
    />
  );
};
