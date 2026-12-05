import React from 'react';
import Solutions360Section from './Solutions360Section';
import TrustedPartnersSection from './TrustedPartnersSection';

export default function EverythingElsePage({ onOpenModal }) {
  return (
    <div className="w-full min-h-screen bg-[#FAF7F2]">
      {/* ================= HERO SECTION ================= */}
      <section className="relative w-full min-h-[65vh] sm:min-h-[80vh] lg:min-h-screen flex flex-col justify-end pt-28 pb-10 sm:pt-36 sm:pb-14 lg:pt-40 lg:pb-16 overflow-hidden select-none bg-white">
        
        {/* Background Team Image */}
        <div className="absolute inset-0 z-0 overflow-hidden bg-white">
          <img
            src="/images/everything-else-hero-pin.jpg?v=2"
            alt="Alphasure - We bring the right specialists around your business"
            className="w-full h-full object-contain object-center"
          />

          {/* Top subtle gradient for Navbar legibility */}
          <div className="absolute top-0 left-0 right-0 h-32 bg-gradient-to-b from-black/65 via-black/30 to-transparent pointer-events-none" />

          {/* Bottom gradient overlay to keep highlight phrase razor sharp */}
          <div className="absolute bottom-0 left-0 right-0 h-44 bg-gradient-to-t from-black/80 via-black/35 to-transparent pointer-events-none" />
        </div>

        {/* ================= BOTTOM HIGHLIGHT PHRASE ================= */}
        <div className="relative z-10 w-full px-4 sm:px-6 lg:px-8 text-center pt-8 pb-2">
          <p className="text-white text-base sm:text-lg md:text-xl lg:text-[23px] font-bold tracking-tight drop-shadow-[0_3px_10px_rgba(0,0,0,0.9)] max-w-5xl mx-auto">
            You focus on <span className="text-[#FA5A16] font-extrabold uppercase">GROWING</span> the business. We help bring the right people around it.
          </p>
        </div>

      </section>

      {/* ================= 360° SOLUTIONS SECTION ================= */}
      <Solutions360Section onOpenModal={onOpenModal} />

      {/* ================= OUR TRUSTED PARTNERS SECTION ================= */}
      <TrustedPartnersSection />
    </div>
  );
}
