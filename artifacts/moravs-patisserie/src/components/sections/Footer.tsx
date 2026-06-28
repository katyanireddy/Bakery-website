import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export function Footer() {
  const footerRef = useRef<HTMLElement>(null);
  const [showConfetti, setShowConfetti] = useState(false);

  useEffect(() => {
    if (!footerRef.current) return;

    ScrollTrigger.create({
      trigger: footerRef.current,
      start: 'bottom bottom',
      onEnter: () => {
        setShowConfetti(true);
        setTimeout(() => setShowConfetti(false), 3000);
      }
    });
  }, []);

  return (
    <footer id="footer" ref={footerRef} className="bg-[#2C1810] text-[var(--cream)] relative overflow-hidden pt-32 pb-8">
      
      {/* Confetti Easter Egg */}
      {showConfetti && (
        <div className="absolute inset-0 pointer-events-none z-50 overflow-hidden">
          {Array.from({ length: 30 }).map((_, i) => (
            <div
              key={i}
              className="absolute w-2 h-2 rounded-sm"
              style={{
                left: `${Math.random() * 100}%`,
                top: '-10px',
                backgroundColor: Math.random() > 0.5 ? 'var(--gold)' : 'var(--cream)',
                animation: `fall ${Math.random() * 1.5 + 1}s linear forwards`,
                transform: `rotate(${Math.random() * 360}deg)`
              }}
            />
          ))}
        </div>
      )}

      <div className="container mx-auto px-6 md:px-12">
        <div className="text-center mb-24">
          <h2 className="font-serif italic font-light text-[12vw] md:text-[8vw] leading-none mb-12">
            We bake memories.
          </h2>
          <div className="w-full h-px bg-gradient-to-r from-transparent via-[var(--gold)] to-transparent opacity-50" />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-16 mb-24">
          
          <div className="text-center md:text-left">
            <h4 className="font-sans text-sm uppercase tracking-widest text-[var(--gold)] mb-6">Visit Us</h4>
            <address className="font-editorial text-xl italic text-[var(--latte)] not-italic leading-relaxed">
              Moravs Patisserie<br />
              HSR Layout, Sector 2<br />
              Bangalore, Karnataka<br />
              India - 560102
            </address>
          </div>

          <div className="text-center">
            <h4 className="font-sans text-sm uppercase tracking-widest text-[var(--gold)] mb-6">Connect</h4>
            <div className="flex flex-col gap-4 font-editorial text-xl text-[var(--latte)] italic">
              <a href="#" className="hover:text-[var(--cream)] transition-colors">WhatsApp: +91 98765 43210</a>
              <a href="#" className="hover:text-[var(--cream)] transition-colors">Call: 080 4567 8900</a>
              <a href="#" className="hover:text-[var(--cream)] transition-colors">IG: @moravspatisserie</a>
            </div>
          </div>

          <div className="text-center md:text-right">
            <h4 className="font-sans text-sm uppercase tracking-widest text-[var(--gold)] mb-6">Hours</h4>
            <div className="flex flex-col gap-4 font-editorial text-xl text-[var(--latte)] italic">
              <p>Mon – Sat: 8:00 AM – 9:00 PM</p>
              <p>Sunday: 10:00 AM – 6:00 PM</p>
              <p className="mt-4 text-sm font-sans uppercase tracking-widest opacity-60 text-[var(--gold)]">
                *Pre-orders only on Tuesdays
              </p>
            </div>
          </div>

        </div>

        <div className="text-center border-t border-[var(--latte)]/20 pt-8">
          <p className="font-sans text-xs tracking-widest text-[var(--latte)] font-light">
            &copy; {new Date().getFullYear()} MORAVS PATISSERIE. ALL RIGHTS RESERVED.
          </p>
        </div>
      </div>

      <style>{`
        @keyframes fall {
          0% { transform: translateY(0) rotate(0deg); opacity: 1; }
          100% { transform: translateY(100vh) rotate(360deg); opacity: 0; }
        }
      `}</style>
    </footer>
  );
}
