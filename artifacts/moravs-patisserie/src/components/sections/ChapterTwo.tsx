import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Clock, Sun, Sparkles } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

export function ChapterTwo() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);
  const cardsRef = useRef<HTMLDivElement>(null);
  const counter1Ref = useRef<HTMLSpanElement>(null);
  const counter2Ref = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    if (!sectionRef.current) return;

    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: sectionRef.current,
        start: 'top 70%',
      }
    });

    tl.fromTo(titleRef.current,
      { y: 50, opacity: 0 },
      { y: 0, opacity: 1, duration: 1, ease: 'power3.out' }
    );

    if (cardsRef.current) {
      gsap.fromTo(cardsRef.current.children,
        { y: 50, opacity: 0 },
        { 
          y: 0, 
          opacity: 1, 
          duration: 0.8, 
          stagger: 0.2, 
          ease: 'power3.out',
          scrollTrigger: {
            trigger: cardsRef.current,
            start: 'top 80%'
          }
        }
      );
    }

    // Counter animation
    ScrollTrigger.create({
      trigger: sectionRef.current,
      start: 'top 50%',
      onEnter: () => {
        gsap.to({ val: 0 }, {
          val: 47,
          duration: 2,
          ease: 'power2.out',
          onUpdate: function() {
            if (counter1Ref.current) counter1Ref.current.innerHTML = Math.floor(this.targets()[0].val).toString();
          }
        });
        gsap.to({ val: 0 }, {
          val: 312,
          duration: 2.5,
          ease: 'power2.out',
          onUpdate: function() {
            if (counter2Ref.current) counter2Ref.current.innerHTML = Math.floor(this.targets()[0].val).toString();
          }
        });
      }
    });

    // Steam animation
    gsap.to('.steam-path', {
      y: -20,
      opacity: 0,
      duration: 2,
      stagger: 0.5,
      repeat: -1,
      ease: 'power1.inOut'
    });

  }, []);

  return (
    <section ref={sectionRef} className="py-32 bg-[#2C1810] text-[var(--cream)] relative overflow-hidden">
      <div className="container mx-auto px-6 md:px-12 text-center">
        
        <div className="mb-24 relative inline-block">
          <svg width="60" height="60" viewBox="0 0 100 100" className="mx-auto mb-6 opacity-50">
            <path className="steam-path" d="M30,80 Q40,60 30,40 T40,10" fill="none" stroke="var(--gold)" strokeWidth="3" strokeLinecap="round" />
            <path className="steam-path" d="M50,90 Q60,70 50,50 T60,20" fill="none" stroke="var(--gold)" strokeWidth="3" strokeLinecap="round" />
            <path className="steam-path" d="M70,80 Q80,60 70,40 T80,10" fill="none" stroke="var(--gold)" strokeWidth="3" strokeLinecap="round" />
            <path d="M20,80 Q50,100 80,80" fill="none" stroke="var(--latte)" strokeWidth="4" strokeLinecap="round" />
          </svg>
          <h2 ref={titleRef} className="font-serif italic font-medium text-3xl md:text-[8vw] leading-tight">
            Fresh Every Morning
          </h2>
        </div>

        <div ref={cardsRef} className="grid grid-cols-1 md:grid-cols-3 gap-12 md:gap-8 max-w-5xl mx-auto mb-32">
          <div className="flex flex-col items-center">
            <Sun className="w-8 h-8 text-[var(--gold)] mb-6" />
            <h3 className="font-sans text-2xl font-light tracking-widest mb-4">5:00 AM</h3>
            <p className="font-editorial text-xl italic text-[var(--latte)]">Ovens preheat, butter softens.</p>
          </div>
          <div className="flex flex-col items-center">
            <Clock className="w-8 h-8 text-[var(--gold)] mb-6" />
            <h3 className="font-sans text-2xl font-light tracking-widest mb-4">7:30 AM</h3>
            <p className="font-editorial text-xl italic text-[var(--latte)]">First layers baked, ganache whipped.</p>
          </div>
          <div className="flex flex-col items-center">
            <Sparkles className="w-8 h-8 text-[var(--gold)] mb-6" />
            <h3 className="font-sans text-2xl font-light tracking-widest mb-4">9:00 AM</h3>
            <p className="font-editorial text-xl italic text-[var(--latte)]">Final gold leaf placed. Ready.</p>
          </div>
        </div>

        <div className="border-t border-white/10 pt-16 grid grid-cols-2 max-w-2xl mx-auto">
          <div>
            <div className="font-serif text-5xl md:text-7xl font-light text-[var(--gold)] mb-2">
              <span ref={counter1Ref}>0</span>+
            </div>
            <div className="font-sans text-sm tracking-widest uppercase text-[var(--latte)]">Daily Orders</div>
          </div>
          <div>
            <div className="font-serif text-5xl md:text-7xl font-light text-[var(--gold)] mb-2">
              <span ref={counter2Ref}>0</span>k
            </div>
            <div className="font-sans text-sm tracking-widest uppercase text-[var(--latte)]">Smiles Created</div>
          </div>
        </div>

      </div>
    </section>
  );
}
