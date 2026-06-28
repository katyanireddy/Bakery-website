import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { AnimatePresence, motion } from 'framer-motion';

const ingredients = [
  { text: "Belgian Chocolate", story: "70% single-origin dark couverture." },
  { text: "Fresh Cream", story: "Sourced locally, whipped daily." },
  { text: "Madagascar Vanilla", story: "Plump pods, scraped by hand." },
  { text: "Wild Blueberries", story: "Bursting with tart, natural sweetness." },
  { text: "Cultured Butter", story: "Rich, golden, and complex." },
  { text: "Almond Flour", story: "Finely milled for the softest crumb." },
  { text: "Cardamom", story: "Ground fresh for aromatic depth." },
  { text: "Saffron", story: "Pure golden threads, steeped overnight." }
];

export function IngredientsUniverse() {
  const containerRef = useRef<HTMLDivElement>(null);
  const wordsRef = useRef<(HTMLDivElement | null)[]>([]);
  const [hoveredIdx, setHoveredIdx] = useState<number | null>(null);

  useEffect(() => {
    if (!containerRef.current) return;
    
    wordsRef.current.forEach((el, i) => {
      if (!el) return;
      
      // Random starting positions
      gsap.set(el, {
        x: Math.random() * window.innerWidth * 0.8,
        y: Math.random() * window.innerHeight * 0.8,
      });

      // Continuous float animation
      gsap.to(el, {
        x: `+=${Math.random() * 100 - 50}`,
        y: `+=${Math.random() * 100 - 50}`,
        rotation: Math.random() * 10 - 5,
        duration: Math.random() * 10 + 10,
        repeat: -1,
        yoyo: true,
        ease: 'sine.inOut'
      });
    });

  }, []);

  return (
    <section className="relative h-[80vh] bg-[var(--cream)] overflow-hidden hidden md:block">
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none z-0">
        <h2 className="font-serif italic font-light text-[15vw] text-[var(--latte)] opacity-10">Pure</h2>
      </div>

      <div ref={containerRef} className="absolute inset-0 z-10">
        {ingredients.map((ing, i) => (
          <div
            key={i}
            ref={el => { wordsRef.current[i] = el; }}
            className="absolute cursor-pointer p-4 group"
            onMouseEnter={() => setHoveredIdx(i)}
            onMouseLeave={() => setHoveredIdx(null)}
          >
            <div className={`font-editorial text-3xl md:text-5xl transition-colors duration-500 ${hoveredIdx === i ? 'text-[var(--gold)]' : 'text-[#4A2C17]'}`}>
              {ing.text}
            </div>
            
            <AnimatePresence>
              {hoveredIdx === i && (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 10 }}
                  className="absolute left-1/2 -translate-x-1/2 mt-2 w-max bg-[#2C1810] text-[var(--cream)] text-xs font-sans tracking-widest uppercase px-4 py-2 rounded pointer-events-none whitespace-nowrap"
                >
                  {ing.story}
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        ))}
      </div>
    </section>
  );
}
