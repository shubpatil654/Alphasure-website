import React from 'react';
import AnnualComplianceServicesSection from './AnnualComplianceServicesSection';
import PackageBreakdownSection from './PackageBreakdownSection';
import ReviewsSection from './ReviewsSection';

export default function SecretarialCompliancePage({ onOpenModal }) {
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
        
        {/* Background Video (City Expressway at Sunset Skyline) */}
        <div className="absolute inset-x-0 bottom-0 top-[var(--header-height,124px)] z-0 overflow-hidden pointer-events-none">
          <video
            autoPlay
            loop
            muted
            playsInline
            poster="/images/secretarial-compliance-hero.jpg"
            className="w-full h-full object-cover object-center filter brightness-[1.10] contrast-[1.02]"
          >
            <source src="/videos/secretarial-highway-hero.mp4" type="video/mp4" />
            {/* Fallback image */}
            <img
              src="/images/secretarial-compliance-hero.jpg"
              alt="Secretarial Compliance - You Focus on the Journey. We Keep You on the Right Path"
              className="w-full h-full object-cover object-center filter brightness-[1.10] contrast-[1.02]"
            />
          </video>

          {/* Soft directional gradient to keep text crisp while keeping the video bright and vivid */}
          <div className="absolute inset-0 bg-gradient-to-r from-black/40 via-black/15 to-transparent pointer-events-none" />
        </div>

        <div className="max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-center w-full">
            
            {/* ================= LEFT COLUMN: Headline & CTA ================= */}
            <div className="lg:col-span-7 xl:col-span-8 flex flex-col items-start text-left text-white space-y-6">
              
              {/* Top Outline Pill / Rectangle Badge */}
              <div className="inline-flex items-center px-4 sm:px-8 md:px-9 py-2.5 sm:py-3.5 md:py-4 rounded-xl sm:rounded-2xl border border-white/60 sm:border-2 sm:border-white/70 bg-black/40 backdrop-blur-md shadow-2xl max-w-full">
                <span className="text-xs xs:text-sm sm:text-xl md:text-2xl lg:text-[25px] font-bold text-white tracking-wide drop-shadow-md text-center">
                  Secretarial Compliance - Stay in Your Lane. Stay Compliant.
                </span>
              </div>

              {/* Main Headline Title */}
              <div className="space-y-1.5 sm:space-y-2">
                {/* Line 1 */}
                <h1 className="text-[clamp(1.25rem,4.2vw,3.625rem)] font-bold text-white tracking-tight drop-shadow-2xl leading-[1.1] whitespace-normal sm:whitespace-nowrap [text-wrap:balance] sm:[text-wrap:nowrap]">
                  You Focus on the Journey.
                </h1>

                {/* Line 2 */}
                <h2 className="alpha-h2 font-bold text-white tracking-tight drop-shadow-2xl whitespace-normal sm:whitespace-nowrap">
                  We Keep You on the Right Path.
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
            <div className="lg:col-span-5 xl:col-span-4 flex flex-col items-center lg:items-end justify-center space-y-5 sm:space-y-6 w-full pt-6 lg:pt-0">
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

      {/* ================= ANNUAL COMPLIANCE SERVICES SECTION (Image 2 Redesign) ================= */}
      <AnnualComplianceServicesSection onOpenModal={onOpenModal} />

      {/* ================= COMPLETE PACKAGE BREAKDOWN SECTION ================= */}
      <PackageBreakdownSection onOpenModal={onOpenModal} structureType="secretarial" />

      {/* ================= REVIEWS SECTION (From Home Page) ================= */}
      <ReviewsSection />
    </div>
  );
}
