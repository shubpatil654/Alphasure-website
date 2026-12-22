import React, { useEffect, useRef } from 'react';
import RealTimeBenefitsSection from './RealTimeBenefitsSection';
import RealTimeOutsourceServicesSection from './RealTimeOutsourceServicesSection';
import RealTimeGettingStartedSection from './RealTimeGettingStartedSection';
import ReviewsSection from './ReviewsSection';
import FaqSection, { realTimeAccountingFaqList } from './FaqSection';

export default function RealTimeAccountingPage({ onOpenModal }) {
  const heroVideoRef = useRef(null);

  useEffect(() => {
    const video = heroVideoRef.current;
    if (!video) return;
    video.muted = true;
    const playPromise = video.play();
    if (playPromise && typeof playPromise.catch === 'function') {
      playPromise.catch(() => {});
    }
  }, []);

  return (
    <div className="w-full min-h-screen">
      {/* ================= HERO SECTION (Exact Reference Mockup Match) ================= */}
      <section className="relative w-full min-h-screen min-h-[100dvh] bg-[#0B192C] flex items-center pt-[calc(var(--header-height,124px)+1.5rem)] pb-10 sm:pb-14 overflow-hidden select-none">
        
        {/* Background Video (Hands Using Calculator in Bright Office Setting) */}
        <div className="absolute inset-x-0 bottom-0 top-[var(--header-height,124px)] z-0 overflow-hidden pointer-events-none">
          <video
            ref={heroVideoRef}
            autoPlay
            loop
            muted
            playsInline
            preload="auto"
            poster="/images/realtime-accounting-hero-v2.jpg"
            className="w-full h-full object-cover object-center filter brightness-[0.88] contrast-[1.04]"
          >
            <source src="/videos/realtime-accounting-hero-v2.mp4" type="video/mp4" />
            <img
              src="/images/realtime-accounting-hero-v2.jpg"
              alt="Real-time Accounting - Know where your business stands -Every day."
              className="w-full h-full object-cover object-center filter brightness-[0.88] contrast-[1.04]"
            />
          </video>

          {/* Directional navy gradient so left-aligned headline pops cleanly while the calculator stays vivid on the right */}
          <div className="absolute inset-0 bg-gradient-to-r from-[#0B192C]/75 via-[#0B192C]/45 to-black/15 pointer-events-none" />
        </div>

        <div className="max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-center w-full">
            
            {/* ================= LEFT COLUMN: Headline & CTA ================= */}
            <div className="lg:col-span-9 xl:col-span-8 flex flex-col items-start text-left text-white space-y-6">
              
              {/* Top Outline Pill / Rectangle Badge (Exact Match) */}
              <div className="inline-flex items-center px-6 sm:px-8 py-2.5 sm:py-3 rounded-2xl border-2 border-white/70 bg-black/40 backdrop-blur-md shadow-2xl">
                <span className="text-base sm:text-xl md:text-2xl lg:text-[24px] font-bold text-white tracking-wide drop-shadow-md">
                  Real-time Accounting
                </span>
              </div>

              {/* Main Headline Title */}
              <div className="space-y-1 sm:space-y-2">
                <h2 className="alpha-h2 font-bold text-white tracking-tight drop-shadow-xl whitespace-normal sm:whitespace-nowrap">
                  Know where your <span className="whitespace-nowrap">business stands</span>
                </h2>
                <h1 className="text-5xl sm:text-6xl md:text-[68px] lg:text-[74px] xl:text-[82px] font-extrabold text-white tracking-tight leading-[1.06] drop-shadow-2xl whitespace-normal sm:whitespace-nowrap">
                  -<span className="text-[#FACC15]">Every day.</span>
                </h1>
              </div>

              {/* Subtitle Paragraph (Exact Copy from Screenshot) */}
              <p className="alpha-large-body text-slate-100 font-normal leading-relaxed max-w-2xl drop-shadow-md">
                Your books are updated continuously as transactions occur, giving you an accurate and up-to-date view of your business at any time. Our dedicated accounting team works as an extension of yours, seamlessly managing your finances from <span className="whitespace-nowrap">our office.</span>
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

      {/* ================= BENEFITS OF REAL-TIME ACCOUNTING (4-Quadrant Crosshairs) ================= */}
      <RealTimeBenefitsSection onOpenModal={onOpenModal} />

      {/* ================= OUTSOURCE ONLY WHAT YOU NEED SECTION ================= */}
      <RealTimeOutsourceServicesSection onOpenModal={onOpenModal} />

      {/* ================= GETTING STARTED IS EASY (3-Step Pipeline) ================= */}
      <RealTimeGettingStartedSection onOpenModal={onOpenModal} />

      {/* ================= REVIEWS SECTION ================= */}
      <ReviewsSection />

      {/* ================= FAQ SECTION ================= */}
      <FaqSection 
        onOpenModal={onOpenModal} 
        faqs={realTimeAccountingFaqList}
        subtitle="Everything you need to know about partnering with Alphasure for Real-Time Accounting."
      />
    </div>
  );
}
