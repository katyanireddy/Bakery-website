import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Star } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

const testimonials = [
  { name: 'Riya S.', text: "The chocolate truffle cake was unreal. I've had cakes from 5-star hotels that weren't this good. Moravs is in a different league." },
  { name: 'Aditya M.', text: "Ordered for my wife's anniversary. She literally cried. That's all I need to say." },
  { name: 'Priya K.', text: "The attention to detail is extraordinary. Every tier, every petal, every flavour was perfection." },
  { name: 'Varun T.', text: "Best eggless cake I've ever had. I forgot it was eggless for the first five minutes." }
];

export function Testimonials() {
  const containerRef = useRef<HTMLDivElement>(null);
  const cardsRef = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    cardsRef.current.forEach((card, i) => {
      if (!card) return;
      
      // Floating animation
      gsap.to(card, {
        y: `+=${Math.random() * 20 + 15}`,
        rotation: Math.random() * 4 - 2,
        duration: Math.random() * 2 + 3,
        repeat: -1,
        yoyo: true,
        ease: 'sine.inOut',
        delay: Math.random() * 2
      });

      // Scroll reveal
      gsap.fromTo(card,
        { opacity: 0, scale: 0.8, y: 100 },
        {
          opacity: 1,
          scale: 1,
          y: 0,
          duration: 1,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: card,
            start: 'top 85%',
          }
        }
      );
    });
  }, []);

  return (
    <section className="py-32 bg-[#4A2C17] relative overflow-hidden" ref={containerRef}>
      <div className="container mx-auto px-6 md:px-12">
        <h2 className="font-serif text-5xl md:text-7xl text-[var(--cream)] text-center mb-24 font-light">
          What People <span className="italic text-[var(--gold)]">Say</span>
        </h2>

        <div className="relative h-[800px] md:h-[600px] w-full max-w-6xl mx-auto">
          {testimonials.map((t, i) => {
            // Scattered positioning
            const positions = [
              { top: '0%', left: '0%' },
              { top: '20%', right: '0%' },
              { bottom: '10%', left: '10%' },
              { bottom: '30%', right: '15%' }
            ];
            
            const mobilePositions = [
              { top: `${i * 25}%`, left: '5%' }
            ];

            return (
              <div
                key={i}
                ref={el => { cardsRef.current[i] = el; }}
                className="absolute w-[90%] md:w-[400px] p-8 rounded-2xl border border-white/20 bg-white/10 backdrop-blur-md shadow-2xl"
                style={typeof window !== 'undefined' && window.innerWidth >= 768 ? positions[i] : mobilePositions[0]}
              >
                <div className="flex gap-1 mb-6 text-[var(--gold)]">
                  {[...Array(5)].map((_, j) => <Star key={j} size={16} fill="currentColor" />)}
                </div>
                <p className="font-editorial text-xl md:text-2xl text-[var(--cream)] italic leading-relaxed mb-6">
                  "{t.text}"
                </p>
                <div className="font-sans text-sm uppercase tracking-widest text-[var(--latte)]">
                  — {t.name}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
