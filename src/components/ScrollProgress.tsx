import { motion, useScroll, useSpring } from 'framer-motion';

/**
 * Thin Celestial Orbit-inspired scroll progress line pinned at the top edge.
 */
export function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const smoothScale = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 32,
    restDelta: 0.001,
  });

  return (
    <div
      className="fixed top-0 left-0 right-0 z-[70] h-[2px] pointer-events-none bg-transparent"
      aria-hidden="true"
    >
      <motion.div
        style={{ scaleX: smoothScale, transformOrigin: '0% 50%' }}
        className="h-full w-full bg-gradient-to-r from-[#A99BBF] via-[#D9C398] to-[#E8CDD6]"
      />
    </div>
  );
}
