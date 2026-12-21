import React, { useState, useEffect } from 'react';
import { ArrowRight, ShieldCheck, Star } from 'lucide-react';

const ROTATING_WORDS = ['Accounting.', 'Compliance.', 'Incorporation.'];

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
    <section
      id="hero"
      className="relative min-h-screen min-h-[100dvh] w-full flex flex-col justify-end overflow-hidden bg-[#0B192C] pt-[calc(var(--header-height,124px)+2rem)] pb-8 sm:pb-10 lg:pb-12 select-none"
    >
      {/* ================= BACKGROUND: LIVE MOUNTAIN VIDEO ================= */}
      <div className="absolute inset-x-0 bottom-0 top-[var(--header-height,124px)] overflow-hidden pointer-events-none select-none z-0">
        <video
          autoPlay
          loop
          muted
          playsInline
          poster="/images/hero-mountain.jpg"
          className="w-full h-full object-cover object-top -scale-x-100 filter brightness-[0.96] contrast-[1.04]"
        >
          <source src="/videos/hero-bg.mp4" type="video/mp4" />
        </video>

        {/* Left-to-right executive navy scrim for razor-sharp left-aligned typography */}
        <div className="absolute inset-0 bg-gradient-to-r from-[#0B192C]/85 via-[#0B192C]/45 to-transparent z-[1] pointer-events-none" />
        {/* Bottom vignette grounding the CTA buttons and trust strip */}
        <div className="absolute inset-x-0 bottom-0 h-56 sm:h-64 bg-gradient-to-t from-[#0B192C]/95 via-[#0B192C]/65 to-transparent z-[2] pointer-events-none" />
      </div>

      {/* ================= HERO CONTENT (LEFT-ALIGNED EDITORIAL LAYOUT) ================= */}
      <div className="relative z-10 w-full max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8 flex-1 flex flex-col justify-end">
        <div className="w-full max-w-5xl text-left mb-7 sm:mb-9 lg:mb-10">
          {/* Main Two-Line USP Headline: "Beyond [Accounting. / Compliance. / Incorporation.]" + "Towards Growth." */}
          <h1 className="font-extrabold tracking-tight leading-[1.08] text-3xl sm:text-5xl md:text-6xl lg:text-[62px] xl:text-[68px] drop-shadow-[0_4px_20px_rgba(0,0,0,0.4)]">
            <span className="flex flex-wrap items-baseline gap-x-2.5 sm:gap-x-3.5 md:gap-x-4">
              <span className="text-white font-extrabold shrink-0">
                Beyond
              </span>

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
                  className="col-start-1 row-start-1 invisible select-none pointer-events-none whitespace-nowrap font-extrabold"
                  aria-hidden="true"
                >
                  Incorporation.
                </span>

                {ROTATING_WORDS.map((word, idx) => {
                  const isActive = idx === wordIndex;
                  const isExiting = idx === prevIndex;

                  return (
                    <span
                      key={word}
                      aria-hidden={!isActive}
                      className={`col-start-1 row-start-1 text-left text-white font-extrabold whitespace-nowrap will-change-transform ${
                        isActive || isExiting
                          ? 'transition-[transform,opacity] duration-[900ms] ease-[cubic-bezier(0.16,1,0.3,1)]'
                          : 'transition-none'
                      } ${
                        isActive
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
            </span>

            <span className="block mt-1">
              <span className="text-white font-extrabold">Towards </span>
              <span className="text-[#FACC15] font-extrabold">Growth.</span>
            </span>
          </h1>

          {/* Enlarged Subheading */}
          <p className="mt-4 sm:mt-5 text-xl sm:text-2xl md:text-[28px] lg:text-[32px] xl:text-[34px] font-semibold text-white/95 tracking-tight leading-snug drop-shadow-[0_2px_12px_rgba(0,0,0,0.45)]">
            Helping Businesses Scale New Heights!
          </p>
        </div>

        {/* ================= BOTTOM DOCK: CTAs (LEFT) + HAIRLINE + TRUST METRICS (RIGHT) ================= */}
        <div className="w-full pt-4 sm:pt-5 border-t border-white/15 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6 lg:gap-8">
          {/* Left: Primary & Secondary CTA Buttons (Side by Side) */}
          <div className="flex flex-row flex-wrap items-center gap-3 sm:gap-4">
            <a
              href="#services"
              className="alpha-btn group inline-flex items-center justify-center gap-2 bg-[#FACC15] hover:bg-[#EAB308] text-[#0B192C] font-extrabold text-sm sm:text-[15px] px-5 sm:px-7 py-3 rounded-lg shadow-lg transition-all duration-200 hover:-translate-y-0.5 active:translate-y-0 min-h-[46px] whitespace-nowrap"
            >
              <span>Explore Services</span>
              <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1" />
            </a>

            <button
              onClick={onOpenModal}
              type="button"
              className="alpha-btn inline-flex items-center justify-center bg-[#0B192C]/60 hover:bg-[#0B192C]/90 border border-white/40 hover:border-[#FACC15] text-white font-semibold text-sm sm:text-[15px] px-5 sm:px-7 py-3 rounded-lg backdrop-blur-md transition-all duration-200 hover:-translate-y-0.5 active:translate-y-0 min-h-[46px] whitespace-nowrap cursor-pointer"
            >
              Talk to Our Team
            </button>
          </div>

          {/* Center Subtle Hairline Divider */}
          <div
            className="hidden xl:block flex-1 max-w-[160px] h-px bg-white/25 mx-2"
            aria-hidden="true"
          />

          {/* Right: Inline Google Reviews & ISO 27001 Trust Indicators */}
          <div className="flex flex-wrap items-center gap-5 sm:gap-7">
            {/* Google 5.0 Reviews */}
            <div className="flex items-center gap-2.5">
              <svg className="w-6 h-6 sm:w-7 sm:h-7 shrink-0 drop-shadow" viewBox="0 0 24 24" aria-hidden="true">
                <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" />
                <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" />
                <path fill="#FBBC05" d="M5.84 14.1c-.22-.66-.35-1.36-.35-2.1s.13-1.44.35-2.1V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l2.85-2.22.81-.62z" />
                <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.84c.87-2.6 3.3-4.52 6.16-4.52z" />
              </svg>
              <div className="flex flex-col text-left leading-tight">
                <div className="flex items-center gap-1.5">
                  <span className="text-white font-extrabold text-sm">5.0</span>
                  <div className="flex items-center gap-0.5 text-[#FACC15]">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className="w-3.5 h-3.5 fill-[#FACC15] stroke-[#FACC15]" />
                    ))}
                  </div>
                </div>
                <span className="text-white/80 font-medium text-xs mt-0.5 whitespace-nowrap">
                  100+ Google Reviews
                </span>
              </div>
            </div>

            {/* Vertical Hairline */}
            <div className="hidden sm:block w-px h-8 bg-white/20" aria-hidden="true" />

            {/* ISO 27001 Badge */}
            <div className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-lg bg-white/10 border border-white/20 flex items-center justify-center text-white shrink-0">
                <ShieldCheck className="w-5 h-5 stroke-[1.8]" />
              </div>
              <div className="flex flex-col text-left leading-tight">
                <span className="text-white font-extrabold text-sm tracking-wide whitespace-nowrap">
                  ISO 27001
                </span>
                <span className="text-white/80 font-medium text-xs mt-0.5 whitespace-nowrap">
                  Certified Secure
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
