import { useEffect, useState } from 'react';
import { useReducedMotion } from 'framer-motion';

/**
 * Minimal desktop custom cursor with standard cursor fallback on touch/reduced-motion.
 */
export default function CustomCursor() {
  const prefersReduced = useReducedMotion();
  const [enabled, setEnabled] = useState(false);
  const [visible, setVisible] = useState(false);
  const [hovering, setHovering] = useState(false);
  const [pos, setPos] = useState({ x: -100, y: -100 });

  useEffect(() => {
    if (prefersReduced) return;
    const media = window.matchMedia('(pointer: fine)');
    if (!media.matches) return;

    setEnabled(true);

    const onMove = (e) => {
      setPos({ x: e.clientX, y: e.clientY });
      setVisible(true);
      const target = e.target;
      const isInteractive = Boolean(
        target?.closest('a, button, input, [role="button"], [data-cursor="interactive"]')
      );
      setHovering(isInteractive);
    };

    const onLeave = () => setVisible(false);

    window.addEventListener('mousemove', onMove, { passive: true });
    document.addEventListener('mouseleave', onLeave);

    return () => {
      window.removeEventListener('mousemove', onMove);
      document.removeEventListener('mouseleave', onLeave);
    };
  }, [prefersReduced]);

  if (!enabled || !visible) return null;

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-[90] hidden lg:block"
    >
      <div
        style={{
          transform: `translate3d(${pos.x - (hovering ? 18 : 12)}px, ${pos.y - (hovering ? 18 : 12)}px, 0)`,
          width: hovering ? 36 : 24,
          height: hovering ? 36 : 24,
          borderColor: 'var(--accent-lime)',
          transition: 'width 0.18s ease, height 0.18s ease, transform 0.08s linear',
        }}
        className="rounded-full border opacity-70"
      />
      <div
        style={{
          transform: `translate3d(${pos.x - 2.5}px, ${pos.y - 2.5}px, 0)`,
          backgroundColor: 'var(--accent-lime)',
        }}
        className="absolute top-0 left-0 h-[5px] w-[5px] rounded-full"
      />
    </div>
  );
}
