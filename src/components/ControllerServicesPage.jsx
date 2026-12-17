import React from 'react';
import ControllerProvidesSection from './ControllerProvidesSection';
import ControllerGettingStartedSection from './ControllerGettingStartedSection';
import ReviewsSection from './ReviewsSection';
import FaqSection, { controllerServicesFaqList } from './FaqSection';

export default function ControllerServicesPage({ onOpenModal }) {
  return (
    <div className="w-full min-h-screen">
      {/* ================= HERO SECTION (Exact Reference Mockup Match) ================= */}
      <section className="relative w-full min-h-screen min-h-[100dvh] bg-[#0B192C] flex items-center pt-[calc(var(--header-height,124px)+1.5rem)] pb-10 sm:pb-14 overflow-hidden select-none">
        
        {/* Background Video & Photo Fallback */}
        <div className="absolute inset-x-0 bottom-0 top-[var(--header-height,124px)] z-0 overflow-hidden pointer-events-none">
          <video
            autoPlay
            loop
            muted
            playsInline
            poster="/images/controller-services-hero.jpg"
            className="w-full h-full object-cover object-top filter brightness-[1.10] contrast-[1.02]"
          >
            <source src="/videos/controller-services-hero.mp4" type="video/mp4" />
            <img
              src="/images/controller-services-hero.jpg"
              alt="Controller Services - Already have an accounting team? We can help you get more from it."
              className="w-full h-full object-cover object-top filter brightness-[1.10] contrast-[1.02]"
            />
          </video>

          {/* Soft directional gradient to keep text crisp while keeping the video bright and vivid */}
          <div className="absolute inset-0 bg-gradient-to-r from-black/40 via-black/15 to-transparent pointer-events-none" />
        </div>

        <div className="max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full">
          <div className="flex flex-col items-start text-left text-white space-y-6 max-w-4xl lg:max-w-5xl xl:max-w-6xl w-full">
            
            {/* Top Outline Pill / Rectangle Badge (Exact Match) */}
            <div className="inline-flex items-center px-6 sm:px-8 py-2.5 sm:py-3 rounded-2xl border-2 border-white/70 bg-black/40 backdrop-blur-md shadow-2xl">
              <span className="text-base sm:text-xl md:text-2xl lg:text-[24px] font-bold text-white tracking-wide drop-shadow-md">
                Controller Services
              </span>
            </div>

            {/* Main Headline Title */}
            <div className="space-y-1 sm:space-y-2 w-full">
              <h2 className="alpha-h2 font-bold text-white tracking-tight drop-shadow-xl whitespace-normal sm:whitespace-nowrap">
                Already have an accounting team?
              </h2>
              <h1 
                className="text-3xl sm:text-4xl md:text-[44px] lg:text-[50px] xl:text-[56px] font-bold text-white tracking-tight drop-shadow-2xl whitespace-normal sm:whitespace-nowrap leading-tight"
                style={{ textWrap: 'nowrap' }}
              >
                We can help you get more from it.
              </h1>
            </div>

            {/* Subtitle Paragraph (Exact Copy from Screenshot) */}
            <p className="alpha-large-body text-slate-100 font-normal leading-relaxed max-w-2xl drop-shadow-md">
              Our Controller Services provide expert oversight to strengthen processes, improve reporting, and ensure your finance function <span className="whitespace-nowrap">operates efficiently.</span>
            </p>

            {/* Orange Action Button: "See Pricing" */}
            <div className="pt-2">
              <button
                onClick={onOpenModal}
                className="alpha-btn inline-flex items-center justify-center min-h-[48px] px-8 py-3.5 sm:px-9 rounded-xl bg-gradient-to-r from-[#FACC15] via-[#EAB308] to-[#CA8A04] hover:from-[#FDE047] hover:to-[#EAB308] text-[#0B192C] tracking-wide shadow-xl hover:shadow-[#FACC15]/40 transition-all duration-300 transform hover:scale-105 active:scale-95 cursor-pointer flex items-center gap-2"
              >
                <span>See Pricing</span>
              </button>
            </div>

          </div>
        </div>

      </section>

      {/* ================= WHAT A CONTROLLER PROVIDES SECTION ================= */}
      <ControllerProvidesSection onOpenModal={onOpenModal} />

      {/* ================= GETTING STARTED IS EASY (3-Step Pipeline) ================= */}
      <ControllerGettingStartedSection onOpenModal={onOpenModal} />

      {/* ================= REVIEWS SECTION ================= */}
      <ReviewsSection />

      {/* ================= FAQ SECTION ================= */}
      <FaqSection 
        onOpenModal={onOpenModal} 
        faqs={controllerServicesFaqList}
        subtitle="Everything you need to know about partnering with Alphasure for Controller Services."
      />
    </div>
  );
}
