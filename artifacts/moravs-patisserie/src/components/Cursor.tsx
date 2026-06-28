import { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';

export function Cursor() {
  const cursorDotRef = useRef<HTMLDivElement>(null);
  const cursorRingRef = useRef<HTMLDivElement>(null);
  const [hoverState, setHoverState] = useState<'default' | 'cake' | 'button' | 'view'>('default');

  const mouse = useRef({ x: 0, y: 0 });
  const delayedMouse = useRef({ x: 0, y: 0 });

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      mouse.current = { x: e.clientX, y: e.clientY };
    };

    const handleMouseOver = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      if (target.closest('.cake-hover')) {
        setHoverState('cake');
      } else if (target.closest('button') || target.closest('a')) {
        setHoverState('button');
      } else if (target.closest('.view-hover')) {
        setHoverState('view');
      } else {
        setHoverState('default');
      }
    };

    window.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('mouseover', handleMouseOver);

    let animationFrameId: number;

    const render = () => {
      // Instant update for dot
      if (cursorDotRef.current) {
        cursorDotRef.current.style.transform = `translate3d(${mouse.current.x}px, ${mouse.current.y}px, 0)`;
      }

      // Lerp for ring
      delayedMouse.current.x += (mouse.current.x - delayedMouse.current.x) * 0.15;
      delayedMouse.current.y += (mouse.current.y - delayedMouse.current.y) * 0.15;

      if (cursorRingRef.current) {
        cursorRingRef.current.style.transform = `translate3d(${delayedMouse.current.x}px, ${delayedMouse.current.y}px, 0)`;
      }

      animationFrameId = requestAnimationFrame(render);
    };

    render();

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mouseover', handleMouseOver);
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  const variants = {
    default: { size: 40, opacity: 1, backgroundColor: 'transparent', borderColor: 'var(--latte)', text: '' },
    cake: { size: 80, opacity: 1, backgroundColor: 'var(--cream)', borderColor: 'transparent', text: '🍰' },
    button: { size: 60, opacity: 1, backgroundColor: 'rgba(139, 98, 65, 0.2)', borderColor: 'var(--mocha)', text: '' },
    view: { size: 70, opacity: 1, backgroundColor: 'var(--ivory)', borderColor: 'transparent', text: 'View' }
  };

  const activeVariant = variants[hoverState];

  return (
    <>
      <div
        ref={cursorDotRef}
        className="fixed top-0 left-0 w-2 h-2 bg-primary rounded-full pointer-events-none z-[9999] -translate-x-1/2 -translate-y-1/2"
      />
      <motion.div
        ref={cursorRingRef}
        className="fixed top-0 left-0 rounded-full pointer-events-none z-[9998] -translate-x-1/2 -translate-y-1/2 flex items-center justify-center border font-sans text-xs uppercase tracking-wider text-foreground"
        animate={{
          width: activeVariant.size,
          height: activeVariant.size,
          backgroundColor: activeVariant.backgroundColor,
          borderColor: activeVariant.borderColor,
          opacity: activeVariant.opacity
        }}
        transition={{ type: 'spring', stiffness: 150, damping: 15, mass: 1 }}
      >
        {activeVariant.text}
      </motion.div>
    </>
  );
}
