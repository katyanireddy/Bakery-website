import { useEffect, useRef, useState } from 'react';
import Lenis from '@studio-freight/lenis';
import { AnimatePresence } from 'framer-motion';
import { Canvas } from '@react-three/fiber';

import { Loader } from '../components/Loader';
import { Cursor } from '../components/Cursor';
import { Navbar } from '../components/Navbar';
import { DessertUniverse } from '../components/DessertUniverse';
import { WebGLErrorBoundary } from '../components/WebGLErrorBoundary';
import { HeroSection } from '../components/sections/HeroSection';
import { ChapterOne } from '../components/sections/ChapterOne';
import { ChapterTwo } from '../components/sections/ChapterTwo';
import { SignatureCollection } from '../components/sections/SignatureCollection';
import { InteractiveShowcase } from '../components/sections/InteractiveShowcase';
import { IngredientsUniverse } from '../components/sections/IngredientsUniverse';
import { Testimonials } from '../components/sections/Testimonials';
import { OrderJourney } from '../components/sections/OrderJourney';
import { InstagramMarquee } from '../components/sections/InstagramMarquee';
import { Footer } from '../components/sections/Footer';

// Konami Code Hook
function useKonamiCode(callback: () => void) {
  useEffect(() => {
    const konamiCode = [
      'ArrowUp', 'ArrowUp', 'ArrowDown', 'ArrowDown',
      'ArrowLeft', 'ArrowRight', 'ArrowLeft', 'ArrowRight',
      'b', 'a'
    ];
    let konamiIndex = 0;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === konamiCode[konamiIndex] || e.key === konamiCode[konamiIndex].toUpperCase()) {
        konamiIndex++;
        if (konamiIndex === konamiCode.length) {
          callback();
          konamiIndex = 0;
        }
      } else {
        konamiIndex = 0;
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [callback]);
}

function CupcakeRain() {
  const [raining, setRain] = useState(false);

  useKonamiCode(() => {
    setRain(true);
    setTimeout(() => setRain(false), 5000);
  });

  if (!raining) return null;

  return (
    <div className="fixed inset-0 pointer-events-none z-[9999] overflow-hidden">
      {Array.from({ length: 15 }).map((_, i) => (
        <div
          key={i}
          className="absolute text-4xl"
          style={{
            left: `${Math.random() * 100}%`,
            top: '-50px',
            animation: `cupcake-fall ${Math.random() * 2 + 2}s linear forwards`,
            animationDelay: `${Math.random() * 2}s`
          }}
        >
          🧁
        </div>
      ))}
      <style>{`
        @keyframes cupcake-fall {
          0% { transform: translateY(0) rotate(0deg); opacity: 1; }
          80% { opacity: 1; }
          100% { transform: translateY(110vh) rotate(${Math.random() * 360}deg); opacity: 0; }
        }
      `}</style>
    </div>
  );
}

function isWebGLAvailable() {
  try {
    const canvas = document.createElement('canvas');
    return !!(
      window.WebGLRenderingContext &&
      (canvas.getContext('webgl') || canvas.getContext('experimental-webgl'))
    );
  } catch {
    return false;
  }
}

export default function Home() {
  const [loading, setLoading] = useState(true);
  const [webglSupported] = useState(() => isWebGLAvailable());
  const lenisRef = useRef<Lenis | null>(null);

  // Initialize Lenis smooth scroll
  useEffect(() => {
    const lenis = new Lenis({ lerp: 0.05, smoothWheel: true });
    lenisRef.current = lenis;

    let rafId: number;
    function raf(time: number) {
      lenis.raf(time);
      rafId = requestAnimationFrame(raf);
    }
    rafId = requestAnimationFrame(raf);

    return () => {
      cancelAnimationFrame(rafId);
      lenis.destroy();
    };
  }, []);

  // Scroll to top on refresh
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <>
      <Cursor />
      
      <AnimatePresence mode="wait">
        {loading && <Loader key="loader" onComplete={() => setLoading(false)} />}
      </AnimatePresence>

      <div className={`transition-opacity duration-1000 ${loading ? 'opacity-0 h-screen overflow-hidden' : 'opacity-100'}`}>
        <Navbar />
        <CupcakeRain />
        
        {/* Fixed 3D background behind sections 2-4 */}
        {webglSupported && (
          <div className="fixed inset-0 z-0 pointer-events-none opacity-40">
            <div className="w-full h-full" style={{ mixBlendMode: 'multiply' }}>
              <WebGLErrorBoundary>
                <Canvas>
                  <DessertUniverse />
                </Canvas>
              </WebGLErrorBoundary>
            </div>
          </div>
        )}

        <main className="relative z-10">
          <HeroSection />
          <ChapterOne />
          <ChapterTwo />
          <SignatureCollection />
          <InteractiveShowcase />
          <IngredientsUniverse />
          <Testimonials />
          <OrderJourney />
          <InstagramMarquee />
        </main>

        <Footer />
      </div>
    </>
  );
}
