import React from 'react';

export default function PuzzleSection() {
  return (
    <section className="puzzle-section relative w-full bg-gradient-to-b from-[#FAFBFD] via-white to-[#FFFDF5] overflow-hidden select-none border-t border-slate-100">
      {/* Subtle warm golden ambient glow behind right puzzle */}
      <div
        className="pointer-events-none absolute right-0 top-1/2 -translate-y-1/2 w-[520px] h-[520px] rounded-full bg-[#FACC15]/[0.07] blur-[110px]"
        aria-hidden="true"
      />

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

          {/* ================= RIGHT COLUMN: "WE JUST FIT" + 3D INTERLOCKING PUZZLE ================= */}
          <div className="lg:col-span-7 flex flex-col items-center">
            {/* Prominent Section Heading Above Puzzle */}
            <h2 className="alpha-h2 font-extrabold text-[#0B192C] tracking-tight text-center mb-6 sm:mb-8">
              We Just Fit
            </h2>

            {/* Interlocking Navy & Golden Yellow 3D Puzzle Graphic + Handwritten Accent */}
            <div className="w-full flex flex-col sm:flex-row items-center justify-center gap-6 sm:gap-5">
              <div className="relative w-full max-w-[460px] sm:max-w-[470px] transition-transform duration-500 hover:scale-[1.02]">
                <svg
                  viewBox="0 0 540 310"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                  className="w-full h-auto drop-shadow-[0_22px_32px_rgba(11,25,44,0.16)]"
                  role="img"
                  aria-label="Smart Technology and Accounting Expertise interlocking with Alphasure"
                >
                  <defs>
                    {/* Navy 3D Puzzle Piece Gradient */}
                    <linearGradient id="navyPieceGrad" x1="30" y1="20" x2="270" y2="285" gradientUnits="userSpaceOnUse">
                      <stop offset="0%" stopColor="#1E3A63" />
                      <stop offset="50%" stopColor="#13294B" />
                      <stop offset="100%" stopColor="#0A1830" />
                    </linearGradient>

                    {/* Golden Yellow 3D Puzzle Piece Gradient */}
                    <linearGradient id="goldPieceGrad" x1="270" y1="75" x2="500" y2="285" gradientUnits="userSpaceOnUse">
                      <stop offset="0%" stopColor="#FDE047" />
                      <stop offset="50%" stopColor="#FACC15" />
                      <stop offset="100%" stopColor="#EAB308" />
                    </linearGradient>

                    {/* Soft Inner Bevel Highlight */}
                    <linearGradient id="navyStroke" x1="30" y1="25" x2="270" y2="285" gradientUnits="userSpaceOnUse">
                      <stop offset="0%" stopColor="#60A5FA" stopOpacity="0.45" />
                      <stop offset="100%" stopColor="#020617" stopOpacity="0.45" />
                    </linearGradient>
                    <linearGradient id="goldStroke" x1="270" y1="78" x2="500" y2="285" gradientUnits="userSpaceOnUse">
                      <stop offset="0%" stopColor="#FEF9C3" stopOpacity="0.9" />
                      <stop offset="100%" stopColor="#B45309" stopOpacity="0.45" />
                    </linearGradient>

                    {/* Contact Ground Shadow */}
                    <radialGradient id="floorShadow" cx="50%" cy="50%" r="50%">
                      <stop offset="0%" stopColor="#0B192C" stopOpacity="0.22" />
                      <stop offset="100%" stopColor="#0B192C" stopOpacity="0" />
                    </radialGradient>
                  </defs>

                  {/* Soft Ground Shadow */}
                  <ellipse cx="268" cy="292" rx="220" ry="13" fill="url(#floorShadow)" />

                  {/* ========== RIGHT PIECE: GOLDEN YELLOW (ALPHASURE) ========== */}
                  <path
                    d="M 272 80
                       L 346 80
                       C 350 80 353 84 351 90
                       C 346 105 356 122 376 122
                       C 396 122 406 105 401 90
                       C 399 84 402 80 406 80
                       L 474 80
                       Q 494 80 494 100
                       L 494 260
                       Q 494 280 474 280
                       L 272 280
                       Q 262 280 262 270
                       L 262 214
                       C 262 208 267 205 273 207
                       C 289 213 306 202 306 182
                       C 306 162 289 151 273 157
                       C 267 159 262 156 262 150
                       L 262 90
                       Q 262 80 272 80 Z"
                    fill="url(#goldPieceGrad)"
                    stroke="url(#goldStroke)"
                    strokeWidth="2.5"
                    strokeLinejoin="round"
                  />

                  {/* ========== LEFT PIECE: DEEP NAVY (SMART TECH + ACCOUNTING EXPERTISE) ========== */}
                  <path
                    d="M 52 80
                       L 118 80
                       C 124 80 127 75 125 69
                       C 119 52 130 30 154 30
                       C 178 30 189 52 183 69
                       C 181 75 184 80 190 80
                       L 252 80
                       Q 262 80 262 90
                       L 262 148
                       C 262 154 267 157 273 155
                       C 289 149 306 160 306 182
                       C 306 204 289 215 273 209
                       C 267 207 262 210 262 216
                       L 262 270
                       Q 262 280 252 280
                       L 52 280
                       Q 32 280 32 260
                       L 32 100
                       Q 32 80 52 80 Z"
                    fill="url(#navyPieceGrad)"
                    stroke="url(#navyStroke)"
                    strokeWidth="2.5"
                    strokeLinejoin="round"
                  />

                  {/* Left Piece Content: Row 1 - Laptop Icon + Smart Technology */}
                  <g transform="translate(64, 122)">
                    <rect x="0" y="2" width="32" height="22" rx="3" stroke="#E2E8F0" strokeWidth="2.2" fill="none" />
                    <line x1="-4" y1="28" x2="36" y2="28" stroke="#E2E8F0" strokeWidth="2.2" strokeLinecap="round" />
                    <text x="48" y="13" fill="#FFFFFF" fontFamily="Inter, sans-serif" fontWeight="700" fontSize="15.5">
                      Smart
                    </text>
                    <text x="48" y="31" fill="#E2E8F0" fontFamily="Inter, sans-serif" fontWeight="600" fontSize="15.5">
                      Technology
                    </text>
                  </g>

                  {/* Left Piece Content: Row 2 - Team Icon + Accounting Expertise */}
                  <g transform="translate(64, 198)">
                    <circle cx="16" cy="9" r="5" stroke="#E2E8F0" strokeWidth="2.1" fill="none" />
                    <path d="M7 26 C7 20 11 17 16 17 C21 17 25 20 25 26" stroke="#E2E8F0" strokeWidth="2.1" strokeLinecap="round" fill="none" />
                    <circle cx="4" cy="13" r="3.2" stroke="#94A3B8" strokeWidth="1.8" fill="none" />
                    <path d="M-1 26 C-1 22 1 20 5 20" stroke="#94A3B8" strokeWidth="1.8" strokeLinecap="round" fill="none" />
                    <circle cx="28" cy="13" r="3.2" stroke="#94A3B8" strokeWidth="1.8" fill="none" />
                    <path d="M27 20 C31 20 33 22 33 26" stroke="#94A3B8" strokeWidth="1.8" strokeLinecap="round" fill="none" />
                    <text x="48" y="13" fill="#FFFFFF" fontFamily="Inter, sans-serif" fontWeight="700" fontSize="15.5">
                      Accounting
                    </text>
                    <text x="48" y="31" fill="#E2E8F0" fontFamily="Inter, sans-serif" fontWeight="600" fontSize="15.5">
                      Expertise
                    </text>
                  </g>

                  {/* Right Piece Content: Alphasure Logo + Brand Wordmark */}
                  <image
                    href="/images/alphasure-logo-v3.png"
                    x="356"
                    y="142"
                    width="74"
                    height="74"
                    preserveAspectRatio="xMidYMid meet"
                  />
                  <text
                    x="393"
                    y="246"
                    textAnchor="middle"
                    fill="#0B192C"
                    fontFamily="Inter, sans-serif"
                    fontWeight="800"
                    fontSize="24"
                    letterSpacing="-0.5"
                  >
                    Alphasure
                  </text>
                </svg>
              </div>

              {/* Handwritten Callout Accent: "We Just Fit." */}
              <div className="relative flex flex-col items-center shrink-0 -rotate-3 select-none">
                {/* 3 Golden Sparkle Rays */}
                <svg
                  className="w-8 h-6 text-[#FACC15] self-end -mb-1 mr-1"
                  viewBox="0 0 36 28"
                  fill="none"
                  aria-hidden="true"
                >
                  <path d="M6 16 L12 4" stroke="currentColor" strokeWidth="2.8" strokeLinecap="round" />
                  <path d="M16 19 L26 9" stroke="currentColor" strokeWidth="2.8" strokeLinecap="round" />
                  <path d="M21 25 L33 21" stroke="currentColor" strokeWidth="2.8" strokeLinecap="round" />
                </svg>
                <span className="font-caveat font-bold text-3xl sm:text-[34px] text-[#0B192C] leading-none whitespace-nowrap">
                  We Just Fit.
                </span>
                {/* Subtle Golden Underline Brush */}
                <svg
                  className="w-32 h-3.5 mt-1 text-[#FACC15]"
                  viewBox="0 0 140 14"
                  fill="none"
                  aria-hidden="true"
                >
                  <path
                    d="M4 10 C 40 3, 98 3, 136 8"
                    stroke="currentColor"
                    strokeWidth="4"
                    strokeLinecap="round"
                  />
                </svg>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
