import { Footer } from './Footer';
import insta1Img from '../../assets/insta-1.jpg';
import insta2Img from '../../assets/insta-2.jpg';
import insta3Img from '../../assets/insta-3.jpg';
import insta4Img from '../../assets/insta-4.jpg';

export function InstagramMarquee() {
  const imagesRow1 = [
    insta1Img,
    insta2Img,
    insta3Img,
    insta4Img,
    insta1Img, // Duplicate for seamless loop
  ];

  const imagesRow2 = [
    insta3Img,
    insta4Img,
    insta1Img,
    insta2Img,
    insta3Img, // Duplicate
  ];

  return (
    <section className="bg-[var(--ivory)] overflow-hidden py-16">
      
      <div className="text-center mb-12">
        <p className="font-sans text-sm uppercase tracking-widest text-[#8B6241] mb-2">Follow our journey</p>
        <h3 className="font-serif text-3xl italic text-[#2C1810]">@moravspatisserie</h3>
      </div>

      <div className="flex flex-col gap-6 group">
        {/* Row 1 - Moves Left */}
        <div className="flex gap-6 w-max animate-[marqueeLeft_30s_linear_infinite] group-hover:[animation-play-state:paused]">
          {[...imagesRow1, ...imagesRow1].map((src, i) => (
            <div key={i} className="w-[200px] h-[200px] md:w-[300px] md:h-[300px] rounded-2xl overflow-hidden flex-shrink-0 cursor-pointer relative">
              <img src={src} alt="Instagram" className="w-full h-full object-cover transition-transform duration-700 hover:scale-110" />
              <div className="absolute inset-0 bg-black/40 opacity-0 hover:opacity-100 transition-opacity flex items-center justify-center">
                <span className="text-white text-3xl">♥</span>
              </div>
            </div>
          ))}
        </div>

        {/* Row 2 - Moves Right */}
        <div className="flex gap-6 w-max animate-[marqueeRight_35s_linear_infinite] group-hover:[animation-play-state:paused] -ml-[300px]">
          {[...imagesRow2, ...imagesRow2].map((src, i) => (
            <div key={i} className="w-[200px] h-[200px] md:w-[300px] md:h-[300px] rounded-2xl overflow-hidden flex-shrink-0 cursor-pointer relative">
              <img src={src} alt="Instagram" className="w-full h-full object-cover transition-transform duration-700 hover:scale-110" />
              <div className="absolute inset-0 bg-black/40 opacity-0 hover:opacity-100 transition-opacity flex items-center justify-center">
                <span className="text-white text-3xl">♥</span>
              </div>
            </div>
          ))}
        </div>
      </div>
      
      <style>{`
        @keyframes marqueeLeft {
          0% { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }
        @keyframes marqueeRight {
          0% { transform: translateX(-50%); }
          100% { transform: translateX(0); }
        }
      `}</style>
    </section>
  );
}
