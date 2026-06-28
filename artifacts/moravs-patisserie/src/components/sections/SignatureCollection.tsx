import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import sig1Img from '../../assets/sig-1.jpg';
import sig2Img from '../../assets/sig-2.jpg';
import sig3Img from '../../assets/sig-3.jpg';
import sig4Img from '../../assets/sig-4.jpg';
import sig5Img from '../../assets/sig-5.jpg';
import sig6Img from '../../assets/sig-6.jpg';

gsap.registerPlugin(ScrollTrigger);

const cakes = [
  { id: '01', name: 'Dark Noir', desc: 'Belgian dark chocolate layer cake with gold leaf decoration.', img: sig1Img },
  { id: '02', name: 'Rose Chiffon', desc: 'Strawberry chiffon cake with fresh roses and cream frosting.', img: sig2Img },
  { id: '03', name: 'Mango Soleil', desc: 'Mango mousse entremet with mirror glaze, modern pastry art.', img: sig3Img },
  { id: '04', name: 'Classic Tiramisu', desc: 'Classic tiramisu in elegant glass, espresso beans, cocoa dusting.', img: sig4Img },
  { id: '05', name: 'Berry Glaze', desc: 'Blueberry cheesecake with glazed berries on white crisp base.', img: sig5Img },
  { id: '06', name: 'Opera L\'Amour', desc: 'Opera cake slice showing perfect layers, dramatic espresso notes.', img: sig6Img }
];

export function SignatureCollection() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const scrollWrapperRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // Only apply horizontal scroll on desktop
    const isDesktop = window.innerWidth >= 768;
    
    if (isDesktop && sectionRef.current && scrollWrapperRef.current) {
      const scrollWidth = scrollWrapperRef.current.scrollWidth;
      const windowWidth = window.innerWidth;
      
      const tl = gsap.to(scrollWrapperRef.current, {
        x: () => -(scrollWidth - windowWidth),
        ease: 'none',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top top',
          end: () => `+=${scrollWidth}`,
          scrub: 1,
          pin: true,
          invalidateOnRefresh: true,
        }
      });
      
      return () => {
        tl.kill();
        ScrollTrigger.getAll().forEach(t => t.kill());
      };
    }

    return undefined;
  }, []);

  return (
    <section id="collection" ref={sectionRef} className="py-20 md:py-0 md:h-screen bg-[var(--espresso)] text-[var(--cream)] flex flex-col justify-center overflow-hidden">
      
      <div className="container mx-auto px-6 md:px-12 mb-12 md:mb-0 md:absolute md:top-24 md:left-0 z-10 pointer-events-none">
        <h2 className="font-serif text-4xl md:text-6xl font-light text-[var(--gold)]">
          Signature <span className="italic">Collection</span>
        </h2>
      </div>

      <div 
        ref={scrollWrapperRef} 
        className="flex flex-col md:flex-row gap-12 md:gap-24 px-6 md:px-[20vw] md:h-[70vh] items-center"
      >
        {cakes.map((cake) => (
          <div key={cake.id} className="w-full md:w-[400px] flex-shrink-0 flex flex-col group cake-hover">
            <div className="overflow-hidden rounded-t-[100px] rounded-b-lg mb-6 relative aspect-[3/4]">
              <img 
                src={cake.img} 
                alt={cake.name}
                className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-black/20 group-hover:bg-transparent transition-colors duration-700" />
            </div>
            
            <div className="flex gap-4 items-start">
              <span className="font-sans text-xl text-[var(--gold)] font-light leading-none pt-2">
                {cake.id}
              </span>
              <div>
                <h3 className="font-serif text-3xl mb-2 group-hover:text-[var(--gold)] transition-colors">
                  {cake.name}
                </h3>
                <p className="font-editorial text-lg text-[var(--latte)] italic mb-6">
                  {cake.desc}
                </p>
                <button onClick={() => document.getElementById('order')?.scrollIntoView({behavior: 'smooth'})} className="font-sans text-sm uppercase tracking-widest border-b border-[var(--gold)] pb-1 hover:text-[var(--gold)] transition-colors">
                  Order Now
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
