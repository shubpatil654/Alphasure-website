import React from 'react';
import {
  Building2,
  Calculator,
  ShieldCheck,
  Layers,
  ArrowUpRight
} from 'lucide-react';

const PILLARS = {
  incorporation: {
    id: 'incorporation',
    heading: 'Register your Business',
    icon: Building2,
    targetPage: 'pvt-ltd',
    subservices: [
      { name: 'Private limited company', id: 'pvt-ltd' },
      { name: 'Limited liability partnership', id: 'llp' },
      { name: 'One person company', id: 'opc' },
      { name: 'Secretarial compliance', id: 'secretarial' }
    ]
  },
  accounting: {
    id: 'accounting',
    heading: 'Accounting',
    icon: Calculator,
    targetPage: 'periodic-accounting',
    subservices: [
      { name: 'Periodic accounting', id: 'periodic-accounting' },
      { name: 'Real time accounting', id: 'real-time-accounting' },
      { name: 'Controller and CFO services', id: 'controller-services' }
    ]
  },
  compliance: {
    id: 'tax-compliance',
    heading: 'Compliance',
    icon: ShieldCheck,
    targetPage: 'gst-tds-compliance',
    subservices: [
      { name: 'GST registration', id: 'gst-tds-compliance' },
      { name: 'GST filing', id: 'gst-tds-compliance' },
      { name: 'TDS filing', id: 'gst-tds-compliance' },
      { name: 'Income tax filing', id: 'gst-tds-compliance' }
    ]
  },
  everythingElse: {
    id: 'other-services',
    heading: 'Everything else',
    icon: Layers,
    targetPage: 'everything-else',
    subservices: [
      { name: 'Payroll', id: 'everything-else' },
      { name: 'Transfer pricing', id: 'everything-else' },
      { name: 'M & A', id: 'everything-else' },
      { name: 'International taxation', id: 'everything-else' },
      { name: 'IFRS and Ind AS', id: 'everything-else' },
      { name: 'Corporate legal', id: 'everything-else' }
    ]
  }
};

export default function ServicesBentoHubSection({ onOpenModal, onNavigate }) {
  const handleGo = (pageId) => {
    if (onNavigate && pageId) {
      onNavigate(pageId);
    } else if (onOpenModal) {
      onOpenModal();
    }
  };

  return (
    <section
      id="services-hub"
      className="relative w-full bg-[#0C1424] text-white py-14 sm:py-16 lg:py-20 overflow-hidden select-none border-t border-white/[0.08]"
    >
      {/* Subtle Circular Corner Ambient Rings echoing the reference composition */}
      <div
        className="pointer-events-none absolute -top-32 -left-32 w-[440px] h-[440px] rounded-full bg-[#EAB308]/[0.08] blur-3xl"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -bottom-36 -right-28 w-[460px] h-[460px] rounded-full bg-[#0084F4]/[0.08] blur-3xl"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -top-24 -left-24 w-72 h-72 rounded-full border-[36px] border-[#EAB308]/[0.06]"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute bottom-12 -right-24 w-80 h-80 rounded-full border-[40px] border-[#EAB308]/[0.05]"
        aria-hidden="true"
      />

      <div className="max-w-[1160px] mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-10 lg:py-12 relative z-10">
        {/* ================= SECTION HEADING ================= */}
        <div className="text-center mb-10 sm:mb-12">
          <h2 className="alpha-h2 font-extrabold text-white tracking-tight">
            Our <span className="text-[#EAB308]">Services</span>
          </h2>
        </div>

        {/* ================= 3x3 PINWHEEL BENTO GRID SURROUNDING CENTER LOGO ================= */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 lg:grid-rows-[minmax(205px,auto)_minmax(205px,auto)_minmax(205px,auto)] gap-4 sm:gap-5">
          {/* ---------------- 1. LEFT TALL CARD (ORANGE): REGISTER YOUR BUSINESS ---------------- */}
          <div className="order-2 lg:order-none lg:col-start-1 lg:row-start-1 lg:row-span-2 rounded-[26px] bg-gradient-to-br from-[#EAB308] via-[#EAB308] to-[#CA8A04] p-6 sm:p-7 flex flex-col justify-between shadow-[0_22px_50px_-16px_rgba(234, 179, 8,0.45)] border border-white/15 transition-transform duration-300 hover:-translate-y-1">
            <div>
              <div className="w-12 h-12 rounded-2xl bg-white/15 border border-white/25 flex items-center justify-center mb-5">
                <Building2 className="w-6 h-6 text-white" strokeWidth={2} />
              </div>

              <h3 className="text-2xl sm:text-[26px] font-extrabold text-white tracking-tight leading-tight mb-5">
                {PILLARS.incorporation.heading}
              </h3>

              <ul className="space-y-3">
                {PILLARS.incorporation.subservices.map((sub, idx) => (
                  <li key={idx}>
                    <button
                      type="button"
                      onClick={() => handleGo(sub.id)}
                      style={{ minHeight: 'unset' }}
                      className="group/item w-full flex items-center justify-between gap-2 text-left text-sm sm:text-[15px] font-semibold text-white/95 hover:text-white py-1.5 border-b border-white/15 last:border-b-0 transition-all cursor-pointer"
                    >
                      <span className="flex items-center gap-2.5">
                        <span className="w-1.5 h-1.5 rounded-full bg-white shrink-0" />
                        <span>{sub.name}</span>
                      </span>
                      <ArrowUpRight className="w-4 h-4 opacity-70 group-hover/item:opacity-100 group-hover/item:translate-x-0.5 group-hover/item:-translate-y-0.5 transition-all shrink-0" />
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* ---------------- 2. TOP-RIGHT WIDE CARD (WHITE): ACCOUNTING ---------------- */}
          <div className="order-3 lg:order-none lg:col-start-2 lg:col-span-2 lg:row-start-1 rounded-[26px] bg-white text-[#0B192C] p-6 sm:p-7 flex flex-col sm:flex-row sm:items-center gap-5 sm:gap-7 shadow-[0_20px_48px_-16px_rgba(0,0,0,0.35)] border border-slate-100 transition-transform duration-300 hover:-translate-y-1">
            <div className="sm:w-[36%] shrink-0 flex flex-col items-start">
              <div className="w-12 h-12 rounded-2xl bg-[#FEFCE8] border border-[#EAB308]/20 flex items-center justify-center mb-3.5">
                <Calculator className="w-6 h-6 text-[#EAB308]" strokeWidth={2} />
              </div>
              <h3 className="text-2xl sm:text-[26px] font-extrabold text-[#0B192C] tracking-tight leading-tight">
                {PILLARS.accounting.heading}
              </h3>
            </div>

            <div className="flex-1 sm:border-l sm:border-slate-200/80 sm:pl-6">
              <ul className="space-y-2.5">
                {PILLARS.accounting.subservices.map((sub, idx) => (
                  <li key={idx}>
                    <button
                      type="button"
                      onClick={() => handleGo(sub.id)}
                      style={{ minHeight: 'unset' }}
                      className="group/item w-full flex items-center justify-between gap-2 text-left text-sm sm:text-[15px] font-bold text-slate-700 hover:text-[#EAB308] py-1.5 border-b border-slate-100 last:border-b-0 transition-colors cursor-pointer"
                    >
                      <span className="flex items-center gap-2.5">
                        <span className="w-1.5 h-1.5 rounded-full bg-[#EAB308] shrink-0" />
                        <span>{sub.name}</span>
                      </span>
                      <ArrowUpRight className="w-4 h-4 text-slate-400 group-hover/item:text-[#EAB308] group-hover/item:translate-x-0.5 group-hover/item:-translate-y-0.5 transition-all shrink-0" />
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* ---------------- 3. CENTER HUB CARD: ALPHASURE COMPANY LOGO ---------------- */}
          <div className="order-1 md:col-span-2 lg:order-none lg:col-span-1 lg:col-start-2 lg:row-start-2 rounded-[26px] bg-gradient-to-b from-[#16223A] to-[#0F182B] p-6 flex flex-col items-center justify-center text-center border-2 border-[#EAB308]/45 shadow-[0_0_45px_-8px_rgba(234, 179, 8,0.32)] relative overflow-hidden">
            {/* Subtle radial halo behind logo */}
            <div
              className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(234, 179, 8,0.14)_0%,transparent_70%)]"
              aria-hidden="true"
            />
            <div className="relative z-10 w-24 h-24 sm:w-28 sm:h-28 rounded-3xl bg-white shadow-[0_12px_30px_rgba(0,0,0,0.35)] border border-white/80 flex items-center justify-center p-4 mb-3.5">
              <img
                src="/images/alphasure-logo-v3.png?v=4"
                alt="Alphasure Logo"
                className="w-full h-full object-contain select-none"
                loading="eager"
              />
            </div>
            <span className="relative z-10 text-xl sm:text-2xl font-extrabold tracking-tight text-white">
              Alphasure
            </span>
          </div>

          {/* ---------------- 4. RIGHT TALL CARD (ORANGE): COMPLIANCE ---------------- */}
          <div className="order-4 lg:order-none lg:col-start-3 lg:row-start-2 lg:row-span-2 rounded-[26px] bg-gradient-to-br from-[#EAB308] via-[#EAB308] to-[#CA8A04] p-6 sm:p-7 flex flex-col justify-between shadow-[0_22px_50px_-16px_rgba(234, 179, 8,0.45)] border border-white/15 transition-transform duration-300 hover:-translate-y-1">
            <div>
              <div className="w-12 h-12 rounded-2xl bg-white/15 border border-white/25 flex items-center justify-center mb-5">
                <ShieldCheck className="w-6 h-6 text-white" strokeWidth={2} />
              </div>

              <h3 className="text-2xl sm:text-[26px] font-extrabold text-white tracking-tight leading-tight mb-5">
                {PILLARS.compliance.heading}
              </h3>

              <ul className="space-y-3">
                {PILLARS.compliance.subservices.map((sub, idx) => (
                  <li key={idx}>
                    <button
                      type="button"
                      onClick={() => handleGo(sub.id)}
                      style={{ minHeight: 'unset' }}
                      className="group/item w-full flex items-center justify-between gap-2 text-left text-sm sm:text-[15px] font-semibold text-white/95 hover:text-white py-1.5 border-b border-white/15 last:border-b-0 transition-all cursor-pointer"
                    >
                      <span className="flex items-center gap-2.5">
                        <span className="w-1.5 h-1.5 rounded-full bg-white shrink-0" />
                        <span>{sub.name}</span>
                      </span>
                      <ArrowUpRight className="w-4 h-4 opacity-70 group-hover/item:opacity-100 group-hover/item:translate-x-0.5 group-hover/item:-translate-y-0.5 transition-all shrink-0" />
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* ---------------- 5. BOTTOM-LEFT WIDE CARD (WHITE): EVERYTHING ELSE ---------------- */}
          <div className="order-5 md:col-span-2 lg:order-none lg:col-start-1 lg:col-span-2 lg:row-start-3 rounded-[26px] bg-white text-[#0B192C] p-6 sm:p-7 flex flex-col sm:flex-row sm:items-center gap-5 sm:gap-7 shadow-[0_20px_48px_-16px_rgba(0,0,0,0.35)] border border-slate-100 transition-transform duration-300 hover:-translate-y-1">
            <div className="sm:w-[34%] shrink-0 flex flex-col items-start">
              <div className="w-12 h-12 rounded-2xl bg-[#FEFCE8] border border-[#EAB308]/20 flex items-center justify-center mb-3.5">
                <Layers className="w-6 h-6 text-[#EAB308]" strokeWidth={2} />
              </div>
              <h3 className="text-2xl sm:text-[26px] font-extrabold text-[#0B192C] tracking-tight leading-tight">
                {PILLARS.everythingElse.heading}
              </h3>
            </div>

            <div className="flex-1 sm:border-l sm:border-slate-200/80 sm:pl-6">
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-5 gap-y-2">
                {PILLARS.everythingElse.subservices.map((sub, idx) => (
                  <li key={idx}>
                    <button
                      type="button"
                      onClick={() => handleGo(sub.id)}
                      style={{ minHeight: 'unset' }}
                      className="group/item w-full flex items-center justify-between gap-2 text-left text-sm sm:text-[14.5px] font-bold text-slate-700 hover:text-[#EAB308] py-1.5 border-b border-slate-100 transition-colors cursor-pointer"
                    >
                      <span className="flex items-center gap-2 min-w-0">
                        <span className="w-1.5 h-1.5 rounded-full bg-[#EAB308] shrink-0" />
                        <span className="truncate">{sub.name}</span>
                      </span>
                      <ArrowUpRight className="w-3.5 h-3.5 text-slate-400 group-hover/item:text-[#EAB308] group-hover/item:translate-x-0.5 group-hover/item:-translate-y-0.5 transition-all shrink-0" />
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
