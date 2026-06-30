import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import sig1Img from '../../assets/sig-1.jpg';
import sig2Img from '../../assets/sig-2.jpg';
import sig3Img from '../../assets/sig-3.jpg';
import sig4Img from '../../assets/sig-4.jpg';

const sigImages = [sig1Img, sig2Img, sig3Img, sig4Img];

export function OrderJourney() {
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    occasion: '',
    cake: '',
    size: '',
    message: ''
  });

  const occasions = ['Birthday', 'Wedding', 'Anniversary', 'Baby Shower', 'Corporate', 'Just Because'];
  const cakes = ['Dark Noir', 'Rose Chiffon', 'Mango Soleil', 'Classic Tiramisu'];
  const sizes = [
    { id: '500g', label: 'Petite', serves: '4-6 people', price: 1200 },
    { id: '1kg', label: 'Classic', serves: '8-10 people', price: 2400 },
    { id: '2kg', label: 'Grand', serves: '15-20 people', price: 4500 }
  ];

  const nextStep = () => setStep(s => Math.min(s + 1, 5));
  const prevStep = () => setStep(s => Math.max(s - 1, 1));

  const slideVariants = {
    enter: (direction: number) => ({
      x: direction > 0 ? 1000 : -1000,
      opacity: 0
    }),
    center: {
      zIndex: 1,
      x: 0,
      opacity: 1
    },
    exit: (direction: number) => ({
      zIndex: 0,
      x: direction < 0 ? 1000 : -1000,
      opacity: 0
    })
  };

  const getPrice = () => {
    const sizeObj = sizes.find(s => s.id === formData.size);
    return sizeObj ? sizeObj.price : 0;
  };

  return (
    <section id="order" className="py-32 bg-[var(--ivory)] relative overflow-hidden">
      <div className="container mx-auto px-6 md:px-12 max-w-4xl">
        
        <div className="text-center mb-16">
          <h2 className="font-serif text-5xl md:text-6xl text-[#2C1810] font-light mb-6">
            Begin Your <span className="italic text-[var(--gold)]">Story</span>
          </h2>
          
          {/* Progress Line */}
          <div className="w-full h-[1px] bg-[#2C1810]/10 relative mt-12">
            <motion.div 
              className="absolute top-0 left-0 h-full bg-[var(--gold)]"
              initial={{ width: 0 }}
              animate={{ width: `${(step / 5) * 100}%` }}
              transition={{ duration: 0.5, ease: 'easeInOut' }}
            />
          </div>
          <div className="flex justify-between mt-4 font-sans text-xs uppercase tracking-widest text-[#8B6241]">
            <span>Occasion</span>
            <span>Flavor</span>
            <span>Size</span>
            <span>Message</span>
            <span>Review</span>
          </div>
        </div>

        <div className="relative min-h-[480px] md:min-h-[400px]">
          <AnimatePresence mode="wait" custom={1}>
            
            {step === 1 && (
              <motion.div key="step1" variants={slideVariants} initial="enter" animate="center" exit="exit" className="absolute inset-0">
                <h3 className="font-editorial text-3xl italic text-[#4A2C17] text-center mb-12">What are we celebrating?</h3>
                <div className="flex flex-wrap justify-center gap-4">
                  {occasions.map(occ => (
                    <button
                      key={occ}
                      onClick={() => setFormData({...formData, occasion: occ})}
                      className={`px-8 py-4 rounded-full font-sans text-sm uppercase tracking-widest transition-all duration-300 ${
                        formData.occasion === occ 
                          ? 'bg-[#2C1810] text-[var(--cream)] shadow-xl' 
                          : 'bg-white text-[#2C1810] hover:bg-[#2C1810]/5'
                      }`}
                    >
                      {occ}
                    </button>
                  ))}
                </div>
              </motion.div>
            )}

            {step === 2 && (
              <motion.div key="step2" variants={slideVariants} initial="enter" animate="center" exit="exit" className="absolute inset-0">
                <h3 className="font-editorial text-3xl italic text-[#4A2C17] text-center mb-12">Choose your flavor profile</h3>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
                  {cakes.map((cake, i) => (
                    <button
                      key={cake}
                      onClick={() => setFormData({...formData, cake})}
                      className={`group flex flex-col items-center text-left transition-all duration-300 ${formData.cake === cake ? 'scale-105' : 'hover:scale-105'}`}
                    >
                      <div className={`w-full aspect-square rounded-2xl overflow-hidden mb-4 border-4 ${formData.cake === cake ? 'border-[var(--gold)]' : 'border-transparent'}`}>
                        <img src={sigImages[i]} alt={cake} className="w-full h-full object-cover" />
                      </div>
                      <span className="font-serif text-xl text-[#2C1810]">{cake}</span>
                    </button>
                  ))}
                </div>
              </motion.div>
            )}

            {step === 3 && (
              <motion.div key="step3" variants={slideVariants} initial="enter" animate="center" exit="exit" className="absolute inset-0">
                <h3 className="font-editorial text-3xl italic text-[#4A2C17] text-center mb-12">How many guests?</h3>
                <div className="flex flex-col md:flex-row justify-center gap-8">
                  {sizes.map(size => (
                    <button
                      key={size.id}
                      onClick={() => setFormData({...formData, size: size.id})}
                      className={`relative p-8 rounded-2xl border transition-all duration-300 w-full md:w-64 text-center ${
                        formData.size === size.id 
                          ? 'bg-[#2C1810] border-[#2C1810] text-[var(--cream)] shadow-2xl scale-105' 
                          : 'bg-white border-[#2C1810]/10 text-[#2C1810] hover:border-[#2C1810]/30'
                      }`}
                    >
                      <div className="font-serif text-3xl mb-2">{size.label}</div>
                      <div className={`font-sans text-sm uppercase tracking-widest mb-6 ${formData.size === size.id ? 'text-[var(--gold)]' : 'text-[#8B6241]'}`}>
                        {size.id}
                      </div>
                      <div className="font-editorial italic text-lg opacity-80">Serves {size.serves}</div>
                    </button>
                  ))}
                </div>
              </motion.div>
            )}

            {step === 4 && (
              <motion.div key="step4" variants={slideVariants} initial="enter" animate="center" exit="exit" className="absolute inset-0">
                <h3 className="font-editorial text-3xl italic text-[#4A2C17] text-center mb-12">A personal touch</h3>
                <div className="max-w-2xl mx-auto">
                  <textarea
                    value={formData.message}
                    onChange={(e) => setFormData({...formData, message: e.target.value})}
                    placeholder="Write a message to pipe on the cake..."
                    className="w-full bg-white rounded-2xl p-8 font-editorial text-2xl italic text-[#2C1810] border-2 border-transparent focus:border-[var(--gold)] outline-none resize-none min-h-[200px] shadow-sm transition-colors"
                  />
                  <p className="text-center font-sans text-xs text-[#8B6241] uppercase tracking-widest mt-4">Keep it short and sweet (max 30 chars recommended)</p>
                </div>
              </motion.div>
            )}

            {step === 5 && (
              <motion.div key="step5" variants={slideVariants} initial="enter" animate="center" exit="exit" className="absolute inset-0">
                <h3 className="font-editorial text-3xl italic text-[#4A2C17] text-center mb-12">Your Creation</h3>
                <div className="max-w-2xl mx-auto bg-white p-6 md:p-12 rounded-3xl shadow-xl">
                  <div className="grid grid-cols-2 gap-y-8 mb-8 border-b border-[#2C1810]/10 pb-8">
                    <div>
                      <div className="font-sans text-xs uppercase tracking-widest text-[#8B6241] mb-2">Occasion</div>
                      <div className="font-serif text-2xl text-[#2C1810]">{formData.occasion || 'Not selected'}</div>
                    </div>
                    <div>
                      <div className="font-sans text-xs uppercase tracking-widest text-[#8B6241] mb-2">Flavor</div>
                      <div className="font-serif text-2xl text-[#2C1810]">{formData.cake || 'Not selected'}</div>
                    </div>
                    <div>
                      <div className="font-sans text-xs uppercase tracking-widest text-[#8B6241] mb-2">Size</div>
                      <div className="font-serif text-2xl text-[#2C1810]">{formData.size || 'Not selected'}</div>
                    </div>
                    <div>
                      <div className="font-sans text-xs uppercase tracking-widest text-[#8B6241] mb-2">Message</div>
                      <div className="font-editorial italic text-xl text-[#2C1810]">"{formData.message || 'None'}"</div>
                    </div>
                  </div>
                  
                  <div className="flex justify-between items-end">
                    <div>
                      <div className="font-sans text-xs uppercase tracking-widest text-[#8B6241] mb-2">Estimated Total</div>
                      <div className="font-serif text-4xl text-[var(--gold)]">
                        ₹{getPrice().toLocaleString()}
                      </div>
                    </div>
                    <button className="px-8 py-4 bg-[#2C1810] text-[var(--cream)] rounded-full font-sans text-sm uppercase tracking-widest hover:bg-[var(--gold)] hover:text-[#2C1810] transition-colors">
                      Complete Order
                    </button>
                  </div>
                </div>
              </motion.div>
            )}

          </AnimatePresence>
        </div>

        {/* Navigation Buttons */}
        <div className="flex justify-center items-center gap-8 mt-16 pt-8 border-t border-[#2C1810]/10">
          {step > 1 && (
            <button onClick={prevStep} className="font-sans text-sm uppercase tracking-widest text-[#8B6241] hover:text-[#2C1810] transition-colors">
              ← Back
            </button>
          )}
          {step < 5 && (
            <button 
              onClick={nextStep} 
              disabled={
                (step === 1 && !formData.occasion) || 
                (step === 2 && !formData.cake) || 
                (step === 3 && !formData.size)
              }
              className="px-8 py-4 border border-[var(--gold)] text-[#2C1810] rounded-full font-sans text-sm uppercase tracking-widest hover:bg-[var(--gold)] hover:text-white transition-all disabled:opacity-30 disabled:hover:bg-transparent disabled:hover:text-[#2C1810] disabled:cursor-not-allowed"
            >
              Continue →
            </button>
          )}
        </div>

      </div>
    </section>
  );
}
