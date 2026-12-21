import React from 'react';

export default function PuzzleSection() {
  return (
    <section className="puzzle-section relative w-full bg-white overflow-hidden select-none border-t border-slate-100">
      <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center w-full">
          {/* ================= LEFT COLUMN: HEADING, TAGLINE & DESCRIPTION ================= */}
          <div className="lg:col-span-5 flex flex-col items-center lg:items-start text-center lg:text-left">
            {/* Short Golden Yellow Accent Bar */}
            <span
              className="w-12 h-1 rounded-full bg-[#FACC15] mb-5"
              aria-hidden="true"
            />

            <h3 className="text-3xl sm:text-4xl lg:text-[38px] xl:text-[42px] font-extrabold text-[#0B192C] tracking-[-0.02em] leading-[1.14]">
              <span className="block">A Complete</span>
              <span className="block">Accounting Solution.</span>
            </h3>

            <p className="mt-3 text-lg sm:text-xl lg:text-[21px] xl:text-[23px] font-extrabold text-[#EAB308] tracking-[-0.015em] leading-snug">
              Easy. AI-Powered. Expert-Led.
            </p>

            <p className="mt-4 text-sm sm:text-base text-slate-600 font-normal leading-relaxed max-w-md">
              Combining intelligent technology and experienced professionals to make business accounting simpler, smarter and more affordable.
            </p>
          </div>

          {/* ================= RIGHT COLUMN: "WE JUST FIT" + 3D PUZZLE IMAGE ================= */}
          <div className="lg:col-span-7 flex flex-col items-center">
            {/* Prominent Section Heading Above Puzzle */}
            <h2 className="alpha-h2 font-extrabold text-[#0B192C] tracking-tight text-center mb-6 sm:mb-8">
              We Just Fit
            </h2>

            {/* 3D Navy & Golden Yellow Interlocking Puzzle Image */}
            <div className="w-full max-w-[540px] lg:max-w-[580px] transition-transform duration-500 hover:scale-[1.02]">
              <img
                src="/images/puzzle-alphasure-gold.png"
                alt="Small Businesses and Growing Businesses interlocking with Alphasure"
                className="w-full h-auto object-contain block filter drop-shadow-[0_18px_32px_rgba(11,25,44,0.14)]"
                loading="eager"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
