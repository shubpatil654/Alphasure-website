import React, { useState, useEffect } from 'react';
import PeriodicIncludedSection from './PeriodicIncludedSection';
import PeriodicFourStepProcess from './PeriodicFourStepProcess';
import PeriodicGettingStartedSection from './PeriodicGettingStartedSection';
import PeriodicPricingSection from './PeriodicPricingSection';
import ReviewsSection from './ReviewsSection';
import FaqSection, { periodicAccountingFaqList } from './FaqSection';

// 4-slot repeating cycle guarantees every word smoothly enters from below and exits upward without ever snapping
const PERIOD_WORDS = ['month?', 'year?', 'month?', 'year?'];

export default function PeriodicAccountingPage({ onOpenModal }) {
  const [{ active: wordIndex, prev: prevIndex }, setWordState] = useState({
    active: 0,
    prev: -1
  });

  useEffect(() => {
    const interval = setInterval(() => {
      setWordState((state) => ({
        prev: state.active,
        active: (state.active + 1) % PERIOD_WORDS.length
      }));
    }, 2800);

    return () => clearInterval(interval);
  }, []);
  return (
    <div className="w-full min-h-screen">
      {/* ================= HERO SECTION (Exact Reference Mockup Match) ================= */}
      <section className="relative w-full min-h-screen min-h-[100dvh] bg-[#0B192C] flex items-center pt-[calc(var(--header-height,124px)+1.5rem)] pb-10 sm:pb-14 overflow-hidden select-none">
        
        {/* Background Video (Artisan / Creator in Workshop with Receipts & Laptop) */}
        <div className="absolute inset-x-0 bottom-0 top-[var(--header-height,124px)] z-0 overflow-hidden pointer-events-none">
          <video
            autoPlay
            loop
            muted
            playsInline
            poster="/images/periodic-accounting-hero.jpg"
            className="w-full h-full object-cover object-top filter brightness-[1.10] contrast-[1.02]"
          >
            <source src="/videos/periodic-accounting-hero.mp4" type="video/mp4" />
            <img
              src="/images/periodic-accounting-hero.jpg"
              alt="Periodic Accounting - Need us monthly? Yearly? We're ready when you are"
              className="w-full h-full object-cover object-top filter brightness-[1.10] contrast-[1.02]"
            />
          </video>

          {/* Soft directional gradient to keep text crisp while keeping the video bright and vivid */}
          <div className="absolute inset-0 bg-gradient-to-r from-black/40 via-black/15 to-transparent pointer-events-none" />
        </div>

        <div className="max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-center w-full">
            
            {/* ================= LEFT COLUMN: Headline & CTA ================= */}
            <div className="lg:col-span-9 xl:col-span-8 flex flex-col items-start text-left text-white space-y-6">
              
              {/* Top Outline Pill / Rectangle Badge (Exact Match) */}
              <div className="inline-flex items-center px-6 sm:px-8 py-2.5 sm:py-3 rounded-2xl border-2 border-white/70 bg-black/40 backdrop-blur-md shadow-2xl">
                <span className="text-base sm:text-xl md:text-2xl lg:text-[24px] font-bold text-white tracking-wide drop-shadow-md">
                  Periodic Accounting
                </span>
              </div>

              {/* Main Headline Title: "Once a [month? / year?]" with smooth Home-style vertical roll */}
              <div className="space-y-1 sm:space-y-2">
                <h2 className="alpha-h2 font-bold text-white tracking-tight drop-shadow-xl flex flex-wrap items-baseline gap-x-2.5 sm:gap-x-3.5">
                  <span className="shrink-0">Once a</span>
                  <span
                    className="relative inline-grid overflow-hidden py-3 -my-3 px-1 -mx-1 align-baseline"
                    style={{
                      maskImage:
                        'linear-gradient(to bottom, transparent 0%, black 18%, black 82%, transparent 100%)',
                      WebkitMaskImage:
                        'linear-gradient(to bottom, transparent 0%, black 18%, black 82%, transparent 100%)'
                    }}
                  >
                    {/* Invisible sizer locking slot width permanently to widest word */}
                    <span
                      className="col-start-1 row-start-1 invisible select-none pointer-events-none whitespace-nowrap font-extrabold"
                      aria-hidden="true"
                    >
                      month?
                    </span>

                    {PERIOD_WORDS.map((word, idx) => {
                      const isActive = idx === wordIndex;
                      const isExiting = idx === prevIndex;

                      return (
                        <span
                          key={`${word}-${idx}`}
                          aria-hidden={!isActive}
                          className={`col-start-1 row-start-1 text-left text-[#FACC15] font-extrabold whitespace-nowrap will-change-transform ${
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
                </h2>
                <h1 className="alpha-h1 font-bold text-white tracking-tight drop-shadow-2xl whitespace-normal sm:whitespace-nowrap">
                  We’re ready <span className="whitespace-nowrap">when you are</span>
                </h1>
              </div>

              {/* Subtitle Paragraph (Exact Copy) */}
              <p className="alpha-large-body text-slate-100 font-normal leading-relaxed max-w-2xl drop-shadow-md">
                For many growing businesses, periodic accounting provides the right balance of accuracy, compliance, and cost-effectiveness. We provide the solutions tailored to your business needs <span className="whitespace-nowrap">and budget.</span>
              </p>

              {/* Orange Action Button: "See Pricing" */}
              <div className="pt-2">
                <button
                  onClick={onOpenModal}
                  className="alpha-btn inline-flex items-center justify-center min-h-[48px] px-8 py-3.5 sm:px-9 rounded-xl bg-[#FACC15] hover:bg-[#EAB308] text-[#0B192C] tracking-wide shadow-xl hover:shadow-[#FACC15]/40 transition-all duration-300 transform hover:scale-105 active:scale-95 cursor-pointer flex items-center gap-2"
                >
                  <span>See Pricing</span>
                </button>
              </div>

            </div>

          </div>
        </div>

      </section>

      {/* ================= WHAT'S INCLUDED SECTION (4x2 Quadrants / Crosshairs) ================= */}
      <PeriodicIncludedSection onOpenModal={onOpenModal} />

      {/* ================= FOUR STEP PROCESS SECTION (Hanging Lamps & 3D Pedestals) ================= */}
      <PeriodicFourStepProcess onOpenModal={onOpenModal} />

      {/* ================= GETTING STARTED IS EASY (3-Step Pipeline) ================= */}
      <PeriodicGettingStartedSection onOpenModal={onOpenModal} />

      {/* ================= PRICING PLANS SECTION (Purple Glassmorphic Cards on Light Theme) ================= */}
      <PeriodicPricingSection onOpenModal={onOpenModal} />

      {/* ================= REVIEWS SECTION ================= */}
      <ReviewsSection />

      {/* ================= FAQ SECTION ================= */}
      <FaqSection 
        onOpenModal={onOpenModal} 
        faqs={periodicAccountingFaqList}
        subtitle="Everything you need to know about partnering with Alphasure for Periodic Accounting."
      />
    </div>
  );
}
