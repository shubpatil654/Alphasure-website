import React, { useState, useEffect, useLayoutEffect, useRef } from 'react';
import TrustBar from './TrustBar';

const ROTATING_WORDS = ['Compliance', 'Accounting', 'Incorporation'];

export default function Hero({ onOpenModal }) {
  const [{ active: wordIndex, prev: prevIndex }, setWordState] = useState({
    active: 0,
    prev: -1
  });
  const wordRefs = useRef([]);
  const [slotWidth, setSlotWidth] = useState(null);

  // Smooth continuous USP word rotation
  useEffect(() => {
    const wordInterval = setInterval(() => {
      setWordState((state) => ({
        prev: state.active,
        active: (state.active + 1) % ROTATING_WORDS.length
      }));
    }, 3000);

    return () => clearInterval(wordInterval);
  }, []);

  // Measure active word width so "Simplified" glides smoothly to hug each word naturally
  useLayoutEffect(() => {
    const measure = () => {
      const el = wordRefs.current[wordIndex];
      if (el) {
        setSlotWidth(Math.ceil(el.getBoundingClientRect().width));
      }
    };
    measure();
    document.fonts?.ready?.then(measure);
    window.addEventListener('resize', measure);
    return () => window.removeEventListener('resize', measure);
  }, [wordIndex]);

  return (
    <section className="relative min-h-[600px] sm:min-h-[640px] lg:min-h-[80vh] w-full flex flex-col justify-between items-center overflow-hidden pt-32 sm:pt-36 md:pt-40 pb-8 sm:pb-10 lg:pb-12 select-none">
      
      {/* ================= BACKGROUND: LIVE MOUNTAIN VIDEO ================= */}
      <div className="absolute inset-0 w-full h-full overflow-hidden pointer-events-none select-none z-0">
        <video
          autoPlay
          loop
          muted
          playsInline
          poster="/images/hero-mountain.jpg"
          className="w-full h-full object-cover object-[40%_center] sm:object-center md:object-[center_top] -scale-x-100 filter brightness-[1.0] contrast-[1.02]"
        >
          <source src="/videos/hero-bg.mp4" type="video/mp4" />
        </video>

        {/* Light left-to-right black gradient for clean text legibility over original video brightness */}
        <div className="absolute inset-0 bg-gradient-to-r from-black/45 via-black/20 to-transparent z-[1] pointer-events-none" />
      </div>

      {/* ================= HERO CONTENT (CENTER-ALIGNED) ================= */}
      <div className="relative z-10 w-full max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8 text-center flex-1 flex flex-col items-center justify-center py-4">
        
        <div className="w-full max-w-5xl mx-auto text-center">
          
          {/* Main Highlighted USP Headline: Compliance / Accounting / Incorporation Simplified (Single Line) */}
          <h1 className="alpha-display font-black tracking-tight flex flex-col sm:flex-row items-center sm:items-baseline justify-center gap-y-0.5 sm:gap-x-3.5 md:gap-x-4 text-center">
            {/* Dynamic-width word slot that glides smoothly to match each word's natural width */}
            <span
              className="relative inline-block overflow-hidden py-2 -my-2 align-baseline transition-[width] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]"
              style={slotWidth ? { width: `${slotWidth}px` } : undefined}
            >
              {/* Keeps exact baseline and line-height */}
              <span className="invisible select-none pointer-events-none whitespace-nowrap font-black" aria-hidden="true">
                {ROTATING_WORDS[wordIndex]}
              </span>

              {ROTATING_WORDS.map((word, idx) => {
                const isActive = idx === wordIndex;
                const isExiting = idx === prevIndex;

                return (
                  <span
                    key={word}
                    ref={(el) => {
                      wordRefs.current[idx] = el;
                    }}
                    aria-hidden={!isActive}
                    className={`absolute left-0 top-2 text-center sm:text-left text-[#FA5A16] font-black whitespace-nowrap will-change-transform ${
                      isActive || isExiting
                        ? 'transition-[transform,opacity,filter] duration-700 ease-[cubic-bezier(0.22,1,0.36,1)]'
                        : 'transition-none'
                    } ${
                      isActive
                        ? 'translate-y-0 opacity-100 blur-0'
                        : isExiting
                          ? '-translate-y-[115%] opacity-0 blur-[2px]'
                          : 'translate-y-[115%] opacity-0 blur-[2px]'
                    }`}
                  >
                    {word}
                  </span>
                );
              })}
            </span>

            <span className="text-white font-extrabold whitespace-nowrap shrink-0 text-shadow-hero">
              Simplified
            </span>
          </h1>

          {/* Subheading */}
          <p className="mt-3 sm:mt-4 md:mt-5 text-lg xs:text-xl sm:text-2xl md:text-[26px] lg:text-[30px] font-semibold text-white/95 tracking-tight text-shadow-hero max-w-3xl mx-auto leading-snug text-center">
            Helping Businesses Scale New Heights!
          </p>

          {/* Call to Action Buttons */}
          <div className="mt-6 sm:mt-7 md:mt-8 flex flex-col xs:flex-row sm:flex-row items-center justify-center gap-3 sm:gap-4 md:gap-5 w-full max-w-xs sm:max-w-none mx-auto">
            <a
              href="#services"
              className="alpha-btn inline-flex items-center justify-center w-full sm:w-auto bg-[#FA5A16] hover:bg-[#e04806] text-white px-7 sm:px-9 py-3 rounded-xl shadow-btn-orange transition-all duration-200 transform hover:-translate-y-0.5 active:translate-y-0 text-shadow-subtle text-center min-h-[48px]"
            >
              Explore Services
            </a>
            <button
              onClick={onOpenModal}
              type="button"
              className="alpha-btn inline-flex items-center justify-center w-full sm:w-auto bg-[#FA5A16]/20 hover:bg-[#FA5A16] border-2 border-[#FA5A16] text-white px-7 sm:px-9 py-3 rounded-xl shadow-lg shadow-orange-500/20 transition-all duration-200 transform hover:-translate-y-0.5 active:translate-y-0 text-shadow-subtle text-center min-h-[48px] backdrop-blur-md cursor-pointer"
            >
              Request A Call
            </button>
          </div>

        </div>

        {/* Bottom Trust & Metrics Bar */}
        <div className="mt-8 sm:mt-10 md:mt-12 w-full max-w-5xl mx-auto">
          <TrustBar />
        </div>

      </div>

    </section>
  );
}
