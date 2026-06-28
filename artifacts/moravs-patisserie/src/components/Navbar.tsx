import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [showChef, setShowChef] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 100);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      window.scrollTo({ top: el.offsetTop, behavior: 'smooth' });
    }
  };

  return (
    <motion.nav
      className={`fixed top-0 left-0 w-full z-50 transition-colors duration-500 ${
        scrolled ? 'bg-[#2C1810]/90 backdrop-blur-md py-4' : 'bg-transparent py-6'
      }`}
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.8, delay: 3 }}
    >
      <div className="container mx-auto px-6 md:px-12 flex items-center justify-between">
        {/* Logo */}
        <div 
          className="relative text-3xl font-serif italic font-bold text-[var(--gold)] cursor-pointer"
          onMouseEnter={() => setShowChef(true)}
          onMouseLeave={() => setShowChef(false)}
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
        >
          M
          <AnimatePresence>
            {showChef && (
              <motion.div
                className="absolute -top-4 -right-4 text-xl"
                initial={{ opacity: 0, scale: 0.5, rotate: -20 }}
                animate={{ opacity: 1, scale: 1, rotate: [0, 20, -20, 20, 0] }}
                exit={{ opacity: 0, scale: 0.5 }}
                transition={{ duration: 0.5 }}
              >
                👨‍🍳
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Links */}
        <div className="hidden md:flex items-center gap-8 font-sans text-sm uppercase tracking-widest text-[var(--cream)]">
          <button onClick={() => scrollTo('collection')} className="hover:text-[var(--gold)] transition-colors view-hover">Collection</button>
          <button onClick={() => scrollTo('story')} className="hover:text-[var(--gold)] transition-colors view-hover">Story</button>
          <button onClick={() => scrollTo('order')} className="hover:text-[var(--gold)] transition-colors view-hover">Order</button>
          <button onClick={() => scrollTo('footer')} className="hover:text-[var(--gold)] transition-colors view-hover">Find Us</button>
        </div>

        {/* CTA */}
        <button 
          onClick={() => scrollTo('order')}
          className="px-6 py-2 rounded-full border border-[var(--gold)] text-[var(--gold)] font-sans text-sm uppercase tracking-wider hover:bg-[var(--gold)] hover:text-[#2C1810] transition-colors"
        >
          Order Now
        </button>
      </div>
    </motion.nav>
  );
}
