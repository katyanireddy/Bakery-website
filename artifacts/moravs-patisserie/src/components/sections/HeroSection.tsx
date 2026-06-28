import { useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import heroImg from '../../assets/hero.jpg';

gsap.registerPlugin(ScrollTrigger);

export function HeroSection() {
  const containerRef = useRef<HTMLDivElement>(null);
  const textRef = useRef<HTMLDivElement>(null);
  const bgRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!containerRef.current || !textRef.current || !bgRef.current) return;

    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: containerRef.current,
        start: 'top top',
        end: 'bottom top',
        scrub: true,
      }
    });

    tl.to(bgRef.current, {
      y: '20%',
      filter: 'brightness(0.5)',
      ease: 'none'
    }, 0);

    tl.to(textRef.current, {
      y: '-30%',
      opacity: 0.2,
      ease: 'none'
    }, 0);

    return () => {
      tl.kill();
    };
  }, []);

  return (
    <section ref={containerRef} className="relative h-screen w-full overflow-hidden flex items-center justify-center">
      {/* Animated Gradient Background */}
      <div 
        ref={bgRef}
        className="absolute inset-0 z-0 bg-cover bg-center bg-no-repeat"
        style={{ 
          backgroundImage: `url(${heroImg})`,
        }}
      >
        <div className="absolute inset-0 bg-gradient-to-b from-[#2C1810]/40 to-[#4A2C17]/80 mix-blend-multiply" />
      </div>

      {/* Blurred Shapes */}
      <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none">
        <motion.div 
          className="absolute top-1/4 left-1/4 w-96 h-96 bg-[var(--cream)] rounded-full mix-blend-overlay filter blur-[100px] opacity-30"
          animate={{ x: [0, 50, 0], y: [0, -50, 0] }}
          transition={{ duration: 10, repeat: Infinity, ease: 'easeInOut' }}
        />
        <motion.div 
          className="absolute bottom-1/4 right-1/4 w-[30rem] h-[30rem] bg-[var(--gold)] rounded-full mix-blend-overlay filter blur-[120px] opacity-20"
          animate={{ x: [0, -50, 0], y: [0, 50, 0] }}
          transition={{ duration: 15, repeat: Infinity, ease: 'easeInOut' }}
        />
      </div>

      {/* Content */}
      <div ref={textRef} className="relative z-10 text-center px-6 mt-16">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 3.5, duration: 1 }}
          className="font-sans text-[var(--gold)] text-sm tracking-[0.3em] uppercase mb-6"
        >
          HSR Layout, Bangalore
        </motion.div>

        <h1 className="flex flex-col items-center justify-center leading-none">
          <motion.span
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 3.8, duration: 1.2, ease: [0.2, 0.65, 0.3, 0.9] }}
            className="font-serif italic font-black text-[14vw] md:text-[10vw] text-[var(--cream)]"
          >
            Crafted
          </motion.span>
          <motion.span
            initial={{ opacity: 0, x: 100 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 4.2, duration: 1.2, ease: [0.2, 0.65, 0.3, 0.9] }}
            className="font-serif italic font-black text-[14vw] md:text-[10vw] text-[var(--cream)] -mt-4 md:-mt-8 ml-12 md:ml-32"
          >
            with Passion.
          </motion.span>
        </h1>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 4.8, duration: 1 }}
          className="font-editorial italic font-light text-3xl md:text-[3vw] text-[var(--vanilla)] mt-8 mb-4"
        >
          Every Cake Tells A Story.
        </motion.p>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 5.0, duration: 1 }}
          className="font-sans font-light text-[var(--latte)] tracking-wider uppercase text-sm mb-12"
        >
          Luxury handcrafted eggless desserts
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 5.2, duration: 0.8 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-6"
        >
          <button onClick={() => document.getElementById('order')?.scrollIntoView({behavior: 'smooth'})} className="px-8 py-4 bg-[var(--mocha)] text-[var(--cream)] rounded-full font-sans uppercase tracking-widest text-sm hover:bg-[var(--espresso)] transition-colors w-full sm:w-auto">
            Order Your Cake
          </button>
          <button onClick={() => document.getElementById('collection')?.scrollIntoView({behavior: 'smooth'})} className="px-8 py-4 border border-[var(--cream)] text-[var(--cream)] rounded-full font-sans uppercase tracking-widest text-sm hover:bg-[var(--cream)] hover:text-[#2C1810] transition-colors w-full sm:w-auto">
            Explore Collection
          </button>
        </motion.div>
      </div>
    </section>
  );
}
