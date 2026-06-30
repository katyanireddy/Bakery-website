import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { AnimatePresence, motion } from 'framer-motion';

const ingredients = [
  { text: "Belgian Chocolate", story: "70% single-origin dark couverture." },
  { text: "Fresh Cream",       story: "Sourced locally, whipped daily." },
  { text: "Madagascar Vanilla",story: "Plump pods, scraped by hand." },
  { text: "Wild Blueberries",  story: "Bursting with tart, natural sweetness." },
  { text: "Cultured Butter",   story: "Rich, golden, and complex." },
  { text: "Almond Flour",      story: "Finely milled for the softest crumb." },
  { text: "Cardamom",          story: "Ground fresh for aromatic depth." },
  { text: "Saffron",           story: "Pure golden threads, steeped overnight." }
];

// Pre-defined positions (% of container) — evenly scattered, no overlaps
const POSITIONS: { top: string; left: string }[] = [
  { top:  '6%', left:  '3%'  }, // Belgian Chocolate  — top-left
  { top:  '4%', left: '55%'  }, // Fresh Cream        — top-right
  { top: '30%', left: '18%'  }, // Madagascar Vanilla — mid-left
  { top: '28%', left: '60%'  }, // Wild Blueberries   — mid-right
  { top: '54%', left:  '5%'  }, // Cultured Butter    — lower-left
  { top: '58%', left: '48%'  }, // Almond Flour       — lower-centre
  { top: '76%', left: '22%'  }, // Cardamom           — bottom-left
  { top: '72%', left: '65%'  }, // Saffron            — bottom-right
];

// Small unique drift values so every word floats differently
const DRIFTS = [
  { dx:  30, dy: -20, rot:  2 },
  { dx: -25, dy:  18, rot: -3 },
  { dx:  20, dy:  25, rot:  2 },
  { dx: -30, dy: -15, rot: -2 },
  { dx:  25, dy: -25, rot:  3 },
  { dx: -20, dy:  20, rot: -2 },
  { dx:  18, dy:  18, rot:  2 },
  { dx: -22, dy: -22, rot: -3 },
];

export function IngredientsUniverse() {
  const wordsRef = useRef<(HTMLDivElement | null)[]>([]);
  const [hoveredIdx, setHoveredIdx] = useState<number | null>(null);

  useEffect(() => {
    wordsRef.current.forEach((el, i) => {
      if (!el) return;
      const { dx, dy, rot } = DRIFTS[i];

      gsap.to(el, {
        x: dx,
        y: dy,
        rotation: rot,
        duration: 8 + i * 1.3,
        repeat: -1,
        yoyo: true,
        ease: 'sine.inOut',
        delay: i * 0.4,
      });
    });
  }, []);

  return (
    <section className="relative h-[80vh] bg-[var(--cream)] overflow-hidden hidden md:block">
      {/* Watermark */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none z-0">
        <h2 className="font-serif italic font-light text-[15vw] text-[var(--latte)] opacity-10 select-none">
          Pure
        </h2>
      </div>

      {/* Words */}
      <div className="absolute inset-0 z-10">
        {ingredients.map((ing, i) => (
          <div
            key={i}
            ref={el => { wordsRef.current[i] = el; }}
            className="absolute cursor-pointer p-3 group"
            style={POSITIONS[i]}
            onMouseEnter={() => setHoveredIdx(i)}
            onMouseLeave={() => setHoveredIdx(null)}
          >
            <div
              className={`font-editorial text-4xl md:text-5xl whitespace-nowrap transition-colors duration-500 ${
                hoveredIdx === i ? 'text-[var(--gold)]' : 'text-[#4A2C17]'
              }`}
            >
              {ing.text}
            </div>

            <AnimatePresence>
              {hoveredIdx === i && (
                <motion.div
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 8 }}
                  className="absolute left-1/2 -translate-x-1/2 mt-2 w-max bg-[#2C1810] text-[var(--cream)] text-xs font-sans tracking-widest uppercase px-4 py-2 rounded pointer-events-none whitespace-nowrap z-20"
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
