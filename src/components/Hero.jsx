import React, { useState, useEffect } from 'react';
import TrustBar from './TrustBar';

const ROTATING_WORDS = ['Compliance', 'Accounting', 'Incorporation'];

export default function Hero({ onOpenModal }) {
  const [{ active: wordIndex, prev: prevIndex }, setWordState] = useState({
    active: 0,
    prev: -1
  });

  // Smooth continuous USP word rotation
  useEffect(() => {
    const wordInterval = setInterval(() => {
      setWordState((state) => ({
        prev: state.active,
        active: (state.active + 1) % ROTATING_WORDS.length
      }));
    }, 3200);

    return () => clearInterval(wordInterval);
  }, []);

  return (
    <section className="relative min-h-screen min-h-[100dvh] w-full flex flex-col justify-between items-center overflow-hidden bg-[#0B192C] pt-[calc(var(--header-height,124px)+1rem)] pb-6 sm:pb-8 select-none">

      {/* ================= BACKGROUND: LIVE MOUNTAIN VIDEO ================= */}
      <div className="absolute inset-x-0 bottom-0 top-[var(--header-height,124px)] overflow-hidden pointer-events-none select-none z-0">
        <video
          autoPlay
          loop
          muted
          playsInline
          poster="/images/hero-mountain.jpg"
          className="w-full h-full object-cover object-top -scale-x-100 filter brightness-[1.0] contrast-[1.02]"
        >
          <source src="/videos/hero-bg.mp4" type="video/mp4" />
        </video>

        {/* Light left-to-right black gradient for clean text legibility over original video brightness */}
        <div className="absolute inset-0 bg-gradient-to-r from-black/45 via-black/20 to-transparent z-[1] pointer-events-none" />
      </div>

      {/* ================= HERO CONTENT (CENTER-ALIGNED) ================= */}
      <div className="relative z-10 w-full max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8 text-center flex-1 flex flex-col items-center justify-center py-4">

        <div className="w-full max-w-5xl mx-auto text-center">

          {/* Main Highlighted USP Headline: "Simplified" stays 100% locked in place while words roll smoothly */}
          <h1 className="alpha-display font-black tracking-tight flex flex-col sm:flex-row items-center sm:items-baseline justify-center gap-y-0.5 sm:gap-x-3.5 md:gap-x-4 text-center">
            {/* Fixed-width sizer locked to widest word ("Incorporation"); right-aligned on desktop so gap before "Simplified" never changes */}
            <span
              className="relative inline-grid overflow-hidden py-3 -my-3 px-1 -mx-1 align-baseline"
              style={{
                maskImage:
                  'linear-gradient(to bottom, transparent 0%, black 18%, black 82%, transparent 100%)',
                WebkitMaskImage:
                  'linear-gradient(to bottom, transparent 0%, black 18%, black 82%, transparent 100%)'
              }}
            >
              {/* Invisible width/height sizer locking slot geometry permanently */}
              <span
                className="col-start-1 row-start-1 invisible select-none pointer-events-none whitespace-nowrap font-black"
                aria-hidden="true"
              >
                Incorporation
              </span>

              {ROTATING_WORDS.map((word, idx) => {
                const isActive = idx === wordIndex;
                const isExiting = idx === prevIndex;

                return (
                  <span
                    key={word}
                    aria-hidden={!isActive}
                    className={`col-start-1 row-start-1 text-center sm:text-right bg-gradient-to-b from-[#FEF08A] via-[#FACC15] to-[#EAB308] bg-clip-text text-transparent py-1 -my-1 font-black whitespace-nowrap will-change-transform ${isActive || isExiting
                        ? 'transition-[transform,opacity] duration-[900ms] ease-[cubic-bezier(0.16,1,0.3,1)]'
                        : 'transition-none'
                      } ${isActive
                        ? 'translate-y-0 opacity-100'
                        : isExiting
                          ? '-translate-y-[115%] opacity-0'
                          : 'translate-y-[115%] opacity-0'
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
              className="alpha-btn inline-flex items-center justify-center w-full sm:w-auto bg-gradient-to-r from-[#FACC15] via-[#FDE047] to-[#EAB308] hover:from-[#FDE047] hover:via-[#FEF08A] hover:to-[#F59E0B] text-[#0B192C] font-extrabold px-7 sm:px-9 py-3 rounded-xl shadow-md transition-all duration-200 transform hover:-translate-y-0.5 active:translate-y-0 text-center min-h-[48px]"
            >
              Explore Services
            </a>
            <button
              onClick={onOpenModal}
              type="button"
              className="alpha-btn inline-flex items-center justify-center w-full sm:w-auto bg-[#FACC15]/15 hover:bg-[#FACC15] border-2 border-[#FDE047] text-white hover:text-[#0B192C] font-bold px-7 sm:px-9 py-3 rounded-xl shadow-md transition-all duration-200 transform hover:-translate-y-0.5 active:translate-y-0 text-center min-h-[48px] backdrop-blur-md cursor-pointer"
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
