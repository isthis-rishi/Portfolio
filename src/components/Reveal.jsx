import { motion, useReducedMotion } from 'framer-motion';

/**
 * Scroll-triggered editorial reveal wrapper.
 * Automatically disables motion when prefers-reduced-motion is enabled.
 */
export default function Reveal({
  children,
  delay = 0,
  y = 20,
  className = '',
  as = 'div',
}) {
  const prefersReduced = useReducedMotion();
  const Component = motion[as] || motion.div;

  if (prefersReduced) {
    const Tag = as;
    return <Tag className={className}>{children}</Tag>;
  }

  return (
    <Component
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 'some' }}
      transition={{
        duration: 0.55,
        delay,
        ease: [0.22, 1, 0.36, 1],
      }}
      className={className}
    >
      {children}
    </Component>
  );
}
