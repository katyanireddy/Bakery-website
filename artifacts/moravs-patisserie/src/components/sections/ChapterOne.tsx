import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import ingredientsImg from '../../assets/ingredients.jpg';

gsap.registerPlugin(ScrollTrigger);

export function ChapterOne() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const textRef = useRef<HTMLDivElement>(null);
  const imageRef = useRef<HTMLImageElement>(null);
  const word1Ref = useRef<HTMLHeadingElement>(null);
  const word2Ref = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    if (!sectionRef.current) return;

    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: sectionRef.current,
        start: 'top 60%',
      }
    });

    tl.fromTo(word1Ref.current, 
      { y: 100, opacity: 0 },
      { y: 0, opacity: 1, duration: 1, ease: 'power3.out' }
    )
    .fromTo(word2Ref.current,
      { y: 100, opacity: 0 },
      { y: 0, opacity: 1, duration: 1, ease: 'power3.out' },
      '-=0.8'
    )
    .fromTo(textRef.current,
      { y: 50, opacity: 0 },
      { y: 0, opacity: 1, duration: 1, ease: 'power3.out' },
      '-=0.6'
    )
    .fromTo(imageRef.current,
      { clipPath: 'inset(100% 0 0 0)' },
      { clipPath: 'inset(0% 0 0 0)', duration: 1.5, ease: 'power4.inOut' },
      '-=1'
    );

    return () => { tl.kill(); };
  }, []);

  return (
    <section id="story" ref={sectionRef} className="py-32 md:py-48 bg-[var(--ivory)] text-foreground relative overflow-hidden">
      <div className="container mx-auto px-6 md:px-12">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
          
          <div className="order-2 md:order-1 flex flex-col justify-center">
            <h2 className="mb-12 flex flex-col">
              <span ref={word1Ref} className="font-serif font-black text-[10vw] md:text-[8vw] leading-none text-[#2C1810]">
                The Art
              </span>
              <span ref={word2Ref} className="font-serif italic font-black text-[10vw] md:text-[8vw] leading-none text-gold-gradient ml-0 md:ml-16">
                of Baking.
              </span>
            </h2>

            <div ref={textRef} className="max-w-md ml-0 md:ml-12 border-l-2 border-[var(--gold)] pl-8">
              <p className="font-editorial text-2xl md:text-3xl text-[#4A2C17] italic leading-relaxed mb-6">
                As simple ingredients become unforgettable memories.
              </p>
              <p className="font-sans font-light text-[#8B6241] tracking-wide leading-loose">
                Every creation is a love letter written in flour, butter, and Belgian chocolate. We do not just bake cakes; we architect moments of pure joy, layer by meticulous layer.
              </p>
            </div>
          </div>

          <div className="order-1 md:order-2 flex justify-center md:justify-end relative">
            <div className="w-full max-w-[400px] aspect-[3/4] relative">
              <img 
                ref={imageRef}
                src={ingredientsImg} 
                alt="Artisan baking ingredients" 
                className="w-full h-full object-cover rounded-t-[200px] rounded-b-3xl shadow-2xl"
              />
              
              {/* Floating decorative elements — desktop only */}
              <div className="hidden md:block absolute -left-12 top-1/4 font-editorial italic text-2xl text-[var(--latte)] -rotate-90 origin-bottom-left">
                Meticulous Craft
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
