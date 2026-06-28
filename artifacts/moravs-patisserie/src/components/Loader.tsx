import { motion } from 'framer-motion';
import { useEffect, useState } from 'react';

export function Loader({ onComplete }: { onComplete: () => void }) {
  useEffect(() => {
    // 3 seconds total loading time
    const timer = setTimeout(() => {
      onComplete();
    }, 3000);
    return () => clearTimeout(timer);
  }, [onComplete]);

  // Particles
  const particles = Array.from({ length: 25 }).map((_, i) => ({
    id: i,
    size: Math.random() * 3 + 1,
    left: `${Math.random() * 100}%`,
    duration: Math.random() * 2 + 1,
    delay: Math.random() * 1
  }));

  return (
    <motion.div
      className="fixed inset-0 z-[99999] bg-[#2C1810] flex flex-col items-center justify-center overflow-hidden"
      initial={{ y: 0 }}
      exit={{ y: '-100%', transition: { duration: 0.8, ease: [0.76, 0, 0.24, 1] } }}
    >
      {/* Particles */}
      {particles.map((p) => (
        <motion.div
          key={p.id}
          className="absolute bg-[var(--cream)] rounded-full opacity-50"
          style={{ width: p.size, height: p.size, left: p.left, bottom: '-10px' }}
          animate={{
            y: ['0vh', '-100vh'],
            opacity: [0, 0.8, 0]
          }}
          transition={{
            duration: p.duration,
            repeat: Infinity,
            delay: p.delay,
            ease: "linear"
          }}
        />
      ))}

      {/* Center Logo */}
      <div className="relative flex flex-col items-center">
        <svg width="120" height="120" viewBox="0 0 100 100" className="mb-6">
          <motion.path
            d="M 20,80 L 20,20 L 50,60 L 80,20 L 80,80"
            fill="transparent"
            stroke="var(--cream)"
            strokeWidth="3"
            strokeLinecap="round"
            strokeLinejoin="round"
            initial={{ pathLength: 0 }}
            animate={{ pathLength: 1 }}
            transition={{ duration: 2, ease: "easeInOut" }}
          />
        </svg>

        <motion.div
          className="font-sans text-[var(--cream)] text-sm tracking-[0.3em] font-light"
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.5, duration: 0.8 }}
        >
          MORAVS PATISSERIE
        </motion.div>
      </div>

      {/* Loading Bar */}
      <div className="absolute bottom-16 left-1/2 -translate-x-1/2 w-64 h-[1px] bg-white/20">
        <motion.div
          className="h-full bg-[var(--gold)]"
          initial={{ scaleX: 0, transformOrigin: 'left' }}
          animate={{ scaleX: 1 }}
          transition={{ duration: 2.5, ease: "easeInOut" }}
        />
      </div>
    </motion.div>
  );
}
