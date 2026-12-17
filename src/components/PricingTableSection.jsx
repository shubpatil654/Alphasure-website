import React, { useState } from 'react';

export default function PricingTableSection({ onOpenModal }) {
  const [activeRow, setActiveRow] = useState(0); // 0: Pvt Ltd, 1: OPC, 2: LLP
  const [hoveredRow, setHoveredRow] = useState(null);

  const pricingData = [
    {
      id: 'pvt-ltd',
      name: 'Pvt Ltd Co',
      incorporation: '₹11,000',
      postIncorporation: '₹7,000',
      annualCompliance: '₹12,000',
      total: '₹30,000',
    },
    {
      id: 'opc',
      name: 'OPC',
      incorporation: '₹10,000',
      postIncorporation: '₹7,000',
      annualCompliance: '₹12,000',
      total: '₹29,000',
    },
    {
      id: 'llp',
      name: 'LLP',
      incorporation: '₹10,000',
      postIncorporation: '₹6,000',
      annualCompliance: '₹10,000',
      total: '₹26,000',
    },
  ];

  return (
    <section 
      className="relative w-full bg-transparent py-12 sm:py-16 select-none overflow-hidden"
      id="pricing-breakdown"
    >
      {/* Background Soft Accent Lines */}
      <div className="absolute inset-0 pointer-events-none z-0 overflow-hidden opacity-30">
        <svg className="w-full h-full" viewBox="0 0 1440 800" fill="none" preserveAspectRatio="none">
          <path d="M-100 150 C 350 80, 700 320, 1100 180 C 1300 100, 1400 280, 1550 220" stroke="#E2D8C8" strokeWidth="1.5" />
          <path d="M-100 650 C 400 500, 850 700, 1200 550 C 1380 450, 1450 650, 1550 580" stroke="#ECE2D3" strokeWidth="1.2" strokeDasharray="6 6" />
        </svg>
      </div>

      <div className="max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-8 relative z-10 flex flex-col items-center">
        
        {/* ================= SECTION HEADING: "Incorporation & secretarial" ================= */}
        <div className="text-center max-w-4xl mx-auto mb-8 sm:mb-10">
          <h2 className="alpha-h2 font-bold text-slate-900 tracking-tight">
            Incorporation &amp; secretarial
          </h2>
          <p className="mt-2.5 sm:mt-3 text-slate-600 font-normal text-base sm:text-lg max-w-2xl mx-auto leading-relaxed">
            Clear, all-inclusive pricing breakdown from name reservation to full annual ROC compliance.
          </p>
        </div>

        {/* ================= MOBILE CARD LIST (No Horizontal Scrolling) ================= */}
        <div className="md:hidden w-full space-y-4">
          {pricingData.map((row, index) => {
            const isCurrent = activeRow === index;
            return (
              <div
                key={row.id}
                onClick={() => {
                  setActiveRow(index);
                  if (onOpenModal) onOpenModal();
                }}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    setActiveRow(index);
                    if (onOpenModal) onOpenModal();
                  }
                }}
                className={`w-full rounded-2xl border overflow-hidden shadow-sm transition-all duration-200 cursor-pointer ${
                  isCurrent
                    ? 'bg-[#FAF5ED] border-[#EAB308]/50 shadow-md'
                    : 'bg-white border-[#E8DEC8]'
                }`}
              >
                {/* Card Header: Structure Name + Total */}
                <div className="flex items-center justify-between px-4 py-3.5 bg-[#FAF4EB] border-b border-[#EFE6DA]">
                  <div className="flex items-center gap-2">
                    <span
                      className={`w-2 h-2 rounded-full ${
                        isCurrent ? 'bg-[#EAB308]' : 'bg-[#A67C52]/40'
                      }`}
                    />
                    <span className="font-bold text-base text-[#0B192C]">
                      {row.name}
                    </span>
                  </div>
                  <div className="text-right">
                    <span className="block text-[10px] font-bold uppercase tracking-wider text-[#8C6239]/80 leading-none">
                      Total
                    </span>
                    <span className="font-extrabold text-lg text-[#8C6239] tabular-nums">
                      {row.total}
                    </span>
                  </div>
                </div>

                {/* Card Breakdown Rows */}
                <div className="divide-y divide-[#EFE6DA]/80 bg-white px-4">
                  <div className="flex items-center justify-between py-3 text-sm">
                    <span className="text-slate-600 font-medium">Incorporation</span>
                    <span className="font-semibold text-slate-900 tabular-nums">{row.incorporation}</span>
                  </div>
                  <div className="flex items-center justify-between py-3 text-sm">
                    <span className="text-slate-600 font-medium">Post-Incorporation compliance</span>
                    <span className="font-semibold text-slate-900 tabular-nums">{row.postIncorporation}</span>
                  </div>
                  <div className="flex items-center justify-between py-3 text-sm">
                    <span className="text-slate-600 font-medium">Annual Compliance Package</span>
                    <span className="font-semibold text-slate-900 tabular-nums">{row.annualCompliance}</span>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* ================= DESKTOP / TABLET PRICING TABLE ================= */}
        <div className="hidden md:block w-full max-w-[1160px] bg-white rounded-3xl border border-[#E8DEC8] shadow-[0_4px_24px_rgba(0,0,0,0.04)] overflow-hidden transition-all duration-300">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-[#FAF7F2] border-b border-[#EFE6DA]">
                {/* Column 1: Structure Name Header */}
                <th className="py-4 px-5 sm:px-7 w-[22%] font-semibold text-slate-400 text-xs uppercase tracking-wider">
                  Structure
                </th>
                
                {/* Column 2: Incorporation */}
                <th className="py-4 px-4 sm:px-6 w-[20%] text-center font-semibold text-slate-800 text-sm sm:text-[15px] tracking-tight border-l border-[#EFE6DA]/80">
                  Incorporation
                </th>

                {/* Column 3: Post-Incorporation compliance */}
                <th className="py-4 px-4 sm:px-6 w-[21%] text-center font-semibold text-slate-800 text-sm sm:text-[15px] tracking-tight border-l border-[#EFE6DA]/80 leading-snug">
                  Post-Incorporation <br />
                  compliance
                </th>

                {/* Column 4: Annual Compliance Package */}
                <th className="py-4 px-4 sm:px-6 w-[21%] text-center font-semibold text-slate-800 text-sm sm:text-[15px] tracking-tight border-l border-[#EFE6DA]/80 leading-snug">
                  Annual Compliance <br />
                  Package
                </th>

                {/* Column 5: Total */}
                <th className="py-4 px-5 sm:px-6 w-[16%] text-center font-bold text-[#8C6239] text-sm sm:text-[15px] tracking-tight border-l border-[#EFE6DA]/80 bg-[#FAF4EB]/80">
                  Total
                </th>
              </tr>
            </thead>

            <tbody>
              {pricingData.map((row, index) => {
                const isCurrent = (hoveredRow !== null ? hoveredRow === index : activeRow === index);

                return (
                  <tr
                    key={row.id}
                    onClick={() => {
                      setActiveRow(index);
                      if (onOpenModal) onOpenModal();
                    }}
                    onMouseEnter={() => setHoveredRow(index)}
                    onMouseLeave={() => setHoveredRow(null)}
                    className={`
                      relative transition-colors duration-200 cursor-pointer select-none
                      border-t border-[#EFE6DA] group
                      ${isCurrent ? 'bg-[#FAF5ED]' : 'hover:bg-[#FAF7F2]/60'}
                    `}
                  >
                    {/* Structure Name */}
                    <td className={`py-4 sm:py-5 px-5 sm:px-7 font-medium text-base sm:text-[17px] tracking-tight transition-colors duration-200 ${isCurrent ? 'text-[#8C6239] font-semibold' : 'text-slate-900 group-hover:text-[#8C6239]'}`}>
                      <div className="flex items-center gap-2.5">
                        <span className={`w-2 h-2 rounded-full transition-all duration-200 ${isCurrent ? 'bg-[#EAB308] scale-100 opacity-100' : 'bg-transparent scale-50 opacity-0'}`} />
                        <span>{row.name}</span>
                      </div>
                    </td>

                    {/* Incorporation Price */}
                    <td className="py-4 sm:py-5 px-4 sm:px-6 text-center font-normal text-slate-700 text-sm sm:text-base md:text-[16px] tabular-nums border-l border-[#EFE6DA]/80">
                      {row.incorporation}
                    </td>

                    {/* Post-Incorporation Price */}
                    <td className="py-4 sm:py-5 px-4 sm:px-6 text-center font-normal text-slate-700 text-sm sm:text-base md:text-[16px] tabular-nums border-l border-[#EFE6DA]/80">
                      {row.postIncorporation}
                    </td>

                    {/* Annual Compliance Price */}
                    <td className="py-4 sm:py-5 px-4 sm:px-6 text-center font-normal text-slate-700 text-sm sm:text-base md:text-[16px] tabular-nums border-l border-[#EFE6DA]/80">
                      {row.annualCompliance}
                    </td>

                    {/* Total Price */}
                    <td className={`py-4 sm:py-5 px-5 sm:px-6 text-center font-semibold text-[#8C6239] text-base sm:text-lg md:text-[18px] tabular-nums border-l border-[#EFE6DA]/80 bg-[#FAF4EB]/80 transition-colors duration-200 ${isCurrent ? 'font-bold' : ''}`}>
                      {row.total}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>

        {/* Call to Action Button */}
        <div className="mt-8 sm:mt-10 text-center w-full sm:w-auto">
          <button
            onClick={onOpenModal}
            className="w-full sm:w-auto px-7 py-3 sm:px-9 sm:py-3.5 rounded-xl bg-gradient-to-r from-[#FACC15] to-[#CA8A04] hover:from-[#FDE047] hover:to-[#EAB308] text-[#0B192C] font-bold text-sm sm:text-base tracking-wide shadow-lg shadow-yellow-500/25 hover:shadow-yellow-500/35 transition-all duration-200 transform hover:-translate-y-0.5 active:translate-y-0 cursor-pointer"
          >
            Get Started with Your Package
          </button>
        </div>

      </div>
    </section>
  );
}
