import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X } from 'lucide-react';
import feat1Img from '../../assets/feat-1.jpg';
import feat2Img from '../../assets/feat-2.jpg';
import feat3Img from '../../assets/feat-3.jpg';
import feat4Img from '../../assets/feat-4.jpg';

const featuredCakes = [
  { 
    id: 1, 
    name: 'Truffle Royale', 
    story: 'Our darkest, most intense creation. Inspired by midnight walks in Brussels, this cake uses 70% dark Belgian couverture folded into a whipped ganache that melts on the tongue.',
    ingredients: ['70% Belgian Dark Chocolate', 'Dutch Cocoa', 'Madagascar Vanilla', 'Gold Leaf'],
    price: '₹2,400 - ₹4,500',
    img: feat1Img 
  },
  { 
    id: 2, 
    name: 'Vanilla Cloud', 
    story: 'A masterclass in restraint. We source our vanilla pods directly from Madagascar, infusing them into a feather-light eggless sponge that feels like eating a sweetened cloud.',
    ingredients: ['Madagascar Vanilla Bean', 'Cultured Butter', 'White Chocolate Curls', 'Edible Pearls'],
    price: '₹1,800 - ₹3,200',
    img: feat2Img 
  },
  { 
    id: 3, 
    name: 'Rose & Raspberry', 
    story: 'Romance encapsulated. Layers of delicate pink sponge soaked in pure rose water, layered with a tart raspberry compote to cut through the sweetness perfectly.',
    ingredients: ['Organic Rose Water', 'Wild Raspberries', 'Pistachio Dust', 'White Chocolate'],
    price: '₹2,100 - ₹4,000',
    img: feat3Img 
  },
  { 
    id: 4, 
    name: 'Pistachio Emerald', 
    story: 'Nutty, rich, and unmistakably premium. We roast Iranian pistachios to release their oils before blending them into a smooth white chocolate mousse.',
    ingredients: ['Iranian Pistachios', 'White Chocolate', 'Almond Flour', 'Cardamom'],
    price: '₹2,600 - ₹4,800',
    img: feat4Img 
  }
];

export function InteractiveShowcase() {
  const [selectedId, setSelectedId] = useState<number | null>(null);

  const selectedCake = featuredCakes.find(c => c.id === selectedId);

  return (
    <section className="py-32 bg-[var(--cream)] relative">
      <div className="container mx-auto px-6 md:px-12">
        <div className="text-center mb-20">
          <h2 className="font-serif text-5xl md:text-6xl font-light text-[#2C1810]">
            The <span className="italic">Classics</span>
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12">
          {featuredCakes.map((cake) => (
            <motion.div 
              key={cake.id}
              className="bg-[#2C1810] rounded-2xl overflow-hidden cursor-pointer group shadow-xl"
              whileHover={{ y: -8, boxShadow: '0 25px 50px -12px rgba(44, 24, 16, 0.25)' }}
              transition={{ type: 'spring', stiffness: 300 }}
              onClick={() => setSelectedId(cake.id)}
            >
              <div className="aspect-[4/3] relative overflow-hidden">
                <img 
                  src={cake.img} 
                  alt={cake.name}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-60 group-hover:opacity-80 transition-opacity" />
                <div className="absolute bottom-0 left-0 w-full p-8 text-[var(--cream)]">
                  <h3 className="font-serif text-3xl mb-2">{cake.name}</h3>
                  <p className="font-sans text-sm uppercase tracking-widest text-[var(--gold)] flex items-center gap-2">
                    Discover <span className="transition-transform group-hover:translate-x-2">→</span>
                  </p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      <AnimatePresence>
        {selectedId && selectedCake && (
          <motion.div 
            className="fixed inset-0 z-[9999] bg-[var(--ivory)] flex flex-col md:flex-row"
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 50 }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          >
            <button 
              onClick={() => setSelectedId(null)}
              className="absolute top-6 right-6 md:right-12 z-10 w-12 h-12 bg-white/20 backdrop-blur-md rounded-full flex items-center justify-center text-[#2C1810] hover:bg-[#2C1810] hover:text-white transition-colors"
            >
              <X size={24} />
            </button>

            <div className="w-full md:w-1/2 h-1/2 md:h-full">
              <img src={selectedCake.img} alt={selectedCake.name} className="w-full h-full object-cover" />
            </div>
            
            <div className="w-full md:w-1/2 h-1/2 md:h-full p-6 md:p-24 flex flex-col justify-center overflow-y-auto">
              <h2 className="font-serif text-3xl md:text-7xl font-light text-[#2C1810] mb-4 md:mb-8">{selectedCake.name}</h2>
              
              <p className="font-editorial text-lg md:text-2xl text-[var(--mocha)] italic leading-relaxed mb-6 md:mb-12">
                "{selectedCake.story}"
              </p>

              <div className="mb-12">
                <h4 className="font-sans text-sm uppercase tracking-widest text-[#2C1810] mb-4">Core Ingredients</h4>
                <ul className="grid grid-cols-2 gap-y-3 font-sans font-light text-[#4A2C17]">
                  {selectedCake.ingredients.map((ing, i) => (
                    <li key={i} className="flex items-center gap-2">
                      <div className="w-1 h-1 bg-[var(--gold)] rounded-full" /> {ing}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="flex items-center justify-between border-t border-[#2C1810]/10 pt-8 mt-auto">
                <div>
                  <div className="font-sans text-xs uppercase tracking-widest text-[#8B6241] mb-1">Starting from</div>
                  <div className="font-serif text-2xl text-[#2C1810]">{selectedCake.price}</div>
                </div>
                <button onClick={() => {
                  setSelectedId(null);
                  setTimeout(() => document.getElementById('order')?.scrollIntoView({behavior: 'smooth'}), 500);
                }} className="px-8 py-4 bg-[#2C1810] text-[var(--cream)] rounded-full font-sans text-sm uppercase tracking-widest hover:bg-[var(--gold)] hover:text-[#2C1810] transition-colors">
                  Order This Cake
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
