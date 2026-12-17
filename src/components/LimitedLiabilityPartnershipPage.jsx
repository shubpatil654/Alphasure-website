import React from 'react';
import RegistrationServicesCarousel from './RegistrationServicesCarousel';
import BenefitsSection, { llpBenefits } from './BenefitsSection';
import StructureComparisonSection from './StructureComparisonSection';
import PackageBreakdownSection from './PackageBreakdownSection';
import ReviewsSection from './ReviewsSection';
import FaqSection, { llpFaqList } from './FaqSection';

export default function LimitedLiabilityPartnershipPage({ onOpenModal }) {
  const stickyCards = [
    {
      id: 1,
      title: 'Legal Protection',
      stickyBg: 'bg-[#FEF08A]', // Soft warm peach/orange
      textColor: 'text-[#2D1808]',
      description: 'Establishes a distinct legal personality, insulating personal assets from liabilities.',
      rotationClass: '-rotate-3 hover:rotate-0',
    },
    {
      id: 2,
      title: 'Credibility',
      stickyBg: 'bg-[#D1F7F7]', // Soft aqua/cyan
      textColor: 'text-[#062929]',
      description: 'Enhances trust with stakeholders, banking firms, and future clients.',
      rotationClass: 'rotate-3 hover:rotate-0',
    },
    {
      id: 3,
      title: 'Scalability',
      stickyBg: 'bg-[#FFE0E7]', // Soft pink/rose
      textColor: 'text-[#330B14]',
      description: 'Opens avenues for venture funding, government grants, and expansion.',
      rotationClass: '-rotate-2 hover:rotate-0',
    },
  ];

  return (
    <div className="w-full min-h-screen">
      {/* ================= HERO SECTION (Exact Reference Match) ================= */}
      <section className="relative w-full min-h-screen min-h-[100dvh] bg-[#0B192C] flex items-center pt-[calc(var(--header-height,124px)+1.5rem)] pb-10 sm:pb-14 overflow-hidden select-none">
        
        {/* Background Video / Media (Two fighter jets soaring together at sunset) */}
        <div className="absolute inset-x-0 bottom-0 top-[var(--header-height,124px)] z-0 overflow-hidden pointer-events-none">
          <video
            autoPlay
            loop
            muted
            playsInline
            poster="/images/llp-jets-poster.jpg"
            className="w-full h-full object-cover object-top filter brightness-[1.12] contrast-[1.05]"
          >
            <source src="/videos/llp-jets-hero.mp4" type="video/mp4" />
            {/* Fallback image */}
            <img
              src="/images/llp-jets-poster.jpg"
              alt="Two fighter jets soaring together at sunset - Fly Together. We'll Take Care of What's Below"
              className="w-full h-full object-cover object-top filter brightness-[1.12] contrast-[1.05]"
            />
          </video>

          {/* Soft directional gradient to keep text crisp while keeping the video bright and vivid */}
          <div className="absolute inset-0 bg-gradient-to-r from-black/35 via-black/15 to-transparent pointer-events-none" />
        </div>

        <div className="max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-center w-full">
            
            {/* ================= LEFT COLUMN: Headline & CTA ================= */}
            <div className="lg:col-span-7 flex flex-col items-start text-left text-white space-y-6">
              
              {/* Top Outline Pill / Rectangle Badge */}
              <div className="inline-flex items-center px-4 sm:px-8 md:px-9 py-2.5 sm:py-3.5 md:py-4 rounded-xl sm:rounded-2xl border border-white/60 sm:border-2 sm:border-white/70 bg-black/40 backdrop-blur-md shadow-2xl max-w-full">
                <span className="text-xs xs:text-sm sm:text-xl md:text-2xl lg:text-[25px] font-bold text-white tracking-wide drop-shadow-md text-center">
                  Limited Liability Partnership - Shared Vision. Shared Success
                </span>
              </div>

              {/* Main Headline Title */}
              <div className="space-y-1.5 sm:space-y-2">
                <h1 className="text-5xl sm:text-6xl md:text-[64px] lg:text-[68px] xl:text-[74px] font-extrabold text-white tracking-tight leading-[1.06] drop-shadow-2xl">
                  Fly Together.
                </h1>
                <h2 className="text-2xl sm:text-3xl md:text-[34px] lg:text-[34px] xl:text-[40px] font-bold text-white tracking-tight leading-tight drop-shadow-xl whitespace-normal lg:whitespace-nowrap">
                  We’ll Take Care of What’s Below
                </h2>
              </div>

              {/* Subtitle Paragraph */}
              <p className="alpha-large-body text-slate-100 font-normal leading-relaxed max-w-xl drop-shadow-md">
                From setting up your business to staying compliant, we’re with you <span className="whitespace-nowrap">every step of the way</span>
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

            {/* ================= RIGHT COLUMN: 3 Floating Sticky Post-it Feature Cards ================= */}
            <div className="lg:col-span-5 flex flex-col items-center lg:items-end justify-center space-y-5 sm:space-y-6 w-full pt-6 lg:pt-0">
              {stickyCards.map((card) => (
                <div
                  key={card.id}
                  className={`w-full max-w-[310px] sm:max-w-[340px] bg-white p-4 sm:p-5 rounded-2xl shadow-[0_18px_40px_rgba(0,0,0,0.25)] border border-slate-100 transition-all duration-300 cursor-pointer ${card.rotationClass} hover:shadow-[0_25px_50px_rgba(0,0,0,0.35)] hover:scale-105 select-none`}
                >
                  {/* Card White Header */}
                  <h4 className="text-[#1E293B] font-black text-lg sm:text-xl text-center mb-3 tracking-tight">
                    {card.title}
                  </h4>

                  {/* Inner Colored Sticky Note */}
                  <div className={`${card.stickyBg} p-4 sm:p-4.5 rounded-xl text-center transition-colors duration-200 shadow-inner`}>
                    <p className={`${card.textColor} font-semibold text-xs sm:text-sm leading-relaxed`}>
                      {card.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>

          </div>
        </div>

      </section>

      {/* ================= REGISTRATION SERVICES CAROUSEL SECTION ================= */}
      <RegistrationServicesCarousel onOpenModal={onOpenModal} />

      {/* ================= BENEFITS OF LLP SECTION ================= */}
      <BenefitsSection 
        onOpenModal={onOpenModal} 
        titlePrefix="Benefits of"
        titleHighlight={["Limited Liability", "Partnership."]}
        highlightColor="text-[#EAB308]"
        benefits={llpBenefits}
        sectionId="benefits-llp"
      />

      {/* ================= BUSINESS STRUCTURES COMPARISON SECTION ================= */}
      <StructureComparisonSection highlightedStructure="llp" />

      {/* ================= COMPLETE PACKAGE BREAKDOWN SECTION ================= */}
      <PackageBreakdownSection onOpenModal={onOpenModal} structureType="llp" />

      {/* ================= REVIEWS SECTION (From Home Page) ================= */}
      <ReviewsSection />

      {/* ================= FAQ SECTION (LLP Specific FAQs) ================= */}
      <FaqSection 
        onOpenModal={onOpenModal} 
        faqs={llpFaqList} 
        subtitle="Everything you need to know about registering a Limited Liability Partnership (LLP)."
      />
    </div>
  );
}
